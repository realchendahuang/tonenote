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
  onReveal?: () => void;
  onPreload?: () => void;
  children: React.ReactNode;
}

/**
 * Shared catalog preview card enforcing strict zero-nesting separation:
 * - Stage zone: interactive `<div role="group">` with no route navigation or `pointer-events-none`.
 * - Footer zone: sole `<Link>` (`min-h-[44px]`) with tactile card elevation and zero trailing arrows.
 */
export function CatalogPreviewCard({
  to,
  slug,
  params,
  title,
  stageAriaLabel,
  linkAriaLabel,
  className = "",
  stageClassName,
  ready = true,
  onReveal,
  onPreload,
  children,
}: CatalogPreviewCardProps) {
  const resolvedParams = params ?? (slug ? { name: slug } : undefined);
  return (
    <article
      onPointerEnter={onPreload}
      className={`tone-card group flex min-w-0 flex-col gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-2 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] [content-visibility:auto] hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] has-[>a:active]:translate-y-0 has-[>a:active]:scale-[var(--tone-press-scale-card)] has-[>a:active]:shadow-[var(--tone-shadow-xs)] has-[>a:active]:duration-[var(--tone-dur-press-in)] has-[>a:focus-visible]:border-[var(--tone-border-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:has-[>a:active]:scale-100 ${className}`}
    >
      <LiveTileStage
        role="group"
        aria-label={stageAriaLabel}
        ready={ready}
        onReveal={onReveal}
        className={`relative flex w-full shrink-0 cursor-default items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none ${stageClassName}`}
      >
        {children}
      </LiveTileStage>

      <Link
        to={to as never}
        params={resolvedParams as never}
        aria-label={linkAriaLabel}
        onPointerEnter={onPreload}
        onFocus={onPreload}
        className="tone-focus flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-1.5 py-1 select-none"
      >
        <span className="min-w-0 flex-1 truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {title}
        </span>
      </Link>
    </article>
  );
}
