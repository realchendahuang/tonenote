"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import * as React from "react";
import { toneCn } from "../cn";
import { mergeRefs } from "../runtime";

export interface ToneScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both";
  viewportClassName?: string;
  viewportRef?: React.Ref<HTMLDivElement>;
  scrollbarVisibility?: "hover" | "always";
  /** Overscroll behavior on the inner viewport (default `"contain"`). */
  overscroll?: "contain" | "auto";
  /** Optional convenience max-height applied to the root container. */
  maxHeight?: number | string;
  /** Feather overflowing viewport edges dynamically (vertical & horizontal, default `true`). */
  fadeEdges?: boolean;
}

/**
 * Cross-platform thin scrollbar container powered by `@base-ui/react/scroll-area`
 * with dynamic vertical & horizontal edge fade masks.
 */
export const ToneScrollArea = React.forwardRef<HTMLDivElement, ToneScrollAreaProps>(
  function ToneScrollArea(
    {
      orientation = "vertical",
      viewportClassName = "",
      viewportRef: externalViewportRef,
      scrollbarVisibility = "hover",
      overscroll = "contain",
      maxHeight,
      fadeEdges = true,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    const showVertical = orientation === "vertical" || orientation === "both";
    const showHorizontal = orientation === "horizontal" || orientation === "both";
    const innerViewportRef = React.useRef<HTMLDivElement | null>(null);
    const [fadeX, setFadeX] = React.useState<{ start: boolean; end: boolean }>({
      start: false,
      end: false,
    });

    React.useEffect(() => {
      if (!fadeEdges || !showHorizontal || typeof window === "undefined") {
        setFadeX({ start: false, end: false });
        return;
      }
      const el = innerViewportRef.current;
      if (!el) return;
      const sync = () => {
        const overflow = el.scrollWidth - el.clientWidth;
        if (overflow <= 2) {
          setFadeX((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
          return;
        }
        const absLeft = Math.abs(el.scrollLeft);
        const start = absLeft > 2;
        const end = overflow - absLeft > 2;
        setFadeX((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
      };
      sync();
      el.addEventListener("scroll", sync, { passive: true });
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
      ro?.observe(el);
      return () => {
        el.removeEventListener("scroll", sync);
        ro?.disconnect();
      };
    }, [fadeEdges, showHorizontal, children]);

    const barVisibilityClass =
      scrollbarVisibility === "always"
        ? "opacity-100"
        : "opacity-0 transition-opacity duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] data-[hovering]:opacity-100 data-[scrolling]:opacity-100";

    const horizontalMaskStyle: React.CSSProperties | undefined =
      fadeEdges && showHorizontal && (fadeX.start || fadeX.end)
        ? {
            maskImage: `linear-gradient(to right, ${fadeX.start ? "transparent 0px, var(--tone-ink) 18px" : "var(--tone-ink) 0px"}, ${fadeX.end ? "var(--tone-ink) calc(100% - 18px), transparent 100%" : "var(--tone-ink) 100%"})`,
            WebkitMaskImage: `linear-gradient(to right, ${fadeX.start ? "transparent 0px, var(--tone-ink) 18px" : "var(--tone-ink) 0px"}, ${fadeX.end ? "var(--tone-ink) calc(100% - 18px), transparent 100%" : "var(--tone-ink) 100%"})`,
          }
        : undefined;

    return (
      <BaseScrollArea.Root
        ref={ref}
        style={{ maxHeight, ...style }}
        className={toneCn("relative overflow-hidden", className)}
        {...rest}
      >
        <BaseScrollArea.Viewport
          ref={mergeRefs(innerViewportRef, externalViewportRef)}
          style={horizontalMaskStyle}
          className={toneCn(
            "tone-focus tone-focus-inset scroll-p-2 h-full w-full rounded-[inherit]",
            overscroll === "contain" && "overscroll-contain",
            fadeEdges && showVertical && "tone-scroll-viewport-fade",
            viewportClassName
          )}
        >
          <BaseScrollArea.Content className="min-w-full">{children}</BaseScrollArea.Content>
        </BaseScrollArea.Viewport>

        {showVertical && (
          <BaseScrollArea.Scrollbar
            orientation="vertical"
            className={toneCn(
              "group/bar pointer-events-none flex w-2.5 justify-center bg-transparent p-[2px] select-none data-[hovering]:pointer-events-auto data-[scrolling]:pointer-events-auto",
              barVisibilityClass
            )}
          >
            <BaseScrollArea.Thumb className="w-1.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)] transition-[background-color,transform] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover/bar:scale-x-[1.2] hover:bg-[var(--tone-ink-faint)] active:bg-[var(--tone-ink-muted)] motion-reduce:transition-none motion-reduce:group-hover/bar:scale-x-100" />
          </BaseScrollArea.Scrollbar>
        )}

        {showHorizontal && (
          <BaseScrollArea.Scrollbar
            orientation="horizontal"
            className={toneCn(
              "group/bar pointer-events-none flex h-2.5 items-center bg-transparent p-[2px] select-none data-[hovering]:pointer-events-auto data-[scrolling]:pointer-events-auto",
              barVisibilityClass
            )}
          >
            <BaseScrollArea.Thumb className="h-1.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)] transition-[background-color,transform] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover/bar:scale-y-[1.2] hover:bg-[var(--tone-ink-faint)] active:bg-[var(--tone-ink-muted)] motion-reduce:transition-none motion-reduce:group-hover/bar:scale-y-100" />
          </BaseScrollArea.Scrollbar>
        )}

        {orientation === "both" && <BaseScrollArea.Corner />}
      </BaseScrollArea.Root>
    );
  }
);

ToneScrollArea.displayName = "ToneScrollArea";

export const ScrollArea = ToneScrollArea;
export type ScrollAreaProps = ToneScrollAreaProps;
