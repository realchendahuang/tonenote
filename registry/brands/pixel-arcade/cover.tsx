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
        backgroundColor: "#110b24",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 4px)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-2 ring-[#00f5d4]/35 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="tracking-[0.14em] text-[#00f5d4]">{catalogNo}</span>
        <span className="tracking-[0.1em] text-[#ffe600]">1UP · 9900</span>
      </div>

      <div className="my-auto space-y-3 py-1">
        {/* Crisp stepped 8-bit pixel hearts & coin SVG */}
        <div className="flex items-center justify-between px-1" aria-hidden="true">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((heart) => (
              <svg key={heart} viewBox="0 0 11 10" className="h-4 w-4" shapeRendering="crispEdges">
                <path
                  d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z"
                  fill={heart < 2 ? "#ff2a6d" : "#44366b"}
                />
              </svg>
            ))}
          </div>
          <svg viewBox="0 0 10 10" className="h-4 w-4" shapeRendering="crispEdges">
            <rect x="2" y="0" width="6" height="10" fill="#ffe600" />
            <rect x="1" y="2" width="8" height="6" fill="#ffe600" />
            <rect x="4" y="2" width="2" height="6" fill="#ff9f1c" />
          </svg>
        </div>

        <div
          style={{ boxShadow: "4px 4px 0 #ff2a6d" }}
          className="border-2 border-[#00f5d4] bg-[#1c133b] px-3 py-3 text-center font-mono"
        >
          <div className="text-[15px] font-extrabold tracking-[0.14em] text-[#ffe600]">
            INSERT COIN
          </div>
          <div className="mt-2.5 flex items-center justify-center gap-1" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className={`h-2 w-2.5 ${i < 6 ? "bg-[#00f5d4]" : "bg-[#2f2359]"}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#00f5d4]/30 pt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-[#00f5d4]">
        <span>8-BIT · CRT</span>
        <span>#FFE600</span>
      </div>
    </div>
  );
}
