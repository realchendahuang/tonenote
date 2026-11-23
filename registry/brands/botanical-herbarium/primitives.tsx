import {
  Archive,
  BookOpen,
  Compass,
  Feather,
  Flower2,
  Leaf,
  Microscope,
  Sprout,
} from "lucide-react";
import * as React from "react";

type HerbariumLocale = "zh" | "en";

export type HrbPlateId =
  | "fern-frond"
  | "ginkgo-biloba"
  | "rosehip-sprig"
  | "oak-acorn"
  | "maidenhair-fern"
  | "botanical-seed-pod";

export type HrbFolioTone = "elevated" | "surface" | "moss";
export type HrbIconSize = "xs" | "sm" | "md" | "lg";

const HRB_ICON_SPEC: Record<HrbIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.5 },
  sm: { px: 16, stroke: 1.4 },
  md: { px: 18, stroke: 1.4 },
  lg: { px: 22, stroke: 1.35 },
};

/**
 * Clean-room Alderney Royal Herbarium Archive (ARH-1784) botanical crest.
 */
export function HrbCrestMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="var(--hrb-bg-elevated)"
        stroke="var(--hrb-border-strong)"
        strokeWidth="1.3"
      />
      <rect
        x="4"
        y="4"
        width="32"
        height="32"
        fill="var(--hrb-bg-moss)"
        stroke="var(--hrb-border)"
        strokeWidth="0.9"
      />
      <path
        d="M20 32 C20 24, 20 16, 20 8"
        stroke="var(--hrb-moss)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20 24 C14 23, 10 19, 9 15 C14 15, 18 18, 20 22"
        fill="var(--hrb-moss)"
        fillOpacity="0.28"
        stroke="var(--hrb-moss)"
        strokeWidth="1.15"
      />
      <path
        d="M20 21 C26 20, 30 16, 31 12 C26 12, 22 15, 20 19"
        fill="var(--hrb-moss)"
        fillOpacity="0.28"
        stroke="var(--hrb-moss)"
        strokeWidth="1.15"
      />
      <circle cx="20" cy="11" r="2.2" fill="var(--hrb-rosehip)" />
    </svg>
  );
}

/**
 * Fine 1.4px copperplate engraving icon wrapper over lucide-react.
 */
export function HrbIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HrbIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = HRB_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Archival museum accession stamp with oval double-rule border.
 */
export function HrbAccessionStamp({
  code = "ARH-1784",
  serial = "NO. 042",
  tone = "moss",
  className = "",
}: {
  code?: string;
  serial?: string;
  tone?: "moss" | "rosehip" | "ochre" | "woad";
  className?: string;
}) {
  const strokeVar =
    tone === "rosehip"
      ? "var(--hrb-rosehip-text)"
      : tone === "ochre"
        ? "var(--hrb-ochre-text)"
        : tone === "woad"
          ? "var(--hrb-woad-text)"
          : "var(--hrb-moss-text)";

  return (
    <div
      style={{
        borderColor: strokeVar,
        color: strokeVar,
        backgroundColor: "var(--hrb-bg-elevated)",
      }}
      className={`inline-flex flex-col items-center rounded-[2px] border border-dashed px-3 py-1.5 text-center ${className}`}
    >
      <span className="hrb-mono text-[9px] font-semibold tracking-[0.16em] uppercase">{code}</span>
      <span className="hrb-mono text-[10px] font-bold tracking-[0.12em]">{serial}</span>
    </div>
  );
}

/**
 * Alternating iron-gall ink and cotton-vellum centimeter specimen scale bar.
 */
export function HrbScaleBar({
  label = "SCALE 1:1",
  unit = "cm",
  className = "",
}: {
  label?: string;
  unit?: "cm" | "mm";
  className?: string;
}) {
  const marks = unit === "cm" ? ["0", "1", "2", "3", "5 cm"] : ["0", "10", "20", "30", "50 mm"];
  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      <div className="hrb-mono flex items-center justify-between text-[10px] font-semibold tracking-[0.08em] text-[var(--hrb-ink-muted)]">
        <span>{label}</span>
        <span>{unit === "cm" ? "METRIC · KEW FOLIO" : "MILLIMETER · LOUPE"}</span>
      </div>
      <div className="flex h-2 w-full overflow-hidden border border-[var(--hrb-border-strong)]">
        <span className="flex-1 bg-[var(--hrb-ink)]" />
        <span className="flex-1 bg-[var(--hrb-bg-elevated)]" />
        <span className="flex-1 bg-[var(--hrb-ink)]" />
        <span className="flex-1 bg-[var(--hrb-bg-elevated)]" />
        <span className="flex-1 bg-[var(--hrb-ink)]" />
      </div>
      <div className="hrb-mono flex items-center justify-between text-[9.5px] text-[var(--hrb-ink-muted)]">
        {marks.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Six clean-room pure-SVG 18th-century pressed botanical copperplate specimen plates.
 */
export function HrbSpecimenPlate({
  plate = "fern-frond",
  showLinenStrips = true,
  showHatching = true,
  magnification = 1,
  className = "h-52 w-full",
}: {
  plate?: HrbPlateId;
  showLinenStrips?: boolean;
  showHatching?: boolean;
  magnification?: number;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--hrb-bg)",
        borderColor: "var(--hrb-border-strong)",
      }}
      className={`relative overflow-hidden rounded-[2px] border ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Botanical herbarium specimen plate: ${plate}`}
      >
        {/* Double-ruled folio inner border */}
        <rect
          x="8"
          y="8"
          width="304"
          height="204"
          stroke="var(--hrb-border)"
          strokeWidth="1"
          fill="var(--hrb-bg-elevated)"
          fillOpacity="0.58"
        />
        <rect
          x="13"
          y="13"
          width="294"
          height="194"
          stroke="var(--hrb-border)"
          strokeWidth="0.7"
          strokeDasharray="3 2"
        />

        {/* Delicate copperplate plate corners */}
        <path d="M18 24 L18 18 L24 18" stroke="var(--hrb-border-strong)" strokeWidth="1" />
        <path d="M296 18 L302 18 L302 24" stroke="var(--hrb-border-strong)" strokeWidth="1" />
        <path d="M18 196 L18 202 L24 202" stroke="var(--hrb-border-strong)" strokeWidth="1" />
        <path d="M296 202 L302 202 L302 196" stroke="var(--hrb-border-strong)" strokeWidth="1" />

        <g
          transform={`translate(160 110) scale(${magnification}) translate(-160 -110)`}
          style={{ transition: "transform var(--hrb-dur-folio) var(--hrb-ease-press)" }}
        >
          {plate === "fern-frond" && (
            <g>
              <ellipse cx="160" cy="112" rx="78" ry="62" fill="var(--hrb-bg-moss)" opacity="0.7" />
              {/* Main rachis stem */}
              <path
                d="M154 192 C152 146, 158 94, 174 30"
                stroke="var(--hrb-moss)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Paired fern pinnae */}
              {[
                { y: 168, x: 154, w: 54 },
                { y: 146, x: 156, w: 62 },
                { y: 124, x: 159, w: 58 },
                { y: 102, x: 162, w: 48 },
                { y: 80, x: 166, w: 36 },
                { y: 58, x: 170, w: 24 },
              ].map((pin) => (
                <g key={pin.y}>
                  <path
                    d={`M${pin.x} ${pin.y} C${pin.x - pin.w * 0.45} ${pin.y - 3}, ${pin.x - pin.w * 0.8} ${pin.y - 9}, ${pin.x - pin.w} ${pin.y - 14} C${pin.x - pin.w * 0.72} ${pin.y - 17}, ${pin.x - pin.w * 0.35} ${pin.y - 11}, ${pin.x} ${pin.y - 6}`}
                    fill="var(--hrb-moss)"
                    fillOpacity="0.22"
                    stroke="var(--hrb-moss)"
                    strokeWidth="1.2"
                  />
                  <path
                    d={`M${pin.x} ${pin.y - 2} C${pin.x + pin.w * 0.45} ${pin.y - 7}, ${pin.x + pin.w * 0.8} ${pin.y - 14}, ${pin.x + pin.w} ${pin.y - 20} C${pin.x + pin.w * 0.7} ${pin.y - 21}, ${pin.x + pin.w * 0.35} ${pin.y - 14}, ${pin.x + 1} ${pin.y - 8}`}
                    fill="var(--hrb-moss)"
                    fillOpacity="0.24"
                    stroke="var(--hrb-moss)"
                    strokeWidth="1.2"
                  />
                  {showHatching && (
                    <>
                      <line
                        x1={pin.x - 4}
                        y1={pin.y - 4}
                        x2={pin.x - pin.w * 0.78}
                        y2={pin.y - 12}
                        stroke="var(--hrb-ink)"
                        strokeWidth="0.65"
                        opacity="0.55"
                      />
                      <line
                        x1={pin.x + 4}
                        y1={pin.y - 6}
                        x2={pin.x + pin.w * 0.78}
                        y2={pin.y - 17}
                        stroke="var(--hrb-ink)"
                        strokeWidth="0.65"
                        opacity="0.55"
                      />
                    </>
                  )}
                </g>
              ))}
              {/* Spore sori dots */}
              <circle cx="128" cy="138" r="1.4" fill="var(--hrb-ochre)" />
              <circle cx="136" cy="141" r="1.4" fill="var(--hrb-ochre)" />
              <circle cx="188" cy="132" r="1.4" fill="var(--hrb-ochre)" />
              <circle cx="196" cy="129" r="1.4" fill="var(--hrb-ochre)" />
            </g>
          )}

          {plate === "ginkgo-biloba" && (
            <g>
              <ellipse
                cx="160"
                cy="108"
                rx="82"
                ry="64"
                fill="var(--hrb-ochre)"
                fillOpacity="0.09"
              />
              {/* Woody spur branch */}
              <path
                d="M124 190 C138 158, 152 142, 162 126"
                stroke="var(--hrb-ochre)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M148 152 C172 140, 194 128, 214 114"
                stroke="var(--hrb-ochre)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Primary bilobed fan leaf */}
              <path
                d="M162 126 C132 108, 108 82, 114 54 C128 46, 146 46, 158 56 C160 66, 162 66, 166 54 C180 42, 202 44, 212 58 C214 84, 190 108, 162 126 Z"
                fill="var(--hrb-ochre)"
                fillOpacity="0.22"
                stroke="var(--hrb-ink)"
                strokeWidth="1.35"
              />
              {/* Secondary smaller fan leaf */}
              <path
                d="M214 114 C202 98, 202 78, 214 66 C228 66, 240 72, 244 82 C244 96, 232 108, 214 114 Z"
                fill="var(--hrb-moss)"
                fillOpacity="0.24"
                stroke="var(--hrb-moss)"
                strokeWidth="1.2"
              />
              {showHatching && (
                <g stroke="var(--hrb-ochre-text)" strokeWidth="0.65" opacity="0.62">
                  <line x1="162" y1="124" x2="124" y2="62" />
                  <line x1="162" y1="124" x2="138" y2="54" />
                  <line x1="162" y1="124" x2="152" y2="56" />
                  <line x1="162" y1="124" x2="174" y2="52" />
                  <line x1="162" y1="124" x2="190" y2="54" />
                  <line x1="162" y1="124" x2="202" y2="64" />
                </g>
              )}
            </g>
          )}

          {plate === "rosehip-sprig" && (
            <g>
              <ellipse
                cx="162"
                cy="112"
                rx="84"
                ry="62"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.08"
              />
              {/* Curved briar stem */}
              <path
                d="M92 184 C126 154, 162 122, 224 62"
                stroke="var(--hrb-ink)"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              {/* Compound rose leaves */}
              <path
                d="M142 142 C118 134, 102 118, 96 102 C116 102, 134 118, 142 142 Z"
                fill="var(--hrb-moss)"
                fillOpacity="0.28"
                stroke="var(--hrb-moss)"
                strokeWidth="1.2"
              />
              <path
                d="M168 118 C178 136, 198 148, 218 146 C214 128, 194 114, 168 118 Z"
                fill="var(--hrb-moss)"
                fillOpacity="0.24"
                stroke="var(--hrb-moss)"
                strokeWidth="1.2"
              />
              <path
                d="M188 98 C166 86, 154 70, 152 52 C172 56, 184 74, 188 98 Z"
                fill="var(--hrb-moss)"
                fillOpacity="0.26"
                stroke="var(--hrb-moss)"
                strokeWidth="1.2"
              />
              {/* Dried scarlet rosehips */}
              <ellipse
                cx="224"
                cy="62"
                rx="13"
                ry="9"
                transform="rotate(-32 224 62)"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.82"
                stroke="var(--hrb-ink)"
                strokeWidth="1.2"
              />
              <ellipse
                cx="198"
                cy="74"
                rx="10"
                ry="7"
                transform="rotate(-48 198 74)"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.72"
                stroke="var(--hrb-ink)"
                strokeWidth="1.1"
              />
              <ellipse
                cx="132"
                cy="154"
                rx="9"
                ry="6.5"
                transform="rotate(24 132 154)"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.76"
                stroke="var(--hrb-ink)"
                strokeWidth="1.1"
              />
              {showHatching && (
                <g stroke="var(--hrb-ink)" strokeWidth="0.65" opacity="0.55">
                  <line x1="140" y1="138" x2="104" y2="108" />
                  <line x1="170" y1="120" x2="210" y2="142" />
                  <line x1="186" y1="95" x2="156" y2="58" />
                </g>
              )}
            </g>
          )}

          {plate === "oak-acorn" && (
            <g>
              <ellipse cx="160" cy="112" rx="80" ry="62" fill="var(--hrb-bg-moss)" opacity="0.65" />
              <path
                d="M110 184 C134 150, 152 126, 174 92"
                stroke="var(--hrb-ochre)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Lobed Quercus oak leaf */}
              <path
                d="M150 130 C124 128, 108 112, 118 98 C104 86, 112 68, 130 70 C130 50, 150 40, 166 52 C182 40, 200 54, 194 72 C210 76, 210 96, 192 104 C200 118, 184 134, 162 128 Z"
                fill="var(--hrb-moss)"
                fillOpacity="0.24"
                stroke="var(--hrb-moss)"
                strokeWidth="1.35"
              />
              {/* Pair of acorns */}
              <g transform="translate(206 132) rotate(18)">
                <ellipse
                  cx="0"
                  cy="14"
                  rx="11"
                  ry="15"
                  fill="var(--hrb-ochre)"
                  fillOpacity="0.34"
                  stroke="var(--hrb-ink)"
                  strokeWidth="1.2"
                />
                <path
                  d="M-12 5 C-12 -6, 12 -6, 12 5 Z"
                  fill="var(--hrb-ochre)"
                  stroke="var(--hrb-ink)"
                  strokeWidth="1.2"
                />
              </g>
              {showHatching && (
                <g stroke="var(--hrb-ink)" strokeWidth="0.7" opacity="0.55">
                  <line x1="156" y1="126" x2="162" y2="52" />
                  <line x1="158" y1="104" x2="124" y2="96" />
                  <line x1="160" y1="84" x2="192" y2="82" />
                </g>
              )}
            </g>
          )}

          {plate === "maidenhair-fern" && (
            <g>
              <ellipse
                cx="160"
                cy="112"
                rx="82"
                ry="62"
                fill="var(--hrb-woad)"
                fillOpacity="0.08"
              />
              {/* Glossy hair-thin dark rachis branches */}
              <path
                d="M158 192 C156 150, 146 112, 114 70"
                stroke="var(--hrb-ink)"
                strokeWidth="1.35"
              />
              <path
                d="M156 146 C174 114, 198 86, 226 60"
                stroke="var(--hrb-ink)"
                strokeWidth="1.2"
              />
              <path
                d="M152 120 C162 92, 166 66, 168 42"
                stroke="var(--hrb-ink)"
                strokeWidth="1.1"
              />
              {[
                { cx: 112, cy: 66 },
                { cx: 128, cy: 84 },
                { cx: 140, cy: 104 },
                { cx: 168, cy: 44 },
                { cx: 164, cy: 70 },
                { cx: 192, cy: 90 },
                { cx: 212, cy: 72 },
                { cx: 228, cy: 56 },
              ].map((leaf) => (
                <path
                  key={`${leaf.cx}-${leaf.cy}`}
                  d={`M${leaf.cx} ${leaf.cy + 10} C${leaf.cx - 12} ${leaf.cy + 2}, ${leaf.cx - 10} ${leaf.cy - 10}, ${leaf.cx} ${leaf.cy - 10} C${leaf.cx + 10} ${leaf.cy - 10}, ${leaf.cx + 12} ${leaf.cy + 2}, ${leaf.cx} ${leaf.cy + 10} Z`}
                  fill="var(--hrb-moss)"
                  fillOpacity="0.28"
                  stroke="var(--hrb-moss)"
                  strokeWidth="1.1"
                />
              ))}
            </g>
          )}

          {plate === "botanical-seed-pod" && (
            <g>
              <ellipse
                cx="160"
                cy="112"
                rx="82"
                ry="62"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.07"
              />
              <path
                d="M126 190 C142 152, 162 114, 186 58"
                stroke="var(--hrb-ink)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Translucent Lunaria honesty seed pods */}
              <ellipse
                cx="148"
                cy="96"
                rx="24"
                ry="30"
                transform="rotate(-16 148 96)"
                fill="var(--hrb-bg-elevated)"
                fillOpacity="0.88"
                stroke="var(--hrb-ochre)"
                strokeWidth="1.4"
              />
              <ellipse
                cx="196"
                cy="82"
                rx="21"
                ry="26"
                transform="rotate(14 196 82)"
                fill="var(--hrb-woad)"
                fillOpacity="0.14"
                stroke="var(--hrb-woad)"
                strokeWidth="1.35"
              />
              <ellipse
                cx="188"
                cy="138"
                rx="18"
                ry="22"
                transform="rotate(24 188 138)"
                fill="var(--hrb-rosehip)"
                fillOpacity="0.14"
                stroke="var(--hrb-rosehip)"
                strokeWidth="1.3"
              />
              {showHatching && (
                <g fill="var(--hrb-ochre-text)" opacity="0.65">
                  <circle cx="144" cy="88" r="3" />
                  <circle cx="154" cy="102" r="3" />
                  <circle cx="194" cy="76" r="2.8" />
                  <circle cx="200" cy="90" r="2.8" />
                </g>
              )}
            </g>
          )}
        </g>

        {/* Optional Archival Gummed Linen Mounting Strips */}
        {showLinenStrips && (
          <g>
            <rect
              x="136"
              y="168"
              width="36"
              height="8"
              transform="rotate(-6 154 172)"
              fill="var(--hrb-linen-tape)"
              stroke="var(--hrb-border-strong)"
              strokeWidth="0.85"
            />
            <rect
              x="146"
              y="116"
              width="30"
              height="7"
              transform="rotate(7 161 119)"
              fill="var(--hrb-linen-tape)"
              stroke="var(--hrb-border-strong)"
              strokeWidth="0.85"
            />
          </g>
        )}

        {/* Small engraved plate numeral */}
        <text
          x="292"
          y="31"
          textAnchor="end"
          fill="var(--hrb-ink-muted)"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="var(--hrb-font-mono)"
        >
          FIG. {plate.slice(0, 4).toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

/**
 * Signature double-ruled museum accession folio container.
 */
export function HrbFolioFrame({
  accession,
  family,
  title,
  binomial,
  tone = "elevated",
  scaleTicks = false,
  children,
  className = "",
}: {
  accession: string;
  family?: string;
  title?: string;
  binomial?: string;
  tone?: HrbFolioTone;
  scaleTicks?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const headerBg =
    tone === "moss"
      ? "var(--hrb-bg-moss)"
      : tone === "surface"
        ? "var(--hrb-bg-surface)"
        : "var(--hrb-bg-elevated)";

  return (
    <section className={`hrb-folio min-w-0 overflow-hidden ${className}`}>
      {scaleTicks && <div className="hrb-scale-ticks h-1.5 w-full opacity-75" />}
      <div
        style={{
          backgroundColor: headerBg,
          borderBottomColor: "var(--hrb-border)",
        }}
        className="border-b px-4 py-3 sm:px-5"
      >
        <div className="hrb-mono flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.12em] uppercase">
          <span className="text-[var(--hrb-moss-text)]">{accession}</span>
          {family && <span className="text-[var(--hrb-ink-muted)]">{family}</span>}
        </div>
        {title && (
          <h3 className="hrb-serif mt-1 text-xl leading-[1.2] font-bold text-[var(--hrb-ink)]">
            {title}
          </h3>
        )}
        {binomial && (
          <p className="hrb-serif mt-0.5 text-sm text-[var(--hrb-rosehip-text)] italic">
            {binomial}
          </p>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

/**
 * Classic museum lower-right rectangular Latin binomial taxonomy label card.
 */
export function HrbTaxonomyCard({
  accession,
  family,
  commonName,
  binomial,
  collector,
  locality,
  date,
  className = "",
}: {
  accession: string;
  family: string;
  commonName: string;
  binomial: string;
  collector: string;
  locality: string;
  date: string;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--hrb-bg-elevated)",
        borderColor: "var(--hrb-border-strong)",
      }}
      className={`min-w-0 rounded-[2px] border p-3.5 ${className}`}
    >
      <div className="border border-[var(--hrb-border)] p-3">
        <div className="hrb-mono flex items-center justify-between gap-2 border-b border-[var(--hrb-border)] pb-1.5 text-[9.5px] font-semibold tracking-[0.12em] uppercase">
          <span className="text-[var(--hrb-moss-text)]">{family}</span>
          <span className="text-[var(--hrb-ink-muted)]">{accession}</span>
        </div>
        <div className="hrb-serif mt-2 text-lg leading-snug font-bold text-[var(--hrb-ink)]">
          {commonName}
        </div>
        <div className="hrb-serif text-base text-[var(--hrb-rosehip-text)] italic">{binomial}</div>
        <dl className="mt-2.5 space-y-1 border-t border-[var(--hrb-border)] pt-2 text-xs text-[var(--hrb-ink-secondary)]">
          <div className="flex justify-between gap-2">
            <dt className="hrb-mono text-[10px] text-[var(--hrb-ink-muted)] uppercase">LOC.</dt>
            <dd className="min-w-0 text-right">{locality}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="hrb-mono text-[10px] text-[var(--hrb-ink-muted)] uppercase">LEG.</dt>
            <dd className="min-w-0 text-right">{collector}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="hrb-mono text-[10px] text-[var(--hrb-ink-muted)] uppercase">DATE</dt>
            <dd className="hrb-mono text-right text-[11px] text-[var(--hrb-ink)]">{date}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export interface HrbButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "moss" | "ink" | "rosehip" | "woad" | "ochre" | "vellum";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Archival trimmed button with 6 botanical pigment variants and loading/disabled states.
 */
export function HrbButton({
  variant = "moss",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: HrbButtonProps) {
  const [hovered, setHovered] = React.useState(false);

  const palette: Record<
    "moss" | "ink" | "rosehip" | "woad" | "ochre" | "vellum",
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    moss: {
      bg: "var(--hrb-moss)",
      hoverBg: "var(--hrb-moss-hover)",
      fg: "var(--hrb-on-moss)",
      border: "var(--hrb-moss)",
    },
    ink: {
      bg: "var(--hrb-ink)",
      hoverBg: "var(--hrb-ink-secondary)",
      fg: "var(--hrb-on-ink)",
      border: "var(--hrb-ink)",
    },
    rosehip: {
      bg: "var(--hrb-rosehip)",
      hoverBg: "var(--hrb-rosehip-hover)",
      fg: "var(--hrb-on-rosehip)",
      border: "var(--hrb-rosehip)",
    },
    woad: {
      bg: "var(--hrb-woad)",
      hoverBg: "var(--hrb-woad-hover)",
      fg: "var(--hrb-on-woad)",
      border: "var(--hrb-woad)",
    },
    ochre: {
      bg: "var(--hrb-ochre)",
      hoverBg: "var(--hrb-ochre-hover)",
      fg: "var(--hrb-on-ochre)",
      border: "var(--hrb-ochre)",
    },
    vellum: {
      bg: "var(--hrb-bg-elevated)",
      hoverBg: "var(--hrb-bg-surface)",
      fg: "var(--hrb-ink)",
      border: "var(--hrb-border-strong)",
    },
  };

  const sizeClass =
    size === "sm"
      ? "min-h-9 px-3 py-1.5 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-11 px-5 py-2.5 text-sm gap-2"
        : "min-h-10 px-4 py-2 text-xs sm:text-sm gap-2";

  const p = palette[variant];
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--hrb-radius-control)",
      }}
      className={`hrb-transition inline-flex cursor-pointer items-center justify-center border font-medium tracking-[0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hrb-moss)] disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export interface HrbInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: string;
  hint?: string;
  error?: string;
}

/**
 * Archival ledger text input with optional mono prefix and accessible rosehip error alerts.
 */
export function HrbInput({
  label,
  prefix,
  hint,
  error,
  id,
  className = "",
  ...props
}: HrbInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold tracking-[0.04em] text-[var(--hrb-ink)]"
        >
          {label}
        </label>
      )}
      <div
        style={{
          backgroundColor: "var(--hrb-bg-elevated)",
          borderColor: error ? "var(--hrb-rosehip)" : "var(--hrb-border-strong)",
          borderRadius: "var(--hrb-radius-control)",
        }}
        className="hrb-transition flex min-h-10 items-center overflow-hidden border focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--hrb-moss)]"
      >
        {prefix && (
          <span
            style={{
              backgroundColor: "var(--hrb-bg-surface)",
              borderRightColor: "var(--hrb-border)",
            }}
            className="hrb-mono flex h-full shrink-0 items-center border-r px-2.5 py-2 text-[10.5px] font-semibold text-[var(--hrb-ink-muted)]"
          >
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="w-full min-w-0 bg-transparent px-3 py-2 text-sm text-[var(--hrb-ink)] placeholder:text-[var(--hrb-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45"
          {...props}
        />
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--hrb-rosehip-text)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--hrb-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * AA-calibrated archival specimen badge in 5 botanical pigment tones.
 */
export function HrbBadge({
  tone = "moss",
  children,
  className = "",
}: {
  tone?: "moss" | "rosehip" | "woad" | "ochre" | "vellum";
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<
    "moss" | "rosehip" | "woad" | "ochre" | "vellum",
    { bg: string; fg: string; border: string }
  > = {
    moss: {
      bg: "var(--hrb-moss-soft)",
      fg: "var(--hrb-moss-text)",
      border: "var(--hrb-moss)",
    },
    rosehip: {
      bg: "var(--hrb-rosehip-soft)",
      fg: "var(--hrb-rosehip-text)",
      border: "var(--hrb-rosehip)",
    },
    woad: {
      bg: "var(--hrb-woad-soft)",
      fg: "var(--hrb-woad-text)",
      border: "var(--hrb-woad)",
    },
    ochre: {
      bg: "var(--hrb-ochre-soft)",
      fg: "var(--hrb-ochre-text)",
      border: "var(--hrb-ochre)",
    },
    vellum: {
      bg: "var(--hrb-bg-surface)",
      fg: "var(--hrb-ink-secondary)",
      border: "var(--hrb-border-strong)",
    },
  };

  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--hrb-radius-control)",
      }}
      className={`hrb-mono inline-flex items-center border px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Calm herbarium catalog indexing progress sweep inside a recessed drawer slot.
 */
export function HrbLoader({
  label = "INDEXING SPECIMEN FOLIO...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{ borderColor: "var(--hrb-border)" }}
      className={`hrb-recess rounded-[2px] border p-3 ${className}`}
    >
      <div className="hrb-mono flex items-center justify-between text-[10px] font-semibold tracking-[0.1em] text-[var(--hrb-ink-muted)]">
        <span>{label}</span>
        <span>ARH-1784</span>
      </div>
      <div
        style={{ backgroundColor: "var(--hrb-border)" }}
        className="mt-2 h-1.5 w-full overflow-hidden rounded-[1px]"
      >
        <div
          style={{ backgroundColor: "var(--hrb-moss)" }}
          className="hrb-catalog-sweep h-full w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Folio section tabs with crisp 2px pressed-moss bottom underline.
 */
export function HrbTabs<T extends string>({
  items,
  value,
  onChange,
  className = "",
}: {
  items: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{
        backgroundColor: "var(--hrb-bg-surface)",
        borderColor: "var(--hrb-border-strong)",
      }}
      className={`inline-flex flex-wrap gap-1 rounded-[2px] border p-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={{
              backgroundColor: active ? "var(--hrb-bg-elevated)" : "transparent",
              color: active ? "var(--hrb-ink)" : "var(--hrb-ink-secondary)",
              borderBottomColor: active ? "var(--hrb-moss)" : "transparent",
            }}
            className="hrb-transition min-h-9 cursor-pointer border-b-2 px-3.5 py-1.5 text-xs font-semibold tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hrb-moss)]"
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Recessed specimen cabinet toggle switch.
 */
export function HrbSwitch({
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
        <div className="text-xs font-semibold text-[var(--hrb-ink)]">{label}</div>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--hrb-ink-muted)]">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--hrb-moss)" : "var(--hrb-bg-recess)",
          borderColor: checked ? "var(--hrb-moss)" : "var(--hrb-border-strong)",
        }}
        className="hrb-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[2px] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hrb-moss)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--hrb-on-moss)" : "var(--hrb-ink-secondary)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="hrb-transition block h-4 w-4 rounded-[1px]"
        />
      </button>
    </div>
  );
}

/**
 * Interactive Primitives Lab showcasing Botanical Herbarium tokens, taxonomy cards,
 * 7-state archival controls, 1.4px copperplate icons, and pure-SVG pressed plates.
 */
export function BotanicalHerbariumPrimitivesDemo({ locale = "zh" }: { locale?: HerbariumLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"palette" | "controls" | "plates">("palette");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [showError, setShowError] = React.useState(false);
  const [showGrain, setShowGrain] = React.useState(true);
  const [accessionInput, setAccessionInput] = React.useState("ARH-1784-042");

  const surfaceLadder = [
    {
      token: "--hrb-bg",
      zh: "棉质羊皮纸底 / 标本柜底",
      en: "Archival Vellum / Cabinet",
      bg: "var(--hrb-bg)",
    },
    {
      token: "--hrb-bg-surface",
      zh: "图版衬纸 / 雪松托盘",
      en: "Folio Backing / Tray",
      bg: "var(--hrb-bg-surface)",
    },
    {
      token: "--hrb-bg-elevated",
      zh: "装裱正页 / 提升抽屉",
      en: "Elevated Mounting Sheet",
      bg: "var(--hrb-bg-elevated)",
    },
    {
      token: "--hrb-bg-recess",
      zh: "压制凹槽 / 深井",
      en: "Recessed Drawer Well",
      bg: "var(--hrb-bg-recess)",
    },
    {
      token: "--hrb-bg-moss",
      zh: "苔藓浅洗 / 蕨类暗龛",
      en: "Botanical Moss Wash",
      bg: "var(--hrb-bg-moss)",
    },
  ];

  const pigments = [
    {
      name: isZh ? "压制苔藓绿" : "Pressed Moss",
      token: "--hrb-moss",
      bg: "var(--hrb-moss)",
      fg: "var(--hrb-on-moss)",
      ratio: "7.53:1 / 8.98:1",
    },
    {
      name: isZh ? "干玫瑰果赭红" : "Dried Rosehip",
      token: "--hrb-rosehip",
      bg: "var(--hrb-rosehip)",
      fg: "var(--hrb-on-rosehip)",
      ratio: "6.09:1 / 7.73:1",
    },
    {
      name: isZh ? "植物菘蓝水洗" : "Botanical Woad",
      token: "--hrb-woad",
      bg: "var(--hrb-woad)",
      fg: "var(--hrb-on-woad)",
      ratio: "8.35:1 / 8.98:1",
    },
    {
      name: isZh ? "蜡封琥珀赭" : "Archival Gum Ochre",
      token: "--hrb-ochre",
      bg: "var(--hrb-ochre)",
      fg: "var(--hrb-on-ochre)",
      ratio: "6.67:1 / 9.16:1",
    },
  ];

  return (
    <div
      className={`hrb-root min-h-full w-full overflow-x-hidden ${showGrain ? "hrb-vellum-grain" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="hrb-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <HrbCrestMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="hrb-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--hrb-moss-text)] uppercase">
                TN-BRAND-159 · BOTANICAL HERBARIUM PRIMITIVES
              </div>
              <h2 className="hrb-serif text-xl font-bold text-[var(--hrb-ink)] sm:text-2xl">
                {isZh ? "18 世纪植物标本馆原语实验室" : "18th-Century Herbarium Primitives Lab"}
              </h2>
            </div>
          </div>
          <HrbTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { value: "palette", label: isZh ? "纸面与植物色素" : "Vellum & Pigments" },
              { value: "controls", label: isZh ? "七态档案控件" : "7-State Controls" },
              { value: "plates", label: isZh ? "铜版图版与图标" : "Plates & Icons" },
            ]}
          />
        </header>

        {activeTab === "palette" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <HrbFolioFrame
              accession="SURFACE LADDER · DUAL POLARITY"
              family="VELLUM & CONSERVATORY"
              title={
                isZh ? "棉质羊皮纸与深色标本柜阶梯" : "Cotton Vellum & Dark Conservatory Tiers"
              }
              scaleTicks
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {surfaceLadder.map((tier) => (
                  <div
                    key={tier.token}
                    style={{
                      backgroundColor: tier.bg,
                      borderColor: "var(--hrb-border-strong)",
                    }}
                    className="rounded-[2px] border p-3.5"
                  >
                    <div className="hrb-mono text-[10px] font-semibold text-[var(--hrb-moss-text)]">
                      {tier.token}
                    </div>
                    <div className="hrb-serif mt-1 text-base font-bold text-[var(--hrb-ink)]">
                      {isZh ? tier.zh : tier.en}
                    </div>
                    <p className="mt-1 text-xs text-[var(--hrb-ink-muted)]">
                      {isZh
                        ? "铁胆铜版墨与铅笔注记全量 >= 5.37:1"
                        : "Iron-gall & pencil inks verified >= 5.37:1"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--hrb-border)] pt-5 sm:grid-cols-2">
                {pigments.map((pig) => (
                  <div
                    key={pig.token}
                    style={{
                      backgroundColor: pig.bg,
                      color: pig.fg,
                      borderColor: "var(--hrb-border-strong)",
                    }}
                    className="rounded-[2px] border p-3.5"
                  >
                    <div className="hrb-mono flex items-center justify-between text-[10px] font-semibold opacity-90">
                      <span>{pig.token}</span>
                      <span>WCAG {pig.ratio}</span>
                    </div>
                    <div className="hrb-serif mt-1 text-lg font-bold">{pig.name}</div>
                  </div>
                ))}
              </div>
            </HrbFolioFrame>

            <HrbFolioFrame
              accession="BINOMIAL SPECIMEN CARD"
              family="LINNAEAN TAXONOMY"
              title={isZh ? "拉丁双名法与标尺原语" : "Binomial Label & Scale Primitives"}
              tone="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <HrbTaxonomyCard
                  accession="ARH-1784-042"
                  family="POLYPODIACEAE"
                  commonName={isZh ? "欧亚多足蕨" : "Common Polypody Fern"}
                  binomial="Polypodium vulgare L."
                  collector="E. Lindqvist"
                  locality={isZh ? "威尔士石灰岩阴崖 · 380m" : "North Wales Limestone Ledge · 380m"}
                  date="14 JUN 1792"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hrb-border)] pt-4">
                  <HrbAccessionStamp code="ARH-1784" serial="TYPE FOLIO" tone="moss" />
                  <HrbAccessionStamp code="KEW EXCHANGE" serial="DUPL. 1796" tone="rosehip" />
                </div>
                <HrbScaleBar label="SPECIMEN BAR · 1:1" unit="cm" />
              </div>
            </HrbFolioFrame>
          </div>
        )}

        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <HrbFolioFrame
              accession="ACTION & STAMP MATRIX"
              family="7-STATE DISCIPLINE"
              title={isZh ? "植物标本馆按钮与分类徽章" : "Herbarium Actions & Taxonomy Stamps"}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap gap-2.5">
                <HrbButton variant="moss">
                  <HrbIcon icon={Leaf} size="sm" />
                  <span>{isZh ? "苔藓主操作" : "Moss Primary"}</span>
                </HrbButton>
                <HrbButton variant="ink">{isZh ? "铁胆墨色" : "Iron-Gall Ink"}</HrbButton>
                <HrbButton variant="rosehip">{isZh ? "玫瑰果蜡印" : "Rosehip Stamp"}</HrbButton>
                <HrbButton variant="woad">{isZh ? "菘蓝文献" : "Woad Reference"}</HrbButton>
                <HrbButton variant="ochre">{isZh ? "琥珀胶封" : "Gum Ochre"}</HrbButton>
                <HrbButton variant="vellum">{isZh ? "次级羊皮纸" : "Vellum Secondary"}</HrbButton>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[var(--hrb-border)] pt-4">
                <HrbButton
                  variant="moss"
                  size="sm"
                  loading={loadingDemo}
                  onClick={() => setLoadingDemo((v) => !v)}
                >
                  <span>
                    {loadingDemo
                      ? isZh
                        ? "归档标本编号中..."
                        : "Cataloging Folio..."
                      : isZh
                        ? "切换加载态"
                        : "Toggle Loading"}
                  </span>
                </HrbButton>
                <HrbButton variant="vellum" size="sm" disabled>
                  {isZh ? "封存孤本 (Disabled)" : "Sealed Type (Disabled)"}
                </HrbButton>
                <HrbBadge tone="moss">{isZh ? "模式标本" : "HOLOTYPE"}</HrbBadge>
                <HrbBadge tone="rosehip">{isZh ? "脆弱叶脉" : "FRAGILE"}</HrbBadge>
                <HrbBadge tone="woad">{isZh ? "湿润林下" : "WOODLAND"}</HrbBadge>
                <HrbBadge tone="ochre">1792 FOLIO</HrbBadge>
              </div>

              <div className="mt-5">
                <HrbLoader
                  label={
                    isZh
                      ? "正在检索奥尔德尼标本柜索引目录..."
                      : "INDEXING ALDERNEY HERBARIUM CABINET..."
                  }
                />
              </div>
            </HrbFolioFrame>

            <HrbFolioFrame
              accession="LEDGER INPUT & CABINET SWITCHES"
              family="ARIA-INVALID · ROLE=ALERT"
              title={isZh ? "登录号录入与标本柜偏好开关" : "Accession Input & Cabinet Switches"}
              tone="surface"
              className="lg:col-span-5"
            >
              <div className="space-y-4">
                <HrbInput
                  label={isZh ? "馆藏标本登录号" : "Herbarium Accession Number"}
                  prefix="ARH"
                  value={accessionInput}
                  onChange={(e) => setAccessionInput(e.target.value)}
                  error={
                    showError
                      ? isZh
                        ? "登录号格式不符，应以 ARH-1784- 开头并附三位卷号。"
                        : "Accession format invalid; expected ARH-1784- followed by 3 digits."
                      : undefined
                  }
                  hint={
                    isZh
                      ? "采用等宽数字对齐，确保标本柜台账列宽一致。"
                      : "Tabular monospace aligns specimen serials across archival ledgers."
                  }
                />
                <HrbSwitch
                  checked={showError}
                  onChange={setShowError}
                  label={isZh ? "演示玫瑰果错误校验态" : "Simulate Rosehip Error State"}
                  description={
                    isZh
                      ? "展示 aria-invalid 边框与 role=alert 干玫瑰果提示。"
                      : "Demonstrates aria-invalid border and rosehip role=alert announcement."
                  }
                />
                <HrbSwitch
                  checked={showGrain}
                  onChange={setShowGrain}
                  label={isZh ? "显示棉纸经纬底格" : "Show Laid Cotton Grid"}
                  description={
                    isZh
                      ? "在棉质羊皮纸或深色标本柜背景叠加 40px 细纹。"
                      : "Overlays subtle 40px laid-paper hairlines across the canvas."
                  }
                />
              </div>
            </HrbFolioFrame>
          </div>
        )}

        {activeTab === "plates" && (
          <HrbFolioFrame
            accession="COPPERPLATE STUDIES · 1.4PX BURIN"
            family="6 CLEAN-ROOM SVG FLORA PLATES"
            title={
              isZh
                ? "纯 SVG 压制植物铜版画与 1.4px 雕版图标"
                : "Pure-SVG Flora Plates & 1.4px Icons"
            }
            scaleTicks
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "fern-frond",
                    zh: "欧亚多足蕨",
                    en: "Polypodium vulgare",
                    tag: "TAB. I",
                  },
                  {
                    id: "rosehip-sprig",
                    zh: "犬蔷薇干果枝",
                    en: "Rosa canina L.",
                    tag: "TAB. II",
                  },
                  {
                    id: "ginkgo-biloba",
                    zh: "扇叶银杏标本",
                    en: "Ginkgo biloba L.",
                    tag: "TAB. III",
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.id}
                  style={{
                    borderColor: "var(--hrb-border)",
                    backgroundColor: "var(--hrb-bg-surface)",
                  }}
                  className="rounded-[2px] border p-3"
                >
                  <HrbSpecimenPlate plate={item.id} className="h-40 w-full" />
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="hrb-serif text-sm font-bold text-[var(--hrb-ink)]">
                        {isZh ? item.zh : item.en}
                      </div>
                      <div className="hrb-serif text-xs text-[var(--hrb-ink-muted)] italic">
                        {item.en}
                      </div>
                    </div>
                    <HrbBadge tone="moss">{item.tag}</HrbBadge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--hrb-border)] pt-5 sm:grid-cols-4">
              {[
                { icon: Leaf, name: "FROND" },
                { icon: Flower2, name: "COROLLA" },
                { icon: Sprout, name: "GERMINATION" },
                { icon: Microscope, name: "LOUPE" },
                { icon: Feather, name: "ENGRAVING" },
                { icon: BookOpen, name: "FOLIO" },
                { icon: Archive, name: "CABINET" },
                { icon: Compass, name: "LOCALITY" },
              ].map((it) => (
                <div
                  key={it.name}
                  style={{
                    borderColor: "var(--hrb-border)",
                    backgroundColor: "var(--hrb-bg-surface)",
                  }}
                  className="flex items-center gap-2 rounded-[2px] border p-2.5"
                >
                  <HrbIcon icon={it.icon} size="md" />
                  <span className="hrb-mono text-[10px] font-semibold text-[var(--hrb-ink-secondary)]">
                    {it.name}
                  </span>
                </div>
              ))}
            </div>
          </HrbFolioFrame>
        )}
      </div>
    </div>
  );
}

export default BotanicalHerbariumPrimitivesDemo;
