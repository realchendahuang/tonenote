import { Link } from "@tanstack/react-router";
import type * as React from "react";
import { LiveTileStage } from "@/components/docs/live-tile-stage";
import type {
  LocalizedComponentDetailRoute,
  LocalizedPatternDetailRoute,
  LocalizedSystemTopicRoute,
} from "@/lib/locale-url";

export { LiveTileStage };

export type CatalogPreviewCardRoute =
  | LocalizedComponentDetailRoute
  | LocalizedPatternDetailRoute
  | LocalizedSystemTopicRoute;

export interface CatalogPreviewCardProps {
  to: CatalogPreviewCardRoute;
  /** Route param slug — maps to `{ name: slug }` when `params` is omitted. */
  slug?: string;
  /** Explicit route params (e.g. `{ topic: topic.slug }` for `/system/$topic`). */
  params?: Record<string, string>;
  title: string;
  stageAriaLabel: string;
  linkAriaLabel: string;
  className?: string;
  stageClassName: string;
  ready?: boolean;
  eager?: boolean;
  openInNewTab?: boolean;
  newTabSrLabel?: string;
  onReveal?: () => void;
  onPreload?: () => void;
  children: React.ReactNode;
}

/**
 * Shared catalog preview card enforcing a single whole-card navigation target:
 * - Stage zone: non-interactive visual thumbnail (`inert` + `pointer-events-none` + `aria-hidden`)
 *   so preview controls never intercept clicks or trap Tab focus.
 * - Footer `<Link>`: stretches over the entire `<article>` via `after:inset-0` without nesting
 *   interactive elements, giving the whole card tactile press feedback and direct detail navigation.
 */
export function CatalogPreviewCard({
  to,
  slug,
  params,
  title,
  stageAriaLabel: _stageAriaLabel,
  linkAriaLabel,
  className = "",
  stageClassName,
  ready = true,
  eager = false,
  openInNewTab = false,
  newTabSrLabel,
  onReveal,
  onPreload,
  children,
}: CatalogPreviewCardProps) {
  const resolvedParams = params ?? (slug ? { name: slug } : undefined);
  const computedAriaLabel =
    openInNewTab && newTabSrLabel ? `${linkAriaLabel} ${newTabSrLabel}` : linkAriaLabel;
  return (
    <article
      onPointerEnter={onPreload}
      className={`tone-card group relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-2 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] ${eager ? "" : "[content-visibility:auto] "}has-[>a:active]:translate-y-0 has-[>a:active]:scale-[var(--tone-press-scale-card)] has-[>a:active]:shadow-[var(--tone-shadow-xs)] has-[>a:active]:duration-[var(--tone-dur-press-in)] has-[>a:focus-visible]:border-[var(--tone-border-hover)] motion-reduce:transition-none motion-reduce:has-[>a:active]:scale-100 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--tone-border-hover)] [@media(hover:hover)]:hover:shadow-[var(--tone-shadow-md)] [@media(hover:hover)]:motion-reduce:hover:translate-y-0 ${className}`}
    >
      <LiveTileStage
        role="group"
        aria-hidden="true"
        inert
        ready={ready}
        eager={eager}
        onReveal={onReveal}
        className={`pointer-events-none relative flex w-full shrink-0 items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] select-none motion-reduce:transition-none [@media(hover:hover)]:group-hover:bg-[var(--tone-bg-hover)] ${stageClassName}`}
      >
        {children}
      </LiveTileStage>

      <Link
        to={to as never}
        params={resolvedParams as never}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noopener noreferrer" : undefined}
        aria-label={computedAriaLabel}
        onPointerEnter={onPreload}
        onFocus={onPreload}
        className="tone-focus flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-1.5 py-1 select-none after:absolute after:inset-0 after:z-10 after:rounded-[var(--tone-radius-lg)] after:content-['']"
      >
        <span className="min-w-0 flex-1 truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {title}
        </span>
        {openInNewTab && newTabSrLabel ? <span className="sr-only">{newTabSrLabel}</span> : null}
      </Link>
    </article>
  );
}
