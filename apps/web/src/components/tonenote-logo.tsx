import { TONE_BRAND_HOUSE } from "@tonenote/core";

/**
 * Monolith T (分体丁字): architectural Swiss T with a centered stem
 * and a detached right brand accent cap inside a 32x32 viewBox.
 */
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
        d="M4 7.5C4 6.67157 4.67157 6 5.5 6H17.5C18.3284 6 19 6.67157 19 7.5V24.5C19 25.3284 18.3284 26 17.5 26H14.5C13.6716 26 13 25.3284 13 24.5V12H5.5C4.67157 12 4 11.3284 4 10.5V7.5Z"
        fill="currentColor"
      />
      <rect x="21.5" y="6" width="6.5" height="6" rx="1.5" fill="var(--tone-accent)" />
    </svg>
  );
}

export function ToneNoteWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-baseline text-[1.0625rem] leading-none font-semibold tracking-[-0.025em] text-[var(--tone-ink)] select-none ${className}`}
    >
      <span>{TONE_BRAND_HOUSE.houseName}</span>
    </span>
  );
}
