import * as React from "react";

export type RivetCorner = "tl" | "tr" | "bl" | "br";

/** Legacy no-op export kept for compatibility (decorative outer corner rivets removed). */
export function FrameRivets(_props: { at?: readonly RivetCorner[] }) {
  return null;
}

/**
 * The shared 1320px centered editorial container (borderless, zero outer rails).
 */
export const column = "relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] sm:w-[calc(100%-3rem)]";

/**
 * Clean centered section wrapper without decorative outer frame rails.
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
    <section id={id} className={`w-full ${className}`}>
      <div className={`${column} ${inner}`}>{children}</div>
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
            className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)] px-1 py-px font-mono text-[length:max(12px,0.9em)] [overflow-wrap:anywhere] text-[var(--tone-ink)]"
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
