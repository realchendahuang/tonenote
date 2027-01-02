import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { Bell, FileText, Home, Layers, Lock, Play, Search, Settings, Shield } from "lucide-react";
import type * as React from "react";
import {
  HAIRLINE_GRID_STYLE,
  SpecimenBar,
  SpecimenFrame,
  SpecimenStage,
  T12,
  T13,
  T28,
} from "./shared";

/**
 * Pure-static, language-neutral visual specimen thumbnails for the Brand (2)
 * and Foundations (6) groups in `/guidelines`.
 */

/* ── Group 1: Brand (2) ── */

export function PrinciplesThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="relative h-[120px] w-full max-w-[236px]">
        {/* Recessed base layer */}
        <div
          aria-hidden="true"
          className="absolute start-0 top-0 h-[86px] w-[calc(100%-28px)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3"
        >
          <SpecimenBar tone="muted" height="h-1" width="w-10" />
        </div>

        {/* Intermediate hierarchy layer */}
        <div
          aria-hidden="true"
          className="absolute start-[14px] top-[16px] h-[86px] w-[calc(100%-28px)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-xs)]"
        >
          <SpecimenBar tone="muted" height="h-1" width="w-14" />
        </div>

        {/* Elevated focal layer */}
        <div className="absolute start-[28px] top-[32px] z-10 flex h-[86px] w-[calc(100%-28px)] flex-col justify-end rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-md)]">
          <div className="flex items-center justify-between gap-3">
            <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-[var(--tone-accent)]"
            />
          </div>
        </div>
      </div>
    </SpecimenStage>
  );
}

export function IdentityThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="relative flex h-[124px] max-w-[236px] items-center justify-center">
        <div className="relative flex size-[86px] items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-accent)]/55">
          <span
            aria-hidden="true"
            className="absolute -start-1 -top-1 size-2 border-s border-t border-[var(--tone-accent)]"
          />
          <span
            aria-hidden="true"
            className="absolute -end-1 -top-1 size-2 border-e border-t border-[var(--tone-accent)]"
          />
          <span
            aria-hidden="true"
            className="absolute -start-1 -bottom-1 size-2 border-s border-b border-[var(--tone-accent)]"
          />
          <span
            aria-hidden="true"
            className="absolute -end-1 -bottom-1 size-2 border-e border-b border-[var(--tone-accent)]"
          />
          <span
            className={`tone-tabular absolute end-2 -top-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-1 ${T12} leading-none font-medium text-[var(--tone-ink-secondary)]`}
          >
            2×
          </span>
          <ToneMark className="size-10" variant="surface" />
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

/* ── Group 2: Foundations (6) ── */

const COLOR_SWATCH_DOTS = [
  { id: "info", dotClass: "bg-[var(--tone-info-solid)]" },
  { id: "success", dotClass: "bg-[var(--tone-success-solid)]" },
  { id: "danger", dotClass: "bg-[var(--tone-danger-solid)]" },
] as const;

export function ColorThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="grid h-[120px] w-full max-w-[244px] grid-cols-2 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]">
        {/* Surface polarity */}
        <div className="flex flex-col justify-between bg-[var(--tone-bg-surface)] p-3.5 text-[var(--tone-ink)]">
          <div className="flex items-center gap-1.5">
            {COLOR_SWATCH_DOTS.map((swatch) => (
              <span
                key={swatch.id}
                aria-hidden="true"
                className={`size-2.5 rounded-full ring-1 ring-[var(--tone-border)] ${swatch.dotClass}`}
              />
            ))}
          </div>
          <span className={`${T28} leading-none font-semibold tracking-tight`}>Aa</span>
        </div>

        {/* Inverted primary polarity */}
        <div className="flex flex-col justify-between border-s border-[var(--tone-border-subtle)] bg-[var(--tone-primary)] p-3.5 text-[var(--tone-ink-on-primary)]">
          <div className="flex items-center gap-1.5">
            {COLOR_SWATCH_DOTS.map((swatch) => (
              <span
                key={swatch.id}
                aria-hidden="true"
                className={`size-2.5 rounded-full ring-1 ring-[var(--tone-ink-on-primary)]/20 ${swatch.dotClass}`}
              />
            ))}
          </div>
          <span className={`${T28} leading-none font-semibold tracking-tight`}>Aa</span>
        </div>
      </div>
    </SpecimenStage>
  );
}

export function TypographyThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="flex h-[124px] flex-col justify-between p-3.5">
        {/* Editorial glyph aligned to cap-height, x-height, and baseline guides */}
        <div className="relative flex w-full items-baseline justify-between py-0.5">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[5px] h-px bg-[var(--tone-border-subtle)]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[13px] border-t border-dashed border-[var(--tone-border)]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[5px] h-px bg-[var(--tone-accent)]/45"
          />
          <span
            className={`relative z-10 ${T28} leading-none font-semibold tracking-tight text-[var(--tone-ink)]`}
          >
            Aa
          </span>
        </div>

        {/* Stacked tabular numerals below hairline divider */}
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
          <div className="flex flex-col gap-2">
            <SpecimenBar tone="default" height="h-1.5" width="w-14" />
            <SpecimenBar tone="muted" height="h-1.5" width="w-9" />
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span
              className={`tone-tabular ${T13} leading-tight font-medium text-[var(--tone-ink)]`}
            >
              1,234.56
            </span>
            <span
              className={`tone-tabular ${T13} leading-tight font-normal text-[var(--tone-ink-muted)]`}
            >
              0,890.12
            </span>
          </div>
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}

const COMPACT_ROW_WIDTHS = ["w-3/4", "w-full", "w-5/6", "w-2/3", "w-4/5"] as const;

export function LayoutThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div
        className="relative grid h-[122px] w-full max-w-[244px] grid-cols-2 gap-2.5 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]"
        style={HAIRLINE_GRID_STYLE}
      >
        {/* Compact density panel */}
        <div className="flex flex-col justify-between divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1">
          {COMPACT_ROW_WIDTHS.map((width, idx) => (
            <div key={width} className="flex flex-1 items-center justify-between gap-1.5">
              <SpecimenBar
                tone={idx === 0 ? "ink" : idx % 2 === 1 ? "default" : "muted"}
                height="h-1"
                width={width}
              />
            </div>
          ))}
        </div>

        {/* Spacious airy panel */}
        <div className="flex flex-col justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
          <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
            <SpecimenBar tone="accent" height="h-1.5" width="w-1/2" />
            <SpecimenBar tone="muted" height="h-1" width="w-4/5" />
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
            <SpecimenBar tone="default" height="h-1.5" width="w-2/3" />
            <SpecimenBar tone="muted" height="h-1" width="w-3/5" />
          </div>
        </div>
      </div>
    </SpecimenStage>
  );
}

export function ShapeThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div className="relative flex h-[122px] w-full max-w-[232px] items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-md)]">
        {/* Outer concentric corner highlight */}
        <span
          aria-hidden="true"
          className="absolute -start-px -top-px size-5 rounded-ss-[var(--tone-radius-xl)] border-s-2 border-t-2 border-[var(--tone-accent)]/35"
        />

        {/* Middle concentric frame */}
        <div className="relative flex h-full w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-3.5 shadow-[var(--tone-shadow-xs)]">
          <span
            aria-hidden="true"
            className="absolute -start-px -top-px size-4 rounded-ss-[var(--tone-radius-lg)] border-s-2 border-t-2 border-[var(--tone-accent)]/60"
          />

          {/* Inner concentric frame */}
          <div className="relative h-full w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)]/55 bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <span
              aria-hidden="true"
              className="absolute -start-px -top-px size-3.5 rounded-ss-[var(--tone-radius-md)] border-s-2 border-t-2 border-[var(--tone-accent)]"
            />
          </div>
        </div>
      </div>
    </SpecimenStage>
  );
}

export function MaterialsThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <div
        className="relative flex h-[124px] w-full max-w-[244px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
        style={HAIRLINE_GRID_STYLE}
      >
        <div
          aria-hidden="true"
          className="absolute -end-3 -bottom-5 size-24 rounded-full bg-[var(--tone-accent)]/20"
        />
        <div
          aria-hidden="true"
          className="absolute -start-3 -top-5 size-20 rounded-full bg-[var(--tone-info-solid)]/20"
        />
        <div
          data-tone-glass-clarity="clear"
          data-tone-glass-radius="pill"
          className="tone-glass-floating tone-corner-capsule relative z-10 flex h-11 w-16 items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink)]"
        >
          <Play
            className="size-4 shrink-0 translate-x-[1px]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
    </SpecimenStage>
  );
}

const ICON_SPECIMENS = [
  { id: "home", Icon: Home },
  { id: "search", Icon: Search },
  { id: "bell", Icon: Bell },
  { id: "file", Icon: FileText },
  { id: "layers", Icon: Layers },
  { id: "shield", Icon: Shield },
  { id: "settings", Icon: Settings },
  { id: "lock", Icon: Lock },
] as const;

export function IconsThumb(): React.ReactElement {
  return (
    <SpecimenStage>
      <SpecimenFrame className="p-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {ICON_SPECIMENS.map(({ id, Icon }, idx) => {
            const highlighted = idx === 0;
            return (
              <div
                key={id}
                className={`relative flex h-11 items-center justify-center rounded-[var(--tone-radius-md)] border ${
                  highlighted
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/40 text-[var(--tone-ink-muted)]"
                }`}
              >
                {highlighted ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-accent)]/45"
                  />
                ) : null}
                <Icon
                  className="relative z-10 size-4 shrink-0"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </SpecimenFrame>
    </SpecimenStage>
  );
}
