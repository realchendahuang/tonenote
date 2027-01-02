import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bell,
  Bold,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Inbox,
  Info,
  Italic,
  Link2,
  Play,
  Redo2,
  RotateCcw,
  Send,
  Star,
  Underline,
  Undo2,
  Volume2,
  X,
} from "lucide-react";
import type * as React from "react";
import {
  CatalogFrame,
  HAIRLINE_GRID_STYLE,
  SpecimenBar,
  SpecimenDot,
  SpecimenPill,
  T12,
  T13,
  T14,
  T16,
  T20,
} from "./shared";

/**
 * Pure-static, language-neutral visual specimen thumbnails for the Core (28)
 * and Feedback (11) component groups in `/components`.
 */

/* ── Core (28) ── */

export function ButtonThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[244px] items-center justify-center gap-2">
      <div className="flex h-8 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-primary)] px-3.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="on-primary" height="h-1.5" width="w-10" />
      </div>
      <div className="flex h-8 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="ink" height="h-1.5" width="w-9" />
      </div>
      <div className="flex h-8 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-bg-subtle)] px-3">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-7" />
      </div>
    </div>
  );
}

export function ButtonGroupThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[228px] items-center justify-center">
      <div className="flex divide-x divide-[var(--tone-border)] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex h-9 w-12 items-center justify-center bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          <AlignLeft
            className="size-4 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex h-9 w-12 items-center justify-center text-[var(--tone-ink-muted)]">
          <AlignCenter
            className="size-4 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex h-9 w-12 items-center justify-center text-[var(--tone-ink-muted)]">
          <AlignRight
            className="size-4 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

export function BadgeThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[228px] flex-wrap items-center justify-center gap-2">
      <SpecimenPill tone="primary" className="px-2.5">
        <span className={`tone-tabular ${T12} font-medium`}>3</span>
      </SpecimenPill>
      <SpecimenPill tone="neutral" className="gap-1.5 px-2.5">
        <SpecimenDot tone="success" size="xs" />
        <SpecimenBar tone="ink" height="h-1.5" width="w-9" />
      </SpecimenPill>
      <SpecimenPill tone="neutral" className="gap-1.5 px-2.5">
        <SpecimenDot tone="info" size="xs" />
        <SpecimenBar tone="secondary" height="h-1.5" width="w-10" />
      </SpecimenPill>
      <SpecimenPill tone="neutral" className="gap-1.5 px-2.5">
        <SpecimenDot tone="warning" size="xs" />
        <SpecimenBar tone="secondary" height="h-1.5" width="w-8" />
      </SpecimenPill>
      <SpecimenPill tone="neutral" className="gap-1.5 px-2.5">
        <SpecimenDot tone="danger" size="xs" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-7" />
      </SpecimenPill>
    </div>
  );
}

export function CardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[224px] p-3.5 shadow-[var(--tone-shadow-sm)]">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="ink" height="h-2" width="w-20" />
        <SpecimenDot tone="info" size="xs" />
      </div>
      <div className="mt-2.5 space-y-1.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-4/5" />
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5">
        <div className="h-5 w-10 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
        <div className="h-5 w-11 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]" />
      </div>
    </CatalogFrame>
  );
}

export function SeparatorThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[232px] space-y-3 p-3.5">
      <div className="space-y-1.5">
        <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-16" />
      </div>
      <div aria-hidden="true" className="h-px w-full bg-[var(--tone-border-strong)]" />
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-10" />
        <span aria-hidden="true" className="h-4 w-px bg-[var(--tone-border-strong)]" />
        <SpecimenBar tone="secondary" height="h-1.5" width="w-10" />
        <span aria-hidden="true" className="h-4 w-px bg-[var(--tone-border-strong)]" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-10" />
      </div>
    </CatalogFrame>
  );
}

export function KbdThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[228px] items-center justify-center gap-2">
      <kbd
        className={`flex h-9 min-w-[36px] items-center justify-center rounded-[var(--tone-radius-md)] border border-b-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 font-mono ${T14} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
      >
        ⌘
      </kbd>
      <span aria-hidden="true" className={`${T12} text-[var(--tone-ink-muted)]`}>
        +
      </span>
      <kbd
        className={`flex h-9 min-w-[36px] items-center justify-center rounded-[var(--tone-radius-md)] border border-b-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 font-mono ${T14} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
      >
        ⇧
      </kbd>
      <span aria-hidden="true" className={`${T12} text-[var(--tone-ink-muted)]`}>
        +
      </span>
      <kbd
        className={`flex h-9 min-w-[36px] items-center justify-center rounded-[var(--tone-radius-md)] border border-b-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 font-mono ${T14} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
      >
        K
      </kbd>
    </div>
  );
}

export function LabelThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[228px] space-y-2 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
          <span
            aria-hidden="true"
            className={`${T13} leading-none font-semibold text-[var(--tone-danger)]`}
          >
            *
          </span>
        </div>
        <SpecimenBar tone="faint" height="h-1" width="w-8" />
      </div>
      <div className="flex h-8 w-full items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-24" />
      </div>
    </CatalogFrame>
  );
}

export function CopyButtonThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[236px] items-center justify-between gap-2 p-2.5">
      <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-16" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-8" />
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <div className="flex size-8 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
          <Copy
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex size-8 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
          <Check
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function StatefulButtonThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[244px] items-center justify-center gap-1.5">
      <div className="flex h-8 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-primary)] px-3 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="on-primary" height="h-1.5" width="w-8" />
      </div>
      <ChevronRight
        className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
        aria-hidden="true"
      />
      <div className="flex h-8 w-10 items-center justify-center rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <svg viewBox="0 0 18 18" className="size-4" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="6.5" stroke="var(--tone-border)" strokeWidth="2" />
          <path
            d="M9 2.5A6.5 6.5 0 0 1 15.5 9"
            stroke="var(--tone-ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <ChevronRight
        className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
        aria-hidden="true"
      />
      <div className="flex h-8 items-center justify-center gap-1 rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-success-solid)] px-3 text-[var(--tone-ink-on-success)] shadow-[var(--tone-shadow-xs)]">
        <Check
          className="size-3.5 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function ToggleThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[200px] items-center justify-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
        <Bookmark
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex size-11 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]">
        <Bookmark
          className="size-4 shrink-0 fill-current"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function ToggleGroupThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[204px] items-center justify-between gap-1.5 p-1.5">
      <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]">
        <Bold
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]">
        <Italic
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
        <Underline
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
        <Link2
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </CatalogFrame>
  );
}

export function ToolbarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[244px] items-center justify-between gap-1.5 px-2 py-1.5">
      <div className="flex items-center gap-0.5">
        <div className="flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
          <Undo2
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
          <Redo2
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
      <span aria-hidden="true" className="h-4 w-px bg-[var(--tone-border)]" />
      <div className="flex items-center gap-0.5">
        <div className="flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]">
          <Bold
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
          <Italic
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <div className="flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)]">
          <Underline
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
      <span aria-hidden="true" className="h-4 w-px bg-[var(--tone-border)]" />
      <div className="flex h-7 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 text-[var(--tone-ink-on-primary)]">
        <Send
          className="size-3 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </CatalogFrame>
  );
}

export function AspectRatioThumb(): React.ReactElement {
  return (
    <div
      className="relative flex h-[106px] w-[188px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
      style={HAIRLINE_GRID_STYLE}
    >
      <svg
        viewBox="0 0 188 106"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="0"
          x2="188"
          y2="106"
          stroke="var(--tone-border)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="188"
          y1="0"
          x2="0"
          y2="106"
          stroke="var(--tone-border)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute start-2 top-2 size-2.5 border-s border-t border-[var(--tone-ink)]"
      />
      <span
        aria-hidden="true"
        className="absolute end-2 top-2 size-2.5 border-e border-t border-[var(--tone-ink)]"
      />
      <span
        aria-hidden="true"
        className="absolute start-2 bottom-2 size-2.5 border-s border-b border-[var(--tone-ink)]"
      />
      <span
        aria-hidden="true"
        className="absolute end-2 bottom-2 size-2.5 border-e border-b border-[var(--tone-ink)]"
      />
      <div className="relative z-10 flex items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1 shadow-[var(--tone-shadow-xs)]">
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}
        >
          16 : 9
        </span>
      </div>
    </div>
  );
}

const SCROLL_ROWS = [
  { id: "r1", tone: "ink" as const, w: "w-28", fade: "" },
  { id: "r2", tone: "secondary" as const, w: "w-36", fade: "" },
  { id: "r3", tone: "muted" as const, w: "w-24", fade: "" },
  { id: "r4", tone: "muted" as const, w: "w-32", fade: "opacity-70" },
  { id: "r5", tone: "faint" as const, w: "w-20", fade: "opacity-35" },
];

export function ScrollAreaThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[110px] max-w-[228px] gap-2.5 p-2.5">
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        {SCROLL_ROWS.map((row) => (
          <div
            key={row.id}
            className={`flex items-center gap-2 border-b border-[var(--tone-border-subtle)] pb-1.5 last:border-b-0 last:pb-0 ${row.fade}`}
          >
            <SpecimenDot tone={row.id === "r1" ? "info" : "muted"} size="xs" />
            <SpecimenBar tone={row.tone} height="h-1.5" width={row.w} />
          </div>
        ))}
      </div>
      <div className="flex w-1.5 shrink-0 flex-col rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] p-0.5">
        <span
          aria-hidden="true"
          className="mt-2 block h-9 w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-muted)]"
        />
      </div>
    </CatalogFrame>
  );
}

export function AnimatedIconThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[228px] items-center justify-center gap-2.5">
      <div className="flex size-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
        <Bell
          className="size-4 shrink-0 -rotate-12"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="relative flex size-12 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
        <svg
          viewBox="0 0 40 40"
          className="pointer-events-none absolute inset-0 size-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 15A14 14 0 0 1 11 9"
            stroke="var(--tone-info-solid)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M33 15A14 14 0 0 0 29 9"
            stroke="var(--tone-info-solid)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <Bell
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex size-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
        <Bell
          className="size-4 shrink-0 rotate-12"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function SplitButtonThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[196px] flex-col items-end gap-1.5">
      <div className="flex w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex h-8 flex-1 items-center gap-2 px-3 text-[var(--tone-ink-on-primary)]">
          <Send
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
          <SpecimenBar tone="on-primary" height="h-1.5" width="w-16" />
        </div>
        <span aria-hidden="true" className="w-px bg-[var(--tone-ink-on-primary)]/25" />
        <div className="flex h-8 w-8 shrink-0 items-center justify-center text-[var(--tone-ink-on-primary)]">
          <ChevronDown
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
      </div>
      <CatalogFrame className="w-[144px] space-y-1.5 p-2 shadow-[var(--tone-shadow-sm)]">
        <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1.5">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
        </div>
        <div className="flex items-center gap-2 px-2 py-1">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" height="h-1.5" width="w-12" />
        </div>
      </CatalogFrame>
    </div>
  );
}

export function InlineEditThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-3">
      <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 shadow-[var(--tone-shadow-focus)]">
        <div className="flex items-center gap-1">
          <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
          <span aria-hidden="true" className="h-3.5 w-[1.5px] bg-[var(--tone-ink)]" />
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
            <Check
              className="size-3 shrink-0"
              strokeWidth={1.5}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </span>
          <span className="flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
            <X
              className="size-3 shrink-0"
              strokeWidth={1.5}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
      <div className="space-y-1.5 px-1">
        <SpecimenBar tone="muted" height="h-1.5" width="w-4/5" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-3/5" />
      </div>
    </CatalogFrame>
  );
}

const RATING_STARS = [1, 2, 3, 4, 5] as const;

export function RatingThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[224px] items-center justify-between gap-3 px-4 py-3.5">
      <div className="flex items-center gap-1.5">
        {RATING_STARS.map((star) => (
          <Star
            key={star}
            className={`size-4 shrink-0 ${
              star <= 4
                ? "fill-[var(--tone-warning-solid)] text-[var(--tone-warning-solid)]"
                : "text-[var(--tone-border-strong)]"
            }`}
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        ))}
      </div>
      <span
        className={`tone-tabular font-mono ${T13} leading-none font-medium text-[var(--tone-ink)]`}
      >
        4.0
      </span>
    </CatalogFrame>
  );
}

export function CarouselThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[244px] flex-col items-center gap-2.5">
      <div className="flex w-full items-center justify-center gap-2">
        <div
          aria-hidden="true"
          className="h-[76px] w-7 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] opacity-60"
        />
        <CatalogFrame className="flex h-[86px] flex-1 flex-col justify-between border-[var(--tone-border-strong)] p-3 shadow-[var(--tone-shadow-sm)]">
          <div className="flex items-center justify-between">
            <SpecimenDot tone="info" size="xs" />
            <span
              className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
            >
              02 / 03
            </span>
          </div>
          <div className="space-y-1.5">
            <SpecimenBar tone="ink" height="h-1.5" width="w-4/5" />
            <SpecimenBar tone="faint" height="h-1.5" width="w-1/2" />
          </div>
        </CatalogFrame>
        <div
          aria-hidden="true"
          className="h-[76px] w-7 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] opacity-60"
        />
      </div>
      <div className="flex items-center gap-1.5">
        <SpecimenDot tone="muted" size="xs" />
        <span
          aria-hidden="true"
          className="block h-1.5 w-5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
        />
        <SpecimenDot tone="muted" size="xs" />
      </div>
    </div>
  );
}

const AUDIO_WAVE_BARS = [
  { id: "w1", h: "h-2.5", played: true },
  { id: "w2", h: "h-5", played: true },
  { id: "w3", h: "h-3.5", played: true },
  { id: "w4", h: "h-7", played: true },
  { id: "w5", h: "h-4", played: true },
  { id: "w6", h: "h-6", played: true },
  { id: "w7", h: "h-3", played: true },
  { id: "w8", h: "h-5", played: false },
  { id: "w9", h: "h-6", played: false },
  { id: "w10", h: "h-3.5", played: false },
  { id: "w11", h: "h-4", played: false },
  { id: "w12", h: "h-2.5", played: false },
] as const;

export function AudioPlayerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[244px] items-center justify-between gap-3 px-3 py-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
        <Play
          className="size-3.5 shrink-0 translate-x-[1px] fill-current"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex h-8 flex-1 items-center justify-between gap-1">
        {AUDIO_WAVE_BARS.map((bar) => (
          <span
            key={bar.id}
            aria-hidden="true"
            className={`w-1 rounded-[var(--tone-radius-pill)] ${bar.h} ${
              bar.played ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border)]"
            }`}
          />
        ))}
      </div>
      <span
        className={`tone-tabular shrink-0 font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
      >
        01:24
      </span>
    </CatalogFrame>
  );
}

export function MarkThumb(): React.ReactElement {
  return (
    <CatalogFrame
      className="flex h-[108px] max-w-[216px] items-center justify-center gap-5"
      style={HAIRLINE_GRID_STYLE}
    >
      <div className="flex size-14 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <ToneMark className="size-8" variant="surface" />
      </div>
      <span aria-hidden="true" className="h-8 w-px bg-[var(--tone-border)]" />
      <div className="flex size-14 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <ToneMark className="size-8" variant="mono" />
      </div>
    </CatalogFrame>
  );
}

export function HoverHighlightThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[228px] space-y-1 p-2">
      <div className="flex items-center justify-between px-2.5 py-1.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-20" />
        <span className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          ⌘1
        </span>
      </div>
      <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2.5 py-1.5 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}
        >
          ⌘2
        </span>
      </div>
      <div className="flex items-center justify-between px-2.5 py-1.5">
        <SpecimenBar tone="muted" height="h-1.5" width="w-16" />
        <span className={`tone-tabular font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}>
          ⌘3
        </span>
      </div>
    </CatalogFrame>
  );
}

export function MorphCardThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[244px] items-center justify-between gap-2.5">
      <div className="flex h-14 w-16 shrink-0 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2">
        <SpecimenDot tone="info" size="xs" />
        <SpecimenBar tone="secondary" height="h-1.5" width="w-9" />
      </div>
      <ArrowRight
        className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
        aria-hidden="true"
      />
      <CatalogFrame className="flex h-[96px] flex-1 flex-col justify-between border-[var(--tone-border-strong)] p-3 shadow-[var(--tone-shadow-md)]">
        <div className="flex items-center justify-between gap-2">
          <SpecimenBar tone="ink" height="h-2" width="w-16" />
          <SpecimenDot tone="success" size="xs" />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
        </div>
        <div className="flex items-center justify-end gap-1.5">
          <div className="h-4 w-8 rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-bg-subtle)]" />
          <div className="h-4 w-10 rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-primary)]" />
        </div>
      </CatalogFrame>
    </div>
  );
}

export function MotionRootThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-3">
      <div className="relative h-12 w-full overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1">
        <svg viewBox="0 0 184 40" className="size-full" fill="none" aria-hidden="true">
          <line
            x1="4"
            y1="20"
            x2="180"
            y2="20"
            stroke="var(--tone-border)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M 6 34 C 24 34, 34 6, 58 10 C 80 14, 92 25, 118 20 C 138 17, 154 21, 178 20"
            stroke="var(--tone-ink)"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="178" cy="20" r="3" fill="var(--tone-info-solid)" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <div className="flex h-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]">
          <SpecimenBar tone="on-primary" height="h-1" width="w-6" />
        </div>
        <div className="flex h-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <SpecimenBar tone="muted" height="h-1" width="w-6" />
        </div>
        <div className="flex h-5 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <SpecimenBar tone="faint" height="h-1" width="w-6" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PresenceThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[236px] items-center justify-center gap-2.5">
      <div
        aria-hidden="true"
        className="h-[72px] w-14 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] opacity-45"
      />
      <CatalogFrame className="flex h-[88px] w-28 flex-col justify-between border-[var(--tone-border-strong)] p-2.5 shadow-[var(--tone-shadow-sm)]">
        <SpecimenDot tone="info" size="xs" />
        <div className="space-y-1.5">
          <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-12" />
        </div>
      </CatalogFrame>
      <div
        aria-hidden="true"
        className="h-[72px] w-14 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] opacity-25"
      />
    </div>
  );
}

const SOUND_PULSE_BARS = [
  { id: "s1", h: "h-2", strong: false },
  { id: "s2", h: "h-4", strong: false },
  { id: "s3", h: "h-6", strong: true },
  { id: "s4", h: "h-8", strong: true },
  { id: "s5", h: "h-10", strong: true },
  { id: "s6", h: "h-8", strong: true },
  { id: "s7", h: "h-6", strong: true },
  { id: "s8", h: "h-4", strong: false },
  { id: "s9", h: "h-2", strong: false },
] as const;

export function SoundThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[232px] items-center justify-between gap-4 px-4 py-3.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
        <Volume2
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex h-10 flex-1 items-center justify-between gap-1.5">
        {SOUND_PULSE_BARS.map((bar) => (
          <span
            key={bar.id}
            aria-hidden="true"
            className={`w-1 rounded-[var(--tone-radius-pill)] ${bar.h} ${
              bar.strong ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border-strong)]"
            }`}
          />
        ))}
      </div>
    </CatalogFrame>
  );
}

export function DensityToggleThumb(): React.ReactElement {
  return (
    <CatalogFrame className="grid max-w-[240px] grid-cols-3 gap-1.5 p-2">
      {/* Compact */}
      <div className="flex h-16 flex-col justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2">
        <SpecimenBar tone="muted" height="h-1" width="w-full" />
        <SpecimenBar tone="muted" height="h-1" width="w-4/5" />
        <SpecimenBar tone="muted" height="h-1" width="w-full" />
        <SpecimenBar tone="faint" height="h-1" width="w-3/4" />
      </div>
      {/* Default (selected) */}
      <div className="flex h-16 flex-col justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] p-2 shadow-[var(--tone-shadow-xs)]">
        <SpecimenBar tone="ink" height="h-1.5" width="w-full" />
        <SpecimenBar tone="secondary" height="h-1.5" width="w-5/6" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-2/3" />
      </div>
      {/* Spacious */}
      <div className="flex h-16 flex-col justify-around rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-2">
        <SpecimenBar tone="muted" height="h-2" width="w-full" />
        <SpecimenBar tone="faint" height="h-2" width="w-4/5" />
      </div>
    </CatalogFrame>
  );
}

export function FontSizeControlThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[232px] space-y-3 p-3.5">
      <div className="flex items-baseline justify-between gap-2 px-1">
        <span className={`${T12} leading-none font-medium text-[var(--tone-ink-muted)]`}>Aa</span>
        <span
          className={`rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] px-2 py-1 ${T16} leading-none font-semibold text-[var(--tone-ink)]`}
        >
          Aa
        </span>
        <span className={`${T20} leading-none font-medium text-[var(--tone-ink-muted)]`}>Aa</span>
      </div>
      <div className="relative flex items-center justify-between px-2">
        <span
          aria-hidden="true"
          className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-[var(--tone-border-strong)]"
        />
        <span
          aria-hidden="true"
          className="relative z-10 size-2 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]"
        />
        <span
          aria-hidden="true"
          className="relative z-10 size-3 rounded-full bg-[var(--tone-primary)] ring-2 ring-[var(--tone-bg-surface)]"
        />
        <span
          aria-hidden="true"
          className="relative z-10 size-2 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]"
        />
      </div>
    </CatalogFrame>
  );
}

/* ── Feedback (11) ── */

export function AlertThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[244px] items-start gap-2.5 border-s-2 border-s-[var(--tone-info-solid)] p-3">
      <Info
        className="mt-0.5 size-4 shrink-0 text-[var(--tone-info-ink)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 space-y-1.5">
        <SpecimenBar tone="ink" height="h-1.5" width="w-20" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-full" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-3/4" />
      </div>
      <div className="h-5 w-8 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
    </CatalogFrame>
  );
}

export function BannerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-s-2 border-b border-[var(--tone-border)] border-s-[var(--tone-warning-solid)] bg-[var(--tone-bg-subtle)] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <SpecimenDot tone="warning" size="sm" />
          <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
        </div>
        <X
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="space-y-2 p-3">
        <SpecimenBar tone="muted" height="h-1.5" width="w-3/4" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-1/2" />
      </div>
    </CatalogFrame>
  );
}

export function ToasterThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[236px] flex-col items-center">
      <div
        aria-hidden="true"
        className="-mb-3 h-7 w-[88%] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] opacity-75"
      />
      <CatalogFrame className="relative z-10 flex items-center justify-between gap-2.5 border-[var(--tone-border-strong)] px-3 py-2.5 shadow-[var(--tone-shadow-md)]">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]">
            <Check
              className="size-3 shrink-0"
              strokeWidth={1.5}
              absoluteStrokeWidth
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <SpecimenBar tone="ink" height="h-1.5" width="w-24" />
            <SpecimenBar tone="faint" height="h-1" width="w-16" />
          </div>
        </div>
        <X
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </CatalogFrame>
    </div>
  );
}

export function ProgressThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="ink" height="h-1.5" width="w-20" />
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}
        >
          68%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
        <div className="h-full w-[68%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
      </div>
      <div className="h-1 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
        <div className="h-full w-[86%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
      </div>
    </CatalogFrame>
  );
}

const METER_SEGMENTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export function MeterThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-16" />
        <span
          className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink)]`}
        >
          72%
        </span>
      </div>
      <div className="grid h-2.5 grid-cols-10 gap-1">
        {METER_SEGMENTS.map((seg) => (
          <span
            key={seg}
            aria-hidden="true"
            className={`rounded-[calc(var(--tone-radius-sm)*0.35)] ${
              seg <= 5
                ? "bg-[var(--tone-success-solid)]"
                : seg <= 7
                  ? "bg-[var(--tone-warning-solid)]"
                  : "border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <SpecimenDot tone="success" size="xs" />
        <SpecimenDot tone="warning" size="xs" />
        <SpecimenDot tone="danger" size="xs" />
      </div>
    </CatalogFrame>
  );
}

export function SpinnerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[216px] items-center justify-center gap-3.5 px-4 py-3.5">
      <svg viewBox="0 0 36 36" className="size-9 shrink-0" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="13" stroke="var(--tone-border)" strokeWidth="2.5" />
        <path
          d="M18 5A13 13 0 0 1 31 18"
          stroke="var(--tone-ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="space-y-1.5">
        <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
        <SpecimenBar tone="faint" height="h-1.5" width="w-10" />
      </div>
    </CatalogFrame>
  );
}

export function SkeletonThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-3">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-8 shrink-0 rounded-full border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          <SpecimenBar tone="muted" height="h-2" width="w-4/5" />
          <SpecimenBar tone="faint" height="h-1.5" width="w-1/2" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="h-8 w-full rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
      />
    </CatalogFrame>
  );
}

export function EmptyStateThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[224px] flex-col items-center gap-2 rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-4 py-3">
      <div className="flex size-8 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
        <Inbox
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-20" />
        <SpecimenBar tone="faint" height="h-1" width="w-28" />
      </div>
      <div className="mt-0.5 h-5 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]" />
    </div>
  );
}

export function StatusViewThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex max-w-[232px] items-center justify-between gap-3 p-3.5">
      <div className="space-y-2">
        <span
          className={`tone-tabular block font-mono ${T20} leading-none font-semibold text-[var(--tone-ink)]`}
        >
          404
        </span>
        <div className="space-y-1">
          <SpecimenBar tone="muted" height="h-1.5" width="w-24" />
          <SpecimenBar tone="faint" height="h-1" width="w-16" />
        </div>
      </div>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
        <RotateCcw
          className="size-4 shrink-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
    </CatalogFrame>
  );
}

export function ProgressRingThumb(): React.ReactElement {
  const circumference = 2 * Math.PI * 22;
  const dashOffset = circumference * (1 - 0.78);
  return (
    <CatalogFrame className="flex max-w-[220px] items-center justify-center gap-4 px-4 py-3">
      <div className="relative flex size-14 shrink-0 items-center justify-center">
        <svg viewBox="0 0 56 56" className="size-14 -rotate-90" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="22" stroke="var(--tone-border)" strokeWidth="4" />
          <circle
            cx="28"
            cy="28"
            r="22"
            stroke="var(--tone-primary)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span
          className={`tone-tabular absolute font-mono ${T12} leading-none font-semibold text-[var(--tone-ink)]`}
        >
          78%
        </span>
      </div>
      <div className="space-y-2">
        <SpecimenBar tone="ink" height="h-1.5" width="w-16" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-12" />
      </div>
    </CatalogFrame>
  );
}

export function CalloutThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[244px] space-y-2 border-s-4 border-s-[var(--tone-primary)] bg-[var(--tone-bg-subtle)] p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen
            className="size-3.5 shrink-0 text-[var(--tone-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
          />
          <SpecimenBar tone="ink" height="h-1.5" width="w-20" />
        </div>
        <ChevronDown
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
          aria-hidden="true"
        />
      </div>
      <div className="space-y-1.5">
        <SpecimenBar tone="secondary" height="h-1.5" width="w-full" />
        <SpecimenBar tone="muted" height="h-1.5" width="w-4/5" />
      </div>
    </CatalogFrame>
  );
}
