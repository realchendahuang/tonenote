import { getAppleSquirclePath, TONE_BRAND_HOUSE } from "@tonenote/core";

const MARK_SQUIRCLE_PATH = getAppleSquirclePath({
  width: 22.5,
  height: 22.5,
  cornerRadius: 5.4,
  cornerSmoothing: 0.6,
});

/**
 * Restrained architectural house mark framed in an Apple G² continuous squircle:
 * Two crisp monochrome pillars + a single 1% brand accent dot.
 * Letter-agnostic so renaming `TONE_BRAND_HOUSE.houseName` never conflicts with the geometry.
 */
export function ToneNoteMark({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={MARK_SQUIRCLE_PATH}
        transform="translate(0.75 0.75)"
        fill="var(--tone-bg-surface, var(--site-surface))"
        stroke="var(--site-border)"
        strokeWidth="1.5"
      />
      <rect x="5" y="5.5" width="5.2" height="13" rx="1.8" fill="currentColor" />
      <rect
        x="12.2"
        y="10.4"
        width="6.8"
        height="8.1"
        rx="1.8"
        fill="currentColor"
        opacity="0.24"
      />
      <circle cx="15.6" cy="7.2" r="2.2" fill="var(--tone-accent, var(--site-brand))" />
    </svg>
  );
}

export function ToneNoteWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-baseline text-[1.0625rem] leading-none font-semibold tracking-[-0.025em] text-[var(--site-fg)] select-none ${className}`}
    >
      <span>{TONE_BRAND_HOUSE.houseName}</span>
    </span>
  );
}
