import {
  BookMarked,
  BookOpen,
  Compass,
  Crown,
  Feather,
  Flame,
  ScrollText,
  Sparkles,
} from "lucide-react";
import * as React from "react";

type IlluminatedLocale = "zh" | "en";

export type IlmPlateId =
  | "rose-window"
  | "scriptorium-lectern"
  | "celestial-astrolabe"
  | "acanthus-vine"
  | "cathedral-nave"
  | "heraldic-bestiary";

export type IlmFolioTone = "elevated" | "surface" | "gloss";
export type IlmPigmentTone = "lapis" | "vermilion" | "ochre" | "verdigris";
export type IlmIconSize = "xs" | "sm" | "md" | "lg";

const ILM_ICON_SPEC: Record<IlmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.55 },
  sm: { px: 16, stroke: 1.45 },
  md: { px: 18, stroke: 1.45 },
  lg: { px: 22, stroke: 1.35 },
};

/**
 * Clean-room Alden Abbey Scriptorium & Codex Archive (AASC · MS. 1348) Gothic seal.
 */
export function IlmCathedralSeal({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect
        x="1.5"
        y="1.5"
        width="41"
        height="41"
        rx="2"
        fill="var(--ilm-bg-elevated)"
        stroke="var(--ilm-border-strong)"
        strokeWidth="1.2"
      />
      <rect
        x="4.5"
        y="4.5"
        width="35"
        height="35"
        fill="var(--ilm-bg-gloss)"
        stroke="var(--ilm-gold-fillet)"
        strokeWidth="1.15"
      />
      {/* Gothic pointed lancet arch */}
      <path
        d="M11 35 L11 21 Q11 12 22 8 Q33 12 33 21 L33 35 Z"
        fill="var(--ilm-lapis-soft)"
        stroke="var(--ilm-lapis)"
        strokeWidth="1.2"
      />
      {/* Illuminated cathedral rose medallion */}
      <circle
        cx="22"
        cy="20"
        r="6.5"
        fill="var(--ilm-lapis)"
        stroke="var(--ilm-gold-fillet)"
        strokeWidth="1.2"
      />
      <circle cx="22" cy="20" r="2.2" fill="var(--ilm-on-lapis)" />
      <line x1="22" y1="13.5" x2="22" y2="26.5" stroke="var(--ilm-gold-fillet)" strokeWidth="0.9" />
      <line x1="15.5" y1="20" x2="28.5" y2="20" stroke="var(--ilm-gold-fillet)" strokeWidth="0.9" />
      {/* Vermilion rubric foundation pip */}
      <polygon points="22,29 25,32 22,35 19,32" fill="var(--ilm-vermilion)" />
    </svg>
  );
}

/**
 * Fine 1.45px scriptorium quill-pen & compass icon wrapper over lucide-react.
 */
export function IlmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: IlmIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ILM_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Decorative historiated manuscript drop-cap framed in burnished ochre-gold filigree.
 */
export function IlmDropCap({
  letter = "I",
  tone = "lapis",
  size = "md",
  className = "",
}: {
  letter?: string;
  tone?: IlmPigmentTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const fillVar =
    tone === "vermilion"
      ? "var(--ilm-vermilion)"
      : tone === "ochre"
        ? "var(--ilm-ochre)"
        : tone === "verdigris"
          ? "var(--ilm-verdigris)"
          : "var(--ilm-lapis)";

  const inkVar =
    tone === "vermilion"
      ? "var(--ilm-on-vermilion)"
      : tone === "ochre"
        ? "var(--ilm-on-ochre)"
        : tone === "verdigris"
          ? "var(--ilm-on-verdigris)"
          : "var(--ilm-on-lapis)";

  const boxClass =
    size === "sm"
      ? "h-11 w-11 text-[22px]"
      : size === "lg"
        ? "h-16 w-16 text-[34px]"
        : "h-14 w-14 text-[28px]";

  return (
    <div
      style={{
        backgroundColor: fillVar,
        color: inkVar,
        borderColor: "var(--ilm-gold-fillet)",
      }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-[2px] border-2 select-none ${boxClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 60 60"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <rect
          x="3.5"
          y="3.5"
          width="53"
          height="53"
          stroke="var(--ilm-gold-fillet)"
          strokeWidth="1"
          strokeOpacity="0.88"
        />
        <path
          d="M5 13 Q13 13 13 5 M47 5 Q47 13 55 13 M5 47 Q13 47 13 55 M47 55 Q47 47 55 47"
          stroke="var(--ilm-gold-fillet)"
          strokeWidth="1.2"
        />
        <circle cx="8" cy="8" r="1.8" fill="var(--ilm-gold-fillet)" />
        <circle cx="52" cy="8" r="1.8" fill="var(--ilm-gold-fillet)" />
        <circle cx="8" cy="52" r="1.8" fill="var(--ilm-gold-fillet)" />
        <circle cx="52" cy="52" r="1.8" fill="var(--ilm-gold-fillet)" />
      </svg>
      <span className="ilm-display relative z-10 leading-none font-bold">{letter.slice(0, 1)}</span>
    </div>
  );
}

/**
 * Centered vermilion pilcrow/quatrefoil ornament flanked by burnished gold hairlines.
 */
export function IlmRubricDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`} role="separator">
      <div className="ilm-gold-rule flex-1" />
      <span className="ilm-mono inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
        <span aria-hidden="true">¶</span>
        {label ? <span>{label}</span> : null}
        <span aria-hidden="true">✦</span>
      </span>
      <div className="ilm-gold-rule flex-1" />
    </div>
  );
}

/**
 * Six clean-room pure-SVG Gothic border illuminations & manuscript miniatures.
 * Every stroke and fill routes strictly through --ilm-* tokens for full polarity inversion.
 */
export function IlmMiniaturePlate({
  plate,
  showGoldFillet = true,
  showRuling = false,
  className = "h-56 w-full",
}: {
  plate: IlmPlateId;
  showGoldFillet?: boolean;
  showRuling?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      className={className}
      role="img"
      aria-label={`Illuminated manuscript miniature: ${plate}`}
    >
      {/* Vellum chamber backdrop */}
      <rect x="0" y="0" width="320" height="220" fill="var(--ilm-bg-gloss)" />

      {/* Optional red-lead plummet ruling grid */}
      {showRuling ? (
        <g stroke="var(--ilm-vermilion)" strokeOpacity="0.16" strokeWidth="0.7">
          <line x1="28" y1="0" x2="28" y2="220" />
          <line x1="292" y1="0" x2="292" y2="220" />
          <line x1="0" y1="36" x2="320" y2="36" />
          <line x1="0" y1="74" x2="320" y2="74" />
          <line x1="0" y1="112" x2="320" y2="112" />
          <line x1="0" y1="150" x2="320" y2="150" />
          <line x1="0" y1="188" x2="320" y2="188" />
        </g>
      ) : null}

      {/* Burnished ochre-gold Gothic double border fillet */}
      {showGoldFillet ? (
        <g>
          <rect
            x="8"
            y="8"
            width="304"
            height="204"
            stroke="var(--ilm-border-strong)"
            strokeWidth="1.2"
          />
          <rect
            x="13"
            y="13"
            width="294"
            height="194"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.8"
          />
          <rect
            x="18"
            y="18"
            width="284"
            height="184"
            stroke="var(--ilm-border)"
            strokeWidth="0.85"
          />
          {/* Corner gilded medallions */}
          <circle
            cx="13"
            cy="13"
            r="4.5"
            fill="var(--ilm-gold-fillet)"
            stroke="var(--ilm-ink)"
            strokeWidth="0.9"
          />
          <circle
            cx="307"
            cy="13"
            r="4.5"
            fill="var(--ilm-gold-fillet)"
            stroke="var(--ilm-ink)"
            strokeWidth="0.9"
          />
          <circle
            cx="13"
            cy="207"
            r="4.5"
            fill="var(--ilm-gold-fillet)"
            stroke="var(--ilm-ink)"
            strokeWidth="0.9"
          />
          <circle
            cx="307"
            cy="207"
            r="4.5"
            fill="var(--ilm-gold-fillet)"
            stroke="var(--ilm-ink)"
            strokeWidth="0.9"
          />
        </g>
      ) : null}

      {plate === "rose-window" && (
        <g>
          {/* Pointed Cathedral Lancet Frame */}
          <path
            d="M72 194 L72 96 Q72 44 160 24 Q248 44 248 96 L248 194 Z"
            fill="var(--ilm-lapis-soft)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2"
          />
          <path
            d="M84 190 L84 98 Q84 54 160 36 Q236 54 236 98 L236 190 Z"
            stroke="var(--ilm-lapis)"
            strokeWidth="1.2"
          />
          {/* Great Rose Tracery */}
          <circle
            cx="160"
            cy="108"
            r="54"
            fill="var(--ilm-lapis)"
            fillOpacity="0.86"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2.2"
          />
          <circle
            cx="160"
            cy="108"
            r="38"
            fill="var(--ilm-vermilion)"
            fillOpacity="0.28"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.3"
          />
          <circle
            cx="160"
            cy="108"
            r="16"
            fill="var(--ilm-vermilion)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="108" r="5.5" fill="var(--ilm-gold-fillet)" />
          {/* 8 Radial Tracery Spokes */}
          <g stroke="var(--ilm-gold-fillet)" strokeWidth="1.2">
            <line x1="160" y1="54" x2="160" y2="162" />
            <line x1="106" y1="108" x2="214" y2="108" />
            <line x1="122" y1="70" x2="198" y2="146" />
            <line x1="198" y1="70" x2="122" y2="146" />
          </g>
          {/* Outer Trefoil Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 160 + Math.cos(rad) * 45;
            const cy = 108 + Math.sin(rad) * 45;
            return (
              <circle
                key={deg}
                cx={cx}
                cy={cy}
                r="5.2"
                fill="var(--ilm-bg-elevated)"
                stroke="var(--ilm-gold-fillet)"
                strokeWidth="1.1"
              />
            );
          })}
          {/* Flanking Acanthus Margin Tendrils */}
          <path
            d="M36 184 C44 152, 30 124, 48 86 C56 70, 42 52, 54 38"
            stroke="var(--ilm-verdigris)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M284 184 C276 152, 290 124, 272 86 C264 70, 278 52, 266 38"
            stroke="var(--ilm-verdigris)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="48" cy="86" r="3.5" fill="var(--ilm-vermilion)" />
          <circle cx="272" cy="86" r="3.5" fill="var(--ilm-vermilion)" />
        </g>
      )}

      {plate === "scriptorium-lectern" && (
        <g>
          {/* Vaulted Scriptorium Alcove */}
          <path
            d="M46 190 L46 82 Q160 24 274 82 L274 190 Z"
            fill="var(--ilm-lapis-soft)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.8"
          />
          {/* Oak Reading Lectern Stand */}
          <polygon
            points="92,150 228,150 212,188 108,188"
            fill="var(--ilm-bg-surface)"
            stroke="var(--ilm-border-strong)"
            strokeWidth="1.5"
          />
          {/* Open Illuminated Codex Spread */}
          <path
            d="M72 82 L158 92 L158 158 L72 146 Z"
            fill="var(--ilm-bg-elevated)"
            stroke="var(--ilm-ink)"
            strokeWidth="1.4"
          />
          <path
            d="M248 82 L162 92 L162 158 L248 146 Z"
            fill="var(--ilm-bg-elevated)"
            stroke="var(--ilm-ink)"
            strokeWidth="1.4"
          />
          {/* Left Page Drop-Cap & Rubric Lines */}
          <rect
            x="84"
            y="95"
            width="24"
            height="24"
            fill="var(--ilm-vermilion)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.3"
          />
          <line x1="114" y1="100" x2="148" y2="103" stroke="var(--ilm-ink)" strokeWidth="1.6" />
          <line x1="114" y1="109" x2="148" y2="112" stroke="var(--ilm-ink)" strokeWidth="1.2" />
          <line
            x1="84"
            y1="128"
            x2="148"
            y2="134"
            stroke="var(--ilm-ink-muted)"
            strokeWidth="1.2"
          />
          <line
            x1="84"
            y1="138"
            x2="142"
            y2="143"
            stroke="var(--ilm-vermilion)"
            strokeWidth="1.2"
          />
          {/* Right Page Lapis Miniature & Gloss */}
          <rect
            x="174"
            y="97"
            width="60"
            height="26"
            fill="var(--ilm-lapis)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.3"
          />
          <circle cx="204" cy="110" r="7" fill="var(--ilm-gold-fillet)" />
          <line
            x1="174"
            y1="133"
            x2="234"
            y2="128"
            stroke="var(--ilm-ink-muted)"
            strokeWidth="1.2"
          />
          <line x1="174" y1="143" x2="226" y2="139" stroke="var(--ilm-ink)" strokeWidth="1.2" />
          {/* Quill Pen & Inkhorn */}
          <path
            d="M236 62 C258 46, 274 52, 260 76 C248 94, 232 104, 218 118"
            fill="var(--ilm-bg-elevated)"
            stroke="var(--ilm-vermilion)"
            strokeWidth="1.5"
          />
          <line x1="216" y1="120" x2="262" y2="54" stroke="var(--ilm-ink)" strokeWidth="1.2" />
        </g>
      )}

      {plate === "celestial-astrolabe" && (
        <g>
          {/* Deep Lapis Celestial Vault */}
          <rect
            x="30"
            y="26"
            width="260"
            height="168"
            fill="var(--ilm-lapis)"
            fillOpacity="0.9"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.8"
          />
          {/* Brass Astrolabe Rings */}
          <circle
            cx="160"
            cy="110"
            r="64"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2.2"
            fill="none"
          />
          <circle
            cx="160"
            cy="110"
            r="50"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1.1"
            strokeDasharray="4 3"
          />
          <circle cx="160" cy="110" r="34" stroke="var(--ilm-on-lapis)" strokeWidth="1" />
          {/* Ecliptic Off-Center Ring */}
          <circle
            cx="172"
            cy="98"
            r="26"
            stroke="var(--ilm-vermilion)"
            strokeWidth="1.8"
            fill="var(--ilm-vermilion)"
            fillOpacity="0.16"
          />
          {/* Alidade Sight Rule */}
          <line
            x1="102"
            y1="146"
            x2="218"
            y2="74"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2"
          />
          <line
            x1="160"
            y1="36"
            x2="160"
            y2="184"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1"
          />
          <line
            x1="88"
            y1="110"
            x2="232"
            y2="110"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="1"
          />
          <circle cx="160" cy="110" r="6" fill="var(--ilm-gold-fillet)" />
          {/* Golden Starfield Points */}
          {[
            [58, 52],
            [74, 166],
            [256, 56],
            [264, 158],
            [114, 52],
            [228, 170],
          ].map(([x, y]) => (
            <polygon
              key={`${x}-${y}`}
              points={`${x},${y - 5} ${x + 1.8},${y - 1.8} ${x + 5},${y} ${x + 1.8},${y + 1.8} ${x},${y + 5} ${x - 1.8},${y + 1.8} ${x - 5},${y} ${x - 1.8},${y - 1.8}`}
              fill="var(--ilm-gold-fillet)"
            />
          ))}
        </g>
      )}

      {plate === "acanthus-vine" && (
        <g>
          {/* Illuminated Foliate Border Scroll */}
          <path
            d="M42 184 C42 90, 96 42, 160 42 C224 42, 278 90, 278 184"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2.4"
            fill="none"
          />
          {/* Intertwining Cloister Verdigris Vines */}
          <path
            d="M46 178 C66 146, 54 114, 88 92 C122 70, 146 118, 160 110 C174 102, 198 70, 232 92 C266 114, 254 146, 274 178"
            stroke="var(--ilm-verdigris)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Stylized Acanthus Leaves */}
          <path
            d="M88 92 C66 80, 62 56, 84 48 C100 58, 98 78, 88 92 Z"
            fill="var(--ilm-verdigris)"
            fillOpacity="0.32"
            stroke="var(--ilm-verdigris)"
            strokeWidth="1.4"
          />
          <path
            d="M232 92 C254 80, 258 56, 236 48 C220 58, 222 78, 232 92 Z"
            fill="var(--ilm-verdigris)"
            fillOpacity="0.32"
            stroke="var(--ilm-verdigris)"
            strokeWidth="1.4"
          />
          <path
            d="M160 110 C138 134, 134 166, 160 184 C186 166, 182 134, 160 110 Z"
            fill="var(--ilm-lapis)"
            fillOpacity="0.24"
            stroke="var(--ilm-lapis)"
            strokeWidth="1.5"
          />
          {/* Vermilion & Burnished Gold Bezants */}
          <circle
            cx="160"
            cy="72"
            r="14"
            fill="var(--ilm-vermilion)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2"
          />
          <circle cx="160" cy="72" r="5" fill="var(--ilm-gold-fillet)" />
          <circle cx="114" cy="144" r="6" fill="var(--ilm-gold-fillet)" />
          <circle cx="206" cy="144" r="6" fill="var(--ilm-gold-fillet)" />
          <circle cx="72" cy="148" r="4.5" fill="var(--ilm-vermilion)" />
          <circle cx="248" cy="148" r="4.5" fill="var(--ilm-vermilion)" />
        </g>
      )}

      {plate === "cathedral-nave" && (
        <g>
          {/* Ribbed Gothic Nave Elevation */}
          <rect
            x="38"
            y="30"
            width="244"
            height="162"
            fill="var(--ilm-bg-surface)"
            stroke="var(--ilm-border-strong)"
            strokeWidth="1.4"
          />
          {/* Three Pointed Arcade Bays */}
          {[80, 160, 240].map((cx, i) => (
            <g key={cx}>
              <path
                d={`M${cx - 32} 192 L${cx - 32} 102 Q${cx - 32} 62 ${cx} 44 Q${cx + 32} 62 ${cx + 32} 102 L${cx + 32} 192 Z`}
                fill={i === 1 ? "var(--ilm-lapis-soft)" : "var(--ilm-bg-elevated)"}
                stroke="var(--ilm-gold-fillet)"
                strokeWidth="1.6"
              />
              <path
                d={`M${cx - 22} 192 L${cx - 22} 108 Q${cx - 22} 76 ${cx} 60 Q${cx + 22} 76 ${cx + 22} 108 L${cx + 22} 192 Z`}
                stroke="var(--ilm-lapis)"
                strokeWidth="1.1"
              />
              <circle
                cx={cx}
                cy={84}
                r="8"
                fill={i === 1 ? "var(--ilm-vermilion)" : "var(--ilm-lapis)"}
                stroke="var(--ilm-gold-fillet)"
                strokeWidth="1.2"
              />
            </g>
          ))}
          {/* Rib Vaulting Crossing Lines */}
          <line
            x1="48"
            y1="30"
            x2="160"
            y2="114"
            stroke="var(--ilm-border-strong)"
            strokeWidth="1"
          />
          <line
            x1="272"
            y1="30"
            x2="160"
            y2="114"
            stroke="var(--ilm-border-strong)"
            strokeWidth="1"
          />
          <rect
            x="38"
            y="182"
            width="244"
            height="10"
            fill="var(--ilm-gold-fillet)"
            opacity="0.5"
          />
        </g>
      )}

      {plate === "heraldic-bestiary" && (
        <g>
          {/* Checkered Diaper Ground (Illuminated Manuscript Background) */}
          <rect
            x="40"
            y="28"
            width="240"
            height="164"
            fill="var(--ilm-lapis)"
            fillOpacity="0.88"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2"
          />
          {/* Heraldic Shield Cartouche */}
          <path
            d="M110 52 L210 52 L210 118 Q210 158 160 178 Q110 158 110 118 Z"
            fill="var(--ilm-vermilion)"
            stroke="var(--ilm-gold-fillet)"
            strokeWidth="2.4"
          />
          {/* Stylized Golden Griffin / Winged Emblem */}
          <path
            d="M160 72 L176 96 L196 86 L184 114 L192 138 L160 126 L128 138 L136 114 L124 86 L144 96 Z"
            fill="var(--ilm-gold-fillet)"
            stroke="var(--ilm-ink)"
            strokeWidth="1"
          />
          <circle
            cx="160"
            cy="108"
            r="10"
            fill="var(--ilm-lapis)"
            stroke="var(--ilm-gold-fillet)"
          />
          <circle cx="160" cy="108" r="3.5" fill="var(--ilm-on-lapis)" />
          {/* Diaper Corner Fleurons */}
          <circle cx="68" cy="58" r="6" stroke="var(--ilm-gold-fillet)" strokeWidth="1.4" />
          <circle cx="252" cy="58" r="6" stroke="var(--ilm-gold-fillet)" strokeWidth="1.4" />
          <circle cx="68" cy="162" r="6" stroke="var(--ilm-gold-fillet)" strokeWidth="1.4" />
          <circle cx="252" cy="162" r="6" stroke="var(--ilm-gold-fillet)" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}

/**
 * Gilded double-fillet Gothic folio chamber with shelfmark header and vermilion rubric.
 */
export function IlmFolioFrame({
  shelfmark,
  rubric,
  title,
  subtitle,
  tone = "elevated",
  goldRule = true,
  className = "",
  children,
}: {
  shelfmark?: string;
  rubric?: string;
  title?: string;
  subtitle?: string;
  tone?: IlmFolioTone;
  goldRule?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const bgVar =
    tone === "surface"
      ? "var(--ilm-bg-surface)"
      : tone === "gloss"
        ? "var(--ilm-bg-gloss)"
        : "var(--ilm-bg-elevated)";

  return (
    <section
      style={{
        backgroundColor: bgVar,
        borderColor: "var(--ilm-border-strong)",
        boxShadow: "var(--ilm-shadow-folio)",
      }}
      className={`relative min-w-0 rounded-[2px] border p-4 sm:p-5 ${className}`}
    >
      {/* Inset burnished gold fillet hairline */}
      <div
        style={{ borderColor: "var(--ilm-gold-fillet)" }}
        className="pointer-events-none absolute inset-[5px] rounded-[1px] border opacity-45"
        aria-hidden="true"
      />
      <div className="relative z-10 min-w-0">
        {(shelfmark || rubric || title) && (
          <header className="mb-4 space-y-1.5">
            {(shelfmark || rubric) && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                {shelfmark ? (
                  <span className="ilm-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ilm-ink-muted)] uppercase">
                    {shelfmark}
                  </span>
                ) : (
                  <span />
                )}
                {rubric ? (
                  <span className="ilm-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ilm-vermilion-text)] uppercase">
                    {rubric}
                  </span>
                ) : null}
              </div>
            )}
            {title ? (
              <h2 className="ilm-display text-lg font-bold tracking-[0.02em] text-[var(--ilm-ink)] sm:text-xl">
                {title}
              </h2>
            ) : null}
            {subtitle ? (
              <p className="ilm-serif text-sm text-[var(--ilm-ink-muted)] italic">{subtitle}</p>
            ) : null}
            {goldRule ? <div className="ilm-gold-rule mt-2.5" /> : null}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/**
 * Interactive scholarly marginalia gloss card styled on .ilm-gloss-rail.
 */
export function IlmMarginaliaNote({
  index,
  folio,
  author,
  note,
  active = false,
  onSelect,
}: {
  index: string;
  folio: string;
  author: string;
  note: string;
  active?: boolean;
  onSelect?: () => void;
}) {
  const inner = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="ilm-mono text-[10px] font-bold tracking-[0.12em] text-[var(--ilm-vermilion-text)] uppercase">
          ¶ {index} · {folio}
        </span>
        <span className="ilm-mono text-[10px] font-medium text-[var(--ilm-ochre-text)]">
          {author}
        </span>
      </div>
      <p className="ilm-serif mt-1.5 text-[14.5px] leading-[1.58] text-[var(--ilm-ink-secondary)]">
        {note}
      </p>
    </>
  );

  const style: React.CSSProperties = {
    backgroundColor: active ? "var(--ilm-bg-elevated)" : "var(--ilm-bg-gloss)",
    borderColor: active ? "var(--ilm-vermilion)" : "var(--ilm-border)",
    borderLeftColor: active ? "var(--ilm-vermilion)" : "var(--ilm-gold-fillet)",
  };

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        style={style}
        className="ilm-transition w-full min-w-0 cursor-pointer rounded-[2px] border border-l-[3px] p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ilm-lapis)]"
      >
        {inner}
      </button>
    );
  }

  return (
    <aside style={style} className="min-w-0 rounded-[2px] border border-l-[3px] p-3">
      {inner}
    </aside>
  );
}

export type IlmButtonVariant = "lapis" | "vermilion" | "ochre" | "verdigris" | "ink" | "vellum";

export interface IlmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IlmButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Knife-trimmed 2px scriptorium button with 7-state accessibility contract.
 */
export function IlmButton({
  variant = "lapis",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: IlmButtonProps) {
  const variantClasses: Record<IlmButtonVariant, string> = {
    lapis:
      "bg-[var(--ilm-lapis)] text-[var(--ilm-on-lapis)] border-[var(--ilm-lapis)] hover:bg-[var(--ilm-lapis-hover)]",
    vermilion:
      "bg-[var(--ilm-vermilion)] text-[var(--ilm-on-vermilion)] border-[var(--ilm-vermilion)] hover:bg-[var(--ilm-vermilion-hover)]",
    ochre:
      "bg-[var(--ilm-ochre)] text-[var(--ilm-on-ochre)] border-[var(--ilm-ochre)] hover:bg-[var(--ilm-ochre-hover)]",
    verdigris:
      "bg-[var(--ilm-verdigris)] text-[var(--ilm-on-verdigris)] border-[var(--ilm-verdigris)] hover:bg-[var(--ilm-verdigris-hover)]",
    ink: "bg-[var(--ilm-ink)] text-[var(--ilm-on-ink)] border-[var(--ilm-ink)] hover:opacity-90",
    vellum:
      "bg-[var(--ilm-bg-elevated)] text-[var(--ilm-ink)] border-[var(--ilm-border-strong)] hover:bg-[var(--ilm-bg-surface)]",
  };

  const sizeClasses =
    size === "sm"
      ? "min-h-9 px-3 py-1.5 text-xs"
      : size === "lg"
        ? "min-h-11 px-5 py-2.5 text-sm"
        : "min-h-10 px-4 py-2 text-[13px]";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`ilm-transition inline-flex cursor-pointer items-center justify-center gap-2 rounded-[2px] border font-semibold tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ilm-lapis)] disabled:cursor-not-allowed disabled:opacity-45 ${variantClasses[variant]} ${sizeClasses} ${className}`}
      {...rest}
    >
      {loading ? (
        <span
          className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

export interface IlmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: string;
  error?: string;
  hint?: string;
}

/**
 * Archival scriptorium input with optional monospace prefix and AA vermilion error banner.
 */
export function IlmInput({
  label,
  prefix,
  error,
  hint,
  id,
  className = "",
  ...rest
}: IlmInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold tracking-[0.03em] text-[var(--ilm-ink)]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--ilm-bg-elevated)",
          borderColor: error ? "var(--ilm-vermilion)" : "var(--ilm-border-strong)",
        }}
        className="ilm-transition flex min-h-10 items-center rounded-[2px] border focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ilm-lapis)]"
      >
        {prefix ? (
          <span className="ilm-mono shrink-0 border-r border-[var(--ilm-border)] bg-[var(--ilm-bg-surface)] px-2.5 py-2 text-[11px] font-semibold text-[var(--ilm-ink-muted)]">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          className={`min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--ilm-ink)] placeholder:text-[var(--ilm-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...rest}
        />
      </div>
      {error ? (
        <p
          role="alert"
          className="ilm-mono text-[11px] font-semibold text-[var(--ilm-vermilion-text)]"
        >
          ¶ {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--ilm-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * AA-verified mineral pigment badge.
 */
export function IlmBadge({
  tone = "lapis",
  className = "",
  children,
}: {
  tone?: IlmPigmentTone | "vellum";
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<IlmPigmentTone | "vellum", React.CSSProperties> = {
    lapis: {
      backgroundColor: "var(--ilm-lapis-soft)",
      color: "var(--ilm-lapis-text)",
      borderColor: "var(--ilm-lapis)",
    },
    vermilion: {
      backgroundColor: "var(--ilm-vermilion-soft)",
      color: "var(--ilm-vermilion-text)",
      borderColor: "var(--ilm-vermilion)",
    },
    ochre: {
      backgroundColor: "var(--ilm-ochre-soft)",
      color: "var(--ilm-ochre-text)",
      borderColor: "var(--ilm-gold-fillet)",
    },
    verdigris: {
      backgroundColor: "var(--ilm-verdigris-soft)",
      color: "var(--ilm-verdigris-text)",
      borderColor: "var(--ilm-verdigris)",
    },
    vellum: {
      backgroundColor: "var(--ilm-bg-surface)",
      color: "var(--ilm-ink-secondary)",
      borderColor: "var(--ilm-border-strong)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`ilm-mono inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Solemn burnished gold-leaf folio indexing loader.
 */
export function IlmLoader({ label }: { label?: string }) {
  return (
    <div className="min-w-0 space-y-1.5" role="status" aria-live="polite">
      {label ? (
        <div className="ilm-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ilm-ink-muted)] uppercase">
          {label}
        </div>
      ) : null}
      <div className="ilm-recess relative h-2 w-full overflow-hidden rounded-[2px] border border-[var(--ilm-border-strong)]">
        <div
          style={{ backgroundColor: "var(--ilm-lapis)" }}
          className="ilm-gild-sweep absolute inset-y-0 left-0 w-2/5"
        />
      </div>
    </div>
  );
}

/**
 * Rubricated manuscript chapter tabs with lapis active bar.
 */
export function IlmTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: ReadonlyArray<{ id: T; label: string; badge?: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--ilm-bg-surface)",
        borderColor: "var(--ilm-border-strong)",
      }}
      className="flex flex-wrap gap-1 rounded-[2px] border p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--ilm-bg-elevated)" : "transparent",
              color: active ? "var(--ilm-lapis-text)" : "var(--ilm-ink-secondary)",
              borderBottomColor: active ? "var(--ilm-lapis)" : "transparent",
            }}
            className="ilm-transition inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[2px] border-b-2 px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ilm-lapis)]"
          >
            <span>{item.label}</span>
            {item.badge ? (
              <span className="ilm-mono text-[10px] text-[var(--ilm-vermilion-text)]">
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Recessed lectern scriptorium toggle switch.
 */
export function IlmSwitch({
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
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[var(--ilm-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--ilm-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ilm-lapis)" : "var(--ilm-bg-recess)",
          borderColor: checked ? "var(--ilm-lapis)" : "var(--ilm-border-strong)",
        }}
        className="ilm-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[2px] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ilm-lapis)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--ilm-on-lapis)" : "var(--ilm-ink)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="ilm-transition block h-4 w-4 rounded-[1px]"
        />
      </button>
    </div>
  );
}

/**
 * Interactive Illuminated Codex Primitives Lab.
 */
export function CathedralIlluminatedPrimitivesDemo({
  locale = "zh",
}: {
  locale?: IlluminatedLocale;
}) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"palette" | "controls" | "plates">("palette");
  const [showRuling, setShowRuling] = React.useState(true);
  const [showGoldFillet, setShowGoldFillet] = React.useState(true);
  const [isIndexing, setIsIndexing] = React.useState(false);
  const [shelfInput, setShelfInput] = React.useState("MS. 1348 · FOL. 14r");
  const [selectedGloss, setSelectedGloss] = React.useState("1");

  const shelfError =
    shelfInput.trim().length > 0 && !/^MS\./i.test(shelfInput.trim())
      ? isZh
        ? "卷号必须以 MS. 开头（例如 MS. 1348 · FOL. 14r）"
        : "Shelfmark must begin with MS. (e.g. MS. 1348 · FOL. 14r)"
      : undefined;

  const pigmentSwatches = [
    {
      name: isZh ? "陈年羊皮纸" : "Aged Parchment",
      token: "--ilm-bg",
      bg: "var(--ilm-bg)",
      fg: "var(--ilm-ink)",
      ratio: "15.70:1",
    },
    {
      name: isZh ? "青金石群青" : "Lapis Ultramarine",
      token: "--ilm-lapis",
      bg: "var(--ilm-lapis)",
      fg: "var(--ilm-on-lapis)",
      ratio: "9.85:1 / 9.21:1",
    },
    {
      name: isZh ? "朱砂首字红" : "Vermilion Rubric",
      token: "--ilm-vermilion",
      bg: "var(--ilm-vermilion)",
      fg: "var(--ilm-on-vermilion)",
      ratio: "6.89:1 / 7.32:1",
    },
    {
      name: isZh ? "鎏金赭石印" : "Burnished Ochre",
      token: "--ilm-ochre",
      bg: "var(--ilm-ochre)",
      fg: "var(--ilm-on-ochre)",
      ratio: "6.52:1 / 9.98:1",
    },
    {
      name: isZh ? "修道院铜绿" : "Cloister Verdigris",
      token: "--ilm-verdigris",
      bg: "var(--ilm-verdigris)",
      fg: "var(--ilm-on-verdigris)",
      ratio: "7.31:1 / 10.18:1",
    },
    {
      name: isZh ? "铁胆抄本墨" : "Iron-Gall Ink",
      token: "--ilm-ink",
      bg: "var(--ilm-ink)",
      fg: "var(--ilm-on-ink)",
      ratio: "16.68:1 / 15.59:1",
    },
  ];

  return (
    <div
      className={`ilm-root min-h-full w-full overflow-x-hidden ${showRuling ? "ilm-vellum-ruling" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="ilm-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <IlmCathedralSeal className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
                ¶ AASC · MS. 1348 · PRIMITIVES SPECIMEN
              </div>
              <h1 className="ilm-display text-xl font-bold text-[var(--ilm-ink)] sm:text-2xl">
                {isZh ? "哥特泥金抄本原语实验室" : "Cathedral Illuminated Primitives Lab"}
              </h1>
            </div>
          </div>

          <IlmTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "palette", label: isZh ? "矿物颜料与首字" : "Pigments & Caps", badge: "01" },
              { id: "controls", label: isZh ? "七态抄经控件" : "7-State Controls", badge: "02" },
              { id: "plates", label: isZh ? "哥特边饰微缩图" : "Gothic Plates", badge: "03" },
            ]}
          />
        </header>

        {activeTab === "palette" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <IlmFolioFrame
              className="lg:col-span-7"
              shelfmark="PIGMENT CANON · WCAG 2.1 AA"
              rubric="¶ MINERAL SWATCHES"
              title={isZh ? "中世纪矿物颜料与双极性对比度" : "Mineral Pigments & Polarity Ladder"}
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pigmentSwatches.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      backgroundColor: sw.bg,
                      color: sw.fg,
                      borderColor: "var(--ilm-border-strong)",
                    }}
                    className="rounded-[2px] border p-3.5"
                  >
                    <div className="ilm-mono text-[10px] font-semibold tracking-[0.1em] uppercase opacity-90">
                      {sw.token}
                    </div>
                    <div className="ilm-display mt-1 text-base font-bold">{sw.name}</div>
                    <div className="ilm-mono mt-2 text-[10px] font-semibold">AA · {sw.ratio}</div>
                  </div>
                ))}
              </div>

              <IlmRubricDivider
                className="my-5"
                label={isZh ? "历史纹饰首字下沉" : "HISTORIATED CAPS"}
              />

              <div className="flex flex-wrap items-center gap-4">
                <IlmDropCap letter="I" tone="lapis" size="lg" />
                <IlmDropCap letter="R" tone="vermilion" size="lg" />
                <IlmDropCap letter="A" tone="ochre" size="lg" />
                <IlmDropCap letter="V" tone="verdigris" size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="ilm-serif text-base leading-relaxed text-[var(--ilm-ink-secondary)]">
                    {isZh
                      ? "每个历史纹饰首字皆以鎏金双线（--ilm-gold-fillet）围合四角四叶纹，并严守青金石、朱砂、鎏金赭石与铜绿的四重语义分工。"
                      : "Each historiated drop-cap pairs burnished ochre-gold border fillets with corner quatrefoils across lapis, vermilion, ochre, and verdigris registers."}
                  </div>
                </div>
              </div>
            </IlmFolioFrame>

            <IlmFolioFrame
              className="lg:col-span-5"
              tone="gloss"
              shelfmark="GLOSSA ORDINARIA · MARGINALIA"
              rubric="¶ SCHOLARLY GLOSS"
              title={isZh ? "互动学者边注批语" : "Interactive Marginalia Glosses"}
            >
              <div className="space-y-3">
                {[
                  {
                    index: "01",
                    folio: "FOL. 14r",
                    author: isZh ? "修士安瑟伦 · 1349" : "Fr. Anselm · 1349",
                    note: isZh
                      ? "青金石经七次温蜜水淘洗方可用于大教堂主首字，暗夜烛光下须提亮至柔和群青以保读目不倦。"
                      : "Afghan lapis undergoes seven beeswax washings before laying beside gold leaf; in nocturnal reading, it lifts softly for eye comfort.",
                  },
                  {
                    index: "02",
                    folio: "FOL. 14v",
                    author: isZh ? "修女希尔德 · 1362" : "Sr. Hildegard · 1362",
                    note: isZh
                      ? "朱砂红仅作章节起首、段落符号（¶）与勘误标示，切忌喧宾夺主覆盖整页正文。"
                      : "Vermilion rubrication marks incipits, pilcrows (¶), and errata alone—never flooding whole blocks of body prose.",
                  },
                ].map((g) => (
                  <IlmMarginaliaNote
                    key={g.index}
                    index={g.index}
                    folio={g.folio}
                    author={g.author}
                    note={g.note}
                    active={selectedGloss === g.index}
                    onSelect={() => setSelectedGloss(g.index)}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <IlmBadge tone="lapis">LAPIS · 9.85:1</IlmBadge>
                <IlmBadge tone="vermilion">RUBRIC · 6.89:1</IlmBadge>
                <IlmBadge tone="ochre">GOLD SEAL · 6.52:1</IlmBadge>
                <IlmBadge tone="verdigris">VERDIGRIS · 7.31:1</IlmBadge>
              </div>
            </IlmFolioFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <IlmFolioFrame
              className="lg:col-span-7"
              shelfmark="INTERACTION CONTRACT · 7 STATES"
              rubric="¶ RUBRIC CONTROLS"
              title={isZh ? "按钮变体、实时校验与索引加载" : "Buttons, Live Validation & Loader"}
            >
              <div className="flex flex-wrap gap-2.5">
                <IlmButton variant="lapis">{isZh ? "青金石主操作" : "Lapis Primary"}</IlmButton>
                <IlmButton variant="vermilion">{isZh ? "朱砂批注" : "Vermilion Rubric"}</IlmButton>
                <IlmButton variant="ochre">{isZh ? "鎏金钤印" : "Gilded Seal"}</IlmButton>
                <IlmButton variant="verdigris">{isZh ? "铜绿核验" : "Verdigris Verify"}</IlmButton>
                <IlmButton variant="vellum">{isZh ? "羊皮纸次级" : "Vellum Ghost"}</IlmButton>
                <IlmButton
                  variant="lapis"
                  loading={isIndexing}
                  onClick={() => setIsIndexing((v) => !v)}
                >
                  {isIndexing
                    ? isZh
                      ? "对勘卷宗中…"
                      : "Collating…"
                    : isZh
                      ? "切换加载态"
                      : "Toggle Loading"}
                </IlmButton>
                <IlmButton variant="ink" disabled>
                  {isZh ? "封存禁用态" : "Sealed Disabled"}
                </IlmButton>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <IlmInput
                  label={
                    isZh
                      ? "抄本卷号校验（清空前缀触发报错）"
                      : "Codex Shelfmark (Remove MS. to test error)"
                  }
                  prefix="AASC"
                  value={shelfInput}
                  onChange={(e) => setShelfInput(e.target.value)}
                  error={shelfError}
                  hint={
                    isZh
                      ? "标准馆藏编号格式：MS. 1348 · FOL. 14r"
                      : "Canonical shelfmark: MS. 1348 · FOL. 14r"
                  }
                />
                <div className="flex flex-col justify-end">
                  <IlmLoader
                    label={
                      isZh ? "书帖金箔对勘进度 · 2000ms 缓展" : "QUIRE COLLATION SWEEP · 2000MS"
                    }
                  />
                </div>
              </div>
            </IlmFolioFrame>

            <IlmFolioFrame
              className="lg:col-span-5"
              tone="surface"
              shelfmark="LECTERN PREFERENCES"
              rubric="¶ RULING & FILLET"
              title={isZh ? "羊皮纸格线与鎏金边饰开关" : "Vellum Ruling & Gold Fillet Toggles"}
            >
              <div className="space-y-4">
                <IlmSwitch
                  checked={showRuling}
                  onChange={setShowRuling}
                  label={isZh ? "显示朱砂裁切标线网格" : "Show Red-Lead Plummet Grid"}
                  description={
                    isZh
                      ? "在羊皮纸或烛光暗夜背景叠加 44×36px 极淡抄经行格。"
                      : "Overlays subtle 44×36px scriptorium ruling lines across the canvas."
                  }
                />
                <IlmSwitch
                  checked={showGoldFillet}
                  onChange={setShowGoldFillet}
                  label={isZh ? "启用微缩图鎏金双花边" : "Enable Burnished Gold Fillets"}
                  description={
                    isZh
                      ? "在纯 SVG 哥特微缩插图外框显示鎏金赭石边饰与四角纹章。"
                      : "Frames Gothic miniature plates with ochre-gold double borders and corner medallions."
                  }
                />
              </div>
            </IlmFolioFrame>
          </div>
        )}

        {activeTab === "plates" && (
          <IlmFolioFrame
            shelfmark="GOTHIC BORDER ILLUMINATIONS · 1.45PX QUILL"
            rubric="¶ 6 CLEAN-ROOM SVG MINIATURES"
            title={
              isZh
                ? "纯 SVG 哥特泥金插图与 1.45px 鹅毛笔图标"
                : "Pure-SVG Gothic Plates & 1.45px Icons"
            }
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "rose-window",
                    zh: "大教堂玫瑰花窗",
                    en: "Cathedral Rose Window",
                    tag: "FOL. I",
                  },
                  {
                    id: "scriptorium-lectern",
                    zh: "抄经室橡木讲台",
                    en: "Scriptorium Lectern",
                    tag: "FOL. II",
                  },
                  {
                    id: "celestial-astrolabe",
                    zh: "天体星盘泥金图",
                    en: "Celestial Astrolabe",
                    tag: "FOL. III",
                  },
                  {
                    id: "acanthus-vine",
                    zh: "茛苕藤蔓边饰",
                    en: "Acanthus Vine Border",
                    tag: "FOL. IV",
                  },
                  {
                    id: "cathedral-nave",
                    zh: "尖拱中殿立面",
                    en: "Gothic Nave Arcade",
                    tag: "FOL. V",
                  },
                  {
                    id: "heraldic-bestiary",
                    zh: "徽章瑞兽盾饰",
                    en: "Heraldic Bestiary",
                    tag: "FOL. VI",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderColor: "var(--ilm-border)",
                    backgroundColor: "var(--ilm-bg-surface)",
                  }}
                  className="rounded-[2px] border p-3"
                >
                  <IlmMiniaturePlate
                    plate={item.id}
                    showGoldFillet={showGoldFillet}
                    showRuling={showRuling}
                    className="h-36 w-full"
                  />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="ilm-display text-sm font-bold text-[var(--ilm-ink)]">
                        {isZh ? item.zh : item.en}
                      </div>
                      <div className="ilm-serif text-xs text-[var(--ilm-ink-muted)] italic">
                        {item.en}
                      </div>
                    </div>
                    <IlmBadge tone="ochre">{item.tag}</IlmBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--ilm-border)] pt-5 sm:grid-cols-4">
              {[
                { icon: Feather, name: "QUILL" },
                { icon: ScrollText, name: "FOLIO" },
                { icon: BookOpen, name: "CODEX" },
                { icon: BookMarked, name: "RUBRIC" },
                { icon: Crown, name: "GILDING" },
                { icon: Compass, name: "ASTROLABE" },
                { icon: Flame, name: "CANDLELIGHT" },
                { icon: Sparkles, name: "LAPIS LEAF" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    borderColor: "var(--ilm-border)",
                    backgroundColor: "var(--ilm-bg-surface)",
                  }}
                  className="flex items-center gap-2 rounded-[2px] border p-2.5"
                >
                  <IlmIcon icon={it.icon} size="md" />
                  <span className="ilm-mono text-[10px] font-semibold text-[var(--ilm-ink-secondary)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </IlmFolioFrame>
        )}
      </div>
    </div>
  );
}

export default CathedralIlluminatedPrimitivesDemo;
