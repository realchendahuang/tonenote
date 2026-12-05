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
        fill="var(--tone-primary)"
      />
      <path
        d="M10.6 0.6H21.4C27.45 0.6 31.4 4.55 31.4 10.6V21.4C31.4 27.45 27.45 31.4 21.4 31.4H10.6C4.55 31.4 0.6 27.45 0.6 21.4V10.6C0.6 4.55 4.55 0.6 10.6 0.6Z"
        stroke="var(--tone-ink-on-primary)"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
      <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.6" fill="var(--tone-ink-on-primary)" />
      <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.6" fill="var(--tone-ink-on-primary)" />
      <circle cx="22.1" cy="21.1" r="2.35" fill="var(--tone-ink-on-primary)" />
    </svg>
  );
}

export function ToneNoteWordmark() {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <ToneNoteMark size={24} className="shrink-0" />
      <span className="text-[15px] font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
        Tone UI
      </span>
    </span>
  );
}
