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
        background: "linear-gradient(165deg, #ffffff 0%, #fff8f9 100%)",
        color: "#222222",
      }}
      className={`${shellClass} ring-1 ring-[#dddddd] ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#717171]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#222222]">
          <span className="text-[#ff385c]">★</span>
          4.96
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        {/* Iconic 3-segment Search Pill */}
        <div className="flex items-center justify-between rounded-full border border-[#dddddd] bg-white py-1.5 pr-1.5 pl-3 shadow-[0_6px_16px_rgba(0,0,0,0.07)]">
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="font-semibold text-[#222222]">Kyoto</span>
            <span className="text-[#dddddd]">|</span>
            <span className="text-[#6a6a6a]">May 12–16</span>
          </div>
          <span
            aria-hidden="true"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff385c] text-white"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-2.5 w-2.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <circle cx="7" cy="7" r="4.2" />
              <path d="M10.5 10.5 L14 14" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        {/* Frameless 12px editorial architectural stay card */}
        <div className="overflow-hidden rounded-[12px] border border-[#ebebeb] bg-white shadow-[0_6px_18px_-10px_rgba(34,34,34,0.16)]">
          <div
            style={{
              background: "linear-gradient(140deg, #fce7dd 0%, #f5c6b0 48%, #d98c72 100%)",
            }}
            className="relative flex h-20 items-end justify-between p-2.5"
          >
            <span className="rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold text-[#222222] shadow-sm">
              Guest favorite
            </span>
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#ff385c] drop-shadow-sm"
              fill="currentColor"
              stroke="#ffffff"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 20.5s-7-4.5-9-8.8C1.5 8.5 3.6 5 7 5c2 0 3.6 1.1 5 2.7C13.4 6.1 15 5 17 5c3.4 0 5.5 3.5 4 6.7-2 4.3-9 8.8-9 8.8Z" />
            </svg>
          </div>
          <div className="flex items-baseline justify-between px-3 py-2 text-[11px]">
            <span className="font-semibold text-[#222222]">Cedar Pavilion</span>
            <span className="font-mono text-[10px] text-[#6a6a6a]">$240 / nt</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#ebebeb] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#717171]">
        <span>WARM · STAY</span>
        <span>#FF385C</span>
      </div>
    </div>
  );
}
