import * as React from "react";

const SVG_MOTION =
  "transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

/* ==========================================================================
 * 1. About — Architecture Pillar Schematics (Non-interactive, 280x100)
 * ========================================================================== */

export type AboutArchitectureId = "core" | "visual" | "ai";

export function AboutArchitectureGraphic({ id }: { id: AboutArchitectureId }): React.ReactElement {
  if (id === "core") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          <line x1="20" y1="50" x2="260" y2="50" />
          <line x1="68" y1="14" x2="68" y2="86" />
        </g>

        {/* Canonical schema core node */}
        <rect
          x="32"
          y="26"
          width="72"
          height="48"
          rx="9.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.88"
          strokeWidth="1.35"
        />
        <rect x="44" y="38" width="26" height="4" rx="2" fill="currentColor" fillOpacity="0.88" />
        <rect x="44" y="47" width="44" height="3" rx="1.5" fill="currentColor" fillOpacity="0.24" />
        <rect x="44" y="55" width="34" height="3" rx="1.5" fill="currentColor" fillOpacity="0.18" />

        {/* Fan-out connectors */}
        <g fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.1">
          <path d="M104 50 C124 50, 128 24, 150 24" />
          <line x1="104" y1="50" x2="150" y2="50" />
          <path d="M104 50 C124 50, 128 76, 150 76" />
        </g>
        <circle cx="104" cy="50" r="2.4" fill="currentColor" fillOpacity="0.86" />

        {/* Compiled framework & native targets */}
        <g>
          <rect
            x="150"
            y="14"
            width="98"
            height="20"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="161" cy="24" r="3" fill="currentColor" fillOpacity="0.84" />
          <rect
            x="170"
            y="22.5"
            width="42"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.4"
          />
          <rect
            x="220"
            y="22.5"
            width="18"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />

          <rect
            x="150"
            y="40"
            width="98"
            height="20"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="161" cy="50" r="3" fill="currentColor" fillOpacity="0.52" />
          <rect
            x="170"
            y="48.5"
            width="50"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.34"
          />
          <rect
            x="226"
            y="48.5"
            width="12"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />

          <rect
            x="150"
            y="66"
            width="98"
            height="20"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="161" cy="76" r="3" fill="currentColor" fillOpacity="0.28" />
          <rect
            x="170"
            y="74.5"
            width="36"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="212"
            y="74.5"
            width="26"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </g>
      </svg>
    );
  }

  if (id === "visual") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          <line x1="22" y1="26" x2="118" y2="26" />
          <line x1="22" y1="74" x2="118" y2="74" />
          <line x1="44" y1="14" x2="44" y2="86" />
          <line x1="92" y1="14" x2="92" y2="86" />
        </g>

        {/* G2 continuous squircle */}
        <path
          d="M 68 22 C 88 22, 96 30, 96 50 C 96 70, 88 78, 68 78 C 48 78, 40 70, 40 50 C 40 30, 48 22, 68 22 Z"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.88"
        />
        <path
          d="M 68 34 C 79 34, 84 39, 84 50 C 84 61, 79 66, 68 66 C 57 66, 52 61, 52 50 C 52 39, 57 34, 68 34 Z"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2.5 2.5"
          strokeOpacity="0.34"
        />
        <circle
          cx="68"
          cy="22"
          r="2.3"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle
          cx="96"
          cy="50"
          r="2.3"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle
          cx="68"
          cy="78"
          r="2.3"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle
          cx="40"
          cy="50"
          r="2.3"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.3"
        />

        {/* Neutral 90/9/1 swatches */}
        <rect
          x="138"
          y="22"
          width="32"
          height="26"
          rx="6.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <rect
          x="176"
          y="22"
          width="32"
          height="26"
          rx="6.5"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <rect
          x="214"
          y="22"
          width="32"
          height="26"
          rx="6.5"
          fill="currentColor"
          fillOpacity="0.9"
        />

        {/* Typography baseline */}
        <text
          x="138"
          y="75"
          fontSize="15"
          fontWeight="600"
          fill="currentColor"
          fillOpacity="0.88"
          letterSpacing="-0.02em"
        >
          Aa
        </text>
        <line
          x1="166"
          y1="75"
          x2="246"
          y2="75"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <rect
          x="170"
          y="68"
          width="10"
          height="4"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <rect x="186" y="66" width="18" height="6" rx="2" fill="currentColor" fillOpacity="0.4" />
        <rect x="210" y="64" width="34" height="8" rx="2.5" fill="currentColor" fillOpacity="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 100"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      {/* Progressive L0-L3 layers */}
      <path
        d="M 82 81 L 36 68 L 82 55 L 128 68 Z"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M 82 70 L 36 57 L 82 44 L 128 57 Z"
        fill="var(--tone-bg-surface)"
        fillOpacity="0.82"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M 82 59 L 36 46 L 82 33 L 128 46 Z"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.54"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M 82 48 L 36 35 L 82 22 L 128 35 Z"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.92"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="82" cy="35" r="2.8" fill="currentColor" fillOpacity="0.9" />

      <line
        x1="134"
        y1="50"
        x2="162"
        y2="50"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />
      <circle cx="148" cy="50" r="2.4" fill="currentColor" fillOpacity="0.85" />

      {/* Agent protocol terminal frame */}
      <rect
        x="166"
        y="25"
        width="84"
        height="50"
        rx="9.5"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.1"
      />
      <path
        d="M177 39l4 3.5-4 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />
      <line
        x1="184"
        y1="46"
        x2="190"
        y2="46"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <rect
        x="196"
        y="41"
        width="42"
        height="3.2"
        rx="1.6"
        fill="currentColor"
        fillOpacity="0.25"
      />
      <rect
        x="176"
        y="52"
        width="54"
        height="16.5"
        rx="4.5"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <text
        x="203"
        y="64.3"
        textAnchor="middle"
        fontSize="12"
        fontWeight="500"
        fill="currentColor"
        fillOpacity="0.82"
      >
        L0–L3
      </text>
    </svg>
  );
}

/* ==========================================================================
 * 2. About — Featured Editorial Entry Graphics (Tactile Hover, 280x100)
 * ========================================================================== */

export type EditorialEntryId = "showcase" | "comparisons";

export function EditorialEntryGraphic({ id }: { id: EditorialEntryId }): React.ReactElement {
  if (id === "showcase") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        {/* Light preview window */}
        <g
          className={`${SVG_MOTION} group-hover:-translate-x-[2px] group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="24"
            y="18"
            width="112"
            height="66"
            rx="8.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />
          <line
            x1="24"
            y1="30"
            x2="136"
            y2="30"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <circle cx="33" cy="24" r="1.8" fill="currentColor" fillOpacity="0.28" />
          <circle cx="40" cy="24" r="1.8" fill="currentColor" fillOpacity="0.18" />
          <rect x="33" y="38" width="40" height="4" rx="2" fill="currentColor" fillOpacity="0.78" />
          <rect
            x="33"
            y="47"
            width="62"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            x="33"
            y="58"
            width="44"
            height="17"
            rx="4"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
          <rect
            x="83"
            y="58"
            width="44"
            height="17"
            rx="4"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
        </g>

        {/* High-contrast dark preview window */}
        <g
          className={`${SVG_MOTION} group-hover:translate-x-[2px] group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="144"
            y="16"
            width="112"
            height="68"
            rx="8.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <circle cx="154" cy="24" r="1.8" fill="var(--tone-bg-surface)" fillOpacity="0.48" />
          <circle cx="161" cy="24" r="1.8" fill="var(--tone-bg-surface)" fillOpacity="0.26" />
          <rect
            x="154"
            y="36"
            width="36"
            height="4"
            rx="2"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.9"
          />
          <rect
            x="154"
            y="45"
            width="68"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.34"
          />
          <rect
            x="154"
            y="56"
            width="92"
            height="19"
            rx="4.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.14"
          />
          <rect
            x="162"
            y="63.5"
            width="34"
            height="3.5"
            rx="1.75"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.72"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 100"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      {/* Left stacked architectural strata */}
      <g>
        <rect
          className={`${SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
          x="26"
          y="20"
          width="66"
          height="16"
          rx="5"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <rect
          x="35"
          y="26.5"
          width="28"
          height="3"
          rx="1.5"
          fill="var(--tone-bg-surface)"
          fillOpacity="0.88"
        />
        <rect
          x="26"
          y="42"
          width="66"
          height="16"
          rx="5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.34"
          strokeWidth="1.1"
        />
        <rect
          x="35"
          y="48.5"
          width="36"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.36"
        />
        <rect
          className={`${SVG_MOTION} group-hover:translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
          x="26"
          y="64"
          width="66"
          height="16"
          rx="5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 2.5"
        />
        <rect
          x="35"
          y="70.5"
          width="30"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.22"
        />
      </g>

      {/* Right comparison matrix */}
      <g>
        <rect
          x="108"
          y="16"
          width="146"
          height="68"
          rx="8.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.1"
        />
        {/* Highlighted Tone column */}
        <rect
          className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          x="156"
          y="16"
          width="34"
          height="68"
          fill="currentColor"
          fillOpacity="0.06"
        />
        <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="1">
          <line x1="108" y1="33" x2="254" y2="33" />
          <line x1="108" y1="50" x2="254" y2="50" />
          <line x1="108" y1="67" x2="254" y2="67" />
          <line x1="156" y1="16" x2="156" y2="84" />
          <line x1="190" y1="16" x2="190" y2="84" />
          <line x1="222" y1="16" x2="222" y2="84" />
        </g>

        {/* Row labels */}
        <rect
          x="118"
          y="23"
          width="24"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.55"
        />
        <rect
          x="118"
          y="40"
          width="28"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.34"
        />
        <rect
          x="118"
          y="57"
          width="22"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.34"
        />
        <rect
          x="118"
          y="74"
          width="26"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.34"
        />

        {/* Tone column solid indicators */}
        <rect
          x="164"
          y="23"
          width="18"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <circle cx="173" cy="41.5" r="3.2" fill="currentColor" fillOpacity="0.88" />
        <circle cx="173" cy="58.5" r="3.2" fill="currentColor" fillOpacity="0.88" />
        <circle cx="173" cy="75.5" r="3.2" fill="currentColor" fillOpacity="0.88" />

        {/* Peer columns muted indicators */}
        <circle cx="206" cy="41.5" r="2.6" fill="currentColor" fillOpacity="0.24" />
        <circle cx="206" cy="58.5" r="2.6" fill="currentColor" fillOpacity="0.5" />
        <circle cx="206" cy="75.5" r="2.6" fill="currentColor" fillOpacity="0.18" />

        <circle cx="238" cy="41.5" r="2.6" fill="currentColor" fillOpacity="0.46" />
        <circle cx="238" cy="58.5" r="2.6" fill="currentColor" fillOpacity="0.18" />
        <circle cx="238" cy="75.5" r="2.6" fill="currentColor" fillOpacity="0.28" />
      </g>
    </svg>
  );
}

/* ==========================================================================
 * 3. About — Compact Resource Endpoint Graphics (Tactile Hover, 220x72)
 * ========================================================================== */

export type AboutResourceId =
  | "start"
  | "retrieval-map"
  | "skill"
  | "multi-agent"
  | "llms"
  | "component-index"
  | "genui-guide"
  | "genui-catalog"
  | "openui-library"
  | "design-guide"
  | "pure-css"
  | "vue-registry"
  | "dom-contracts"
  | "github";

export function AboutResourceGraphic({ id }: { id: AboutResourceId }): React.ReactElement {
  switch (id) {
    case "start":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect x="28" y="20" width="52" height="32" rx="7" fill="currentColor" fillOpacity="0.9" />
          <circle cx="42" cy="36" r="4" fill="var(--tone-bg-surface)" />
          <rect
            x="52"
            y="34.5"
            width="18"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.82"
          />
          <g fill="none" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.1">
            <path d="M80 36 C100 36, 102 20, 122 20" />
            <line x1="80" y1="36" x2="122" y2="36" />
            <path d="M80 36 C100 36, 102 52, 122 52" />
          </g>
          <g
            className={`${SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
          >
            <rect
              x="122"
              y="14"
              width="66"
              height="12"
              rx="4"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <rect
              x="122"
              y="30"
              width="58"
              height="12"
              rx="4"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.34"
              strokeWidth="1"
            />
            <rect
              x="122"
              y="46"
              width="66"
              height="12"
              rx="4"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          </g>
        </svg>
      );

    case "retrieval-map":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.1">
            <line x1="56" y1="36" x2="108" y2="20" />
            <line x1="56" y1="36" x2="108" y2="52" />
            <line x1="108" y1="20" x2="164" y2="20" />
            <line x1="108" y1="52" x2="164" y2="52" />
            <line x1="108" y1="20" x2="164" y2="52" strokeDasharray="2.5 2.5" />
          </g>
          <circle cx="56" cy="36" r="8" fill="currentColor" fillOpacity="0.88" />
          <circle cx="56" cy="36" r="2.8" fill="var(--tone-bg-surface)" />
          <g
            className={`${SVG_MOTION} group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
          >
            <rect
              x="96"
              y="12"
              width="24"
              height="16"
              rx="5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.44"
              strokeWidth="1.1"
            />
            <rect
              x="96"
              y="44"
              width="24"
              height="16"
              rx="5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.44"
              strokeWidth="1.1"
            />
            <rect
              x="152"
              y="12"
              width="34"
              height="16"
              rx="5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            <rect
              x="152"
              y="44"
              width="34"
              height="16"
              rx="5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
          </g>
        </svg>
      );

    case "skill":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <path
            className={`${SVG_MOTION} group-hover:translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
            d="M 110 60 L 62 47 L 110 34 L 158 47 Z"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M 110 49 L 62 36 L 110 23 L 158 36 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.44"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            className={`${SVG_MOTION} group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
            d="M 110 38 L 62 25 L 110 12 L 158 25 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.9"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle
            className={`${SVG_MOTION} group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
            cx="110"
            cy="25"
            r="2.6"
            fill="currentColor"
            fillOpacity="0.88"
          />
        </svg>
      );

    case "multi-agent":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.1" strokeDasharray="2.5 2.5">
            <line x1="66" y1="36" x2="96" y2="36" />
            <line x1="124" y1="36" x2="154" y2="36" />
            <line x1="110" y1="18" x2="110" y2="26" />
          </g>
          <rect
            x="92"
            y="24"
            width="36"
            height="24"
            rx="6.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <rect
            x="101"
            y="34.5"
            width="18"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.88"
          />
          <g
            className={`${SVG_MOTION} group-hover:-translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
          >
            <circle
              cx="56"
              cy="36"
              r="11"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.56"
              strokeWidth="1.2"
            />
            <circle cx="56" cy="36" r="3" fill="currentColor" fillOpacity="0.72" />
          </g>
          <g
            className={`${SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
          >
            <circle
              cx="164"
              cy="36"
              r="11"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.56"
              strokeWidth="1.2"
            />
            <circle cx="164" cy="36" r="3" fill="currentColor" fillOpacity="0.72" />
          </g>
          <circle
            cx="110"
            cy="12"
            r="5.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.1"
          />
        </svg>
      );

    case "llms":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <g
            className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          >
            <rect
              x="54"
              y="12"
              width="112"
              height="48"
              rx="7.5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.15"
            />
            <rect
              x="66"
              y="22"
              width="34"
              height="4"
              rx="2"
              fill="currentColor"
              fillOpacity="0.86"
            />
            <rect
              x="66"
              y="32"
              width="82"
              height="3"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.24"
            />
            <rect
              x="66"
              y="40"
              width="68"
              height="3"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.18"
            />
            <rect
              x="66"
              y="48"
              width="52"
              height="3"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.14"
            />
          </g>
        </svg>
      );

    case "component-index":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect
            className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
            x="40"
            y="14"
            width="64"
            height="19"
            rx="9.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <rect
            x="56"
            y="22"
            width="32"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.88"
          />
          <rect
            x="116"
            y="14"
            width="64"
            height="19"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            className={`${SVG_MOTION} group-hover:translate-x-[12px] motion-reduce:group-hover:translate-x-0`}
            cx="132"
            cy="23.5"
            r="5"
            fill="currentColor"
            fillOpacity="0.75"
          />
          <rect
            x="40"
            y="39"
            width="64"
            height="19"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            x="50"
            y="47"
            width="36"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.3"
          />
          <rect
            x="116"
            y="39"
            width="64"
            height="19"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            x="126"
            y="47"
            width="44"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.24"
          />
        </svg>
      );

    case "genui-guide":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect x="30" y="23" width="32" height="4" rx="2" fill="currentColor" fillOpacity="0.82" />
          <rect
            x="30"
            y="33"
            width="44"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.34"
          />
          <rect
            x="30"
            y="43"
            width="28"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <line
            x1="82"
            y1="36"
            x2="108"
            y2="36"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.1"
            strokeDasharray="2.5 2.5"
          />
          <g
            className={`${SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
          >
            <rect
              x="112"
              y="14"
              width="78"
              height="44"
              rx="8"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.34"
              strokeWidth="1.15"
            />
            <rect
              x="122"
              y="24"
              width="28"
              height="4"
              rx="2"
              fill="currentColor"
              fillOpacity="0.84"
            />
            <rect
              x="122"
              y="34"
              width="54"
              height="14"
              rx="4"
              fill="currentColor"
              fillOpacity="0.08"
            />
          </g>
        </svg>
      );

    case "genui-catalog":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <path
            d="M 52 18 C 44 18, 44 26, 44 30 C 44 34, 40 36, 36 36 C 40 36, 44 38, 44 42 C 44 46, 44 54, 52 54"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 168 18 C 176 18, 176 26, 176 30 C 176 34, 180 36, 184 36 C 180 36, 176 38, 176 42 C 176 46, 176 54, 168 54"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <g
            className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          >
            <rect
              x="66"
              y="18"
              width="88"
              height="10"
              rx="4"
              fill="currentColor"
              fillOpacity="0.86"
            />
            <rect
              x="66"
              y="32"
              width="88"
              height="10"
              rx="4"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <rect
              x="66"
              y="46"
              width="66"
              height="10"
              rx="4"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
          </g>
        </svg>
      );

    case "openui-library":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect
            x="40"
            y="14"
            width="140"
            height="44"
            rx="8"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />
          <rect
            className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
            x="49"
            y="22"
            width="36"
            height="28"
            rx="5"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect
            x="92"
            y="22"
            width="36"
            height="28"
            rx="5"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <rect
            x="135"
            y="22"
            width="36"
            height="28"
            rx="5"
            fill="currentColor"
            fillOpacity="0.05"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="2.5 2"
          />
        </svg>
      );

    case "design-guide":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="1">
            <line x1="28" y1="36" x2="192" y2="36" />
            <line x1="110" y1="10" x2="110" y2="62" />
          </g>
          <g
            className={`${SVG_MOTION} [transform-origin:110px_36px] group-hover:scale-[1.05] motion-reduce:group-hover:scale-100`}
          >
            <path
              d="M 110 14 C 126 14, 132 20, 132 36 C 132 52, 126 58, 110 58 C 94 58, 88 52, 88 36 C 88 20, 94 14, 110 14 Z"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.88"
              strokeWidth="1.4"
            />
            <circle cx="110" cy="36" r="5" fill="currentColor" fillOpacity="0.86" />
          </g>
        </svg>
      );

    case "pure-css":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect
            className={`${SVG_MOTION} group-hover:-translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            x="40"
            y="14"
            width="102"
            height="13"
            rx="4.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            x="59"
            y="30"
            width="102"
            height="13"
            rx="4.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.44"
            strokeWidth="1.1"
          />
          <rect
            className={`${SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            x="78"
            y="46"
            width="102"
            height="13"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </svg>
      );

    case "vue-registry":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect
            x="48"
            y="12"
            width="124"
            height="48"
            rx="8.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />
          <g
            className={`${SVG_MOTION} group-hover:translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          >
            <path
              d="M84 22 L110 52 L136 22"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.88"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M96 22 L110 38 L124 22"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.34"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case "dom-contracts":
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <rect
            x="46"
            y="12"
            width="128"
            height="48"
            rx="8"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.1"
          />
          <g
            className={`${SVG_MOTION} group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
          >
            <rect
              x="58"
              y="22"
              width="10"
              height="10"
              rx="3"
              fill="currentColor"
              fillOpacity="0.88"
            />
            <path
              d="M60.6 27.2l1.8 1.8 3.2-3.6"
              fill="none"
              stroke="var(--tone-bg-surface)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="75"
              y="25.5"
              width="62"
              height="3"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.62"
            />
          </g>
          <rect
            x="58"
            y="40"
            width="10"
            height="10"
            rx="3"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1"
          />
          <rect
            x="75"
            y="43.5"
            width="48"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.28"
          />
        </svg>
      );

    case "github":
    default:
      return (
        <svg
          viewBox="0 0 220 72"
          className="block h-auto w-full text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <g fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5">
            <line x1="88" y1="16" x2="88" y2="56" />
            <path d="M 88 52 C 122 52, 132 46, 132 34 C 132 22, 122 20, 88 20" />
          </g>
          <circle
            className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
            cx="88"
            cy="20"
            r="5.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <circle
            cx="88"
            cy="52"
            r="4.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            className={`${SVG_MOTION} group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
            cx="132"
            cy="35"
            r="4.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}

/* ==========================================================================
 * 4. Showcase — Submission Channel Graphics (Tactile Hover, 280x100)
 * ========================================================================== */

export type ShowcaseChannelId = "issue" | "pr" | "email";

export function ShowcaseChannelGraphic({ id }: { id: ShowcaseChannelId }): React.ReactElement {
  if (id === "issue") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g
          className={`${SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="40"
            y="14"
            width="200"
            height="72"
            rx="9.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.15"
          />
          {/* Open issue status emblem */}
          <circle
            cx="58"
            cy="32"
            r="6"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.88"
            strokeWidth="1.5"
          />
          <circle cx="58" cy="32" r="2" fill="currentColor" fillOpacity="0.88" />
          <rect
            x="72"
            y="29.5"
            width="78"
            height="5"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.84"
          />

          <line
            x1="40"
            y1="45"
            x2="240"
            y2="45"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          <rect
            x="54"
            y="54"
            width="104"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <rect
            x="54"
            y="63"
            width="74"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.16"
          />

          {/* Submit pill */}
          <rect
            x="184"
            y="56"
            width="42"
            height="18"
            rx="9"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <rect
            x="195"
            y="63.5"
            width="20"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.9"
          />
        </g>
      </svg>
    );
  }

  if (id === "pr") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        {/* Left branch merge topology */}
        <g fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.6">
          <line x1="62" y1="20" x2="62" y2="80" />
          <path d="M 62 72 C 92 72, 102 64, 102 50 C 102 36, 92 28, 62 28" />
        </g>
        <circle
          className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          cx="62"
          cy="28"
          r="5.5"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <circle
          cx="62"
          cy="72"
          r="4.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          className={`${SVG_MOTION} group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
          cx="102"
          cy="50"
          r="4.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        {/* Right diff sheet */}
        <g
          className={`${SVG_MOTION} group-hover:translate-x-[2px] group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="128"
            y="18"
            width="112"
            height="64"
            rx="8.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.15"
          />
          <rect
            x="138"
            y="29"
            width="92"
            height="12"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <line
            x1="145"
            y1="35"
            x2="151"
            y2="35"
            stroke="currentColor"
            strokeOpacity="0.88"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            x1="148"
            y1="32"
            x2="148"
            y2="38"
            stroke="currentColor"
            strokeOpacity="0.88"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <rect
            x="158"
            y="33.5"
            width="54"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.72"
          />

          <rect
            x="144"
            y="50"
            width="74"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <rect
            x="144"
            y="59"
            width="58"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="144"
            y="68"
            width="42"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 100"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      {/* Peeking card rising on hover */}
      <g
        className={`${SVG_MOTION} group-hover:-translate-y-[5px] motion-reduce:group-hover:translate-y-0`}
      >
        <rect
          x="76"
          y="16"
          width="128"
          height="50"
          rx="7"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.34"
          strokeWidth="1.15"
        />
        <rect x="90" y="26" width="48" height="4" rx="2" fill="currentColor" fillOpacity="0.82" />
        <rect x="90" y="35" width="88" height="3" rx="1.5" fill="currentColor" fillOpacity="0.22" />
      </g>

      {/* Envelope body */}
      <rect
        x="62"
        y="34"
        width="156"
        height="52"
        rx="9"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.82"
        strokeWidth="1.3"
      />
      <path
        d="M 65 37 L 140 65 L 215 37"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line
        x1="67"
        y1="82"
        x2="112"
        y2="56"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <line
        x1="213"
        y1="82"
        x2="168"
        y2="56"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ==========================================================================
 * 5. Comparisons — Architectural Strata Schematic (Non-interactive, 640x116)
 * ========================================================================== */

export function ComparisonLayersGraphic({
  track,
}: {
  track: "design-system" | "genui";
}): React.ReactElement {
  if (track === "genui") {
    return (
      <svg
        viewBox="0 0 640 116"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.07" strokeWidth="1">
          <line x1="20" y1="58" x2="620" y2="58" />
        </g>

        {/* Stage 1: Event Transport */}
        <rect
          x="24"
          y="20"
          width="164"
          height="76"
          rx="10"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.1"
          strokeDasharray="3.5 3"
        />
        <circle cx="46" cy="40" r="3.2" fill="currentColor" fillOpacity="0.6" />
        <rect x="56" y="38" width="66" height="4" rx="2" fill="currentColor" fillOpacity="0.4" />
        <rect
          x="44"
          y="53"
          width="116"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <rect
          x="44"
          y="64"
          width="88"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.28"
        />
        <rect
          x="44"
          y="75"
          width="64"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.16"
        />

        {/* Connector 1 -> 2 */}
        <line
          x1="188"
          y1="58"
          x2="238"
          y2="58"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <circle cx="213" cy="58" r="3" fill="currentColor" fillOpacity="0.55" />

        {/* Stage 2: Declarative Schema / AST */}
        <rect
          x="238"
          y="20"
          width="164"
          height="76"
          rx="10"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.42"
          strokeWidth="1.15"
        />
        <path
          d="M 264 36 C 256 36, 256 44, 256 49 C 256 54, 252 58, 248 58 C 252 58, 256 62, 256 67 C 256 72, 256 80, 264 80"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.46"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 376 36 C 384 36, 384 44, 384 49 C 384 54, 388 58, 392 58 C 388 58, 384 62, 384 67 C 384 72, 384 80, 376 80"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.46"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect x="278" y="38" width="84" height="10" rx="4" fill="currentColor" fillOpacity="0.72" />
        <rect x="278" y="53" width="84" height="10" rx="4" fill="currentColor" fillOpacity="0.14" />
        <rect x="278" y="68" width="62" height="10" rx="4" fill="currentColor" fillOpacity="0.08" />

        {/* Connector 2 -> 3 */}
        <line
          x1="402"
          y1="58"
          x2="452"
          y2="58"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <circle cx="427" cy="58" r="3" fill="currentColor" fillOpacity="0.88" />

        {/* Stage 3: Tone UI Audited Surface */}
        <rect
          x="452"
          y="16"
          width="164"
          height="84"
          rx="11"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.9"
          strokeWidth="1.45"
        />
        <rect x="468" y="30" width="52" height="5" rx="2.5" fill="currentColor" fillOpacity="0.9" />
        <rect
          x="468"
          y="44"
          width="62"
          height="42"
          rx="6"
          fill="currentColor"
          fillOpacity="0.07"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <rect x="538" y="44" width="62" height="19" rx="5" fill="currentColor" fillOpacity="0.9" />
        <rect x="538" y="67" width="62" height="19" rx="5" fill="currentColor" fillOpacity="0.12" />
        <circle cx="592" cy="32" r="5" fill="currentColor" fillOpacity="0.9" />
        <path
          d="M589.8 32.1l1.5 1.5 2.8-3.1"
          fill="none"
          stroke="var(--tone-bg-surface)"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 116"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeOpacity="0.07" strokeWidth="1">
        <line x1="20" y1="58" x2="620" y2="58" />
      </g>

      {/* Stage 1: Headless Primitives */}
      <rect
        x="24"
        y="20"
        width="164"
        height="76"
        rx="10"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.1"
        strokeDasharray="3.5 3"
      />
      <rect
        x="42"
        y="36"
        width="56"
        height="18"
        rx="9"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.1"
        strokeDasharray="2.5 2"
      />
      <rect
        x="108"
        y="36"
        width="62"
        height="18"
        rx="6"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.1"
      />
      <rect
        x="42"
        y="64"
        width="128"
        height="16"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1"
      />

      {/* Connector 1 -> 2 */}
      <line
        x1="188"
        y1="58"
        x2="238"
        y2="58"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx="213" cy="58" r="3" fill="currentColor" fillOpacity="0.55" />

      {/* Stage 2: Registry & Source Distribution */}
      <rect
        x="238"
        y="20"
        width="164"
        height="76"
        rx="10"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.15"
      />
      <rect
        x="256"
        y="33"
        width="58"
        height="50"
        rx="6"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <rect
        x="264"
        y="43"
        width="30"
        height="3.5"
        rx="1.75"
        fill="currentColor"
        fillOpacity="0.6"
      />
      <rect x="264" y="52" width="40" height="3" rx="1.5" fill="currentColor" fillOpacity="0.22" />
      <rect
        x="324"
        y="33"
        width="60"
        height="22"
        rx="5"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <rect
        x="324"
        y="61"
        width="60"
        height="22"
        rx="5"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1"
      />

      {/* Connector 2 -> 3 */}
      <line
        x1="402"
        y1="58"
        x2="452"
        y2="58"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <circle cx="427" cy="58" r="3" fill="currentColor" fillOpacity="0.88" />

      {/* Stage 3: Tone UI Brand House + Skill */}
      <rect
        x="452"
        y="16"
        width="164"
        height="84"
        rx="11"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeWidth="1.45"
      />
      {/* G2 squircle mark */}
      <path
        d="M 494 34 C 508 34, 514 40, 514 58 C 514 76, 508 82, 494 82 C 480 82, 474 76, 474 58 C 474 40, 480 34, 494 34 Z"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.88"
        strokeWidth="1.35"
      />
      <circle cx="494" cy="58" r="4" fill="currentColor" fillOpacity="0.9" />

      {/* 90/9/1 swatches + L0-L3 badge */}
      <rect
        x="530"
        y="34"
        width="20"
        height="18"
        rx="4.5"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <rect x="554" y="34" width="20" height="18" rx="4.5" fill="currentColor" fillOpacity="0.16" />
      <rect x="578" y="34" width="20" height="18" rx="4.5" fill="currentColor" fillOpacity="0.9" />
      <rect x="530" y="61" width="68" height="20" rx="5" fill="currentColor" fillOpacity="0.08" />
      <text
        x="564"
        y="75"
        textAnchor="middle"
        fontSize="12"
        fontWeight="500"
        fill="currentColor"
        fillOpacity="0.84"
      >
        L0–L3
      </text>
    </svg>
  );
}
