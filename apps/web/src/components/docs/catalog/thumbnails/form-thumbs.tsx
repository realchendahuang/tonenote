import {
  AlertCircle,
  Armchair,
  ArrowRight,
  Bold,
  Calendar,
  CalendarClock,
  CalendarRange,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Clock,
  Code2,
  FileText,
  FolderOpen,
  Italic,
  Link2,
  List,
  ListFilter,
  Minus,
  Moon,
  MoveHorizontal,
  PenLine,
  Pipette,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Sunrise,
  Sunset,
  Underline,
  Upload,
  X,
} from "lucide-react";
import type * as React from "react";
import {
  CatalogFrame,
  HAIRLINE_GRID_STYLE,
  SpecimenAvatar,
  SpecimenBar,
  SpecimenDot,
  SpecimenPill,
  T12,
  T13,
  T16,
  T20,
} from "./shared";

/**
 * Pure-static, zero-prose, language-neutral Tone UI v1.3 visual specimens
 * for all 32 form components in `form-entries.tsx`.
 *
 * Stage envelope: `h-[172px] px-4 py-5` (132px inner height, 236-252px width).
 * Zero React hooks, zero event handlers, zero native form controls, zero locale copy.
 */

const ICON_PROPS = { strokeWidth: 1.5, absoluteStrokeWidth: true } as const;

/* Precomputed deterministic smile-arc geometry for ArcSliderThumb (72% level). */
const ARC_CX = 80;
const ARC_CY = -32;
const ARC_R = 82;
const ARC_START_DEG = 132;
const ARC_END_DEG = 48;
const ARC_LEVEL = 0.72;
const ARC_ACTIVE_DEG = ARC_START_DEG + (ARC_END_DEG - ARC_START_DEG) * ARC_LEVEL;

function arcPoint(deg: number, radius: number): { x: number; y: number } {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((ARC_CX + radius * Math.cos(rad)).toFixed(2)),
    y: Number((ARC_CY + radius * Math.sin(rad)).toFixed(2)),
  };
}

const ARC_P0 = arcPoint(ARC_START_DEG, ARC_R);
const ARC_P1 = arcPoint(ARC_END_DEG, ARC_R);
const ARC_PA = arcPoint(ARC_ACTIVE_DEG, ARC_R);
const ARC_TRACK_D = `M ${ARC_P0.x} ${ARC_P0.y} A ${ARC_R} ${ARC_R} 0 0 0 ${ARC_P1.x} ${ARC_P1.y}`;
const ARC_ACTIVE_D = `M ${ARC_P0.x} ${ARC_P0.y} A ${ARC_R} ${ARC_R} 0 0 0 ${ARC_PA.x} ${ARC_PA.y}`;
const ARC_TICKS = Array.from({ length: 13 }, (_, idx) => {
  const ratio = idx / 12;
  const deg = ARC_START_DEG + (ARC_END_DEG - ARC_START_DEG) * ratio;
  const inner = arcPoint(deg, ARC_R + 8);
  const outer = arcPoint(deg, ARC_R + (idx % 3 === 0 ? 13 : 11));
  return { idx, inner, outer, active: ratio <= ARC_LEVEL + 0.01 };
});

/* -------------------------------------------------------------------------- */
/* 1. Input                                                                   */
/* -------------------------------------------------------------------------- */

export function InputThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[232px]">
      <div className="flex h-10 w-full items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-3 shadow-[var(--tone-shadow-xs)] ring-2 ring-[var(--tone-ring)]">
        <Search className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <SpecimenBar tone="ink" width="w-20" />
          <span
            aria-hidden="true"
            className="h-3.5 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
          />
        </div>
        <span
          aria-hidden="true"
          className={`shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 ${T12} leading-none font-medium text-[var(--tone-ink-muted)]`}
        >
          ⌘K
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Input Group                                                             */
/* -------------------------------------------------------------------------- */

export function InputGroupThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[236px] space-y-2">
      <div className="flex h-8 w-full items-stretch overflow-hidden rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex shrink-0 items-center border-e border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 text-[var(--tone-ink-muted)]">
          <Link2 className="size-3.5" {...ICON_PROPS} />
        </div>
        <div className="flex min-w-0 flex-1 items-center px-2.5">
          <SpecimenBar tone="ink" width="w-20" />
        </div>
        <div
          className={`flex shrink-0 items-center border-s border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 font-mono ${T12} text-[var(--tone-ink-muted)]`}
        >
          /
        </div>
      </div>

      <div className="flex h-8 w-full items-stretch overflow-hidden rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)]">
        <div
          className={`flex shrink-0 items-center border-e border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 ${T12} font-medium text-[var(--tone-ink-muted)]`}
        >
          $
        </div>
        <div
          className={`tone-tabular flex min-w-0 flex-1 items-center px-2.5 ${T13} font-medium text-[var(--tone-ink)]`}
        >
          1,240
        </div>
        <div
          className={`tone-tabular flex shrink-0 items-center border-s border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 ${T12} text-[var(--tone-ink-muted)]`}
        >
          .00
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Textarea                                                                */
/* -------------------------------------------------------------------------- */

export function TextareaThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[232px] border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] p-3">
      <div className="space-y-2">
        <SpecimenBar tone="ink" width="w-full" />
        <SpecimenBar tone="secondary" width="w-5/6" />
        <div className="flex items-center gap-1">
          <SpecimenBar tone="secondary" width="w-1/2" />
          <span
            aria-hidden="true"
            className="h-3 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
          />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5">
        <SpecimenBar tone="faint" width="w-10" height="h-1" />
        <div className="flex items-center gap-2">
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            48/160
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 10 10"
            className="size-2.5 text-[var(--tone-border-strong)]"
          >
            <line x1="3" y1="9" x2="9" y2="3" stroke="currentColor" strokeWidth="1.2" />
            <line x1="6.5" y1="9" x2="9" y2="6.5" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Number Field                                                            */
/* -------------------------------------------------------------------------- */

export function NumberFieldThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[196px] flex-col items-center gap-2">
      <div className="flex h-10 w-full items-stretch overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex w-10 shrink-0 items-center justify-center border-e border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
          <Minus className="size-3.5" {...ICON_PROPS} />
        </div>
        <div
          className={`tone-tabular flex flex-1 items-center justify-center ${T16} font-semibold text-[var(--tone-ink)]`}
        >
          42
        </div>
        <div className="flex w-10 shrink-0 items-center justify-center border-s border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
          <Plus className="size-3.5" {...ICON_PROPS} />
        </div>
      </div>
      <div className="flex items-center gap-2 text-[var(--tone-ink-muted)]">
        <SpecimenBar tone="faint" width="w-8" height="h-1" />
        <MoveHorizontal className="size-3.5" {...ICON_PROPS} />
        <SpecimenBar tone="faint" width="w-8" height="h-1" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Checkbox                                                                */
/* -------------------------------------------------------------------------- */

export function CheckboxThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[192px] space-y-2.5">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
        >
          <Check className="size-3" {...ICON_PROPS} />
        </span>
        <SpecimenBar tone="ink" width="w-24" />
      </div>

      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
        >
          <Minus className="size-3" {...ICON_PROPS} />
        </span>
        <SpecimenBar tone="secondary" width="w-28" />
      </div>

      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.65)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
        />
        <SpecimenBar tone="muted" width="w-20" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Checkbox Group                                                          */
/* -------------------------------------------------------------------------- */

export function CheckboxGroupThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[220px] space-y-1.5">
      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
        >
          <Check className="size-3" {...ICON_PROPS} />
        </span>
        <SpecimenBar tone="ink" width="w-20" />
      </div>

      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
        >
          <Check className="size-3" {...ICON_PROPS} />
        </span>
        <SpecimenBar tone="ink" width="w-24" />
      </div>

      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.65)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
        />
        <SpecimenBar tone="muted" width="w-16" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Radio Group                                                             */
/* -------------------------------------------------------------------------- */

export function RadioGroupThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[220px] space-y-1.5">
      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)]"
        >
          <span className="size-1.5 rounded-full bg-[var(--tone-ink-on-primary)]" />
        </span>
        <SpecimenBar tone="ink" width="w-20" />
      </div>

      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-full border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
        />
        <SpecimenBar tone="muted" width="w-24" />
      </div>

      <div className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2">
        <span
          aria-hidden="true"
          className="size-4 shrink-0 rounded-full border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
        />
        <SpecimenBar tone="muted" width="w-16" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Switch                                                                  */
/* -------------------------------------------------------------------------- */

export function SwitchThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[200px] space-y-3">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-6 w-11 shrink-0 items-center justify-end rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] p-0.5 shadow-[var(--tone-shadow-xs)]"
        >
          <span className="size-5 rounded-full bg-[var(--tone-switch-thumb-checked)] shadow-[var(--tone-shadow-xs)]" />
        </span>
        <SpecimenBar tone="ink" width="w-24" />
      </div>

      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-6 w-11 shrink-0 items-center justify-start rounded-[var(--tone-radius-pill)] bg-[var(--tone-switch-track)] p-0.5"
        >
          <span className="size-5 rounded-full bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]" />
        </span>
        <SpecimenBar tone="muted" width="w-20" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Slider                                                                  */
/* -------------------------------------------------------------------------- */

export function SliderThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[224px] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="secondary" width="w-14" />
        <span className={`tone-tabular ${T13} leading-none font-medium text-[var(--tone-ink)]`}>
          64%
        </span>
      </div>
      <div className="flex items-center gap-2.5">
        <Moon className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <div className="relative h-1.5 flex-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-control-track)]">
          <div className="h-full w-[64%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-[64%] flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]"
          >
            <span className="size-1 rounded-full bg-[var(--tone-primary)]" />
          </span>
        </div>
        <Sun className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <div className="flex items-center justify-between px-6">
        {[0, 1, 2, 3, 4].map((tick) => (
          <span key={tick} aria-hidden="true" className="h-1 w-px bg-[var(--tone-border-strong)]" />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Arc Slider                                                             */
/* -------------------------------------------------------------------------- */

export function ArcSliderThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[180px] flex-col items-center">
      <span
        className={`tone-tabular ${T20} leading-none font-semibold tracking-tight text-[var(--tone-ink)]`}
      >
        72%
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 160 68"
        className="mt-1 h-[68px] w-[160px] overflow-visible"
      >
        {ARC_TICKS.map((tick) => (
          <line
            key={tick.idx}
            x1={tick.inner.x}
            y1={tick.inner.y}
            x2={tick.outer.x}
            y2={tick.outer.y}
            stroke={tick.active ? "var(--tone-ink-muted)" : "var(--tone-border-strong)"}
            strokeWidth={tick.idx % 3 === 0 ? 1.4 : 1}
            strokeLinecap="round"
          />
        ))}
        <path
          d={ARC_TRACK_D}
          fill="none"
          stroke="var(--tone-control-track)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={ARC_ACTIVE_D}
          fill="none"
          stroke="var(--tone-primary)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          cx={ARC_PA.x}
          cy={ARC_PA.y}
          r="6"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-primary)"
          strokeWidth="2"
        />
        <circle cx={ARC_PA.x} cy={ARC_PA.y} r="1.8" fill="var(--tone-primary)" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Preset Tile                                                            */
/* -------------------------------------------------------------------------- */

export function PresetTileThumb(): React.ReactElement {
  const tiles = [
    { key: "morning", Icon: Sunrise, active: true, width: "w-10" },
    { key: "focus", Icon: Sun, active: false, width: "w-9" },
    { key: "lounge", Icon: Armchair, active: false, width: "w-11" },
    { key: "dusk", Icon: Sunset, active: false, width: "w-8" },
  ] as const;

  return (
    <div className="grid w-full max-w-[204px] grid-cols-2 gap-2">
      {tiles.map(({ key, Icon, active, width }) => (
        <div
          key={key}
          className={
            active
              ? "relative flex flex-col items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-3 py-2.5 shadow-[var(--tone-shadow-xs)]"
              : "flex flex-col items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5"
          }
        >
          {active ? (
            <SpecimenDot tone="primary" size="xs" className="absolute end-1.5 top-1.5" />
          ) : null}
          <Icon
            className={`size-4 ${active ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"}`}
            {...ICON_PROPS}
          />
          <SpecimenBar tone={active ? "ink" : "muted"} width={width} height="h-1" />
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Select                                                                 */
/* -------------------------------------------------------------------------- */

export function SelectThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[208px] space-y-1.5">
      <div className="flex h-8 items-center justify-between rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="ink" width="w-20" />
        <ChevronDown className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="space-y-0.5 p-1 shadow-[var(--tone-shadow-sm)]">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5">
          <SpecimenBar tone="ink" width="w-20" />
          <Check className="size-3 text-[var(--tone-ink)]" {...ICON_PROPS} />
        </div>
        <div className="flex items-center px-2 py-1.5">
          <SpecimenBar tone="muted" width="w-24" />
        </div>
        <div className="flex items-center px-2 py-1.5">
          <SpecimenBar tone="muted" width="w-14" />
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. Combobox                                                               */
/* -------------------------------------------------------------------------- */

export function ComboboxThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[216px] shadow-[var(--tone-shadow-sm)]">
      <div className="flex items-center gap-1.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <Search className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <SpecimenBar tone="ink" width="w-12" />
        <span
          aria-hidden="true"
          className="h-3 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
        />
        <ChevronsUpDown
          className="ms-auto size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          {...ICON_PROPS}
        />
      </div>
      <div className="space-y-0.5 p-1">
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <Check className="size-3 text-[var(--tone-ink)]" {...ICON_PROPS} />
            <SpecimenBar tone="ink" width="w-16" />
          </div>
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            12
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-3 shrink-0" />
            <SpecimenBar tone="muted" width="w-20" />
          </div>
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>8</span>
        </div>
        <div className="flex items-center justify-between gap-2 px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-3 shrink-0" />
            <SpecimenBar tone="muted" width="w-14" />
          </div>
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            14
          </span>
        </div>
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 14. OTP Input                                                              */
/* -------------------------------------------------------------------------- */

export function OtpInputThumb(): React.ReactElement {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {["4", "8", "2"].map((digit, idx) => (
        <span
          key={idx}
          className={`tone-tabular flex h-10 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] ${T16} font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
        >
          {digit}
        </span>
      ))}
      <span
        aria-hidden="true"
        className="h-0.5 w-2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
      />
      <span className="flex h-10 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] ring-2 ring-[var(--tone-ring)]">
        <span
          aria-hidden="true"
          className="h-4 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
        />
      </span>
      <span className="flex h-10 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <SpecimenDot tone="muted" size="xs" />
      </span>
      <span className="flex h-10 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <SpecimenDot tone="muted" size="xs" />
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 15. Tag Input                                                              */
/* -------------------------------------------------------------------------- */

export function TagInputThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[232px] rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] p-2 shadow-[var(--tone-shadow-xs)]">
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { key: "t1", width: "w-9", tone: "ink" },
            { key: "t2", width: "w-11", tone: "secondary" },
            { key: "t3", width: "w-7", tone: "secondary" },
          ] as const
        ).map((tag) => (
          <span
            key={tag.key}
            className="flex h-6 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2"
          >
            <SpecimenBar tone={tag.tone} width={tag.width} height="h-1" />
            <X className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          </span>
        ))}
        <div className="flex h-6 items-center gap-1 px-1">
          <SpecimenBar tone="muted" width="w-8" height="h-1" />
          <span
            aria-hidden="true"
            className="h-3.5 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 16. Calendar                                                               */
/* -------------------------------------------------------------------------- */

export function CalendarThumb(): React.ReactElement {
  const days = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  return (
    <CatalogFrame className="max-w-[224px] p-2">
      <div className="mb-1.5 flex items-center justify-between px-0.5">
        <ChevronLeft className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <span className={`tone-tabular ${T12} leading-none font-semibold text-[var(--tone-ink)]`}>
          2026 · 12
        </span>
        <ChevronRight className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <div className="mb-1 grid grid-cols-7 gap-1 px-0.5">
        {[0, 1, 2, 3, 4, 5, 6].map((col) => (
          <span
            key={col}
            aria-hidden="true"
            className="mx-auto block h-0.5 w-3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
          />
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((day) => {
          const isSelected = day === 10;
          const isToday = day === 14;
          return (
            <span
              key={day}
              className={`tone-tabular flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] ${T12} leading-none ${
                isSelected
                  ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)]"
                  : isToday
                    ? "border border-[var(--tone-border-control)] font-medium text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)]"
              }`}
            >
              {day}
            </span>
          );
        })}
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 17. Date Picker                                                            */
/* -------------------------------------------------------------------------- */

export function DatePickerThumb(): React.ReactElement {
  const days = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

  return (
    <div className="w-full max-w-[216px] space-y-1.5">
      <div className="flex h-8 items-center justify-between gap-2 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-2">
          <Calendar className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          <span className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink)]`}>
            2026-12-10
          </span>
        </div>
        <ChevronDown className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="p-1.5 shadow-[var(--tone-shadow-sm)]">
        <div className="grid grid-cols-7 gap-0.5">
          {days.map((day) => {
            const active = day === 10;
            return (
              <span
                key={day}
                className={`tone-tabular flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] ${T12} leading-none ${
                  active
                    ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-muted)]"
                }`}
              >
                {day}
              </span>
            );
          })}
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 18. Date Range Picker                                                      */
/* -------------------------------------------------------------------------- */

export function DateRangePickerThumb(): React.ReactElement {
  const days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

  return (
    <div className="w-full max-w-[232px] space-y-1.5">
      <div className="flex h-8 items-center justify-between gap-1.5 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <CalendarRange className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <div className="flex items-center gap-1.5">
          <span className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink)]`}>
            12/03
          </span>
          <ArrowRight className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          <span className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink)]`}>
            12/09
          </span>
        </div>
        <ChevronDown className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="p-1.5 shadow-[var(--tone-shadow-sm)]">
        <div className="grid grid-cols-7 gap-y-0.5">
          {days.map((day) => {
            const isCap = day === 3 || day === 9;
            const inRange = day > 3 && day < 9;
            return (
              <span
                key={day}
                className={`tone-tabular flex h-6 items-center justify-center ${T12} leading-none ${
                  isCap
                    ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)]"
                    : inRange
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)]"
                }`}
              >
                {day}
              </span>
            );
          })}
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 19. File Dropzone                                                          */
/* -------------------------------------------------------------------------- */

export function FileDropzoneThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[228px] space-y-2">
      <div className="flex flex-col items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-control)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
        <span className="flex size-7 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
          <Upload className="size-3.5" {...ICON_PROPS} />
        </span>
        <SpecimenBar tone="secondary" width="w-20" height="h-1" />
        <SpecimenBar tone="faint" width="w-12" height="h-1" />
      </div>
      <CatalogFrame className="flex items-center gap-2 px-2.5 py-1.5">
        <FileText className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <div className="min-w-0 flex-1 space-y-1">
          <SpecimenBar tone="ink" width="w-16" height="h-1" />
          <div className="h-1 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-control-track)]">
            <div className="h-full w-3/4 rounded-[var(--tone-radius-pill)] bg-[var(--tone-success-solid)]" />
          </div>
        </div>
        <Check className="size-3.5 shrink-0 text-[var(--tone-success-ink)]" {...ICON_PROPS} />
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 20. Form                                                                   */
/* -------------------------------------------------------------------------- */

export function FormThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[224px] space-y-2 p-2.5">
      <div className="space-y-1">
        <SpecimenBar tone="secondary" width="w-12" height="h-1" />
        <div className="flex h-6 items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-2">
          <SpecimenBar tone="ink" width="w-16" height="h-1" />
          <SpecimenDot tone="success" size="xs" />
        </div>
      </div>

      <div className="space-y-1">
        <SpecimenBar tone="secondary" width="w-10" height="h-1" />
        <div className="flex h-6 items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-danger)] bg-[var(--tone-bg-input)] px-2">
          <SpecimenBar tone="muted" width="w-12" height="h-1" />
          <SpecimenDot tone="danger" size="xs" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 pt-0.5">
        <span className="flex h-5 w-10 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <SpecimenBar tone="muted" width="w-5" height="h-1" />
        </span>
        <span className="flex h-5 w-12 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]">
          <SpecimenBar tone="on-primary" width="w-6" height="h-1" />
        </span>
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 21. Field                                                                  */
/* -------------------------------------------------------------------------- */

export function FieldThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[216px] space-y-1.5">
      <div className="flex items-center gap-1">
        <SpecimenBar tone="ink" width="w-16" />
        <span className={`${T12} leading-none font-semibold text-[var(--tone-danger-ink)]`}>*</span>
      </div>
      <div className="flex h-9 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-danger)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="secondary" width="w-24" />
        <AlertCircle className="size-3.5 shrink-0 text-[var(--tone-danger-ink)]" {...ICON_PROPS} />
      </div>
      <SpecimenBar tone="faint" width="w-32" height="h-1" />
      <div className="flex items-center gap-1.5">
        <SpecimenDot tone="danger" size="xs" />
        <SpecimenBar tone="danger" width="w-24" height="h-1" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 22. Field Group                                                            */
/* -------------------------------------------------------------------------- */

export function FieldGroupThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2 p-2.5">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] pb-1.5">
        <SpecimenBar tone="ink" width="w-16" />
        <SpecimenBar tone="faint" width="w-8" height="h-1" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <SpecimenBar tone="secondary" width="w-10" height="h-1" />
          <div className="flex h-6 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-1.5">
            <SpecimenBar tone="ink" width="w-12" height="h-1" />
          </div>
        </div>
        <div className="space-y-1">
          <SpecimenBar tone="secondary" width="w-12" height="h-1" />
          <div className="flex h-6 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-1.5">
            <SpecimenBar tone="secondary" width="w-14" height="h-1" />
          </div>
        </div>
        <div className="col-span-2 space-y-1">
          <SpecimenBar tone="secondary" width="w-14" height="h-1" />
          <div className="flex h-6 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-1.5">
            <SpecimenBar tone="muted" width="w-28" height="h-1" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 23. Filter Bar                                                             */
/* -------------------------------------------------------------------------- */

export function FilterBarThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[244px] space-y-2">
      <div className="flex items-center gap-1.5">
        <div className="flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 shadow-[var(--tone-shadow-xs)]">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="muted" width="w-6" height="h-1" />
          <span aria-hidden="true" className="h-3 w-px bg-[var(--tone-border)]" />
          <SpecimenBar tone="ink" width="w-8" height="h-1" />
          <X className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        </div>
        <div className="flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenDot tone="warning" size="xs" />
          <SpecimenBar tone="ink" width="w-7" height="h-1" />
          <X className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <SpecimenPill tone="selected" />
          <SpecimenPill tone="subtle" />
        </div>
        <div className="flex h-6 items-center gap-1 rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-border-control)] px-2 text-[var(--tone-ink-muted)]">
          <ListFilter className="size-3" {...ICON_PROPS} />
          <Plus className="size-3" {...ICON_PROPS} />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 24. Time Picker                                                            */
/* -------------------------------------------------------------------------- */

export function TimePickerThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[196px] space-y-1.5">
      <div className="flex h-8 items-center justify-between rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-2">
          <Clock className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          <span className={`tone-tabular ${T13} leading-none font-semibold text-[var(--tone-ink)]`}>
            09:30
          </span>
        </div>
        <ChevronDown className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] p-1 shadow-[var(--tone-shadow-sm)]">
        <div className={`tone-tabular space-y-0.5 pe-1 text-center ${T12}`}>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">08</div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] py-0.5 font-semibold text-[var(--tone-ink)]">
            09
          </div>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">10</div>
        </div>
        <div className={`tone-tabular space-y-0.5 ps-1 text-center ${T12}`}>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">15</div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] py-0.5 font-semibold text-[var(--tone-ink)]">
            30
          </div>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">45</div>
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 25. Date Time Picker                                                       */
/* -------------------------------------------------------------------------- */

export function DateTimePickerThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[236px] space-y-1.5">
      <div className="flex h-8 items-center justify-between gap-2 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-2">
          <CalendarClock
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            {...ICON_PROPS}
          />
          <span className={`tone-tabular ${T12} leading-none font-medium text-[var(--tone-ink)]`}>
            12-10 · 14:30
          </span>
        </div>
        <ChevronDown className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="grid grid-cols-[1fr_64px] divide-x divide-[var(--tone-border-subtle)] shadow-[var(--tone-shadow-sm)]">
        <div className="grid grid-cols-7 gap-1 p-2">
          {Array.from({ length: 21 }, (_, idx) => {
            const active = idx === 9;
            return (
              <span
                key={idx}
                aria-hidden="true"
                className={`h-3 rounded-[calc(var(--tone-radius-sm)*0.5)] ${
                  active ? "bg-[var(--tone-primary)]" : "bg-[var(--tone-bg-recessed)]"
                }`}
              />
            );
          })}
        </div>
        <div className={`tone-tabular space-y-0.5 p-1 text-center ${T12}`}>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">14:00</div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] py-0.5 font-semibold text-[var(--tone-ink)]">
            14:30
          </div>
          <div className="py-0.5 text-[var(--tone-ink-muted)]">15:00</div>
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 26. Tree Select                                                            */
/* -------------------------------------------------------------------------- */

export function TreeSelectThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[216px] space-y-1.5">
      <div className="flex h-7 items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="ink" width="w-20" />
        <ChevronDown className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="space-y-0.5 p-1.5 shadow-[var(--tone-shadow-sm)]">
        <div className="flex items-center gap-1.5 px-1 py-1">
          <ChevronDown className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          <FolderOpen className="size-3 text-[var(--tone-ink-secondary)]" {...ICON_PROPS} />
          <SpecimenBar tone="secondary" width="w-16" height="h-1" />
        </div>
        <div className="ms-2.5 space-y-0.5 border-s border-[var(--tone-border)] ps-2">
          <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1">
            <div className="flex items-center gap-1.5">
              <SpecimenDot tone="primary" size="xs" />
              <SpecimenBar tone="ink" width="w-16" height="h-1" />
            </div>
            <Check className="size-3 text-[var(--tone-ink)]" {...ICON_PROPS} />
          </div>
          <div className="flex items-center gap-1.5 px-1.5 py-1">
            <SpecimenDot tone="muted" size="xs" />
            <SpecimenBar tone="muted" width="w-14" height="h-1" />
          </div>
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 27. Cascader                                                               */
/* -------------------------------------------------------------------------- */

export function CascaderThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[232px] space-y-1.5">
      <div className="flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="muted" width="w-9" height="h-1" />
        <span className={`${T12} leading-none text-[var(--tone-ink-muted)]`}>/</span>
        <SpecimenBar tone="ink" width="w-12" height="h-1" />
        <ChevronDown className="ms-auto size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>
      <CatalogFrame className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] shadow-[var(--tone-shadow-sm)]">
        <div className="space-y-0.5 p-1">
          <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1.5">
            <SpecimenBar tone="ink" width="w-12" height="h-1" />
            <ChevronRight className="size-3 text-[var(--tone-ink)]" {...ICON_PROPS} />
          </div>
          <div className="flex items-center justify-between px-1.5 py-1.5">
            <SpecimenBar tone="muted" width="w-10" height="h-1" />
            <ChevronRight className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
          </div>
        </div>
        <div className="space-y-0.5 p-1">
          <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1.5">
            <SpecimenBar tone="ink" width="w-12" height="h-1" />
            <Check className="size-3 text-[var(--tone-ink)]" {...ICON_PROPS} />
          </div>
          <div className="flex items-center px-1.5 py-1.5">
            <SpecimenBar tone="muted" width="w-10" height="h-1" />
          </div>
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 28. Mention Input                                                          */
/* -------------------------------------------------------------------------- */

export function MentionInputThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[224px] space-y-1.5">
      <div className="flex h-8 items-center gap-1.5 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="secondary" width="w-7" height="h-1" />
        <span className="flex items-center gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5">
          <span className={`${T12} leading-none font-semibold text-[var(--tone-ink)]`}>@</span>
          <SpecimenBar tone="ink" width="w-7" height="h-1" />
        </span>
        <span
          aria-hidden="true"
          className="h-3.5 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
        />
      </div>
      <CatalogFrame className="space-y-0.5 p-1 shadow-[var(--tone-shadow-sm)]">
        <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1">
          <SpecimenAvatar size="xs" tone="primary" />
          <SpecimenBar tone="ink" width="w-16" height="h-1" />
          <span className={`ms-auto font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            @
          </span>
        </div>
        <div className="flex items-center gap-2 px-2 py-1">
          <SpecimenAvatar size="xs" tone="neutral" />
          <SpecimenBar tone="muted" width="w-14" height="h-1" />
          <span className={`ms-auto font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
            #
          </span>
        </div>
      </CatalogFrame>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 29. Color Picker                                                           */
/* -------------------------------------------------------------------------- */

export function ColorPickerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[216px] space-y-2.5 p-2.5 shadow-[var(--tone-shadow-sm)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-info-solid)]"
          />
          <span className={`font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}>
            #
          </span>
          <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
        </div>
        <Pipette className="size-3.5 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
      </div>

      <div
        aria-hidden="true"
        className="relative h-3 w-full rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--tone-danger-solid), var(--tone-warning-solid), var(--tone-success-solid), var(--tone-info-solid), var(--tone-ai-solid))",
        }}
      >
        <span className="absolute top-1/2 left-[72%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--tone-bg-surface)] bg-[var(--tone-info-solid)] shadow-[var(--tone-shadow-xs)]" />
      </div>

      <div className="flex items-center justify-between gap-1.5">
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
        />
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-solid)]"
        />
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-solid)]"
        />
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-solid)]"
        />
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-info-solid)] ring-2 ring-[var(--tone-ring)]"
        />
        <span
          aria-hidden="true"
          className="size-5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-ai-solid)]"
        />
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 30. Rich Text Editor                                                       */
/* -------------------------------------------------------------------------- */

export function RichTextEditorThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[228px]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
        <div className="flex items-center gap-0.5">
          <span className="flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]">
            <Bold className="size-3" {...ICON_PROPS} />
          </span>
          <span className="flex size-6 items-center justify-center text-[var(--tone-ink-muted)]">
            <Italic className="size-3" {...ICON_PROPS} />
          </span>
          <span className="flex size-6 items-center justify-center text-[var(--tone-ink-muted)]">
            <Underline className="size-3" {...ICON_PROPS} />
          </span>
          <span className="flex size-6 items-center justify-center text-[var(--tone-ink-muted)]">
            <List className="size-3" {...ICON_PROPS} />
          </span>
          <span className="flex size-6 items-center justify-center text-[var(--tone-ink-muted)]">
            <Code2 className="size-3" {...ICON_PROPS} />
          </span>
        </div>
        <span className={`tone-tabular pe-0.5 ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          128
        </span>
      </div>
      <div className="space-y-2 p-2.5">
        <SpecimenBar tone="ink" height="h-2" width="w-24" />
        <div className="flex items-center gap-1.5">
          <SpecimenBar tone="secondary" width="w-12" />
          <SpecimenBar tone="ink" height="h-2" width="w-14" />
          <SpecimenBar tone="secondary" width="w-10" />
        </div>
        <div className="flex items-center gap-1">
          <SpecimenBar tone="muted" width="w-28" />
          <span
            aria-hidden="true"
            className="h-3 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
          />
        </div>
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 31. Signature Pad                                                          */
/* -------------------------------------------------------------------------- */

export function SignaturePadThumb(): React.ReactElement {
  return (
    <CatalogFrame className="relative max-w-[232px] p-2.5" style={HAIRLINE_GRID_STYLE}>
      <span
        aria-hidden="true"
        className="absolute end-2 top-2 flex size-5 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.75)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]"
      >
        <RotateCcw className="size-3" {...ICON_PROPS} />
      </span>
      <svg aria-hidden="true" viewBox="0 0 184 54" className="h-14 w-full">
        <path
          d="M 18 40 C 26 12, 42 8, 46 28 C 49 42, 58 18, 69 26 C 78 33, 84 15, 95 24 C 103 31, 114 20, 126 26 C 138 32, 152 24, 166 28"
          fill="none"
          stroke="var(--tone-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 32 45 C 68 41, 114 39, 158 43"
          fill="none"
          stroke="var(--tone-ink-muted)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="mt-1 flex items-center justify-between border-t border-dashed border-[var(--tone-border-strong)] pt-1.5">
        <PenLine className="size-3 text-[var(--tone-ink-muted)]" {...ICON_PROPS} />
        <SpecimenBar tone="faint" width="w-16" height="h-1" />
      </div>
    </CatalogFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 32. Transfer                                                               */
/* -------------------------------------------------------------------------- */

export function TransferThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[244px] items-stretch">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
          <SpecimenBar tone="secondary" width="w-10" height="h-1" />
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>2</span>
        </div>
        <div className="space-y-1.5 p-2">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="flex size-3.5 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.5)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
            >
              <Check className="size-2.5" {...ICON_PROPS} />
            </span>
            <SpecimenBar tone="ink" width="w-12" height="h-1" />
          </div>
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-3.5 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.5)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
            />
            <SpecimenBar tone="muted" width="w-10" height="h-1" />
          </div>
        </div>
      </div>

      <div className="flex w-7 shrink-0 flex-col items-center justify-center gap-1.5 border-x border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] py-2">
        <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          <ChevronRight className="size-3 rtl:rotate-180" {...ICON_PROPS} />
        </span>
        <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
          <ChevronLeft className="size-3 rtl:rotate-180" {...ICON_PROPS} />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
          <SpecimenBar tone="ink" width="w-10" height="h-1" />
          <span className={`tone-tabular ${T12} leading-none text-[var(--tone-ink-muted)]`}>1</span>
        </div>
        <div className="space-y-1.5 p-2">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-3.5 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.5)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
            />
            <SpecimenBar tone="secondary" width="w-12" height="h-1" />
          </div>
        </div>
      </div>
    </CatalogFrame>
  );
}
