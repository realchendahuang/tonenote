import { ArrowUp, Check, Cpu, Layers, Monitor, Smartphone, Tablet, X } from "lucide-react";
import type * as React from "react";
import { SpecimenBar, SpecimenFrame, SpecimenStage, T12 } from "./shared";

/**
 * Pure-static visual specimen thumbnails for Resilience (2) and Architecture (4)
 * topics in `/guidelines`:
 * - AccessibilityThumb, I18nRtlThumb
 * - TokensThumb, ComponentArchitectureThumb, PlatformsThumb, GenerativeAiThumb
 */

/* ── Resilience (2) ── */

export function AccessibilityThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="space-y-3 p-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2.5 ${T12} leading-none font-semibold tracking-[0.04em] text-[var(--tone-ink-on-primary)]`}
          >
            <Check
              aria-hidden="true"
              className="size-3 shrink-0"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
            <span>AA</span>
          </span>

          <div
            aria-hidden="true"
            className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-accent)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-focus)]"
          >
            <span className="size-2 shrink-0 rounded-full bg-[var(--tone-accent)]" />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
        </div>

        <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3">
          <div
            aria-hidden="true"
            className="h-3 w-full rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--tone-bg-subtle), var(--tone-border-strong) 36%, var(--tone-ink-muted) 68%, var(--tone-ink))",
            }}
          />
          <div aria-hidden="true" className="flex items-center justify-between px-0.5">
            <span className="h-1.5 w-px bg-[var(--tone-border-strong)]" />
            <span className="h-1.5 w-px bg-[var(--tone-border-strong)]" />
            <span className="h-1.5 w-px bg-[var(--tone-ink-muted)]" />
            <span className="size-1.5 rounded-full bg-[var(--tone-success-solid)]" />
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function I18nRtlThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="space-y-2.5 p-3">
        <div
          dir="ltr"
          className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-2"
        >
          <span
            className={`inline-flex h-6 min-w-[38px] shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 font-mono ${T12} leading-none font-semibold text-[var(--tone-ink)]`}
          >
            LTR
          </span>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 border-s-2 border-[var(--tone-accent)] ps-2.5">
            <SpecimenBar tone="ink" width="w-[82%]" height="h-1.5" />
            <SpecimenBar tone="default" width="w-[54%]" height="h-1.5" />
          </div>
        </div>

        <div
          dir="rtl"
          className="flex items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5 py-2"
        >
          <span
            className={`inline-flex h-6 min-w-[38px] shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] px-1.5 font-mono ${T12} leading-none font-semibold text-[var(--tone-accent-ink)]`}
          >
            RTL
          </span>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 border-s-2 border-[var(--tone-accent)] ps-2.5">
            <SpecimenBar tone="ink" width="w-[82%]" height="h-1.5" />
            <SpecimenBar tone="default" width="w-[54%]" height="h-1.5" />
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

/* ── Architecture (4) ── */

const TOKEN_SWATCHES = [
  { id: "primary", dotClass: "bg-[var(--tone-primary)]", active: true },
  { id: "info", dotClass: "bg-[var(--tone-info-solid)]", active: false },
  { id: "success", dotClass: "bg-[var(--tone-success-solid)]", active: false },
] as const;

export function TokensThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="p-3.5">
        <div className="grid grid-cols-3 place-items-center">
          {TOKEN_SWATCHES.map((swatch) => (
            <span
              key={swatch.id}
              aria-hidden="true"
              className={`flex size-8 items-center justify-center rounded-full border ${
                swatch.active
                  ? "border-[var(--tone-ink)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
              }`}
            >
              <span className={`size-4 rounded-full ${swatch.dotClass}`} />
            </span>
          ))}
        </div>

        <svg aria-hidden="true" viewBox="0 0 216 22" className="block h-[22px] w-full" fill="none">
          <path
            d="M36 0V11H180V0M108 0V11M51.5 11V22M164.5 11V22"
            stroke="var(--tone-border-strong)"
            strokeWidth="1.25"
          />
          <path d="M36 0V11H51.5V22" stroke="var(--tone-ink)" strokeWidth="1.25" opacity="0.55" />
          <circle cx="36" cy="11" r="2" fill="var(--tone-ink)" opacity="0.65" />
          <circle cx="108" cy="11" r="1.75" fill="var(--tone-border-strong)" />
          <circle cx="180" cy="11" r="1.75" fill="var(--tone-border-strong)" />
        </svg>

        <div className="grid grid-cols-2 gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-9 items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-[var(--tone-ink-on-primary)] opacity-60" />
            <span className="block h-1.5 w-11 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-primary)]" />
          </div>

          <div
            aria-hidden="true"
            className="flex h-9 items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] px-3"
          >
            <span className="size-2 shrink-0 rounded-full bg-[var(--tone-info-solid)]" />
            <span className="block h-1.5 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-info-ink)] opacity-80" />
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function ComponentArchitectureThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="relative w-full max-w-[244px] min-w-0 rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
        <span
          aria-hidden="true"
          className="absolute start-1.5 top-1.5 size-2 border-s border-t border-[var(--tone-ink-muted)]"
        />
        <span
          aria-hidden="true"
          className="absolute end-1.5 top-1.5 size-2 border-e border-t border-[var(--tone-ink-muted)]"
        />
        <span
          aria-hidden="true"
          className="absolute start-1.5 bottom-1.5 size-2 border-s border-b border-[var(--tone-ink-muted)]"
        />
        <span
          aria-hidden="true"
          className="absolute end-1.5 bottom-1.5 size-2 border-e border-b border-[var(--tone-ink-muted)]"
        />

        <div className="space-y-2">
          <div className="flex h-8 w-full items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5">
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[var(--tone-border-strong)]"
            />
          </div>

          <div className="grid grid-cols-[1fr_72px] gap-2">
            <div className="flex h-12 flex-col justify-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5">
              <SpecimenBar tone="default" width="w-[84%]" height="h-1.5" />
              <SpecimenBar tone="muted" width="w-[56%]" height="h-1.5" />
            </div>

            <div className="flex h-12 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]">
              <SpecimenBar tone="accent" width="w-7" height="h-2" />
            </div>
          </div>
        </div>
      </div>
    </SpecimenStage>
  );
}

const PLATFORM_DEVICES = [
  { id: "desktop", Icon: Monitor, active: true },
  { id: "mobile", Icon: Smartphone, active: false },
  { id: "tablet", Icon: Tablet, active: false },
  { id: "surface", Icon: Layers, active: false },
] as const;

export function PlatformsThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="space-y-3 p-3.5">
        <div className="grid grid-cols-4 gap-1.5">
          {PLATFORM_DEVICES.map(({ id, Icon, active }) => (
            <div
              key={id}
              aria-hidden="true"
              className={`flex h-[60px] items-center justify-center rounded-[var(--tone-radius-md)] border ${
                active
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
              }`}
            >
              <Icon className="size-5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="relative flex h-4 items-center">
          <span className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]" />
          <div className="relative grid w-full grid-cols-4 place-items-center gap-1.5">
            {PLATFORM_DEVICES.map(({ id, active }) => (
              <span
                key={id}
                className={
                  active
                    ? "size-2 rounded-full bg-[var(--tone-accent)] ring-2 ring-[var(--tone-bg-surface)]"
                    : "size-1.5 rounded-full bg-[var(--tone-border-strong)] ring-2 ring-[var(--tone-bg-surface)]"
                }
              />
            ))}
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

export function GenerativeAiThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="space-y-3.5 p-3.5">
        <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)] px-2.5 py-2">
          <Cpu
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ai-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <div className="flex min-w-0 flex-1 items-center">
            <SpecimenBar tone="secondary" width="w-[78%]" height="h-1.5" />
          </div>
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]"
          >
            <ArrowUp className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-0.5">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <SpecimenBar tone="ink" width="w-full" height="h-1.5" />
            <span
              aria-hidden="true"
              className="block h-1.5 w-[68%] rounded-[var(--tone-radius-pill)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--tone-ai-solid), var(--tone-ai-border))",
              }}
            />
          </div>

          <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
            <span className="flex size-6 items-center justify-center rounded-full border border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]">
              <Check className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
            </span>
            <span className="flex size-6 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
              <X className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
            </span>
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}
