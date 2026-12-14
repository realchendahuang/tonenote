import * as React from "react";

export type RivetCorner = "tl" | "tr" | "bl" | "br";

const RIVET_STYLE: Record<RivetCorner, React.CSSProperties> = {
  tl: { left: -0.5, top: -0.5, translate: "-50% -50%" },
  tr: { right: -0.5, top: -0.5, translate: "50% -50%" },
  bl: { left: -0.5, bottom: -0.5, translate: "-50% 50%" },
  br: { right: -0.5, bottom: -0.5, translate: "50% 50%" },
};

/**
 * A 7x7px architectural rivet placed strictly where a vertical rail crosses a
 * full-bleed horizontal divider. The parent must be positioned (`relative`).
 */
export function FrameRivets({ at = ["tl", "tr"] }: { at?: readonly RivetCorner[] }) {
  return (
    <>
      {at.map((corner) => (
        <i key={corner} aria-hidden="true" className="rivet" style={RIVET_STYLE[corner]} />
      ))}
    </>
  );
}

/**
 * The shared 1320px architectural column: rails down both edges from header to footer
 * so every section reads as a single continuous drawing.
 */
export const column =
  "relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-[var(--tone-rail)] sm:w-[calc(100%-3rem)]";

/**
 * Full-bleed horizontal hairline divider with the 1320px column inside and rivets
 * precisely at the top rail intersections.
 */
export function FrameSection({
  children,
  id,
  className = "",
  inner = "",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  inner?: string;
}) {
  return (
    <section id={id} className={`w-full border-t border-[var(--tone-rail)] ${className}`}>
      <div className={`${column} ${inner}`}>
        <FrameRivets at={["tl", "tr"]} />
        {children}
      </div>
    </section>
  );
}

/** The quiet neutral stage every live overlay glass preview sits on. */
export function Stage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-tone-liquid-stage=""
      className={`relative flex items-center justify-center bg-[var(--tone-bg-recessed)] ${className}`}
    >
      {children}
    </div>
  );
}

/** Inline `code` and **bold** formatting inside documentation copy. */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("`") ? (
          <code
            key={idx}
            className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)] px-1 py-px font-mono text-[0.9em] [overflow-wrap:anywhere] text-[var(--tone-ink)]"
          >
            {part.slice(1, -1)}
          </code>
        ) : part.startsWith("**") ? (
          <strong key={idx} className="font-medium text-[var(--tone-ink)]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
