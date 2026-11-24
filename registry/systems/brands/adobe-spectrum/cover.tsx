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
        backgroundColor: "#f8f8f8",
        color: "#131313",
      }}
      className={`${shellClass} ring-1 ring-[#dadada] ring-inset`}
    >
      {/* Top Spectrum 2 Application Bar */}
      <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[#dadada] bg-[#ffffff] px-2.5 py-1.5 shadow-[0_1px_2px_rgba(19,19,19,0.04)]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[5px] bg-[#3b63fb] text-[8px] font-bold text-[#ffffff]">
            C
          </span>
          <span className="font-mono text-[9px] font-semibold tracking-[0.1em] text-[#595959]">
            {catalogNo}
          </span>
        </div>
        <span className="hidden rounded-[5px] bg-[#f3f3f3] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#464646] sm:inline">
          Prism_Hero.svg
        </span>
        <span className="rounded-full bg-[#3b63fb] px-2.5 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
          Export
        </span>
      </div>

      {/* 3-Pane Studio Miniature: Left Tool Rail + Center Pasteboard + Right Inspector */}
      <div className="my-auto grid grid-cols-12 gap-1.5 py-1.5">
        {/* Left Vertical Creative Tool Rail */}
        <div className="col-span-2 flex flex-col items-center justify-between rounded-[10px] border border-[#dadada] bg-[#f3f3f3] py-2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#3b63fb] text-[8px] font-bold text-[#ffffff]">
              V
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#ffffff] font-mono text-[8px] font-semibold text-[#464646] ring-1 ring-[#dadada]">
              P
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#ffffff] font-mono text-[8px] font-semibold text-[#464646] ring-1 ring-[#dadada]">
              R
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#ffffff] font-mono text-[8px] font-semibold text-[#464646] ring-1 ring-[#dadada]">
              T
            </span>
          </div>
          <span className="h-3.5 w-3.5 rounded-full border border-[#dadada] bg-[#c9257e]" />
        </div>

        {/* Center Pasteboard & Vector Geometric Composition */}
        <div className="relative col-span-6 flex flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#dadada] bg-[#e9e9e9] p-2">
          <svg viewBox="0 0 120 88" className="h-24 w-full" aria-hidden="true">
            <rect x="8" y="6" width="104" height="76" rx="8" fill="#ffffff" stroke="#dadada" />
            <circle cx="48" cy="44" r="22" fill="#3b63fb" fillOpacity="0.88" />
            <rect
              x="54"
              y="22"
              width="34"
              height="34"
              rx="10"
              transform="rotate(14 71 39)"
              fill="#c9257e"
              fillOpacity="0.86"
            />
            <circle cx="62" cy="54" r="13" fill="#077d4d" fillOpacity="0.82" />
            <rect x="20" y="62" width="38" height="4" rx="2" fill="#131313" fillOpacity="0.75" />
            <rect x="20" y="69" width="24" height="3" rx="1.5" fill="#595959" fillOpacity="0.55" />
          </svg>
          <span className="absolute right-1.5 bottom-1.5 rounded-full border border-[#dadada] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#464646]">
            100% · P3
          </span>
        </div>

        {/* Right Properties Inspector */}
        <div className="col-span-4 flex flex-col justify-between rounded-[10px] border border-[#dadada] bg-[#ffffff] p-2 shadow-[0_1px_4px_rgba(19,19,19,0.05)]">
          <div className="space-y-1.5">
            <div className="font-mono text-[7.5px] font-bold tracking-[0.06em] text-[#595959] uppercase">
              Inspect
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[7.5px] text-[#464646]">
                <span>OPACITY</span>
                <span className="font-bold text-[#131313]">88%</span>
              </div>
              <div className="relative h-1.5 w-full rounded-full bg-[#e9e9e9]">
                <div className="h-1.5 w-[82%] rounded-full bg-[#3b63fb]" />
                <span className="absolute top-1/2 left-[82%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3b63fb] bg-[#ffffff]" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[5px] bg-[#f3f3f3] px-1.5 py-0.5 font-mono text-[7px] text-[#464646]">
              <span>BLEND</span>
              <span className="font-bold text-[#2144d6]">Screen</span>
            </div>
          </div>

          <div className="space-y-1 pt-1">
            <div className="font-mono text-[7px] text-[#595959]">SWATCHES</div>
            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-[4px] bg-[#3b63fb] ring-1 ring-[#3b63fb] ring-offset-1" />
              <span className="h-3 w-3 rounded-[4px] bg-[#c9257e]" />
              <span className="h-3 w-3 rounded-[4px] bg-[#077d4d]" />
              <span className="h-3 w-3 rounded-[4px] bg-[#131313]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#dadada] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#595959]">
        <span>SPECTRUM 2 · CHROMA</span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] border border-[#dadada] bg-[#ffffff]" />
          <span className="h-2 w-2 rounded-[2px] border border-[#b8b8b8] bg-[#e9e9e9]" />
          <span className="h-2 w-2 rounded-full bg-[#3b63fb]" />
          <span>#3B63FB</span>
        </span>
      </div>
    </div>
  );
}
