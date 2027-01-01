import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneToggleGroup } from "@registry/systems/brands/tone/modules/ui/toggle-group";
import type { Locale } from "@tonenote/core";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import { AiProgressiveStage } from "@/components/site/ai-progressive-stage";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_GROUP_LABEL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentResetButton,
  ContentShell,
  ContentStickyBar,
} from "@/components/site/content-shell";
import {
  AI_FLAGSHIP_PROMPT,
  AI_MACHINE_LINKS,
  AI_PROMPT_GROUPS,
  AI_PROMPT_ITEMS,
  resolvePromptLocale,
  type AiPromptGroupId,
  type AiPromptItem,
} from "@/data/ai-prompts";
import { useLocaleCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

type PromptFilter = "all" | AiPromptGroupId;

const AI_SVG_MOTION =
  "transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

const AI_TACTILE_CARD_CLS =
  "tone-card tone-focus group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-3 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const AI_TACTILE_STAGE_CLS =
  "w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none";

function AiWorkflowGraphic({ id }: { id: AiPromptGroupId }) {
  if (id === "start") {
    return (
      <svg
        viewBox="0 0 200 84"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g>
          <rect
            x="18"
            y="16"
            width="86"
            height="52"
            rx="8"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />
          <path
            d="M30 34l5 4.2-5 4.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.88"
          />
          <line
            x1="39"
            y1="42.4"
            x2="46"
            y2="42.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
          <rect
            x="52"
            y="36.5"
            width="40"
            height="3.2"
            rx="1.6"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="30"
            y="51"
            width="54"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </g>

        <line
          x1="108"
          y1="42"
          x2="132"
          y2="42"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.1"
          strokeDasharray="2.5 2.5"
        />
        <circle
          className={`${AI_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
          cx="120"
          cy="42"
          r="2.4"
          fill="currentColor"
          fillOpacity="0.85"
        />

        <g
          className={`${AI_SVG_MOTION} [transform-origin:158px_42px] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100`}
        >
          <path
            d="M158 19 L180 26 V42 C180 54 170 62 158 66 C146 62 136 54 136 42 V26 Z"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.86"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M150.5 42.5l5 5 10-10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.88"
          />
        </g>
      </svg>
    );
  }

  if (id === "build") {
    return (
      <svg
        viewBox="0 0 200 84"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          <line x1="20" y1="24" x2="180" y2="24" />
          <line x1="20" y1="60" x2="180" y2="60" />
          <line x1="64" y1="10" x2="64" y2="74" />
          <line x1="128" y1="10" x2="128" y2="74" />
        </g>
        <rect
          x="24"
          y="14"
          width="152"
          height="56"
          rx="8"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.1"
        />
        <line
          x1="64"
          y1="14"
          x2="64"
          y2="70"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <rect x="32" y="23" width="24" height="4" rx="2" fill="currentColor" fillOpacity="0.8" />
        <rect x="32" y="33" width="20" height="3" rx="1.5" fill="currentColor" fillOpacity="0.22" />
        <rect x="32" y="41" width="22" height="3" rx="1.5" fill="currentColor" fillOpacity="0.18" />
        <rect x="32" y="49" width="16" height="3" rx="1.5" fill="currentColor" fillOpacity="0.14" />

        <g
          className={`${AI_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="73"
            y="22"
            width="44"
            height="18"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <rect
            x="123"
            y="22"
            width="44"
            height="18"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.88"
          />
        </g>
        <rect
          x="73"
          y="46"
          width="94"
          height="16"
          rx="4.5"
          fill="currentColor"
          fillOpacity="0.05"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <rect
          x="81"
          y="52.5"
          width="44"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.3"
        />
      </svg>
    );
  }

  if (id === "review") {
    return (
      <svg
        viewBox="0 0 200 84"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="15"
          width="74"
          height="54"
          rx="7.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1.1"
        />
        <rect x="29" y="24" width="32" height="4" rx="2" fill="currentColor" fillOpacity="0.6" />
        <rect x="29" y="34" width="54" height="14" rx="4" fill="currentColor" fillOpacity="0.08" />
        <rect
          x="29"
          y="54"
          width="36"
          height="3.2"
          rx="1.6"
          fill="currentColor"
          fillOpacity="0.2"
        />

        <g
          className={`${AI_SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="104"
            y="15"
            width="76"
            height="54"
            rx="7.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          {[28, 42, 56].map((cy, idx) => (
            <g key={cy}>
              <circle
                cx="118"
                cy={cy}
                r="4.2"
                fill="currentColor"
                fillOpacity={idx === 0 ? "0.9" : "0.14"}
              />
              <path
                d={`M116 ${cy + 0.2}l1.5 1.5 2.7-3`}
                fill="none"
                stroke={idx === 0 ? "var(--tone-bg-surface)" : "currentColor"}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="128"
                y={cy - 1.5}
                width={idx === 1 ? "38" : "30"}
                height="3"
                rx="1.5"
                fill="currentColor"
                fillOpacity={idx === 0 ? "0.7" : "0.26"}
              />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "theme") {
    return (
      <svg
        viewBox="0 0 200 84"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g>
          <rect
            x="22"
            y="22"
            width="24"
            height="40"
            rx="6"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect
            className={`${AI_SVG_MOTION} group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
            x="49"
            y="22"
            width="24"
            height="40"
            rx="6"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
          <rect
            className={`${AI_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
            x="76"
            y="22"
            width="24"
            height="40"
            rx="6"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </g>

        <rect
          x="112"
          y="18"
          width="54"
          height="38"
          rx="6"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.26"
          strokeWidth="1.1"
        />
        <rect
          x="120"
          y="26"
          width="24"
          height="3.2"
          rx="1.6"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <rect x="120" y="34" width="36" height="13" rx="3" fill="currentColor" fillOpacity="0.08" />
        <g
          className={`${AI_SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="150"
            y="28"
            width="28"
            height="40"
            rx="5.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          <rect
            x="156"
            y="36"
            width="16"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.78"
          />
          <rect
            x="156"
            y="43"
            width="16"
            height="14"
            rx="3"
            fill="currentColor"
            fillOpacity="0.1"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 84"
      className="block h-auto w-full text-[var(--tone-ink)]"
      aria-hidden="true"
    >
      <g
        className={`${AI_SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
      >
        <rect x="20" y="25" width="38" height="4" rx="2" fill="currentColor" fillOpacity="0.82" />
        <rect x="20" y="35" width="48" height="4" rx="2" fill="currentColor" fillOpacity="0.36" />
        <rect x="20" y="45" width="30" height="4" rx="2" fill="currentColor" fillOpacity="0.22" />
        <rect x="20" y="55" width="42" height="4" rx="2" fill="currentColor" fillOpacity="0.14" />
      </g>

      <line
        x1="72"
        y1="42"
        x2="92"
        y2="42"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />

      <g
        className={`${AI_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
      >
        <rect
          x="94"
          y="16"
          width="86"
          height="52"
          rx="8"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="104"
          y="25"
          width="34"
          height="3.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity="0.82"
        />
        <rect
          x="104"
          y="34"
          width="66"
          height="11"
          rx="4"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="0.9"
        />
        <rect x="104" y="50" width="30" height="10" rx="5" fill="currentColor" fillOpacity="0.88" />
        <rect
          x="139"
          y="50"
          width="31"
          height="10"
          rx="5"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="0.9"
        />
      </g>
    </svg>
  );
}

function AiEndpointGraphic({ id }: { id: string }) {
  if (id === "skill-md") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <g
          className={`${AI_SVG_MOTION} group-hover:-translate-y-[2px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="64"
            y="14"
            width="152"
            height="72"
            rx="9"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <rect
            x="78"
            y="26"
            width="54"
            height="4.5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect
            x="78"
            y="38"
            width="96"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <rect
            x="78"
            y="47"
            width="84"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            x="78"
            y="56"
            width="66"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <rect
            x="166"
            y="58"
            width="38"
            height="18"
            rx="5"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
          <text
            x="185"
            y="71.2"
            textAnchor="middle"
            fontSize="12"
            fontWeight="500"
            fill="currentColor"
            fillOpacity="0.82"
          >
            L0
          </text>
        </g>
      </svg>
    );
  }

  if (id === "start-md") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="28"
          y="34"
          width="64"
          height="32"
          rx="8.5"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.84"
          strokeWidth="1.3"
        />
        <path
          d="M42 46l4.5 4-4.5 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.88"
        />
        <rect
          x="52"
          y="48.5"
          width="26"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.34"
        />

        <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.1">
          <path d="M92 50 C118 50, 122 26, 152 26" />
          <line x1="92" y1="50" x2="152" y2="50" />
          <path d="M92 50 C118 50, 122 74, 152 74" />
        </g>
        <circle
          className={`${AI_SVG_MOTION} group-hover:translate-x-[6px] motion-reduce:group-hover:translate-x-0`}
          cx="120"
          cy="50"
          r="2.6"
          fill="currentColor"
          fillOpacity="0.88"
        />

        <g
          className={`${AI_SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
        >
          {[16, 40, 64].map((y, idx) => (
            <g key={y}>
              <rect
                x="154"
                y={y}
                width="96"
                height="20"
                rx="6"
                fill="var(--tone-bg-surface)"
                stroke="currentColor"
                strokeOpacity={idx === 1 ? "0.48" : "0.2"}
                strokeWidth="1.1"
              />
              <rect
                x="166"
                y={y + 8.5}
                width={idx === 1 ? "56" : "44"}
                height="3"
                rx="1.5"
                fill="currentColor"
                fillOpacity={idx === 1 ? "0.78" : "0.28"}
              />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "retrieval-map") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="28"
          y="37"
          width="48"
          height="26"
          rx="6.5"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <rect
          x="40"
          y="48.5"
          width="24"
          height="3"
          rx="1.5"
          fill="var(--tone-bg-surface)"
          fillOpacity="0.92"
        />

        <g fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.1">
          <path d="M76 50 H98 V25 H118" />
          <line x1="76" y1="50" x2="118" y2="50" />
          <path d="M98 50 V75 H118" />
        </g>

        <g
          className={`${AI_SVG_MOTION} group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0`}
        >
          {[
            { y: 15, w1: 42, w2: 52, strong: true },
            { y: 40, w1: 36, w2: 64, strong: false },
            { y: 65, w1: 46, w2: 40, strong: false },
          ].map((row) => (
            <g key={row.y}>
              <rect
                x="118"
                y={row.y}
                width="134"
                height="20"
                rx="5.5"
                fill="var(--tone-bg-surface)"
                stroke="currentColor"
                strokeOpacity={row.strong ? "0.48" : "0.2"}
                strokeWidth="1.1"
              />
              <rect
                x="128"
                y={row.y + 8.5}
                width={row.w1}
                height="3"
                rx="1.5"
                fill="currentColor"
                fillOpacity={row.strong ? "0.82" : "0.45"}
              />
              <rect
                x={136 + row.w1}
                y={row.y + 8.5}
                width={row.w2}
                height="3"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.18"
              />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (id === "llms-txt") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <line
          x1="48"
          y1="20"
          x2="48"
          y2="80"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        {[24, 41, 58, 75].map((cy, idx) => (
          <circle
            key={cy}
            cx="48"
            cy={cy}
            r="3"
            fill={idx === 0 ? "currentColor" : "var(--tone-bg-surface)"}
            stroke="currentColor"
            strokeOpacity={idx === 0 ? "0.9" : "0.35"}
            strokeWidth="1.2"
          />
        ))}

        <g
          className={`${AI_SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="64"
            y="15"
            width="172"
            height="18"
            rx="5.5"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="1.1"
          />
          <rect
            x="76"
            y="22.5"
            width="76"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.82"
          />
          <rect
            x="196"
            y="22.5"
            width="28"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
        </g>

        {[33, 50, 67].map((y, idx) => (
          <g key={y}>
            <rect
              x="64"
              y={y}
              width="172"
              height="16"
              rx="5"
              fill="var(--tone-bg-surface)"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <rect
              x="76"
              y={y + 6.5}
              width={idx === 0 ? "96" : idx === 1 ? "80" : "64"}
              height="3"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.26"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (id === "audit-rules") {
    return (
      <svg
        viewBox="0 0 280 100"
        className="block h-auto w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="44"
          y="14"
          width="192"
          height="72"
          rx="9"
          fill="var(--tone-bg-surface)"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.1"
        />

        {[32, 50, 68].map((cy, idx) => (
          <g key={cy}>
            <circle
              cx="66"
              cy={cy}
              r="5.5"
              fill="currentColor"
              fillOpacity={idx === 0 ? "0.9" : "0.14"}
            />
            <path
              d={`M63.4 ${cy + 0.2}l1.8 1.8 3.6-3.8`}
              fill="none"
              stroke={idx === 0 ? "var(--tone-bg-surface)" : "currentColor"}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="80"
              y={cy - 1.6}
              width={idx === 0 ? "82" : idx === 1 ? "68" : "74"}
              height="3.2"
              rx="1.6"
              fill="currentColor"
              fillOpacity={idx === 0 ? "0.78" : "0.28"}
            />
          </g>
        ))}

        <g
          className={`${AI_SVG_MOTION} [transform-origin:206px_50px] group-hover:scale-[1.06] motion-reduce:group-hover:scale-100`}
        >
          <circle
            cx="206"
            cy="50"
            r="16"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <text
            x="206"
            y="54.5"
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            fill="currentColor"
            fillOpacity="0.88"
          >
            0
          </text>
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
      <rect
        x="42"
        y="16"
        width="196"
        height="68"
        rx="9"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.1"
      />
      <line
        x1="64"
        y1="38"
        x2="216"
        y2="38"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M96 38 C114 38, 114 62, 134 62 H174 C190 62, 192 38, 208 38"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="72"
        cy="38"
        r="4"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="96"
        cy="38"
        r="4"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="144"
        cy="62"
        r="4"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        cx="174"
        cy="62"
        r="4"
        fill="var(--tone-bg-surface)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle
        className={`${AI_SVG_MOTION} group-hover:translate-x-[4px] motion-reduce:group-hover:translate-x-0`}
        cx="208"
        cy="38"
        r="5"
        fill="currentColor"
        fillOpacity="0.9"
      />
    </svg>
  );
}

interface PromptRowProps {
  readonly item: AiPromptItem;
  readonly locale: Locale;
  readonly toneCopyLocale: "zh" | "en";
  readonly selectedOptionId: string;
  readonly isExpanded: boolean;
  readonly onOptionChange: (optionId: string) => void;
  readonly onToggleExpand: () => void;
}

function PromptRow({
  item,
  locale,
  toneCopyLocale,
  selectedOptionId,
  isExpanded,
  onOptionChange,
  onToggleExpand,
}: PromptRowProps) {
  const t = useLocaleCopy("ai", locale);
  const title = t(item.zhTitle, item.enTitle);
  const isEnglishPrompt = resolvePromptLocale(locale) === "en";
  const promptDir = isEnglishPrompt ? "ltr" : undefined;
  const fullPrompt = item.buildPrompt(locale, selectedOptionId);
  const newlineIdx = fullPrompt.indexOf("\n");
  const firstLine = newlineIdx >= 0 ? fullPrompt.slice(0, newlineIdx) : fullPrompt;
  const restLines = newlineIdx >= 0 ? fullPrompt.slice(newlineIdx + 1) : "";
  const panelId = `ai-prompt-body-${item.id}`;
  const hasOptions = Boolean(item.options && item.options.length > 0);

  return (
    <li className="min-w-0 py-5">
      <div className="flex min-w-0 items-start justify-between gap-4">
        <h3 className="min-w-0 flex-1 pt-1 text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.4] font-medium text-[var(--tone-ink)]">
          {title}
        </h3>
        <ToneCopyButton
          value={fullPrompt}
          variant="secondary"
          size="sm"
          label={t("复制", "Copy")}
          copiedLabel={t("已复制", "Copied")}
          locale={toneCopyLocale}
          className="tone-touch-target shrink-0"
        />
      </div>

      {hasOptions && item.options ? (
        <div className="mt-2.5 min-w-0">
          {item.optionControl === "toggle-group" ? (
            <ToneToggleGroup
              ariaLabel={title}
              size="sm"
              multiple={false}
              locale={toneCopyLocale}
              value={[selectedOptionId]}
              onValueChange={(next) => {
                const picked = next[0];
                if (picked) onOptionChange(picked);
              }}
              className="flex flex-wrap items-center gap-1"
              items={item.options.map((opt) => ({
                value: opt.id,
                label: t(opt.zhLabel, opt.enLabel),
              }))}
            />
          ) : (
            <div className="tone-no-scrollbar tone-scroll-fade-r -mx-2 -my-1 max-w-[calc(100%+1rem)] overflow-x-auto px-2 py-1 pe-6 sm:mx-0 sm:my-0 sm:max-w-full sm:overflow-visible sm:[mask-image:none] sm:p-0">
              <ToneSegmentedControl<string>
                ariaLabel={title}
                size="sm"
                locale={toneCopyLocale}
                value={selectedOptionId}
                onChange={onOptionChange}
                className="sm:flex-wrap"
                options={item.options.map((opt) => ({
                  value: opt.id,
                  label: t(opt.zhLabel, opt.enLabel),
                }))}
              />
            </div>
          )}
        </div>
      ) : null}

      <div className="mt-2.5 flex min-w-0 items-start justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3">
        <div className="min-w-0 flex-1">
          <p
            dir={promptDir}
            className={`m-0 text-start text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.65] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)] [unicode-bidi:isolate] ${
              isExpanded ? "" : "line-clamp-2"
            }`}
          >
            {firstLine}
          </p>
          {restLines ? (
            <ToneCollapse id={panelId} open={isExpanded}>
              <pre
                dir={promptDir}
                className="m-0 pt-2 text-start font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.68] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] [unicode-bidi:isolate]"
              >
                {restLines}
              </pre>
            </ToneCollapse>
          ) : null}
        </div>

        {restLines ? (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={onToggleExpand}
            className="tone-focus tone-touch-target inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{isExpanded ? t("收起", "Collapse") : t("展开全文", "Show full")}</span>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              absoluteStrokeWidth
              className={`size-3.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] motion-reduce:transition-none ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        ) : null}
      </div>
    </li>
  );
}

export function AiPage() {
  const { locale } = useGallery();
  const t = useLocaleCopy("ai", locale);

  const [selectedGroup, setSelectedGroup] = React.useState<PromptFilter>("all");
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});
  const [expandedIds, setExpandedIds] = React.useState<ReadonlySet<string>>(() => new Set());

  const toneCopyLocale: "zh" | "en" = locale === "zh" || locale === "zh-tw" ? "zh" : "en";
  const isEnglishPrompt = resolvePromptLocale(locale) === "en";
  const promptDir = isEnglishPrompt ? "ltr" : undefined;

  React.useEffect(() => {
    document.title = t("给 AI 用 ｜ Tone UI", "For AI — Tone UI");
  }, [t]);

  const flagshipTitle = t(AI_FLAGSHIP_PROMPT.zhTitle, AI_FLAGSHIP_PROMPT.enTitle);
  const flagshipPrompt = AI_FLAGSHIP_PROMPT.buildPrompt(
    locale,
    AI_FLAGSHIP_PROMPT.defaultOptionId ?? ""
  );

  const visibleGroups =
    selectedGroup === "all"
      ? AI_PROMPT_GROUPS
      : AI_PROMPT_GROUPS.filter((group) => group.id === selectedGroup);

  const showFlagship = selectedGroup === "all" || selectedGroup === "start";

  const scrollStageTopIfPast = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("ai-stage");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 110) {
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant";
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const handleGroupChange = React.useCallback(
    (next: PromptFilter) => {
      setSelectedGroup(next);
      window.requestAnimationFrame(scrollStageTopIfPast);
    },
    [scrollStageTopIfPast]
  );

  const getOptionId = (item: AiPromptItem) =>
    selectedOptions[item.id] ?? item.defaultOptionId ?? item.options?.[0]?.id ?? "";

  const sidebar = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <nav aria-label={t("AI", "For AI")} className={CONTENT_SIDEBAR_NAV}>
        <button
          type="button"
          onClick={() => handleGroupChange("all")}
          aria-current={selectedGroup === "all" ? "true" : undefined}
          className={`${CONTENT_SIDEBAR_ROW(selectedGroup === "all")} cursor-pointer`}
        >
          <span className="truncate">{t("全部", "All")}</span>
        </button>

        <div className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
          {AI_PROMPT_GROUPS.map((group) => {
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleGroupChange(group.id)}
                aria-current={active ? "true" : undefined}
                className={`${CONTENT_SIDEBAR_ROW(active)} cursor-pointer`}
              >
                <span className="min-w-0 flex-1 truncate">{t(group.zhTitle, group.enTitle)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 border-t border-[var(--tone-border-subtle)] pt-3">
          <div className={CONTENT_SIDEBAR_GROUP_LABEL}>
            {t("机器可读端点", "Machine-readable endpoints")}
          </div>
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {AI_MACHINE_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={CONTENT_SIDEBAR_ROW(false)}
                >
                  <span
                    dir="ltr"
                    className="min-w-0 flex-1 truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]"
                  >
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );

  return (
    <ContentShell sidebar={sidebar}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={t("AI", "For AI")} />

        <ContentStickyBar
          trailing={
            selectedGroup !== "all" ? (
              <ContentResetButton locale={locale} onClick={() => handleGroupChange("all")} />
            ) : null
          }
        >
          <ToneSegmentedControl<PromptFilter>
            ariaLabel={t("筛选指令分类", "Filter prompt category")}
            size="sm"
            locale={toneCopyLocale}
            value={selectedGroup}
            onChange={handleGroupChange}
            className="tone-no-scrollbar tone-scroll-fade-r -mx-2 -my-1 max-w-[calc(100%+1rem)] flex-nowrap overflow-x-auto px-2 py-1 pe-6 sm:mx-0 sm:my-0 sm:max-w-full sm:flex-wrap sm:overflow-visible sm:[mask-image:none] sm:p-0 sm:pe-0 max-sm:[&_button]:px-2.5"
            options={[
              { value: "all", label: t("全部", "All") },
              ...AI_PROMPT_GROUPS.map((group) => ({
                value: group.id,
                label: t(group.zhTitle, group.enTitle),
              })),
            ]}
          />
        </ContentStickyBar>

        {/* ── Active Stage ── */}
        <div
          id="ai-stage"
          className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] space-y-8 pb-12"
        >
          {/* 1. Flagship Hero Card — Single Primary CTA */}
          {showFlagship ? (
            <section
              aria-labelledby="ai-flagship-heading"
              className="min-w-0 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="ai-flagship-heading"
                  className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                >
                  {flagshipTitle}
                </h2>
                <ToneCopyButton
                  value={flagshipPrompt}
                  variant="primary"
                  size="sm"
                  label={t("复制 Prompt", "Copy Prompt")}
                  copiedLabel={t("已复制", "Copied")}
                  locale={toneCopyLocale}
                  className="tone-touch-target w-full shrink-0 sm:w-auto"
                />
              </div>

              <div className="mt-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
                <pre
                  dir={promptDir}
                  className="m-0 text-start font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.68] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] [unicode-bidi:isolate]"
                >
                  {flagshipPrompt}
                </pre>
              </div>
            </section>
          ) : null}

          {/* 2. Visual Workflow Entry Cards (all-categories view) */}
          {selectedGroup === "all" ? (
            <div
              role="group"
              aria-label={t("筛选指令分类", "Filter prompt category")}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            >
              {AI_PROMPT_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleGroupChange(group.id)}
                  className={AI_TACTILE_CARD_CLS}
                >
                  <div className={AI_TACTILE_STAGE_CLS}>
                    <AiWorkflowGraphic id={group.id} />
                  </div>
                  <span className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {t(group.zhTitle, group.enTitle)}
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {/* 3. Progressive Disclosure Context Footprint */}
          {selectedGroup === "all" ? <AiProgressiveStage locale={locale} /> : null}

          {/* 4. Flat Editorial Prompt Sections */}
          <div className="min-w-0 space-y-10">
            {visibleGroups.map((group) => {
              const groupItems = AI_PROMPT_ITEMS.filter((item) => item.group === group.id);
              const headingId = `ai-group-${group.id}`;
              return (
                <section
                  key={group.id}
                  id={`ai-section-${group.id}`}
                  aria-labelledby={selectedGroup === "all" ? headingId : undefined}
                  aria-label={selectedGroup === "all" ? undefined : t(group.zhTitle, group.enTitle)}
                  className="min-w-0"
                >
                  {selectedGroup === "all" ? (
                    <h2
                      id={headingId}
                      className="mb-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                    >
                      {t(group.zhTitle, group.enTitle)}
                    </h2>
                  ) : null}

                  <ul
                    className={`m-0 list-none divide-y divide-[var(--tone-border-subtle)] p-0 ${
                      selectedGroup === "all" ? "border-t border-[var(--tone-border-subtle)]" : ""
                    }`}
                  >
                    {groupItems.map((item) => (
                      <PromptRow
                        key={item.id}
                        item={item}
                        locale={locale}
                        toneCopyLocale={toneCopyLocale}
                        selectedOptionId={getOptionId(item)}
                        isExpanded={expandedIds.has(item.id)}
                        onOptionChange={(optionId) =>
                          setSelectedOptions((prev) => ({ ...prev, [item.id]: optionId }))
                        }
                        onToggleExpand={() =>
                          setExpandedIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(item.id)) next.delete(item.id);
                            else next.add(item.id);
                            return next;
                          })
                        }
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* 5. Machine-Readable Endpoints — Tactile SVG Cards */}
          <section
            aria-labelledby="ai-endpoints-heading"
            className="min-w-0 space-y-3 border-t border-[var(--tone-border)] pt-6"
          >
            <h2
              id="ai-endpoints-heading"
              className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {t("机器可读端点", "Machine-readable endpoints")}
            </h2>
            <nav aria-label={t("机器可读端点", "Machine-readable endpoints")}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {AI_MACHINE_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={AI_TACTILE_CARD_CLS}
                  >
                    <div className={AI_TACTILE_STAGE_CLS}>
                      <AiEndpointGraphic id={link.id} />
                    </div>
                    <span
                      dir="ltr"
                      className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                    >
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>
            </nav>
          </section>
        </div>
      </article>
    </ContentShell>
  );
}
