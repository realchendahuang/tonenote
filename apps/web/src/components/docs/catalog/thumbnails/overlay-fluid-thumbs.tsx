import {
  AlertTriangle,
  Archive,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeftRight,
  ChevronsUpDown,
  Compass,
  Copy,
  CornerDownLeft,
  Delete,
  Heart,
  Highlighter,
  Home,
  Info,
  Layers,
  MessageSquare,
  MoreHorizontal,
  MousePointer,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  SlidersHorizontal,
  Trash2,
  User,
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
  T16,
} from "./shared";

/**
 * Pure-static, language-neutral visual specimen thumbnails for
 * Overlay (14) + Fluid & Mobile (27) components on `/components`.
 *
 * Design Constitution (Tone UI v1.3 · TN-BRAND-111):
 * - Zero React state/effects/handlers, zero interactive controls, zero copy/i18n hooks.
 * - Consumes `--tone-*` semantic tokens exclusively (Light + Dark + monochrome safe).
 * - Fits comfortably inside the `h-[172px] px-4 py-5` inert stage (`<= 124px` height).
 */

/* ══════════════════════════════════════════════════════════════════════════════
 * Part A — Overlay (14)
 * ══════════════════════════════════════════════════════════════════════════════ */

export function DialogThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[232px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      {/* Recessed page background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-between p-2.5 opacity-65"
      >
        <div className="flex items-center justify-between">
          <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
          <div className="flex gap-1">
            <SpecimenBar tone="faint" width="w-5" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-5" height="h-1.5" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-11 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]" />
          <div className="h-11 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]" />
        </div>
        <SpecimenBar tone="faint" width="w-[45%]" height="h-1.5" />
      </div>

      {/* Scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      {/* Centered elevated dialog */}
      <div className="relative z-10 w-[78%] max-w-[180px] space-y-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-lg)]">
        <div className="flex items-center justify-between gap-2">
          <SpecimenBar tone="ink" width="w-[54%]" height="h-1.5" />
          <X
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="muted" width="w-[92%]" height="h-1" />
          <SpecimenBar tone="faint" width="w-[68%]" height="h-1" />
        </div>
        <div className="flex items-center justify-end gap-1.5 pt-0.5">
          <span
            aria-hidden="true"
            className="h-4 w-9 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
          />
          <span
            aria-hidden="true"
            className="h-4 w-11 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
          />
        </div>
      </div>
    </div>
  );
}

export function ConfirmDialogThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[232px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      <div className="relative z-10 w-[82%] max-w-[190px] space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-3 shadow-[var(--tone-shadow-lg)]">
        <div className="flex items-start gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]">
            <AlertTriangle
              aria-hidden="true"
              className="size-3.5"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5 pt-1">
            <SpecimenBar tone="ink" width="w-[70%]" height="h-1.5" />
            <SpecimenBar tone="muted" width="w-[95%]" height="h-1" />
          </div>
        </div>
        <div className="flex items-center justify-end gap-1.5">
          <span
            aria-hidden="true"
            className="h-5 w-10 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
          />
          <span
            aria-hidden="true"
            className="flex h-5 w-12 items-center justify-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-danger-solid)]"
          >
            <span className="h-1 w-6 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-danger)]" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function SheetThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[232px] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      {/* Left dimmed backdrop */}
      <div className="relative flex-1 p-2.5">
        <div className="space-y-2 opacity-60">
          <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
          <div className="h-14 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />
      </div>

      {/* Right slide-over sheet */}
      <div className="relative z-10 flex w-[56%] flex-col justify-between border-s border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-lg)]">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
            <SpecimenBar tone="ink" width="w-[62%]" height="h-1.5" />
            <X
              aria-hidden="true"
              className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
          </div>
          <div className="space-y-2">
            <SpecimenBar tone="muted" width="w-[88%]" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-[70%]" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-[56%]" height="h-1.5" />
          </div>
        </div>
        <div className="flex justify-end">
          <span
            aria-hidden="true"
            className="h-4 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
          />
        </div>
      </div>
    </div>
  );
}

export function DrawerThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[216px] flex-col justify-end overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      {/* Top dimmed stage */}
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      {/* Bottom sheet drawer with grab handle */}
      <div className="relative z-10 space-y-2.5 rounded-t-[var(--tone-radius-lg)] border-t border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] px-3 pt-2 pb-3 shadow-[var(--tone-shadow-lg)]">
        <div className="flex justify-center">
          <span
            aria-hidden="true"
            className="h-1 w-8 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
          />
        </div>
        <div className="space-y-2">
          <SpecimenBar tone="ink" width="w-[46%]" height="h-1.5" />
          <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
            <SpecimenBar tone="muted" width="w-[58%]" height="h-1.5" />
            <SpecimenDot tone="info" size="xs" />
          </div>
          <div className="flex items-center justify-between gap-2 px-2">
            <SpecimenBar tone="faint" width="w-[48%]" height="h-1.5" />
            <SpecimenBar tone="faint" width="w-6" height="h-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PopoverThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[220px] flex-col items-center">
      {/* Anchor trigger pill */}
      <div className="flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <SlidersHorizontal
          aria-hidden="true"
          className="size-3 shrink-0 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="ink" width="w-9" height="h-1.5" />
      </div>

      {/* Caret connector */}
      <span
        aria-hidden="true"
        className="z-10 mt-1 -mb-1.5 size-2.5 rotate-45 border-s border-t border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)]"
      />

      {/* Floating popover card */}
      <div className="w-full space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-md)]">
        <div className="flex items-center justify-between gap-2">
          <SpecimenBar tone="ink" width="w-[48%]" height="h-1.5" />
          <span
            aria-hidden="true"
            className="flex h-3.5 w-6 items-center justify-end rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] p-0.5"
          >
            <span className="size-2.5 rounded-full bg-[var(--tone-ink-on-primary)]" />
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <SpecimenBar tone="muted" width="w-[56%]" height="h-1.5" />
          <div className="relative h-1.5 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-[64%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TooltipThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[200px] flex-col items-center gap-2">
      {/* Inverted floating tooltip bubble */}
      <div className="relative flex flex-col items-center">
        <div className="flex h-8 items-center gap-2 rounded-[calc(var(--tone-radius-md)*0.8)] bg-[var(--tone-primary)] px-3 shadow-[var(--tone-shadow-md)]">
          <SpecimenBar tone="on-primary" width="w-16" height="h-1.5" />
          <SpecimenDot tone="on-primary" size="xs" className="opacity-60" />
        </div>
        <span aria-hidden="true" className="-mt-1 size-2 rotate-45 bg-[var(--tone-primary)]" />
      </div>

      {/* Anchored icon target */}
      <div className="flex size-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
        <Info aria-hidden="true" className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
      </div>
    </div>
  );
}

export function HoverCardThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[224px] flex-col items-start gap-2">
      {/* Inline underlined trigger chip */}
      <div className="ms-2 flex items-center gap-1.5 border-b border-dashed border-[var(--tone-border-strong)] pb-0.5">
        <SpecimenAvatar size="xs" tone="subtle" />
        <SpecimenBar tone="ink" width="w-12" height="h-1.5" />
      </div>

      {/* Rich floating hover preview */}
      <div className="w-full space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-md)]">
        <div className="flex items-center gap-2.5">
          <SpecimenAvatar size="md" tone="primary" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <SpecimenBar tone="ink" width="w-[62%]" height="h-1.5" />
            <SpecimenBar tone="muted" width="w-[44%]" height="h-1" />
          </div>
        </div>
        <SpecimenBar tone="faint" width="w-[90%]" height="h-1" />
        <div className="flex items-center gap-3 pt-0.5">
          <div className="flex items-center gap-1">
            <SpecimenDot tone="info" size="xs" />
            <SpecimenBar tone="muted" width="w-8" height="h-1" />
          </div>
          <div className="flex items-center gap-1">
            <SpecimenDot tone="success" size="xs" />
            <SpecimenBar tone="muted" width="w-8" height="h-1" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DropdownMenuThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[196px] flex-col items-start gap-1.5">
      {/* Trigger button geometry */}
      <div className="flex h-6 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 shadow-[var(--tone-shadow-xs)]">
        <MoreHorizontal
          aria-hidden="true"
          className="size-3.5 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <ChevronDown
          aria-hidden="true"
          className="size-3 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      {/* Elevated menu surface */}
      <div className="w-full space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-1.5 shadow-[var(--tone-shadow-md)]">
        <div className="flex h-6 items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2">
          <div className="flex items-center gap-2">
            <Check
              aria-hidden="true"
              className="size-3 shrink-0 text-[var(--tone-ink)]"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
          <SpecimenDot tone="primary" size="xs" />
        </div>

        <div className="flex h-6 items-center gap-2 px-2">
          <Copy
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-14" height="h-1.5" />
        </div>

        <div className="my-0.5 h-px bg-[var(--tone-border-subtle)]" />

        <div className="flex h-6 items-center gap-2 px-2 text-[var(--tone-danger-ink)]">
          <Trash2
            aria-hidden="true"
            className="size-3 shrink-0"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="danger" width="w-12" height="h-1.5" />
        </div>
      </div>
    </div>
  );
}

export function ContextMenuThumb(): React.ReactElement {
  return (
    <CatalogFrame style={HAIRLINE_GRID_STYLE} className="relative h-[118px] max-w-[232px] p-2.5">
      {/* Pointer origin */}
      <div className="absolute start-4 top-3.5 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="size-4 rounded-full border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/80"
        />
        <MousePointer
          aria-hidden="true"
          className="absolute start-1.5 top-1.5 size-4 fill-[var(--tone-bg-surface)] text-[var(--tone-ink)]"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </div>

      {/* Floating context menu anchored off pointer */}
      <div className="absolute end-3.5 bottom-2.5 w-[142px] space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-1.5 shadow-[var(--tone-shadow-lg)]">
        <div className="flex h-6 items-center justify-between px-2">
          <SpecimenBar tone="muted" width="w-14" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-4" height="h-1" />
        </div>
        <div className="flex h-6 items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2">
          <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          <ChevronRight
            aria-hidden="true"
            className="size-3 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="flex h-6 items-center justify-between px-2">
          <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-5" height="h-1" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function CommandDialogThumb(): React.ReactElement {
  return (
    <div className="w-full max-w-[236px] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] shadow-[var(--tone-shadow-lg)]">
      {/* Spotlight search bar */}
      <div className="flex h-9 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Search
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
          <span
            aria-hidden="true"
            className="h-3.5 w-[1.5px] shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
          />
        </div>
        <kbd
          className={`tone-tabular inline-flex h-5 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 font-mono ${T12} leading-none font-medium text-[var(--tone-ink-secondary)]`}
        >
          ⌘K
        </kbd>
      </div>

      {/* Filtered result rows */}
      <div className="space-y-1 p-1.5">
        <div className="flex h-7 items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2">
          <div className="flex items-center gap-2">
            <SpecimenDot tone="info" size="xs" />
            <SpecimenBar tone="ink" width="w-24" height="h-1.5" />
          </div>
          <CornerDownLeft
            aria-hidden="true"
            className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="flex h-6 items-center gap-2 px-2">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-20" height="h-1.5" />
        </div>
        <div className="flex h-6 items-center gap-2 px-2">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="faint" width="w-16" height="h-1.5" />
        </div>
      </div>
    </div>
  );
}

const SHORTCUT_ROWS = [
  { id: "k", barW: "w-16", keys: "⌘K", active: true },
  { id: "b", barW: "w-20", keys: "⌘B", active: false },
  { id: "p", barW: "w-14", keys: "⌘P", active: false },
] as const;

export function ShortcutSheetThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[232px] divide-y divide-[var(--tone-border-subtle)]">
      {SHORTCUT_ROWS.map((row) => (
        <div
          key={row.id}
          className={`flex h-9 items-center justify-between gap-3 px-3 ${
            row.active ? "bg-[var(--tone-bg-subtle)]" : "bg-[var(--tone-bg-surface)]"
          }`}
        >
          <SpecimenBar tone={row.active ? "ink" : "muted"} width={row.barW} height="h-1.5" />
          <kbd
            className={`tone-tabular inline-flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-b-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 font-mono ${T12} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
          >
            {row.keys}
          </kbd>
        </div>
      ))}
    </CatalogFrame>
  );
}

export function LightboxThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[236px] flex-col items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-xs)]">
      {/* Dark scrim backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      {/* Top-end close icon */}
      <span className="absolute end-2 top-2 z-10 flex size-5 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] text-[var(--tone-ink)]">
        <X aria-hidden="true" className="size-3" strokeWidth={1.75} absoluteStrokeWidth />
      </span>

      {/* Left / Right gallery chevrons */}
      <span className="absolute start-2 top-1/2 z-10 flex size-6 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] text-[var(--tone-ink)]">
        <ChevronLeft
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </span>
      <span className="absolute end-2 top-1/2 z-10 flex size-6 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] text-[var(--tone-ink)]">
        <ChevronRight
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </span>

      {/* Centered elevated media plate */}
      <div className="relative z-10 flex h-[74px] w-[124px] items-end justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-lg)]">
        <svg aria-hidden="true" viewBox="0 0 124 74" className="h-full w-full" fill="none">
          <circle cx="90" cy="22" r="8" fill="var(--tone-border-strong)" />
          <path d="M 0 74 L 38 34 L 70 60 L 92 44 L 124 74 Z" fill="var(--tone-bg-subtle)" />
          <path
            d="M 0 74 L 38 34 L 70 60 L 92 44 L 124 74"
            stroke="var(--tone-border-strong)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Bottom gallery dots */}
      <div className="relative z-10 mt-2 flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className="h-1.5 w-3.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-surface)]"
        />
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-[var(--tone-bg-surface)] opacity-45"
        />
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-[var(--tone-bg-surface)] opacity-45"
        />
      </div>
    </div>
  );
}

export function ImageCompareThumb(): React.ReactElement {
  return (
    <div
      dir="ltr"
      className="relative grid h-[114px] w-full max-w-[232px] grid-cols-2 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-xs)]"
    >
      {/* Before half (light surface) */}
      <div
        style={HAIRLINE_GRID_STYLE}
        className="flex flex-col items-start justify-end gap-2 bg-[var(--tone-bg-surface)] p-3"
      >
        <span
          aria-hidden="true"
          className="size-8 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
        />
        <SpecimenBar tone="muted" width="w-14" height="h-1.5" />
      </div>

      {/* After half (inverted high-contrast surface) */}
      <div className="flex flex-col items-end justify-end gap-2 bg-[var(--tone-primary)] p-3">
        <span
          aria-hidden="true"
          className="size-8 rounded-full border border-[var(--tone-ink-on-primary)]/40 bg-[var(--tone-ink-on-primary)]/20"
        />
        <SpecimenBar tone="on-primary" width="w-14" height="h-1.5" />
      </div>

      {/* Center vertical split handle */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 start-1/2 w-[2px] -translate-x-1/2 bg-[var(--tone-bg-surface)]"
      />
      <span className="absolute start-1/2 top-1/2 z-10 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-md)]">
        <ChevronsLeftRight
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </span>
    </div>
  );
}

export function TourThumb(): React.ReactElement {
  return (
    <div className="relative h-[118px] w-full max-w-[236px] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      {/* Scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      {/* Highlighted spotlight cutout target */}
      <div className="absolute start-3 top-3 z-10 flex h-8 w-20 items-center justify-center gap-1.5 rounded-[calc(var(--tone-radius-md)*0.8)] border border-[var(--tone-info-solid)] bg-[var(--tone-bg-surface)] px-2 shadow-[var(--tone-shadow-focus)]">
        <SpecimenDot tone="info" size="xs" />
        <SpecimenBar tone="ink" width="w-9" height="h-1.5" />
      </div>

      {/* Floating tour step card */}
      <div className="absolute end-3 bottom-2.5 z-10 w-[144px] space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-lg)]">
        <div className="flex items-center justify-between">
          <span
            className={`tone-tabular font-mono ${T12} leading-none font-medium text-[var(--tone-ink-secondary)]`}
          >
            1/3
          </span>
          <div className="flex items-center gap-1">
            <span
              aria-hidden="true"
              className="h-1 w-3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
            />
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-[var(--tone-border-strong)]"
            />
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-[var(--tone-border-strong)]"
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <SpecimenBar tone="ink" width="w-[62%]" height="h-1.5" />
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
            <ArrowRight aria-hidden="true" className="size-3" strokeWidth={2} absoluteStrokeWidth />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
 * Part B — Fluid & Mobile (27)
 * ══════════════════════════════════════════════════════════════════════════════ */

export function GlassThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="relative flex h-[116px] max-w-[236px] items-center justify-center p-3"
    >
      {/* Ambient chromatic backdrop orbs */}
      <span
        aria-hidden="true"
        className="absolute -start-3 -top-4 size-20 rounded-full bg-[var(--tone-info-solid)]/25"
      />
      <span
        aria-hidden="true"
        className="absolute -end-3 -bottom-4 size-20 rounded-full bg-[var(--tone-success-solid)]/25"
      />

      {/* Overlapping translucent glass cards */}
      <div className="relative z-10 h-[76px] w-[176px]">
        <div
          data-tone-glass-clarity="clear"
          className="tone-glass-floating absolute start-0 top-0 h-[56px] w-[124px] space-y-2 rounded-[var(--tone-radius-lg)] p-2.5"
        >
          <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-20" height="h-1" />
        </div>
        <div
          data-tone-glass-clarity="clear"
          className="tone-glass-floating absolute end-0 bottom-0 flex h-[50px] w-[116px] items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] px-2.5"
        >
          <SpecimenDot tone="info" size="sm" />
          <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function GlassPillThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="relative flex h-[114px] max-w-[236px] items-center justify-center p-3"
    >
      <span
        aria-hidden="true"
        className="absolute start-4 top-2 size-16 rounded-full bg-[var(--tone-info-solid)]/25"
      />
      <span
        aria-hidden="true"
        className="absolute end-4 bottom-2 size-16 rounded-full bg-[var(--tone-ai-solid)]/25"
      />

      {/* Centered unified Liquid Glass capsule */}
      <div
        data-tone-glass-clarity="clear"
        data-tone-glass-radius="pill"
        className="tone-glass-floating tone-corner-capsule relative z-10 flex h-11 items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2.5"
      >
        <span className="flex size-7 items-center justify-center rounded-full text-[var(--tone-ink-muted)]">
          <Home aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          <Search aria-hidden="true" className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
        <span className="flex size-7 items-center justify-center rounded-full text-[var(--tone-ink-muted)]">
          <Bell aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ProgressiveBlurThumb(): React.ReactElement {
  return (
    <CatalogFrame className="relative h-[118px] max-w-[228px] p-3">
      {/* Stacked crisp content rows */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <SpecimenDot tone="ink" size="sm" />
          <SpecimenBar tone="ink" width="w-[72%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2">
          <SpecimenDot tone="info" size="sm" />
          <SpecimenBar tone="secondary" width="w-[82%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2 opacity-70">
          <SpecimenDot tone="muted" size="sm" />
          <SpecimenBar tone="muted" width="w-[66%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2 opacity-40">
          <SpecimenDot tone="muted" size="sm" />
          <SpecimenBar tone="muted" width="w-[78%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2 opacity-20">
          <SpecimenDot tone="muted" size="sm" />
          <SpecimenBar tone="faint" width="w-[60%]" height="h-1.5" />
        </div>
      </div>

      {/* Bottom progressive fade overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
        style={{
          backgroundImage: "linear-gradient(to bottom, transparent 0%, var(--tone-bg-surface) 92%)",
        }}
      />
    </CatalogFrame>
  );
}

export function ScrollHeaderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="relative flex h-[118px] max-w-[232px] flex-col">
      {/* Sticky condensed header */}
      <div className="relative z-10 flex h-9 shrink-0 items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-popover)] px-2.5 shadow-[var(--tone-shadow-xs)]">
        <ChevronLeft
          aria-hidden="true"
          className="size-3.5 text-[var(--tone-ink-muted)]"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
        <SpecimenDot tone="info" size="xs" />
      </div>

      {/* Scrolled body + scroll indicator rail */}
      <div className="relative flex-1 space-y-2 bg-[var(--tone-bg-subtle)] p-2.5 pe-4">
        <div className="h-8 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
          <SpecimenBar tone="muted" width="w-[65%]" height="h-1.5" />
        </div>
        <div className="h-8 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
          <SpecimenBar tone="faint" width="w-[52%]" height="h-1.5" />
        </div>
        <span
          aria-hidden="true"
          className="absolute end-1.5 top-3 h-7 w-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
        />
      </div>
    </CatalogFrame>
  );
}

export function FluidTrayThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[224px] flex-col items-center justify-end">
      {/* Morph target dashed ghost outline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-3 top-1 bottom-2 rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]/50"
      />

      {/* Active fluid tray card */}
      <div className="relative z-10 w-full space-y-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-md)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SpecimenDot tone="info" size="sm" />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
          <ChevronsUpDown
            aria-hidden="true"
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="flex h-8 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <SpecimenBar tone="muted" width="w-10" height="h-1.5" />
          </div>
          <div className="flex h-8 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]">
            <SpecimenBar tone="on-primary" width="w-10" height="h-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

const PILL_WAVE_HEIGHTS = [45, 90, 60] as const;

export function DynamicPillThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[112px] max-w-[232px] flex-col items-center justify-between p-3">
      {/* Dynamic status island capsule */}
      <div className="flex h-10 items-center gap-2.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-3.5 shadow-[var(--tone-shadow-md)]">
        <SpecimenDot tone="success" size="sm" />
        <SpecimenBar tone="on-primary" width="w-16" height="h-1.5" />
        <div aria-hidden="true" className="flex h-3.5 items-end gap-0.5">
          {PILL_WAVE_HEIGHTS.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className="w-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-primary)] opacity-80"
            />
          ))}
        </div>
      </div>

      {/* Compact state dots underneath */}
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-2 w-8 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]"
        />
        <span
          aria-hidden="true"
          className="h-2 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
        />
        <span
          aria-hidden="true"
          className="h-2 w-6 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]"
        />
      </div>
    </CatalogFrame>
  );
}

export function SelectionToolbarThumb(): React.ReactElement {
  return (
    <div className="flex w-full max-w-[232px] flex-col items-center gap-2">
      {/* Floating inverted selection toolbar */}
      <div className="flex flex-col items-center">
        <div className="flex h-8 items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2 text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-md)]">
          <span className="flex size-6 items-center justify-center rounded-full">
            <Copy aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="flex size-6 items-center justify-center rounded-full bg-[var(--tone-ink-on-primary)]/15">
            <Highlighter
              aria-hidden="true"
              className="size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </span>
          <span className="flex size-6 items-center justify-center rounded-full">
            <MessageSquare
              aria-hidden="true"
              className="size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </span>
        </div>
        <span aria-hidden="true" className="-mt-1 size-2 rotate-45 bg-[var(--tone-primary)]" />
      </div>

      {/* Document excerpt with highlighted selection range */}
      <CatalogFrame className="space-y-2 p-2.5">
        <SpecimenBar tone="muted" width="w-[88%]" height="h-1.5" />
        <div className="flex items-center gap-1">
          <SpecimenBar tone="faint" width="w-6" height="h-1.5" />
          <div className="relative flex h-4 flex-1 items-center rounded-[calc(var(--tone-radius-sm)*0.65)] bg-[var(--tone-selection-bg)] px-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-[2px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-info-solid)]"
            />
            <SpecimenBar tone="ink" width="w-full" height="h-1.5" />
            <span
              aria-hidden="true"
              className="absolute inset-y-0 end-0 w-[2px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-info-solid)]"
            />
          </div>
          <SpecimenBar tone="faint" width="w-5" height="h-1.5" />
        </div>
      </CatalogFrame>
    </div>
  );
}

export function TransitionPanelThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[232px] space-y-2.5 p-2.5">
      {/* Segmented header strip */}
      <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-0.5">
        <div className="flex h-5 items-center justify-center">
          <SpecimenBar tone="faint" width="w-8" height="h-1" />
        </div>
        <div className="flex h-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <SpecimenBar tone="ink" width="w-8" height="h-1" />
        </div>
        <div className="flex h-5 items-center justify-center">
          <SpecimenBar tone="faint" width="w-8" height="h-1" />
        </div>
      </div>

      {/* Sliding panel crossfade */}
      <div dir="ltr" className="relative h-[64px] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute start-0 top-1.5 h-[52px] w-[72%] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 opacity-40"
        >
          <SpecimenBar tone="muted" width="w-14" height="h-1.5" />
        </div>
        <div className="absolute end-0 top-0 z-10 flex h-[60px] w-[78%] flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-sm)]">
          <div className="flex items-center justify-between">
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
            <ArrowRight
              aria-hidden="true"
              className="size-3 text-[var(--tone-ink-muted)]"
              strokeWidth={1.75}
              absoluteStrokeWidth
            />
          </div>
          <SpecimenBar tone="muted" width="w-[84%]" height="h-1" />
          <SpecimenBar tone="faint" width="w-[58%]" height="h-1" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function PageTransitionThumb(): React.ReactElement {
  return (
    <div dir="ltr" className="relative h-[112px] w-full max-w-[236px]">
      {/* Exiting rear viewport */}
      <div
        aria-hidden="true"
        className="absolute start-0 top-2 flex h-[92px] w-[144px] flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 opacity-50"
      >
        <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
        <div className="space-y-1.5">
          <SpecimenBar tone="faint" width="w-[80%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[55%]" height="h-1.5" />
        </div>
      </div>

      {/* Incoming foreground viewport */}
      <div className="absolute end-0 bottom-0 z-10 flex h-[96px] w-[158px] flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-md)]">
        <div className="flex items-center justify-between">
          <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          <SpecimenDot tone="info" size="xs" />
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="muted" width="w-[90%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[64%]" height="h-1.5" />
        </div>
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5">
          <SpecimenBar tone="faint" width="w-10" height="h-1" />
          <ArrowRight
            aria-hidden="true"
            className="size-3 text-[var(--tone-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        </div>
      </div>
    </div>
  );
}

const ANIMATED_LIST_ROWS = [
  { id: "r0", offset: "translate-x-0", opacity: "opacity-100", dot: "info" as const, w: "w-[74%]" },
  { id: "r1", offset: "translate-x-1", opacity: "opacity-85", dot: "muted" as const, w: "w-[64%]" },
  { id: "r2", offset: "translate-x-2", opacity: "opacity-60", dot: "muted" as const, w: "w-[56%]" },
  { id: "r3", offset: "translate-x-3", opacity: "opacity-35", dot: "muted" as const, w: "w-[46%]" },
] as const;

export function AnimatedListThumb(): React.ReactElement {
  return (
    <div dir="ltr" className="w-full max-w-[228px] space-y-1.5">
      {ANIMATED_LIST_ROWS.map((row, idx) => (
        <div
          key={row.id}
          className={`flex h-6 items-center gap-2 rounded-[var(--tone-radius-sm)] border px-2.5 ${row.offset} ${row.opacity} ${
            idx === 0
              ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
          }`}
        >
          <SpecimenDot tone={row.dot} size="xs" />
          <SpecimenBar tone={idx === 0 ? "ink" : "muted"} width={row.w} height="h-1.5" />
        </div>
      ))}
    </div>
  );
}

export function SpatialStageThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="relative flex h-[116px] max-w-[236px] items-center justify-center"
    >
      {/* Corner optical frame marks */}
      <span
        aria-hidden="true"
        className="absolute start-2 top-2 size-2 border-s border-t border-[var(--tone-border-strong)]"
      />
      <span
        aria-hidden="true"
        className="absolute end-2 top-2 size-2 border-e border-t border-[var(--tone-border-strong)]"
      />
      <span
        aria-hidden="true"
        className="absolute start-2 bottom-2 size-2 border-s border-b border-[var(--tone-border-strong)]"
      />
      <span
        aria-hidden="true"
        className="absolute end-2 bottom-2 size-2 border-e border-b border-[var(--tone-border-strong)]"
      />

      {/* Centered artifact silhouette */}
      <div className="h-12 w-24 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]" />

      {/* Spatial callout pins */}
      <span
        className={`tone-tabular absolute start-[26%] top-[18%] z-10 flex h-6 min-w-6 items-center justify-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-1.5 font-mono ${T12} leading-none font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-md)]`}
      >
        01
      </span>
      <span
        className={`tone-tabular absolute end-[20%] bottom-[16%] z-10 flex h-6 min-w-6 items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] px-1.5 font-mono ${T12} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
      >
        02
      </span>
    </CatalogFrame>
  );
}

export function SlideToConfirmThumb(): React.ReactElement {
  return (
    <div
      dir="ltr"
      className="relative flex h-12 w-full max-w-[232px] items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-1 shadow-[var(--tone-shadow-xs)]"
    >
      {/* Filled progress trail */}
      <div
        aria-hidden="true"
        className="absolute inset-y-1 start-1 w-[46%] rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-selected)]"
      />

      {/* Draggable knob */}
      <span className="relative z-10 ms-[24%] flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]">
        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} absoluteStrokeWidth />
      </span>

      {/* Directional guide chevrons */}
      <div aria-hidden="true" className="ms-2 flex items-center text-[var(--tone-ink-muted)]">
        <ChevronRight className="size-3.5 opacity-30" strokeWidth={1.75} absoluteStrokeWidth />
        <ChevronRight
          className="-ms-1.5 size-3.5 opacity-60"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
        <ChevronRight
          className="-ms-1.5 size-3.5 opacity-95"
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </div>

      {/* End confirm target */}
      <span className="ms-auto me-2 flex size-6 shrink-0 items-center justify-center rounded-full border border-dashed border-[var(--tone-border-strong)] text-[var(--tone-ink-muted)]">
        <Check aria-hidden="true" className="size-3" strokeWidth={1.75} absoluteStrokeWidth />
      </span>
    </div>
  );
}

export function MobileHeaderThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[114px] max-w-[224px] flex-col">
      {/* Status bar strip */}
      <div className="flex items-center justify-between bg-[var(--tone-bg-subtle)] px-3 py-1.5">
        <SpecimenBar tone="muted" width="w-8" height="h-1" />
        <div className="flex items-center gap-1">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-4" height="h-1" />
        </div>
      </div>

      {/* Navigation header */}
      <div className="flex h-10 shrink-0 items-center justify-between border-y border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5">
        <ChevronLeft
          aria-hidden="true"
          className="size-4 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <SpecimenBar tone="ink" width="w-20" height="h-1.5" />
        <Plus
          aria-hidden="true"
          className="size-4 text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      {/* Faint body lines */}
      <div className="flex-1 space-y-2 bg-[var(--tone-bg-subtle)]/60 p-3">
        <SpecimenBar tone="muted" width="w-[76%]" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[54%]" height="h-1.5" />
      </div>
    </CatalogFrame>
  );
}

export function BottomTabBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[114px] max-w-[228px] flex-col justify-between">
      {/* Faint page content */}
      <div className="space-y-2 bg-[var(--tone-bg-subtle)]/60 p-3">
        <SpecimenBar tone="muted" width="w-[62%]" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[84%]" height="h-1.5" />
      </div>

      {/* Bottom tab bar + home indicator */}
      <div className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 pt-2 pb-1.5">
        <div className="grid grid-cols-4 items-center">
          <div className="flex flex-col items-center gap-1 text-[var(--tone-ink)]">
            <Home aria-hidden="true" className="size-4" strokeWidth={1.75} absoluteStrokeWidth />
            <span
              aria-hidden="true"
              className="h-1 w-4 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
            />
          </div>
          <div className="flex flex-col items-center gap-1 text-[var(--tone-ink-muted)]">
            <Compass aria-hidden="true" className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            <span
              aria-hidden="true"
              className="h-1 w-3 rounded-[var(--tone-radius-pill)] bg-transparent"
            />
          </div>
          <div className="relative flex flex-col items-center gap-1 text-[var(--tone-ink-muted)]">
            <span className="relative">
              <Bell aria-hidden="true" className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              <SpecimenDot tone="danger" size="xs" className="absolute -end-0.5 -top-0.5" />
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-3 rounded-[var(--tone-radius-pill)] bg-transparent"
            />
          </div>
          <div className="flex flex-col items-center gap-1 text-[var(--tone-ink-muted)]">
            <User aria-hidden="true" className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            <span
              aria-hidden="true"
              className="h-1 w-3 rounded-[var(--tone-radius-pill)] bg-transparent"
            />
          </div>
        </div>
        <div className="mt-1.5 flex justify-center">
          <span
            aria-hidden="true"
            className="h-1 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
          />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function FloatingDockThumb(): React.ReactElement {
  return (
    <CatalogFrame
      style={HAIRLINE_GRID_STYLE}
      className="flex h-[114px] max-w-[236px] flex-col items-center justify-end p-3"
    >
      {/* Detached floating pill dock */}
      <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] p-1.5 shadow-[var(--tone-shadow-lg)]">
        <span className="flex size-8 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
          <Home aria-hidden="true" className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full text-[var(--tone-ink-muted)]">
          <Search aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full text-[var(--tone-ink-muted)]">
          <Layers aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full text-[var(--tone-ink-muted)]">
          <User aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ActionSheetThumb(): React.ReactElement {
  return (
    <div className="relative flex h-[118px] w-full max-w-[216px] flex-col justify-end overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
      {/* Dimmed backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />

      {/* Stacked action group + separated cancel card */}
      <div className="relative z-10 space-y-1.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] shadow-[var(--tone-shadow-lg)]">
          <div className="flex h-7 items-center justify-center gap-2 px-3">
            <Copy
              aria-hidden="true"
              className="size-3 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
          </div>
          <div className="flex h-7 items-center justify-center gap-2 px-3 text-[var(--tone-danger-ink)]">
            <Trash2 aria-hidden="true" className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
            <SpecimenBar tone="danger" width="w-14" height="h-1.5" />
          </div>
        </div>

        <div className="flex h-7 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] shadow-[var(--tone-shadow-sm)]">
          <SpecimenBar tone="secondary" width="w-12" height="h-1.5" />
        </div>
      </div>
    </div>
  );
}

export function SwipeRowThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] divide-y divide-[var(--tone-border-subtle)]">
      {/* Resting row */}
      <div className="flex h-11 items-center gap-2.5 bg-[var(--tone-bg-surface)] px-3">
        <SpecimenAvatar size="xs" tone="neutral" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <SpecimenBar tone="ink" width="w-[64%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[42%]" height="h-1" />
        </div>
      </div>

      {/* Swiped row revealing trailing actions */}
      <div dir="ltr" className="flex h-11 items-stretch overflow-hidden">
        <div className="flex min-w-0 flex-1 items-center gap-2 bg-[var(--tone-bg-subtle)] ps-1 pe-2.5">
          <div className="min-w-0 flex-1 space-y-1.5">
            <SpecimenBar tone="ink" width="w-[80%]" height="h-1.5" />
            <SpecimenBar tone="muted" width="w-[54%]" height="h-1" />
          </div>
        </div>
        <span className="flex w-10 shrink-0 items-center justify-center bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]">
          <Archive aria-hidden="true" className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
        <span className="flex w-10 shrink-0 items-center justify-center bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]">
          <Trash2 aria-hidden="true" className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function PullRefreshThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[118px] max-w-[224px] flex-col">
      {/* Revealed pull-to-refresh well */}
      <div className="flex h-10 shrink-0 items-center justify-center border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
        <span className="flex size-6 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
          <RefreshCw aria-hidden="true" className="size-3" strokeWidth={1.75} absoluteStrokeWidth />
        </span>
      </div>

      {/* Pushed list cards */}
      <div className="flex-1 space-y-2 p-2.5">
        <div className="flex h-7 items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="ink" width="w-[64%]" height="h-1.5" />
        </div>
        <div className="flex h-7 items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-[52%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function DesktopTitlebarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[114px] max-w-[238px] flex-col shadow-[var(--tone-shadow-md)]">
      {/* Desktop window chrome titlebar */}
      <div
        dir="ltr"
        className="flex h-8 shrink-0 items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5"
      >
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="danger" size="xs" />
          <SpecimenDot tone="warning" size="xs" />
          <SpecimenDot tone="success" size="xs" />
        </div>
        <div className="flex h-4 w-24 items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenBar tone="muted" width="w-12" height="h-1" />
        </div>
        <Layers
          aria-hidden="true"
          className="size-3 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      {/* Split window body */}
      <div className="grid flex-1 grid-cols-[56px_1fr] divide-x divide-[var(--tone-border-subtle)]">
        <div className="space-y-2 bg-[var(--tone-bg-subtle)]/60 p-2">
          <SpecimenBar tone="ink" width="w-8" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-7" height="h-1" />
          <SpecimenBar tone="faint" width="w-9" height="h-1" />
        </div>
        <div className="space-y-2 bg-[var(--tone-bg-surface)] p-2.5">
          <SpecimenBar tone="ink" width="w-[54%]" height="h-1.5" />
          <SpecimenBar tone="muted" width="w-[82%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[66%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function WheelPickerThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[112px] max-w-[208px] flex-col justify-center overflow-hidden">
      <div className="flex h-8 items-center justify-center opacity-35">
        <span className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-secondary)]`}>14</span>
      </div>
      <div className="flex h-9 items-center justify-center border-y border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]">
        <span className={`tone-tabular font-mono ${T16} font-semibold text-[var(--tone-ink)]`}>
          15
        </span>
      </div>
      <div className="flex h-8 items-center justify-center opacity-35">
        <span className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-secondary)]`}>16</span>
      </div>
    </CatalogFrame>
  );
}

export function MobileNavStackThumb(): React.ReactElement {
  return (
    <div dir="ltr" className="relative h-[116px] w-full max-w-[232px]">
      {/* Recessed parent screen */}
      <div
        aria-hidden="true"
        className="absolute start-0 top-2 h-[96px] w-[142px] space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 opacity-55"
      >
        <SpecimenBar tone="muted" width="w-12" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[75%]" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[55%]" height="h-1.5" />
      </div>

      {/* Active pushed child screen */}
      <div className="absolute end-0 bottom-0 z-10 flex h-[104px] w-[166px] flex-col overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)]">
        <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-[var(--tone-border-subtle)] px-2">
          <ChevronLeft
            aria-hidden="true"
            className="size-3.5 text-[var(--tone-ink)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-16" height="h-1.5" />
        </div>
        <div className="flex-1 space-y-2 p-2.5">
          <SpecimenBar tone="muted" width="w-[88%]" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-[62%]" height="h-1.5" />
          <SpecimenPill tone="subtle" className="h-4" />
        </div>
      </div>
    </div>
  );
}

export function MobileSearchBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] space-y-2.5 p-2.5">
      {/* Search capsule + cancel bar */}
      <div className="flex items-center gap-2">
        <div className="flex h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] px-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <Search
              aria-hidden="true"
              className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <SpecimenBar tone="ink" width="w-14" height="h-1.5" />
          </div>
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
            <X aria-hidden="true" className="size-2.5" strokeWidth={2} absoluteStrokeWidth />
          </span>
        </div>
        <SpecimenBar tone="secondary" width="w-7" height="h-1.5" />
      </div>

      {/* Live suggestion rows */}
      <div className="space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-2">
        <div className="flex items-center gap-2 px-1">
          <SpecimenDot tone="info" size="xs" />
          <SpecimenBar tone="muted" width="w-[68%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-2 px-1">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="faint" width="w-[52%]" height="h-1.5" />
        </div>
      </div>
    </CatalogFrame>
  );
}

const INDEX_LETTERS = ["A", "B", "C", "D"] as const;

export function IndexBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[116px] max-w-[232px] items-stretch justify-between p-2.5">
      {/* Grouped list rows */}
      <div className="flex min-w-0 flex-1 flex-col justify-between pe-2">
        <div className="space-y-1.5">
          <SpecimenBar tone="faint" width="w-6" height="h-1" />
          <div className="flex items-center gap-2">
            <SpecimenAvatar size="xs" tone="subtle" />
            <SpecimenBar tone="muted" width="w-[62%]" height="h-1.5" />
          </div>
        </div>
        <div className="space-y-1.5">
          <SpecimenBar tone="info" width="w-6" height="h-1" />
          <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-1">
            <SpecimenAvatar size="xs" tone="primary" />
            <SpecimenBar tone="ink" width="w-[68%]" height="h-1.5" />
          </div>
        </div>
      </div>

      {/* Right vertical index rail */}
      <div className="flex w-6 shrink-0 flex-col items-center justify-between border-s border-[var(--tone-border-subtle)] ps-1.5">
        {INDEX_LETTERS.map((letter) => {
          const active = letter === "B";
          return (
            <span
              key={letter}
              className={`tone-tabular flex size-5 items-center justify-center rounded-full font-mono ${T12} leading-none font-medium ${
                active
                  ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "text-[var(--tone-ink-muted)]"
              }`}
            >
              {letter}
            </span>
          );
        })}
      </div>
    </CatalogFrame>
  );
}

export function InfiniteScrollThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[118px] max-w-[228px] flex-col justify-between p-2.5">
      <div className="space-y-1.5">
        <div className="flex h-6 items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="ink" width="w-[66%]" height="h-1.5" />
        </div>
        <div className="flex h-6 items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2">
          <SpecimenDot tone="muted" size="xs" />
          <SpecimenBar tone="muted" width="w-[54%]" height="h-1.5" />
        </div>
        <div className="flex h-6 items-center gap-2 rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 opacity-65">
          <SpecimenBar tone="faint" width="w-[46%]" height="h-1.5" />
        </div>
      </div>

      {/* Bottom static loader arc */}
      <div className="flex items-center justify-center gap-1.5 pt-1">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none">
          <circle cx="8" cy="8" r="5.5" stroke="var(--tone-border-strong)" strokeWidth="2" />
          <path
            d="M 8 2.5 A 5.5 5.5 0 0 1 13.5 8"
            stroke="var(--tone-ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <SpecimenDot tone="muted" size="xs" />
        <SpecimenDot tone="muted" size="xs" className="opacity-50" />
      </div>
    </CatalogFrame>
  );
}

const KEYPAD_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

export function NumberKeyboardThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[216px] bg-[var(--tone-bg-subtle)] p-2">
      <div dir="ltr" className="grid grid-cols-3 gap-1">
        {KEYPAD_KEYS.map((digit) => (
          <span
            key={digit}
            className={`tone-tabular flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono ${T12} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
          >
            {digit}
          </span>
        ))}
        <span
          className={`tone-tabular flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] font-mono ${T12} leading-none text-[var(--tone-ink-muted)]`}
        >
          ·
        </span>
        <span
          className={`tone-tabular flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono ${T12} leading-none font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]`}
        >
          0
        </span>
        <span className="flex h-6 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]">
          <Delete aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
        </span>
      </div>
    </CatalogFrame>
  );
}

export function ListCellThumb(): React.ReactElement {
  return (
    <CatalogFrame className="max-w-[236px] divide-y divide-[var(--tone-border-subtle)]">
      {/* Row 1: disclosure */}
      <div className="flex h-9 items-center justify-between gap-2 px-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Settings
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="ink" width="w-[58%]" height="h-1.5" />
        </div>
        <ChevronRight
          aria-hidden="true"
          className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>

      {/* Row 2: switch control */}
      <div className="flex h-9 items-center justify-between gap-2 px-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Bell
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-[52%]" height="h-1.5" />
        </div>
        <span
          aria-hidden="true"
          className="flex h-4 w-7 shrink-0 items-center justify-end rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] p-0.5"
        >
          <span className="size-3 rounded-full bg-[var(--tone-ink-on-primary)]" />
        </span>
      </div>

      {/* Row 3: status badge + chevron */}
      <div className="flex h-9 items-center justify-between gap-2 px-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Shield
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <SpecimenBar tone="muted" width="w-[46%]" height="h-1.5" />
        </div>
        <div className="flex items-center gap-1.5">
          <SpecimenDot tone="info" size="xs" />
          <ChevronRight
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
      </div>
    </CatalogFrame>
  );
}

export function StickyActionBarThumb(): React.ReactElement {
  return (
    <CatalogFrame className="flex h-[116px] max-w-[232px] flex-col justify-between">
      {/* Scrollable detail lines */}
      <div className="space-y-2 bg-[var(--tone-bg-subtle)]/55 p-3">
        <SpecimenBar tone="ink" width="w-[56%]" height="h-1.5" />
        <SpecimenBar tone="muted" width="w-[84%]" height="h-1.5" />
        <SpecimenBar tone="faint" width="w-[68%]" height="h-1.5" />
      </div>

      {/* Elevated sticky bottom CTA bar */}
      <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-t border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)] px-2.5 shadow-[var(--tone-shadow-sm)]">
        <div className="space-y-1">
          <SpecimenBar tone="ink" width="w-10" height="h-1.5" />
          <SpecimenBar tone="faint" width="w-7" height="h-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex size-7 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
            <Heart aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
          <span className="flex h-7 w-16 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]">
            <SpecimenBar tone="on-primary" width="w-9" height="h-1.5" />
          </span>
        </div>
      </div>
    </CatalogFrame>
  );
}
