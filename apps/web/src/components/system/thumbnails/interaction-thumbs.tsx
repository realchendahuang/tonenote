import { Bell, Check, Undo2, Volume2, X } from "lucide-react";
import type * as React from "react";
import { HAIRLINE_GRID_STYLE, SpecimenBar, SpecimenFrame, SpecimenStage, T12, T14 } from "./shared";

/**
 * Pure-static visual specimen thumbnails for Interaction (5) + Guidelines (5)
 * topics on `/guidelines` (Tone UI v1.3 · TN-BRAND-111).
 * - Zero interactive state, zero event handlers, zero copy/i18n hooks.
 * - Consumes `--tone-*` semantic tokens exclusively (Light + Dark reactive).
 */

/* ── Group 3: Interaction (5) ── */

export function StatesThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="max-w-[240px] p-3">
        <div className="grid grid-cols-2 gap-2.5">
          {/* 1. Default surface control */}
          <div className="flex h-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 shadow-[var(--tone-shadow-xs)]">
            <SpecimenBar tone="secondary" width="w-11" height="h-1.5" />
          </div>

          {/* 2. Selected accent control */}
          <div className="flex h-10 items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] px-2.5 text-[var(--tone-accent-ink)]">
            <Check
              aria-hidden="true"
              className="size-3.5 shrink-0"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="accent" width="w-8" height="h-1.5" />
          </div>

          {/* 3. Loading control with crisp static partial spinner arc */}
          <div className="flex h-10 items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none">
              <circle cx="8" cy="8" r="5.5" stroke="var(--tone-border-strong)" strokeWidth="2" />
              <path
                d="M 8 2.5 A 5.5 5.5 0 0 1 13.5 8"
                stroke="var(--tone-ink)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <SpecimenBar tone="default" width="w-8" height="h-1.5" />
          </div>

          {/* 4. Disabled low-contrast muted control */}
          <div className="flex h-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border)] bg-[var(--tone-bg-disabled)] px-2.5">
            <span
              aria-hidden="true"
              className="block h-1.5 w-11 shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-disabled)] opacity-[var(--tone-opacity-disabled,0.45)]"
            />
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function KeyboardsThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="flex h-[116px] max-w-[236px] items-center justify-center p-3">
        <div
          dir="ltr"
          className="flex items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-accent)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 shadow-[var(--tone-shadow-focus)]"
        >
          {(["⌘", "K"] as const).map((key) => (
            <kbd
              key={key}
              className={`inline-flex size-11 items-center justify-center rounded-[var(--tone-radius-md)] border border-b-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] font-sans ${T14} font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
            >
              {key}
            </kbd>
          ))}
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function TouchGesturesThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="relative flex h-[118px] max-w-[236px] items-center justify-center p-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={HAIRLINE_GRID_STYLE}
        />

        {/* Minimal numeric 44 corner marker */}
        <span
          className={`tone-tabular absolute end-2.5 top-2.5 z-10 rounded-[var(--tone-radius-sm)] border border-[var(--tone-accent-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono ${T12} leading-none font-semibold text-[var(--tone-accent-ink)]`}
        >
          44
        </span>

        {/* Crosshair guides + true 44×44 dashed hit-target halo */}
        <div className="relative z-10 flex size-[76px] items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--tone-accent)]/30"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 start-1/2 w-px -translate-x-1/2 bg-[var(--tone-accent)]/30 rtl:translate-x-1/2"
          />

          <div className="relative flex size-[44px] items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]">
            <span className="flex size-[28px] items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
              <Bell
                aria-hidden="true"
                className="size-3.5 shrink-0"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </span>
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

const MOTION_GHOSTS = [
  { id: "g1", posClass: "start-[7%]", sizeClass: "size-3", opacityClass: "opacity-15" },
  { id: "g2", posClass: "start-[22%]", sizeClass: "size-3.5", opacityClass: "opacity-30" },
  { id: "g3", posClass: "start-[42%]", sizeClass: "size-4", opacityClass: "opacity-50" },
  { id: "g4", posClass: "start-[65%]", sizeClass: "size-[18px]", opacityClass: "opacity-70" },
] as const;

export function MotionThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="flex h-[120px] max-w-[244px] flex-col justify-between gap-2.5 p-3">
        {/* Top: damped-spring response curve */}
        <div className="relative h-[54px] w-full overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 44"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <line
              x1="6"
              y1="14"
              x2="194"
              y2="14"
              stroke="var(--tone-border-strong)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line x1="6" y1="38" x2="194" y2="38" stroke="var(--tone-border)" strokeWidth="1" />
            <path
              d="M 6 38 C 22 38, 30 6, 54 6 C 72 6, 78 18, 96 18 C 112 18, 118 12.5, 134 12.5 C 150 12.5, 162 14, 194 14"
              stroke="var(--tone-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="6" cy="38" r="2.5" fill="var(--tone-border-strong)" />
            <circle cx="194" cy="14" r="3" fill="var(--tone-accent)" />
          </svg>
        </div>

        {/* Bottom: horizontal track with progressive ghost circles settling into solid dot */}
        <div
          dir="ltr"
          className="relative flex h-8 w-full items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-[var(--tone-border-strong)]/60"
          />
          {MOTION_GHOSTS.map((ghost) => (
            <span
              key={ghost.id}
              aria-hidden="true"
              className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-[var(--tone-accent)] ${ghost.posClass} ${ghost.sizeClass} ${ghost.opacityClass}`}
            />
          ))}
          <span
            aria-hidden="true"
            className="absolute end-1.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-[var(--tone-accent)] shadow-[var(--tone-shadow-xs)] ring-2 ring-[var(--tone-bg-surface)]"
          />
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

const WAVEFORM_BARS = [
  { id: "w0", height: 18, tone: "bg-[var(--tone-border-strong)]" },
  { id: "w1", height: 32, tone: "bg-[var(--tone-border-strong)]" },
  { id: "w2", height: 50, tone: "bg-[var(--tone-ink-secondary)]" },
  { id: "w3", height: 70, tone: "bg-[var(--tone-ink)]" },
  { id: "w4", height: 88, tone: "bg-[var(--tone-accent)]" },
  { id: "w5", height: 100, tone: "bg-[var(--tone-accent)]" },
  { id: "w6", height: 88, tone: "bg-[var(--tone-accent)]" },
  { id: "w7", height: 70, tone: "bg-[var(--tone-ink)]" },
  { id: "w8", height: 50, tone: "bg-[var(--tone-ink-secondary)]" },
  { id: "w9", height: 32, tone: "bg-[var(--tone-border-strong)]" },
  { id: "w10", height: 18, tone: "bg-[var(--tone-border-strong)]" },
] as const;

export function SoundHapticsThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="flex h-[116px] max-w-[244px] items-center gap-3 px-4 py-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
          <Volume2
            aria-hidden="true"
            className="size-4 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </span>

        <div
          aria-hidden="true"
          className="relative flex h-14 flex-1 items-center justify-between gap-1 px-0.5"
        >
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--tone-border)]" />
          {WAVEFORM_BARS.map((bar) => (
            <span
              key={bar.id}
              style={{ height: `${bar.height}%` }}
              className={`relative z-10 w-1.5 rounded-[var(--tone-radius-pill)] ${bar.tone}`}
            />
          ))}
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

/* ── Group 4: Guidelines (5) ── */

export function WritingThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="flex max-w-[244px] flex-col divide-y divide-[var(--tone-border-subtle)]">
        {/* Top: wordy struck-through copy */}
        <div className="flex items-start gap-2.5 bg-[var(--tone-bg-subtle)]/70 p-3">
          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
            <X aria-hidden="true" className="size-2.5" strokeWidth={2} absoluteStrokeWidth />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-2 py-0.5">
            <div className="relative flex w-full items-center">
              <SpecimenBar tone="default" width="w-full" height="h-1.5" className="opacity-45" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-muted)]"
              />
            </div>
            <div className="relative flex w-[82%] items-center">
              <SpecimenBar tone="default" width="w-full" height="h-1.5" className="opacity-45" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-muted)]"
              />
            </div>
          </div>
        </div>

        {/* Bottom: terse crisp high-contrast copy */}
        <div className="flex items-center gap-2.5 bg-[var(--tone-bg-surface)] px-3 py-3.5">
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
            <Check aria-hidden="true" className="size-2.5" strokeWidth={2.25} absoluteStrokeWidth />
          </span>
          <SpecimenBar tone="ink" width="w-[54%]" height="h-2" />
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function EnteringDataThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="max-w-[244px] space-y-2.5 p-3">
        {/* Top: active focused field with caret + success check */}
        <div className="flex h-9 w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-shadow-input-focus)]">
          <div className="flex min-w-0 items-center gap-1">
            <SpecimenBar tone="ink" width="w-[74px]" height="h-1.5" />
            <span
              aria-hidden="true"
              className="h-3.5 w-[1.5px] shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)]"
            />
          </div>
          <Check
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-success-ink)]"
            strokeWidth={2}
            absoluteStrokeWidth
          />
        </div>

        {/* Bottom: compact error field + minimal danger indicator bar */}
        <div className="space-y-1.5">
          <div className="flex h-8 w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-solid)] bg-[var(--tone-bg-input)] px-2.5">
            <SpecimenBar tone="secondary" width="w-[56px]" height="h-1.5" />
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-[var(--tone-danger-solid)]"
            />
          </div>
          <div className="flex items-center gap-1.5 ps-0.5">
            <SpecimenBar tone="danger" width="w-16" height="h-1" />
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

const CHART_BARS = [
  { id: "c0", height: 34, active: false },
  { id: "c1", height: 58, active: false },
  { id: "c2", height: 82, active: true },
  { id: "c3", height: 48, active: false },
  { id: "c4", height: 68, active: false },
] as const;

export function ChartingThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="max-w-[244px] p-3">
        <div dir="ltr" className="relative h-[94px] w-full px-1.5 pt-2.5 pb-0.5">
          {/* Faint horizontal gridlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2.5 bottom-0.5 flex flex-col justify-between"
          >
            <span className="h-px w-full bg-[var(--tone-border-subtle)]" />
            <span className="h-px w-full bg-[var(--tone-border-subtle)]" />
            <span className="h-px w-full bg-[var(--tone-border-subtle)]" />
            <span className="h-px w-full bg-[var(--tone-border)]" />
          </div>

          {/* 5 evenly spaced bars + subtle SVG sparkline */}
          <div className="relative h-full w-full">
            <div className="relative grid h-full grid-cols-5 items-end gap-2.5">
              {CHART_BARS.map((bar) => (
                <div key={bar.id} className="relative flex h-full items-end">
                  <span
                    aria-hidden="true"
                    style={{ height: `${bar.height}%` }}
                    className={`relative block w-full rounded-t-[var(--tone-radius-sm)] ${
                      bar.active ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                    }`}
                  >
                    {bar.active ? (
                      <span className="absolute start-1/2 -top-1.5 z-10 size-3 -translate-x-1/2 rounded-full border-2 border-[var(--tone-bg-surface)] bg-[var(--tone-accent)] shadow-[var(--tone-shadow-xs)]" />
                    ) : null}
                  </span>
                </div>
              ))}
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
            >
              <polyline
                points="16,66 58,42 100,18 142,52 184,32"
                stroke="var(--tone-accent)"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function FeedbackThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="flex w-full max-w-[244px] min-w-0 flex-col gap-2.5">
        {/* Top: subtle status banner strip */}
        <div className="flex h-9 w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-xs)]">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-[var(--tone-info-solid)]"
            />
            <SpecimenBar tone="default" width="w-[62%]" height="h-1.5" />
          </div>
          <SpecimenBar tone="muted" width="w-6" height="h-1.5" />
        </div>

        {/* Bottom: elevated toast bar with success dot, abstract bars, and Undo2 chip */}
        <div className="flex min-h-[50px] w-full items-center justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] px-3 py-2.5 shadow-[var(--tone-shadow-md)]">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-soft)]"
            >
              <span className="size-2 rounded-full bg-[var(--tone-success-solid)]" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <SpecimenBar tone="ink" width="w-[82%]" height="h-1.5" />
              <SpecimenBar tone="muted" width="w-[52%]" height="h-1" />
            </div>
          </div>
          <span className="flex size-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-accent-ink)]">
            <Undo2
              aria-hidden="true"
              className="size-3.5 shrink-0"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
          </span>
        </div>
      </div>
    </SpecimenStage>
  );
}

export function ModalityThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="relative flex h-[122px] w-full max-w-[244px] min-w-0 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        {/* Faint abstract background layout lines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between p-3 opacity-70"
        >
          <div className="flex items-center justify-between gap-2">
            <SpecimenBar tone="default" width="w-12" height="h-1.5" />
            <div className="flex items-center gap-1.5">
              <SpecimenBar tone="muted" width="w-5" height="h-1.5" />
              <SpecimenBar tone="muted" width="w-5" height="h-1.5" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-12 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2">
              <SpecimenBar tone="muted" width="w-[70%]" height="h-1" />
            </div>
            <div className="h-12 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2">
              <SpecimenBar tone="muted" width="w-[55%]" height="h-1" />
            </div>
          </div>
          <SpecimenBar tone="muted" width="w-[45%]" height="h-1.5" />
        </div>

        {/* Scrim */}
        <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

        {/* Centered elevated modal card */}
        <div className="relative z-10 w-[76%] max-w-[186px] space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-3 shadow-[var(--tone-shadow-lg)]">
          <div className="space-y-1.5">
            <SpecimenBar tone="ink" width="w-[62%]" height="h-1.5" />
            <SpecimenBar tone="muted" width="w-[88%]" height="h-1" />
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <span
              aria-hidden="true"
              className="h-5 w-10 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
            />
            <span
              aria-hidden="true"
              className="h-5 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
            />
          </div>
        </div>
      </div>
    </SpecimenStage>
  );
}
