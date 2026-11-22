import type { Locale } from "@tonenote/core";

export function ToneNoteMark({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="7.5" fill="var(--gallery-ink)" />
      <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="var(--gallery-surface)" />
      <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="var(--gallery-surface)" />
      <circle cx="22.1" cy="21.1" r="2.4" fill="var(--gallery-surface)" />
    </svg>
  );
}

export function ToneNoteWordmark({ locale }: { locale: Locale }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <ToneNoteMark size={24} className="shrink-0" />
      <span className="text-[14px] font-medium tracking-[-0.015em] text-[var(--gallery-ink)]">
        ToneNote
      </span>
      {locale === "zh" ? (
        <>
          <span aria-hidden="true" className="h-3 w-px bg-[var(--gallery-border-strong)]" />
          <span
            style={{ fontFamily: "var(--gallery-font-serif)" }}
            className="text-[13.5px] tracking-[0.04em] text-[var(--gallery-secondary)]"
          >
            氛围手册
          </span>
        </>
      ) : null}
    </span>
  );
}
