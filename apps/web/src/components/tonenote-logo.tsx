export function ToneNoteMark({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 10.6C0 4.2 4.2 0 10.6 0H21.4C27.8 0 32 4.2 32 10.6V21.4C32 27.8 27.8 32 21.4 32H10.6C4.2 32 0 27.8 0 21.4V10.6Z"
        fill="currentColor"
      />
      <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.6" fill="var(--site-bg, #fbfbfc)" />
      <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.6" fill="var(--site-bg, #fbfbfc)" />
      <circle cx="22.1" cy="21.1" r="2.35" fill="var(--site-bg, #fbfbfc)" />
    </svg>
  );
}

/**
 * Typographic header wordmark matching liquidglass.onemorethink.dev:
 * "Tone" light (300) + "UI" semibold (600), Geist, tight -0.03em tracking.
 */
export function ToneNoteWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-baseline text-[1.3125rem] leading-none tracking-[-0.03em] text-[var(--site-fg)] select-none ${className}`}
    >
      <span className="font-light">Tone</span>
      <span className="font-semibold">UI</span>
    </span>
  );
}
