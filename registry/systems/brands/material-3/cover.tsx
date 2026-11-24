export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{
        background: "linear-gradient(155deg, #fefbff 0%, #f3edf7 56%, #e8def8 100%)",
        color: "#1d1b20",
      }}
      className={`${shellClass} ring-1 ring-[#6750a4]/12 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#625b71]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#6750a4]" />
          <span className="h-2 w-2 rounded-full bg-[#006a6a]" />
          <span className="h-2 w-2 rounded-full bg-[#7d5260]" />
        </div>
      </div>

      <div className="my-auto flex items-center justify-between gap-3 py-2">
        <div className="space-y-3">
          <div
            style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
            className="text-[32px] leading-[1.02] font-semibold tracking-[-0.03em] text-[#1d1b20] sm:text-[36px]"
          >
            Tonal
            <br />
            shapes.
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#6750a4] px-3 py-1 text-[11px] font-medium text-white shadow-[0_6px_14px_-6px_rgba(103,80,164,0.55)]">
            <span>Expressive</span>
          </div>
        </div>

        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28" aria-hidden="true">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full drop-shadow-[0_10px_18px_rgba(103,80,164,0.2)]"
          >
            <path
              d="M60 8 C69 8 72 17 80 15 C88 13 96 19 95 28 C94 36 105 40 108 48 C111 56 104 64 106 72 C108 80 101 89 92 89 C84 89 81 99 73 103 C65 107 56 101 48 103 C40 105 31 98 31 89 C31 81 21 78 17 70 C13 62 19 53 17 45 C15 37 22 28 31 28 C39 28 42 18 50 14 C54 12 57 8 60 8 Z"
              fill="#6750a4"
            />
            <rect x="37" y="42" width="46" height="36" rx="18" fill="#eaddff" />
            <circle cx="52" cy="60" r="8" fill="#4f378b" />
            <circle cx="70" cy="60" r="8" fill="#ffd8e4" />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#d8cfe8] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#625b71]">
        <span>HCT · EXPRESSIVE</span>
        <span>#6750A4</span>
      </div>
    </div>
  );
}
