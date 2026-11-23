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
        backgroundColor: "#ddd8cb",
        color: "#1a1b19",
        boxShadow: "inset 2px 2px 0 rgba(255,253,246,0.75), inset -2px -2px 0 rgba(26,27,25,0.22)",
      }}
      className={`${shellClass} ring-1 ring-black/15 ring-inset`}
    >
      {/* Top Molded Panel Header & LED Status Bar */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#3c3d38]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[#1a1b19]">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#2f9e44] shadow-[0_0_6px_rgba(47,158,68,0.7)]"
          />
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#f59f00] shadow-[0_0_6px_rgba(245,159,0,0.7)]"
          />
          <span>ORBIT-7</span>
        </span>
      </div>

      {/* Center Hardware Faceplate: Vent Grille + Signal Orange Flight Stripe + Dual-Spool Cassette Window */}
      <div className="my-auto flex flex-col gap-2.5 py-1">
        {/* Pure-CSS Recessed Ribbed Speaker / Cooling Vent Slits */}
        <div
          aria-hidden="true"
          style={{
            height: "14px",
            backgroundImage:
              "repeating-linear-gradient(180deg, #2d2e2a 0px, #2d2e2a 2px, rgba(255,253,246,0.65) 2px, rgba(255,253,246,0.65) 3px, transparent 3px, transparent 5px)",
          }}
          className="w-full rounded-[2px]"
        />

        {/* Burnt NASA Signal Orange Flight Identification Stripe */}
        <div
          aria-hidden="true"
          style={{
            height: "5px",
            background:
              "linear-gradient(90deg, #d9480f 0%, #d9480f 68%, #f59f00 68%, #f59f00 86%, #2f9e44 86%, #2f9e44 100%)",
          }}
          className="w-full rounded-[1px]"
        />

        {/* Recessed Smoked-Glass Dual-Spool Magnetic Data Cassette Bay */}
        <div
          style={{
            backgroundColor: "#151719",
            boxShadow:
              "inset 1px 2px 4px rgba(0,0,0,0.75), inset -1px -1px 0 rgba(255,253,246,0.3)",
          }}
          className="rounded-[4px] border border-[#787365] p-2.5"
        >
          <div className="mb-1.5 flex items-center justify-between font-mono text-[8.5px] tracking-[0.12em]">
            <span className="text-[#ffb833]">MAG-TAPE · 6250 BPI</span>
            <span className="text-[#5fd475]">0418 FT</span>
          </div>

          <svg viewBox="0 0 220 74" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect
              x="2"
              y="3"
              width="216"
              height="68"
              rx="4"
              fill="#202428"
              stroke="#3b4148"
              strokeWidth="1.2"
            />
            <rect x="10" y="9" width="200" height="4" rx="1" fill="#d9480f" />
            <rect x="166" y="9" width="44" height="4" rx="1" fill="#f59f00" />
            <rect
              x="24"
              y="18"
              width="172"
              height="40"
              rx="3"
              fill="#0b0d0f"
              stroke="#454c54"
              strokeWidth="1"
            />
            {/* Tape bridge & read head */}
            <path d="M68 50L86 55H134L152 50" stroke="#8a5a36" strokeWidth="2" />
            <rect x="102" y="51" width="16" height="5" rx="1" fill="#f59f00" />
            {/* Left supply reel */}
            <circle cx="68" cy="38" r="17" fill="#3a281d" stroke="#6e4a31" strokeWidth="1" />
            <circle cx="68" cy="38" r="10" fill="#dfd9c9" stroke="#1a1b19" strokeWidth="1.2" />
            <circle cx="68" cy="38" r="4.5" fill="#131618" />
            <circle cx="68" cy="33" r="1.2" fill="#d9480f" />
            {/* Right take-up reel */}
            <circle cx="152" cy="38" r="14" fill="#3a281d" stroke="#6e4a31" strokeWidth="1" />
            <circle cx="152" cy="38" r="10" fill="#dfd9c9" stroke="#1a1b19" strokeWidth="1.2" />
            <circle cx="152" cy="38" r="4.5" fill="#131618" />
            <circle cx="152" cy="33" r="1.2" fill="#f59f00" />
            {/* Center index gauge */}
            <line x1="95" y1="31" x2="125" y2="31" stroke="#4c535b" strokeWidth="1" />
            <line x1="110" y1="28" x2="110" y2="34" stroke="#f59f00" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {/* Bottom Stenciled Aluminum Specification Plate */}
      <div className="flex items-center justify-between border-t border-[#9a9382] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em]">
        <span className="text-[#1a1b19]">ORBIT-7 · FLIGHT DECK</span>
        <span className="text-[#962c05]">#D9480F</span>
      </div>
    </div>
  );
}
