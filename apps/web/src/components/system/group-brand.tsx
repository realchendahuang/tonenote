import {
  ToneEmptyIllustration,
  ToneEmptyState,
  type ToneEmptyIllustrationVariant,
} from "@registry/systems/brands/tone/modules/empty-state";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  deriveToneOklchTheme,
  TONE_BRAND_HOUSE,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PALETTE_FAMILIES,
  type Locale,
} from "@tonenote/core";
import { Check, Copy, Download, Play } from "lucide-react";
import * as React from "react";
import { PlainLink } from "@/components/site/plain-link";
import { PrinciplesTopic } from "@/components/system/principles-essay";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  useCopyToken,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import {
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
} from "@/components/system/system-topics";
import { isChineseLocale } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * 01 · Getting Started (快速开始与导览)
 * ========================================================================== */

type SitePillarId = "system" | "components" | "patterns" | "ai";

const PILLAR_SVG_MOTION =
  "transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

function SitePillarGraphic({ id }: { id: SitePillarId }) {
  if (id === "system") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          <line x1="20" y1="26" x2="120" y2="26" />
          <line x1="20" y1="74" x2="120" y2="74" />
          <line x1="46" y1="12" x2="46" y2="88" />
          <line x1="90" y1="12" x2="90" y2="88" />
        </g>
        <g
          className={`${PILLAR_SVG_MOTION} [transform-origin:68px_50px] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100`}
        >
          <path
            d="M 68 22 C 88 22, 96 30, 96 50 C 96 70, 88 78, 68 78 C 48 78, 40 70, 40 50 C 40 30, 48 22, 68 22 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.88"
          />
          <path
            d="M 68 33 C 80 33, 85 38, 85 50 C 85 62, 80 67, 68 67 C 56 67, 51 62, 51 50 C 51 38, 56 33, 68 33 Z"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2.5 2.5"
            strokeOpacity="0.35"
          />
          <circle
            cx="68"
            cy="22"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle
            cx="96"
            cy="50"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle
            cx="68"
            cy="78"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle
            cx="40"
            cy="50"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </g>
        <g>
          <rect
            x="142"
            y="23"
            width="32"
            height="26"
            rx="6.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
            x="178"
            y="23"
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
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[6px] motion-reduce:group-hover:translate-x-0`}
            x="214"
            y="23"
            width="32"
            height="26"
            rx="6.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </g>
        <g>
          <text
            x="142"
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
            x1="170"
            y1="75"
            x2="250"
            y2="75"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <rect
            x="174"
            y="68"
            width="8"
            height="4"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect x="188" y="66" width="16" height="6" rx="2" fill="currentColor" fillOpacity="0.4" />
          <rect
            x="210"
            y="64"
            width="32"
            height="8"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.8"
          />
        </g>
      </svg>
    );
  }

  if (id === "components") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="28"
            y="21"
            width="68"
            height="25"
            rx="12.5"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <rect
            x="44"
            y="32"
            width="36"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.9"
          />
        </g>
        <g>
          <rect
            x="110"
            y="22.5"
            width="42"
            height="22"
            rx="11"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:-translate-x-[20px] motion-reduce:group-hover:translate-x-0`}
            cx="141"
            cy="33.5"
            r="8"
            fill="var(--tone-bg-surface)"
          />
        </g>
        <g>
          <rect
            x="166"
            y="22.5"
            width="86"
            height="22"
            rx="8"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <rect
            x="173"
            y="27.5"
            width="12"
            height="12"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <path
            d="M176.2 33.7l2 2 3.8-4.2"
            fill="none"
            stroke="var(--tone-bg-surface)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="192"
            y="32"
            width="46"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.32"
          />
        </g>
        <g>
          <rect
            x="28"
            y="56"
            width="142"
            height="25"
            rx="8.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle
            cx="42"
            cy="68"
            r="3.6"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
          <line
            x1="44.8"
            y1="70.8"
            x2="47.2"
            y2="73.2"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <rect
            x="54"
            y="67"
            width="54"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect
            x="134"
            y="60"
            width="31"
            height="17"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.07"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="0.9"
          />
          <text
            x="149.5"
            y="72.5"
            textAnchor="middle"
            fontSize="12"
            fontWeight="500"
            fill="currentColor"
            fillOpacity="0.72"
          >
            ⌘K
          </text>
        </g>
        <g>
          <rect
            x="184"
            y="67"
            width="68"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <rect
            x="184"
            y="67"
            width="32"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.78"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[18px] motion-reduce:group-hover:translate-x-0`}
            cx="216"
            cy="68.5"
            r="5.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </g>
      </svg>
    );
  }

  if (id === "patterns") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="26"
          y="14"
          width="228"
          height="72"
          rx="9.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1.1"
        />
        <line
          x1="76"
          y1="14"
          x2="76"
          y2="86"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <rect x="35" y="24" width="32" height="5" rx="2.5" fill="currentColor" fillOpacity="0.82" />
        <rect
          x="35"
          y="36"
          width="26"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <rect
          x="35"
          y="45"
          width="30"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.2"
        />
        <rect
          x="35"
          y="54"
          width="22"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.14"
        />

        <g
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="86"
            y="23"
            width="48"
            height="20"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.045"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
          <rect
            x="92"
            y="28"
            width="16"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="92"
            y="34.5"
            width="26"
            height="3.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.78"
          />

          <rect
            x="140"
            y="23"
            width="48"
            height="20"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.045"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
          <rect
            x="146"
            y="28"
            width="18"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="146"
            y="34.5"
            width="22"
            height="3.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.78"
          />

          <rect
            x="194"
            y="23"
            width="50"
            height="20"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.045"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="0.9"
          />
          <rect
            x="200"
            y="28"
            width="14"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="200"
            y="34.5"
            width="28"
            height="3.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.78"
          />
        </g>

        <g stroke="currentColor" strokeOpacity="0.11" strokeWidth="1">
          <line x1="86" y1="59" x2="176" y2="59" />
          <line x1="86" y1="71" x2="176" y2="71" />
        </g>
        <rect x="86" y="51" width="44" height="3" rx="1.5" fill="currentColor" fillOpacity="0.45" />
        <rect x="152" y="51" width="20" height="3" rx="1.5" fill="currentColor" fillOpacity="0.2" />
        <rect x="86" y="63" width="52" height="3" rx="1.5" fill="currentColor" fillOpacity="0.3" />
        <rect
          x="152"
          y="63"
          width="20"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <rect x="86" y="75" width="38" height="3" rx="1.5" fill="currentColor" fillOpacity="0.22" />

        <g
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-x-[2px] group-hover:-translate-y-[3px] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="186"
            y="49"
            width="60"
            height="30"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.36"
            strokeWidth="1.2"
          />
          <rect
            x="193"
            y="56"
            width="24"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.82"
          />
          <rect
            x="193"
            y="63.5"
            width="44"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect
            x="193"
            y="70"
            width="34"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.22"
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
      <g>
        <path
          className={`${PILLAR_SVG_MOTION} group-hover:translate-y-[4.5px] motion-reduce:group-hover:translate-y-0`}
          d="M 84 82 L 36 68 L 84 54 L 132 68 Z"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          className={`${PILLAR_SVG_MOTION} group-hover:translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          d="M 84 71 L 36 57 L 84 43 L 132 57 Z"
          fill="var(--tone-bg-surface)"
          fillOpacity="0.82"
          stroke="currentColor"
          strokeOpacity="0.34"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
          d="M 84 60 L 36 46 L 84 32 L 132 46 Z"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.54"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[4.5px] motion-reduce:group-hover:translate-y-0`}
          d="M 84 48 L 36 34 L 84 20 L 132 34 Z"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.92"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[4.5px] motion-reduce:group-hover:translate-y-0`}
          cx="84"
          cy="34"
          r="3"
          fill="currentColor"
          fillOpacity="0.9"
        />
      </g>

      <line
        x1="138"
        y1="50"
        x2="164"
        y2="50"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />
      <circle
        className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
        cx="151"
        cy="50"
        r="2.4"
        fill="currentColor"
        fillOpacity="0.85"
      />

      <g>
        <rect
          x="168"
          y="26"
          width="84"
          height="48"
          rx="9.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.1"
        />
        <path
          d="M179 40l4 3.5-4 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.88"
        />
        <line
          x1="186"
          y1="47"
          x2="192"
          y2="47"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <rect
          x="198"
          y="42"
          width="42"
          height="3.2"
          rx="1.6"
          fill="currentColor"
          fillOpacity="0.25"
        />
        <rect
          x="178"
          y="52"
          width="52"
          height="16.5"
          rx="4.5"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <text
          x="204"
          y="64.3"
          textAnchor="middle"
          fontSize="12"
          fontWeight="500"
          fill="currentColor"
          fillOpacity="0.82"
        >
          L0–L3
        </text>
      </g>
    </svg>
  );
}

function SpecGroupGraphic({ id }: { id: SystemGroupId }) {
  if (id === "brand") {
    return (
      <svg
        viewBox="0 0 220 88"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="1">
          <line x1="22" y1="22" x2="100" y2="22" />
          <line x1="22" y1="66" x2="100" y2="66" />
          <line x1="38" y1="10" x2="38" y2="78" />
          <line x1="84" y1="10" x2="84" y2="78" />
        </g>
        <g
          className={`${PILLAR_SVG_MOTION} [transform-origin:61px_44px] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100`}
        >
          <path
            d="M 61 20 C 78 20, 85 27, 85 44 C 85 61, 78 68, 61 68 C 44 68, 37 61, 37 44 C 37 27, 44 20, 61 20 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.88"
          />
          <rect
            x="52"
            y="35"
            width="18"
            height="18"
            rx="5"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <circle cx="61" cy="44" r="3.2" fill="var(--tone-bg-surface)" />
        </g>
        <g stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round">
          <path d="M 32 22 h 4 M 32 22 v 4" fill="none" />
          <path d="M 90 22 h -4 M 90 22 v 4" fill="none" />
          <path d="M 32 66 h 4 M 32 66 v -4" fill="none" />
          <path d="M 90 66 h -4 M 90 66 v -4" fill="none" />
        </g>
        <g>
          <rect
            x="114"
            y="31"
            width="54"
            height="6"
            rx="3"
            fill="currentColor"
            fillOpacity="0.84"
          />
          <rect
            x="114"
            y="43"
            width="76"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <rect
            x="114"
            y="52"
            width="44"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </g>
      </svg>
    );
  }

  if (id === "foundations") {
    return (
      <svg
        viewBox="0 0 220 88"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g>
          <rect
            x="24"
            y="18"
            width="30"
            height="28"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.1"
          />
          <rect
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[2.5px] motion-reduce:group-hover:translate-x-0`}
            x="58"
            y="18"
            width="30"
            height="28"
            rx="6"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <rect
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[5px] motion-reduce:group-hover:translate-x-0`}
            x="92"
            y="18"
            width="30"
            height="28"
            rx="6"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </g>
        <text
          x="144"
          y="41"
          fontSize="20"
          fontWeight="600"
          fill="currentColor"
          fillOpacity="0.88"
          letterSpacing="-0.02em"
        >
          Aa
        </text>
        <g>
          <line
            x1="24"
            y1="66"
            x2="196"
            y2="66"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <rect
            x="28"
            y="59"
            width="10"
            height="4"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect x="46" y="57" width="20" height="6" rx="2" fill="currentColor" fillOpacity="0.38" />
          <rect
            x="74"
            y="55"
            width="36"
            height="8"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.62"
          />
          <rect
            x="118"
            y="53"
            width="66"
            height="10"
            rx="3"
            fill="currentColor"
            fillOpacity="0.86"
          />
        </g>
      </svg>
    );
  }

  if (id === "interaction") {
    return (
      <svg
        viewBox="0 0 220 88"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g>
          <rect
            x="24"
            y="18"
            width="44"
            height="22"
            rx="11"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:-translate-x-[22px] motion-reduce:group-hover:translate-x-0`}
            cx="57"
            cy="29"
            r="8"
            fill="var(--tone-bg-surface)"
          />
        </g>
        <g>
          <rect
            x="80"
            y="18"
            width="116"
            height="22"
            rx="7"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <rect
            x="90"
            y="27.5"
            width="54"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.26"
          />
          <rect
            x="156"
            y="21.5"
            width="32"
            height="15"
            rx="4"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
          <text
            x="172"
            y="33"
            textAnchor="middle"
            fontSize="12"
            fontWeight="500"
            fill="currentColor"
            fillOpacity="0.78"
          >
            ⌘K
          </text>
        </g>
        <g>
          <line
            x1="28"
            y1="68"
            x2="192"
            y2="68"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <path
            d="M 28 68 C 66 68, 76 48, 114 48 C 142 48, 152 60, 186 56"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.78"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="28"
            cy="68"
            r="3"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            cx="114"
            cy="48"
            r="3.5"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            cx="186"
            cy="56"
            r="6.5"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <circle
            className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            cx="186"
            cy="56"
            r="3"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    );
  }

  if (id === "guidelines") {
    return (
      <svg
        viewBox="0 0 220 88"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="14"
          width="176"
          height="60"
          rx="8.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1.1"
        />
        <rect
          x="32"
          y="23"
          width="74"
          height="16"
          rx="4.5"
          fill="currentColor"
          fillOpacity="0.05"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
        <rect
          x="39"
          y="29.5"
          width="34"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.34"
        />
        <g>
          <rect
            x="32"
            y="54"
            width="12"
            height="12"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            x="49"
            y="48"
            width="12"
            height="18"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.38"
          />
          <rect
            x="66"
            y="44"
            width="12"
            height="22"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.86"
          />
          <rect
            x="83"
            y="51"
            width="12"
            height="15"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.28"
          />
        </g>
        <g
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="116"
            y="22"
            width="72"
            height="42"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.1"
          />
          <rect
            x="124"
            y="30"
            width="30"
            height="3.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.82"
          />
          <rect
            x="124"
            y="38.5"
            width="54"
            height="2.5"
            rx="1.25"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect
            x="124"
            y="45"
            width="42"
            height="2.5"
            rx="1.25"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="156"
            y="52"
            width="24"
            height="7"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.88"
          />
        </g>
      </svg>
    );
  }

  if (id === "resilience") {
    return (
      <svg
        viewBox="0 0 220 88"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g>
          <rect x="22" y="18" width="44" height="24" rx="6" fill="currentColor" fillOpacity="0.9" />
          <text
            x="44"
            y="34.5"
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="600"
            fill="var(--tone-bg-surface)"
          >
            AA
          </text>
        </g>
        <g>
          <rect
            x="76"
            y="18"
            width="64"
            height="24"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <rect
            x="84"
            y="25"
            width="2.5"
            height="10"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect
            x="91"
            y="26"
            width="32"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.48"
          />
          <rect
            x="91"
            y="32"
            width="22"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </g>
        <g
          className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
        >
          <rect
            x="22"
            y="48"
            width="118"
            height="22"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <rect
            x="129.5"
            y="54"
            width="2.5"
            height="10"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect
            x="84"
            y="55"
            width="40"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.42"
          />
          <rect
            x="96"
            y="61"
            width="28"
            height="2.5"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="34" cy="59" r="2.2" fill="currentColor" fillOpacity="0.6" />
          <circle cx="42" cy="59" r="2.2" fill="currentColor" fillOpacity="0.6" />
          <circle cx="50" cy="59" r="2.2" fill="currentColor" fillOpacity="0.6" />
          <circle cx="58" cy="59" r="2.2" fill="currentColor" fillOpacity="0.6" />
        </g>
        <g
          className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
        >
          <path
            d="M 174 20 L 194 28 V 45 C 194 57, 185 65, 174 69 C 163 65, 154 57, 154 45 V 28 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M 167 44.5 l 4.5 4.5 9.5 -9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 88"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      <g>
        <rect
          x="22"
          y="18"
          width="54"
          height="52"
          rx="8"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.1"
        />
        <rect
          x="29"
          y="25"
          width="40"
          height="12"
          rx="3.5"
          fill="currentColor"
          fillOpacity="0.86"
        />
        <rect
          x="29"
          y="42"
          width="24"
          height="21"
          rx="3.5"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="0.9"
        />
        <rect
          x="57"
          y="42"
          width="12"
          height="21"
          rx="3.5"
          fill="currentColor"
          fillOpacity="0.18"
        />
      </g>
      <line
        x1="82"
        y1="44"
        x2="104"
        y2="44"
        stroke="currentColor"
        strokeOpacity="0.26"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />
      <circle
        className={`${PILLAR_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
        cx="93"
        cy="44"
        r="2.4"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <g>
        <rect
          x="110"
          y="18"
          width="58"
          height="42"
          rx="7"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.1"
        />
        <rect
          x="118"
          y="26"
          width="28"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.72"
        />
        <rect x="118" y="34" width="42" height="3" rx="1.5" fill="currentColor" fillOpacity="0.2" />
        <rect
          x="118"
          y="41"
          width="32"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <line
          x1="128"
          y1="66"
          x2="150"
          y2="66"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <g
        className={`${PILLAR_SVG_MOTION} group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
      >
        <rect
          x="162"
          y="30"
          width="34"
          height="42"
          rx="7"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.78"
          strokeWidth="1.3"
        />
        <rect x="169" y="38" width="20" height="3" rx="1.5" fill="currentColor" fillOpacity="0.8" />
        <rect
          x="169"
          y="45"
          width="16"
          height="2.5"
          rx="1.25"
          fill="currentColor"
          fillOpacity="0.24"
        />
        <rect x="169" y="51" width="20" height="12" rx="3" fill="currentColor" fillOpacity="0.1" />
      </g>
    </svg>
  );
}

function GettingStartedTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const tMeta = useLocaleCopy("system-meta", locale);
  const { copiedKey, copy } = useCopyToken();

  const pillars = [
    {
      id: "system" as const,
      route: getLocalizedSystemRoute(locale),
      title: t("设计系统", "Design System"),
    },
    {
      id: "components" as const,
      route: getLocalizedComponentsRoute(locale),
      title: t("组件库", "Components"),
    },
    {
      id: "patterns" as const,
      route: getLocalizedPatternsRoute(locale),
      title: t("组合场景", "Patterns"),
    },
    {
      id: "ai" as const,
      route: getLocalizedAiRoute(locale),
      title: t("AI 与 Skill", "AI & Skill"),
    },
  ] as const;

  const installCommands = [
    {
      key: "base",
      label: t("安装令牌与样式基础", "Install tokens & Tailwind v4 bridge"),
      cmd: "pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json",
    },
    {
      key: "button",
      label: t("按需添加原子组件", "Add an atomic component"),
      cmd: "pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json",
    },
    {
      key: "skill",
      label: t("安装离线 Skill CLI", "Install offline Skill CLI"),
      cmd: "curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh",
    },
  ] as const;

  const groupEntries = SYSTEM_GROUPS.map((group) => {
    const first = SYSTEM_TOPICS.find((item) => item.group === group.id);
    return { group, first };
  });

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "/r/tone/start.md",
      value: "L0 · <= 2 KB",
      note: t("AI 与开发者最小入口路由图", "Compact L0 router for agents & developers"),
    },
    {
      token: "/r/tone/base.json",
      value: "shadcn/ui v3",
      note: t(
        "中性色阶、圆角与 Tailwind v4 语义变量",
        "Neutral scale, G² radii & Tailwind v4 vars"
      ),
    },
    {
      token: "/r/tone/retrieval-map.json",
      value: "JSON Index",
      note: t("包含 31 个规范页与全部组件索引", "Indexes all 31 system specs & components"),
    },
  ];

  const topicRoute = getLocalizedSystemTopicRoute(locale);

  return (
    <div className="min-w-0 space-y-6">
      <SystemStageFrame id="site-architecture" label={t("全站四栏分工", "Site architecture")}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <PlainLink
              key={pillar.id}
              to={pillar.route}
              className="tone-card tone-focus group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-3 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <div className="w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none">
                <SitePillarGraphic id={pillar.id} />
              </div>
              <span className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {pillar.title}
              </span>
            </PlainLink>
          ))}
        </div>
      </SystemStageFrame>

      <SystemStageFrame id="quick-install" label={t("快速接入", "Quick start")}>
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {installCommands.map((item) => {
            const copied = copiedKey === item.key;
            return (
              <div
                key={item.key}
                className="flex min-w-0 flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                    {item.label}
                  </div>
                  <code className="tone-scrollbar block overflow-x-auto text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {item.cmd}
                  </code>
                </div>
                <ToneButton
                  variant="ghost"
                  size="sm"
                  onClick={() => copy(item.key, item.cmd)}
                  className="tone-touch-target shrink-0 self-start sm:self-center"
                >
                  {copied ? (
                    <>
                      <Check
                        size={14}
                        strokeWidth={2}
                        absoluteStrokeWidth
                        className="text-[var(--tone-accent)]"
                      />
                      <span>{t("已复制", "Copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("复制", "Copy")}</span>
                    </>
                  )}
                </ToneButton>
              </div>
            );
          })}
        </div>
      </SystemStageFrame>

      <SystemStageFrame id="spec-groups" label={t("规范分组导览", "Specification groups")}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groupEntries.map(({ group, first }) =>
            first ? (
              <PlainLink
                key={group.id}
                to={topicRoute}
                params={{ topic: first.slug }}
                className="tone-card tone-focus group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-3 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
              >
                <div className="w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none">
                  <SpecGroupGraphic id={group.id} />
                </div>
                <span className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {tMeta(group.titleZh, group.titleEn)}
                </span>
              </PlainLink>
            ) : null
          )}
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考端点", "Reference Endpoints")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 02 · Identity (品牌与标志)
 * ========================================================================== */

type IdentityBackdrop = "light" | "dark" | "stage" | "accent";

const IDENTITY_NEUTRAL_THEME = deriveToneOklchTheme({ accent: "obsidian", canvas: "neutral" });

const BRAND_KIT_ASSETS = [
  {
    id: "logo-light",
    file: "/logo.svg",
    labelZh: "浅色标志",
    labelEn: "Light mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border-strong"]!,
  },
  {
    id: "logo-dark",
    file: "/logo-dark.svg",
    labelZh: "深色标志",
    labelEn: "Dark mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border-strong"]!,
  },
  {
    id: "logo-mono",
    file: "/logo-mono.svg",
    labelZh: "单色标志",
    labelEn: "Monochrome",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border-strong"]!,
  },
  {
    id: "icon-512",
    file: "/icon-512.png",
    labelZh: "应用图标",
    labelEn: "App Icon",
    format: "PNG · 512px",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg-surface"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border-strong"]!,
  },
] as const;

const BACKDROP_STYLES: Record<
  IdentityBackdrop,
  {
    bg: string;
    fg: string;
    muted: string;
    ring: string;
    guide: string;
    guideFill: string;
    badgeBg: string;
    badgeFg: string;
    markSrc: string;
  }
> = {
  light: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border-strong"]!,
    guideFill: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-hover"]!,
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  stage: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.lightVars["--tone-border-strong"]!,
    guideFill: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-hover"]!,
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  dark: {
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border"]!,
    guide: IDENTITY_NEUTRAL_THEME.darkVars["--tone-border-strong"]!,
    guideFill: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg-hover"]!,
    badgeBg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-on-primary"]!,
    markSrc: "/logo-dark.svg",
  },
  accent: {
    bg: "var(--tone-accent-solid)",
    fg: "var(--tone-ink-on-accent)",
    muted: "color-mix(in srgb, var(--tone-ink-on-accent) 82%, transparent)",
    ring: "color-mix(in srgb, var(--tone-ink-on-accent) 18%, transparent)",
    guide: "color-mix(in srgb, var(--tone-ink-on-accent) 72%, transparent)",
    guideFill: "color-mix(in srgb, var(--tone-ink-on-accent) 20%, transparent)",
    badgeBg: "var(--tone-ink-on-accent)",
    badgeFg: "var(--tone-accent-solid)",
    markSrc: "/logo-mono.svg",
  },
};

function IdentityTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-brand", locale);
  const [backdrop, setBackdrop] = React.useState<IdentityBackdrop>("light");
  const [showGuides, setShowGuides] = React.useState(false);
  const surface = BACKDROP_STYLES[backdrop];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "cornerRadius / smoothing",
      value: "7.2 / 30 · 0.60",
      note: t("Apple G² 连续超椭圆外框", "Apple G² continuous squircle"),
    },
    {
      token: "clearspace",
      value: "≥ 0.25× side",
      note: t("32px 标志四周 ≥ 8px 留白", "≥ 8px clearspace on 32px mark"),
    },
    {
      token: "lockup-gap",
      value: "0.375× side",
      note: t("标志与文字标志的视觉间距", "Emblem-to-wordmark optical gap"),
    },
    {
      token: "min-size",
      value: "16px digital · 6mm",
      note: t("导航推荐 24px 或 28px", "24px / 28px recommended in nav"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
            {t("背景", "Ground")}
          </span>
          <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
            <ToneSegmentedControl
              ariaLabel={t("切换背景对比", "Switch contrast ground")}
              size="sm"
              value={backdrop}
              onChange={setBackdrop}
              options={[
                { value: "light", label: t("浅色", "Light") },
                { value: "stage", label: t("灰底", "Stage") },
                { value: "dark", label: t("深色", "Dark") },
                { value: "accent", label: t("强调底", "Accent") },
              ]}
            />
          </div>
        </div>
        <ToneSwitch
          checked={showGuides}
          onCheckedChange={setShowGuides}
          label={t("留白标尺", "Clearspace")}
        />
      </SystemControlBar>

      <SystemStageFrame id="brand-lockup" label={t("标志与留白", "Mark & clearspace")}>
        <div className="space-y-4">
          {/* Live Header Lockup Specimen on Selected Contrast Ground */}
          <div
            style={{
              backgroundColor: surface.bg,
              color: surface.fg,
              boxShadow: `0 0 0 1px ${surface.ring}`,
            }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--tone-radius-lg)] px-5 py-6 transition-colors duration-[var(--tone-dur-control)] sm:px-6"
          >
            <div className="flex items-center">
              <div
                style={{
                  borderColor: showGuides ? surface.guide : "transparent",
                }}
                className="relative inline-flex items-center justify-center rounded-[var(--tone-radius-sm)] border border-dashed p-1.5 transition-[border-color]"
              >
                {showGuides ? (
                  <span
                    style={{ backgroundColor: surface.badgeBg, color: surface.badgeFg }}
                    className="tone-tabular absolute -top-5 left-1/2 -translate-x-1/2 rounded-[min(var(--tone-radius-sm),4px)] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] leading-none font-medium"
                  >
                    0.25×
                  </span>
                ) : null}
                <img
                  src={surface.markSrc}
                  alt={t("Tone UI 标志", "Tone UI emblem")}
                  className="h-7 w-7 shrink-0"
                />
              </div>

              {/* 0.375x Lockup Gap Visualizer (constant width for zero horizontal shift) */}
              <span
                aria-hidden="true"
                style={
                  showGuides ? { backgroundColor: surface.guideFill, color: surface.fg } : undefined
                }
                className="inline-flex h-6 w-[11px] items-center justify-center rounded-[min(var(--tone-radius-sm),3px)] text-[length:calc(12px*var(--tone-font-scale,1))] transition-colors"
              >
                {showGuides ? "·" : ""}
              </span>

              <span className="text-[length:calc(17px*var(--tone-font-scale,1))] leading-none font-semibold tracking-[-0.02em] select-none">
                {TONE_BRAND_HOUSE.systemName}
              </span>
            </div>

            <div
              style={{ color: surface.muted }}
              className="flex items-center gap-5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium"
            >
              <span>{t("组件", "Components")}</span>
              <span style={{ color: surface.fg }}>{t("系统", "System")}</span>
            </div>
          </div>

          {/* Unified 4-Card Downloadable Brand Kit */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BRAND_KIT_ASSETS.map((asset) => (
              <a
                key={asset.id}
                href={asset.file}
                download
                aria-label={(() => {
                  const localizedLabel = t(asset.labelZh, asset.labelEn);
                  return t("下载{labelZh}（{format}）", "Download {labelEn} ({format})", {
                    labelZh: localizedLabel,
                    labelEn: localizedLabel,
                    format: asset.format,
                  });
                })()}
                style={{
                  backgroundColor: asset.bg,
                  color: asset.fg,
                  boxShadow: `0 0 0 1px ${asset.ring}`,
                }}
                className="tone-focus tone-pressable tone-press-card group flex min-w-0 flex-col justify-between gap-5 rounded-[var(--tone-radius-lg)] p-4"
              >
                <div className="flex items-center justify-center pt-3 pb-1">
                  <div
                    style={{ borderColor: showGuides ? asset.guide : "transparent" }}
                    className="inline-flex items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed p-3 transition-[border-color]"
                  >
                    <img src={asset.file} alt="" className="size-12 shrink-0 object-contain" />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
                      {t(asset.labelZh, asset.labelEn)}
                    </div>
                    <div
                      style={{ color: asset.muted }}
                      className="tone-tabular truncate text-[length:calc(12.5px*var(--tone-font-scale,1))]"
                    >
                      {asset.format}
                    </div>
                  </div>
                  <Download
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    style={{ color: asset.muted }}
                    className="mb-0.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-y-0.5"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Min-Size Ladder: 16 / 24 / 32 / 48px */}
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-5 py-5 shadow-[var(--tone-shadow-xs)]">
            <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-4">
              {[
                { px: 16, tagZh: "最小图标", tagEn: "Minimum", variant: "surface" as const },
                { px: 24, tagZh: "导航栏", tagEn: "Navigation", variant: "surface" as const },
                { px: 32, tagZh: "页头", tagEn: "Header", variant: "surface" as const },
                { px: 48, tagZh: "展示", tagEn: "Display", variant: "mono" as const },
              ].map((item) => (
                <div key={item.px} className="flex flex-col items-center gap-2.5">
                  <div
                    style={{ width: item.px, height: item.px }}
                    className="flex items-center justify-center"
                  >
                    <ToneMark className="h-full w-full" variant={item.variant} />
                  </div>
                  <div className="text-center">
                    <div className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {item.px}px
                    </div>
                    <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(item.tagZh, item.tagEn)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 03 · Graphics & Images (辅助图形与影像)
 * ========================================================================== */

type GridMode = "none" | "optical" | "precision";

const EMPTY_VARIANT_OPTIONS: readonly {
  value: ToneEmptyIllustrationVariant;
  zh: string;
  en: string;
  titleZh: string;
  titleEn: string;
  ctaZh: string;
  ctaEn: string;
  doneZh: string;
  doneEn: string;
}[] = [
  {
    value: "empty",
    zh: "空白",
    en: "Empty",
    titleZh: "暂无归档快照",
    titleEn: "No snapshots yet",
    ctaZh: "创建快照",
    ctaEn: "Create snapshot",
    doneZh: "已创建新快照",
    doneEn: "Snapshot created",
  },
  {
    value: "search",
    zh: "搜索",
    en: "Search",
    titleZh: "没有找到相关内容",
    titleEn: "No matches yet",
    ctaZh: "重置筛选",
    ctaEn: "Reset filter",
    doneZh: "已重置筛选条件",
    doneEn: "Filters cleared",
  },
  {
    value: "inbox",
    zh: "收件箱",
    en: "Inbox",
    titleZh: "没有待处理事项",
    titleEn: "Nothing to review",
    ctaZh: "查看归档",
    ctaEn: "View archive",
    doneZh: "已打开归档列表",
    doneEn: "Archive opened",
  },
  {
    value: "offline",
    zh: "离线",
    en: "Offline",
    titleZh: "当前离线",
    titleEn: "You are offline",
    ctaZh: "重新连接",
    ctaEn: "Retry connection",
    doneZh: "正在重新连接…",
    doneEn: "Reconnecting…",
  },
];

function GraphicsTopic({
  locale,
  embedded = false,
  hideFooter = false,
}: {
  locale: Locale;
  embedded?: boolean;
  hideFooter?: boolean;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const { mode } = useGallery();
  const [gridMode, setGridMode] = React.useState<GridMode>("optical");
  const [shadowBorder, setShadowBorder] = React.useState(true);
  const [darkBackdrop, setDarkBackdrop] = React.useState(() => mode === "dark");
  const [reticle, setReticle] = React.useState(true);
  const [emptyVariant, setEmptyVariant] = React.useState<ToneEmptyIllustrationVariant>("empty");
  const [emptyActionDone, setEmptyActionDone] = React.useState(false);

  React.useEffect(() => {
    setDarkBackdrop(mode === "dark");
  }, [mode]);

  const activeEmpty =
    EMPTY_VARIANT_OPTIONS.find((item) => item.value === emptyVariant) ?? EMPTY_VARIANT_OPTIONS[0]!;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-shadow-border",
      value: "0 0 0 1px rgba(9,9,11,.065)",
      note: t("浅色底上给截图加描边，防止与画布融在一起", "Light screenshot edge outline"),
    },
    {
      token: ".tone-optical-grid",
      value: "40px · radial mask",
      note: t("40px 淡网格，向外渐隐", "40px radial-faded display grid"),
    },
    {
      token: ".tone-precision-grid",
      value: "24px · 5% hairline",
      note: t("24px 排版对齐细网格", "24px technical drafting grid"),
    },
    {
      token: ".tone-crosshair-corners",
      value: "7px corner reticles",
      note: t("四角对准标记", "Corner registration marks"),
    },
    {
      token: "filter (dark media)",
      value: "brightness(0.94)",
      note: t("深色模式下柔和压暗高亮配图", "Dark-mode image luminance calibration"),
    },
  ];

  const controlBar = (
    <SystemControlBar>
      <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
        <ToneSegmentedControl
          ariaLabel={t("选择背景网格", "Select backdrop grid")}
          size="sm"
          value={gridMode}
          onChange={setGridMode}
          options={[
            { value: "none", label: t("无网格", "None") },
            { value: "optical", label: t("淡网格", "Soft grid") },
            { value: "precision", label: t("细网格", "Fine grid") },
          ]}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3.5">
        <ToneSwitch
          checked={shadowBorder}
          onCheckedChange={setShadowBorder}
          label={t("边缘描边", "Edge outline")}
        />
        <ToneSwitch
          checked={darkBackdrop}
          onCheckedChange={setDarkBackdrop}
          label={t("暗底压暗", "Dark dim")}
        />
        <ToneSwitch
          checked={reticle}
          onCheckedChange={setReticle}
          label={t("四角标记", "Corner marks")}
        />
      </div>
    </SystemControlBar>
  );

  const stageContent = (
    <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Product Screenshot Frame on Configurable Grid & Reticle Stage */}
      {/* tone-compliance-ignore:start */}
      <div
        data-tone-mode={darkBackdrop ? "dark" : "light"}
        className={[
          "relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[var(--tone-radius-lg)] p-5 shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-control)] lg:col-span-7",
          darkBackdrop ? "bg-[#0a0a0b]" : "bg-[#fafafa]",
          gridMode === "precision" ? "tone-precision-grid" : "",
          reticle ? "tone-crosshair-corners" : "",
        ].join(" ")}
      >
        {gridMode === "optical" ? (
          <div aria-hidden="true" className="tone-optical-grid absolute inset-0" />
        ) : null}

        {/* Simulated High-Key Product Screenshot Card */}
        <div
          style={{
            boxShadow: shadowBorder
              ? darkBackdrop
                ? "0 0 0 1px rgba(255, 255, 255, 0.14), 0 10px 28px -8px rgba(0,0,0,0.55)"
                : "0 0 0 1px rgba(9, 9, 11, 0.08), 0 4px 12px -4px rgba(9, 9, 11, 0.07)"
              : "none",
            filter: darkBackdrop ? "brightness(0.94)" : "none",
          }}
          className="relative z-10 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[#ffffff] text-[#09090b] transition-[box-shadow,filter] duration-[var(--tone-dur-surface)]"
        >
          {/* Mock Window Header */}
          <div className="flex items-center justify-between border-b border-[#e8e8eb] bg-[#fafafa] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
            </div>
            <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
              tonenote.app/workspace
            </span>
            <span className="size-2 rounded-full bg-[#bc5215]" />
          </div>

          {/* Mock White-Canvas App Screenshot Interior */}
          <div className="grid grid-cols-12 gap-3 p-3.5">
            <div className="col-span-4 space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
              <div className="h-2 w-12 rounded-[var(--tone-radius-pill)] bg-[#09090b]/80" />
              <div className="h-1.5 w-full rounded-[var(--tone-radius-pill)] bg-[#e4e4e7]" />
              <div className="h-1.5 w-3/4 rounded-[var(--tone-radius-pill)] bg-[#bc5215]/30" />
              <div className="h-1.5 w-4/5 rounded-[var(--tone-radius-pill)] bg-[#e4e4e7]" />
            </div>
            <div className="col-span-8 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded-[var(--tone-radius-pill)] bg-[#09090b]" />
                <div className="h-4 w-12 rounded-[min(var(--tone-radius-sm),4px)] bg-[#09090b]" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("文档", "Docs")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#09090b]">
                    12
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("已完成", "Done")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#1a7e64]">
                    86%
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("本周", "This week")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#09090b]">
                    +3
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* tone-compliance-ignore:end */}

      {/* Right: Monochrome Geometric Empty-State Illustration Card */}
      <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
        <ToneEmptyState
          compact
          illustration={emptyVariant}
          title={t(activeEmpty.titleZh, activeEmpty.titleEn)}
          description={emptyActionDone ? t(activeEmpty.doneZh, activeEmpty.doneEn) : undefined}
          action={
            <ToneButton
              variant="primary"
              size="xs"
              className="tone-touch-target"
              onClick={() => setEmptyActionDone(true)}
            >
              {t(activeEmpty.ctaZh, activeEmpty.ctaEn)}
            </ToneButton>
          }
        />

        <div className="grid grid-cols-4 gap-1.5 border-t border-[var(--tone-border-subtle)] pt-3">
          {EMPTY_VARIANT_OPTIONS.map((option) => {
            const active = emptyVariant === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setEmptyVariant(option.value);
                  setEmptyActionDone(false);
                }}
                className={[
                  "tone-focus flex min-h-[44px] cursor-pointer flex-col items-center gap-1 rounded-[var(--tone-radius-md)] px-2 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <ToneEmptyIllustration variant={option.value} className="h-7 w-10" />
                <span className="truncate">{t(option.zh, option.en)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="graphics-framing"
        data-system-toc={t("图形与空态", "Graphics & Empty States")}
        className="min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("图形与空态", "Graphics & Empty States")}
        </h2>
        {controlBar}
        <SystemStageFrame id="graphics-framing-stage">{stageContent}</SystemStageFrame>
        {!hideFooter ? (
          <SystemSpecFooter
            id="reference-tokens-graphics"
            tokensTitle={t("图形与图片变量", "Graphics Tokens")}
            tokens={tokens}
          />
        ) : null}
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame
        id="graphics-framing"
        tocLabel={t("截图框架与空态", "Screenshot frame & empty state")}
      >
        {stageContent}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 04 · Craft Standards (品质基准 · 10 项精选标准) — Positive-Only Gold Specimens
 * ========================================================================== */

type CraftCategory = "all" | "visual" | "type" | "interaction";

interface CraftBenchmarkCardProps {
  index: number;
  titleZh: string;
  titleEn: string;
  category: Exclude<CraftCategory, "all">;
  specMeta?: string;
  specimen: React.ReactNode;
  spanFull?: boolean;
  locale: Locale;
}

function CraftBenchmarkCard({
  titleZh,
  titleEn,
  specMeta,
  specimen,
  spanFull = false,
  locale,
}: CraftBenchmarkCardProps) {
  const t = useLocaleCopy("system-brand", locale);
  return (
    <div
      className={[
        "flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]",
        spanFull ? "md:col-span-2" : "",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="min-w-0 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {t(titleZh, titleEn)}
        </span>
        {specMeta ? (
          <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {specMeta}
          </span>
        ) : null}
      </div>

      <div className="flex min-h-[72px] min-w-0 items-center pt-1">
        <div className="w-full min-w-0">{specimen}</div>
      </div>
    </div>
  );
}

export function RedlinesSection({
  locale,
  embedded = false,
  hideFooter = false,
}: {
  locale: Locale;
  embedded?: boolean;
  hideFooter?: boolean;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const [category, setCategory] = React.useState<CraftCategory>("all");
  const [primaryFired, setPrimaryFired] = React.useState(false);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionMoved, setMotionMoved] = React.useState(false);
  const [focusPreview, setFocusPreview] = React.useState(true);
  const [copyFeedback, setCopyFeedback] = React.useState<"save" | "delete" | null>(null);
  const loadingTimerRef = React.useRef<number | null>(null);
  const primaryTimerRef = React.useRef<number | null>(null);

  const triggerPrimary = React.useCallback(() => {
    setPrimaryFired(true);
    if (primaryTimerRef.current !== null) window.clearTimeout(primaryTimerRef.current);
    primaryTimerRef.current = window.setTimeout(() => setPrimaryFired(false), 1600);
  }, []);

  const triggerLoading = React.useCallback(() => {
    setLoadingDemo(true);
    if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
    loadingTimerRef.current = window.setTimeout(() => setLoadingDemo(false), 1200);
  }, []);

  React.useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
      if (primaryTimerRef.current !== null) window.clearTimeout(primaryTimerRef.current);
    };
  }, []);

  const cards: readonly Omit<CraftBenchmarkCardProps, "spanFull">[] = [
    // 01. 90 / 9 / 1 Color Restraint
    {
      index: 1,
      category: "visual",
      titleZh: "90 / 9 / 1 色彩分配",
      titleEn: "90 / 9 / 1 color balance",
      locale,
      specimen: (
        <div className="space-y-3">
          <div className="flex h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-surface)] ring-1 ring-[var(--tone-border-subtle)]">
            <span className="h-full w-[90%] bg-[var(--tone-bg-surface)]" />
            <span className="h-full w-[9%] bg-[var(--tone-primary)]" />
            <span className="h-full w-[1%] min-w-[6px] bg-[var(--tone-accent)]" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ToneButton
              variant="primary"
              size="xs"
              className="tone-touch-target"
              onClick={triggerPrimary}
            >
              {t("发布版本", "Ship release")}
            </ToneButton>
            <span className="tone-tabular inline-flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              <Check
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="text-[var(--tone-accent)]"
              />
              <span>
                {primaryFired
                  ? t("已触发主操作", "Primary action")
                  : t("单一视觉焦点", "Single focal accent")}
              </span>
            </span>
          </div>
        </div>
      ),
    },

    // 02. Concentric Corner Math
    {
      index: 2,
      category: "visual",
      titleZh: "同心圆角几何",
      titleEn: "Concentric corner math",
      specMeta: "16 − 6 = 10px",
      locale,
      specimen: (
        <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-[6px]">
          <div className="flex h-10 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("外 16px · 内 10px", "Outer 16px · Inner 10px")}
            </span>
            <span className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              pad 6px
            </span>
          </div>
        </div>
      ),
    },

    // 03. Solid UI & Media-Only Glass Boundary
    {
      index: 3,
      category: "visual",
      titleZh: "实底界面与媒体磨砂",
      titleEn: "Solid UI & media glass",
      locale,
      specimen: (
        <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
          <div className="min-w-0">
            <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("默认全实底纸面", "Crisp solid paper")}
            </div>
            <div className="truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              --tone-bg-surface
            </div>
          </div>
          <ToneGlass
            tier="floating"
            rounded="md"
            className="shrink-0 border-[var(--tone-border)] px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            {t("实底浮层", "Solid overlay")}
          </ToneGlass>
        </div>
      ),
    },

    // 04. Three-Tier Weight Hierarchy (400 / 500 / 600)
    {
      index: 4,
      category: "type",
      titleZh: "三档字重清晰分层",
      titleEn: "Three-tier weight hierarchy",
      specMeta: "400 · 500 · 600",
      locale,
      specimen: (
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("工作区偏好设置", "Workspace preferences")}
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              600
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("访问密钥", "API Keys")}
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              500
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-secondary)]">
              {t("正文轻盈克制，层级自然清晰", "Crisp optical weight without bloat")}
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              400
            </span>
          </div>
        </div>
      ),
    },

    // 05. Tabular Numbers & True Minus
    {
      index: 5,
      category: "type",
      titleZh: "等宽数字与标准负号",
      titleEn: "Tabular figures & true minus",
      specMeta: "tabular-nums",
      locale,
      specimen: (
        <div className="flex items-center justify-between gap-4 py-1">
          <div className="space-y-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <div>{t("云端开销", "Cloud spend")}</div>
            <div>{t("季度营收", "Quarterly rev")}</div>
          </div>
          <div className="tone-tabular space-y-1.5 border-e border-dashed border-[var(--tone-border-strong)] pe-2.5 text-end text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium">
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(-1180.5, {
                locale,
                currency: isChineseLocale(locale) ? "CNY" : "USD",
              })}
            </div>
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(8880.0, {
                locale,
                currency: isChineseLocale(locale) ? "CNY" : "USD",
              })}
            </div>
          </div>
        </div>
      ),
    },

    // 06. Width-Locked Loading Button
    {
      index: 6,
      category: "interaction",
      titleZh: "加载时按钮锁定宽度",
      titleEn: "Width-locked button loading",
      specMeta: "0px shift",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
            <ToneButton
              size="sm"
              variant="primary"
              loading={loadingDemo}
              onClick={triggerLoading}
              className="tone-touch-target"
            >
              {t("保存变更", "Save changes")}
            </ToneButton>
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
          </div>
          <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {loadingDemo
              ? t("宽度恒定不抖动", "Width stays locked")
              : t("点击体验", "Click to test")}
          </span>
        </div>
      ),
    },

    // 07. Action-Specific Microcopy
    {
      index: 7,
      category: "type",
      titleZh: "动词与对象明确清晰",
      titleEn: "Concrete verb + object copy",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton
              size="xs"
              variant="primary"
              className="tone-touch-target"
              onClick={() => setCopyFeedback("save")}
            >
              {t("保存密钥", "Save key")}
            </ToneButton>
            <ToneButton
              size="xs"
              variant="destructive"
              className="tone-touch-target"
              onClick={() => setCopyFeedback("delete")}
            >
              {t("删除密钥", "Delete key")}
            </ToneButton>
          </div>
          <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {copyFeedback === "save"
              ? t("已保存密钥配置", "Key settings saved")
              : copyFeedback === "delete"
                ? t("待确认删除密钥", "Confirm key deletion")
                : t("访问密钥", "API Keys")}
          </span>
        </div>
      ),
    },

    // 08. Double-Ring Keyboard Focus
    {
      index: 8,
      category: "interaction",
      titleZh: "双环键盘焦点",
      titleEn: "Double-ring focus",
      specMeta: ":focus-visible",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToneButton
            variant="secondary"
            size="sm"
            aria-pressed={focusPreview}
            onClick={() => setFocusPreview((v) => !v)}
            style={focusPreview ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
            className="tone-touch-target"
          >
            {t("键盘焦点环", "Keyboard focus")}
          </ToneButton>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("2px 间隙 + 4px 焦点环", "2px gap + 4px ring")}
          </span>
        </div>
      ),
    },

    // 09. Crisp <=250ms Motion
    {
      index: 9,
      category: "interaction",
      titleZh: "迅捷阻尼动效",
      titleEn: "Crisp ≤250ms motion",
      locale,
      specimen: (
        <div className="space-y-2.5">
          <div className="relative h-2 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
            <span
              aria-hidden="true"
              style={{
                width: motionMoved ? "100%" : "28%",
                transition: motionMoved
                  ? "width var(--tone-dur-control) var(--tone-ease-out)"
                  : "width var(--tone-dur-micro) var(--tone-ease-exit)",
              }}
              className="block h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)] motion-reduce:transition-none"
            />
          </div>
          <ToneSegmentedControl<"enter" | "exit">
            ariaLabel={t("切换动效相位", "Toggle motion phase")}
            size="sm"
            fullWidth
            value={motionMoved ? "exit" : "enter"}
            onChange={(next) => setMotionMoved(next === "exit")}
            options={[
              { value: "enter", label: t("160ms 进入", "160ms enter") },
              { value: "exit", label: t("110ms 退出", "110ms exit") },
            ]}
          />
        </div>
      ),
    },

    // 10. Pure Obsidian Dark Elevation + 1px Specular Top Rim
    {
      index: 10,
      category: "visual",
      titleZh: "纯黑与 1px 顶高光",
      titleEn: "Obsidian & 1px rim",
      specMeta: `${IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]} → ${IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg-surface"]}`,
      locale,
      specimen: (
        /* tone-compliance-ignore:start */
        <div className="rounded-[var(--tone-radius-md)] bg-[#0a0a0b] p-2.5">
          <div
            style={{
              boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
            }}
            className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border border-[#262629] bg-[#171719] px-3.5 py-2.5"
          >
            <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[#fafafa]">
              {t("纯黑浮层表面", "Pure obsidian surface")}
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[#b4b4ba]">
              1px rim
            </span>
          </div>
        </div>
        /* tone-compliance-ignore:end */
      ),
    },
  ];

  const visibleCards =
    category === "all" ? cards : cards.filter((card) => card.category === category);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-radius-concentric",
      value: "max(R_out − pad, 2px)",
      note: t("嵌套容器同心圆角", "Concentric nested corner math"),
    },
    {
      token: "--tone-shadow-focus",
      value: "2px bg + 4px accent",
      note: t("双层键盘焦点环", "Double-ring keyboard focus halo"),
    },
    {
      token: "--tone-dur-control",
      value: "160ms / Exit 110ms",
      note: t("常规控件动效上限 ≤250ms", "Standard motion cap ≤250ms"),
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px 0 rgba(255, 255, 255, 0.055)",
      note: t("暗色模式 1px 顶高光", "Dark-mode 1px top catchlight"),
    },
  ];

  const hasMotionCards = category === "all" || category === "interaction";

  const controlBar = (
    <SystemControlBar>
      <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
        <ToneSegmentedControl
          ariaLabel={t("筛选分类", "Filter by category")}
          size="sm"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: t("全部", "All") },
            { value: "visual", label: t("视觉", "Visual") },
            { value: "type", label: t("排版与文案", "Type & Copy") },
            { value: "interaction", label: t("交互", "Interaction") },
          ]}
        />
      </div>
      {hasMotionCards ? (
        <ToneButton
          variant="secondary"
          size="xs"
          className="tone-touch-target"
          onClick={() => {
            triggerLoading();
            setMotionMoved((v) => !v);
          }}
        >
          <Play className="size-3" />
          <span>{t("演示交互", "Play motion")}</span>
        </ToneButton>
      ) : null}
    </SystemControlBar>
  );

  const benchmarkGrid = (
    <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
      {visibleCards.map((card, idx) => (
        <CraftBenchmarkCard
          key={card.index}
          {...card}
          spanFull={visibleCards.length % 2 === 1 && idx === visibleCards.length - 1}
        />
      ))}
    </div>
  );

  if (embedded) {
    return (
      <section
        id="craft-benchmarks"
        data-system-toc={t("品质基准", "Craft Standards")}
        className="min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("品质基准", "Craft Standards")}
        </h2>
        {controlBar}
        <SystemStageFrame id="craft-benchmarks-stage" bare>
          {benchmarkGrid}
        </SystemStageFrame>
        {!hideFooter ? (
          <SystemSpecFooter
            id="reference-tokens-redlines"
            tokensTitle={t("品质基准变量", "Craft Standards Tokens")}
            tokens={tokens}
          />
        ) : null}
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame
        id="craft-benchmarks"
        tocLabel={t("十项品质基准", "Ten craft benchmarks")}
        bare
      >
        {benchmarkGrid}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

function PrinciplesSpecFooter({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const principleCount = TONE_P0_PRINCIPLES.length + TONE_P1_PRINCIPLES.length;
  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value: `${IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]} / ${IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]}`,
      note: t("纯净中性页面底色", "Pure-neutral page ground"),
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-ink",
      value: `${IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]} / ${IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]}`,
      note: t("主文字墨色", "Primary ink"),
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent",
      value: `${IDENTITY_NEUTRAL_THEME.lightVars["--tone-accent"]} / ${IDENTITY_NEUTRAL_THEME.darkVars["--tone-accent"]}`,
      note: t(
        "纯墨默认强调色（可切换 {count} 组预设）",
        "Pure ink default accent ({count} preset families)",
        { count: TONE_PALETTE_FAMILIES.length }
      ),
      swatch: "var(--tone-accent)",
    },
    {
      token: "--tone-radius-concentric",
      value: "max(R_out − pad, 2px)",
      note: t("嵌套容器同心圆角", "Concentric nested corner math"),
    },
    {
      token: "--tone-shadow-focus",
      value: "2px bg + 4px accent",
      note: t("双层键盘焦点环", "Double-ring keyboard focus halo"),
    },
    {
      token: "--tone-dur-control",
      value: "160ms / Exit 110ms",
      note: t("常规控件动效上限 ≤250ms", "Standard motion cap ≤250ms"),
    },
    {
      token: "--tone-specular-top",
      value: IDENTITY_NEUTRAL_THEME.darkVars["--tone-specular-top"] ?? "inset 0 1px 0",
      note: t("暗色模式 1px 顶高光", "Dark-mode 1px top catchlight"),
    },
    {
      token: "TONE_PRINCIPLES",
      value: `${TONE_P0_PRINCIPLES.length} P0 + ${TONE_P1_PRINCIPLES.length} P1`,
      note: t("@tonenote/core {count} 条设计原则定义", "{count} principles in @tonenote/core", {
        count: principleCount,
      }),
    },
    {
      token: "TONE_BRAND_HOUSE",
      value: TONE_BRAND_HOUSE.systemName,
      note: t("品牌名称常量", "Brand name constant"),
    },
  ];

  return <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />;
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function BrandGroupTopic({
  slug,
  locale,
  embedded: _embedded,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "getting-started":
      return <GettingStartedTopic locale={locale} />;
    case "principles":
      return (
        <PrinciplesTopic locale={locale}>
          <RedlinesSection locale={locale} embedded hideFooter />
          <PrinciplesSpecFooter locale={locale} />
        </PrinciplesTopic>
      );
    case "identity":
      return (
        <IdentityTopic locale={locale}>
          <GraphicsTopic locale={locale} embedded hideFooter />
        </IdentityTopic>
      );
    default:
      return null;
  }
}
