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
        backgroundColor: "#1b1728",
        color: "#f7f2ff",
        backgroundImage:
          "radial-gradient(circle at 50% 34%, rgba(255, 126, 219, 0.28) 0%, transparent 52%), radial-gradient(circle at 18% 82%, rgba(54, 249, 246, 0.16) 0%, transparent 48%)",
      }}
      className={`${shellClass} ring-1 ring-[#40345f] ring-inset`}
    >
      {/* Top Studio Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#b7a9d6]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.14em] text-[#36f9f6]">OUTRUN · 1984</span>
      </div>

      {/* Centerpiece: Segmented Horizon Sun + Laser Perspective Floor + SynthWave '84 Code Deck */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#241b2f",
            borderColor: "#5c4c85",
            borderRadius: "6px",
            boxShadow: "0 18px 34px -18px rgba(14, 10, 26, 0.92)",
          }}
          className="mx-auto max-w-[236px] overflow-hidden border"
        >
          {/* Horizon Sun & Perspective Grid Stage */}
          <div
            style={{
              background: "linear-gradient(180deg, #1b1728 0%, #262335 58%, #34294f 100%)",
              borderColor: "#40345f",
            }}
            className="relative h-[86px] overflow-hidden border-b"
            aria-hidden="true"
          >
            {/* Segmented Sunset Disc */}
            <div
              style={{
                background: "linear-gradient(180deg, #fede5d 0%, #ff7edb 58%, #fe4450 100%)",
                boxShadow: "0 0 24px rgba(255, 126, 219, 0.55)",
              }}
              className="mx-auto mt-2.5 h-11 w-11 overflow-hidden rounded-full"
            >
              <div className="mt-5 h-[2px] w-full bg-[#262335]" />
              <div className="mt-1.5 h-[2.5px] w-full bg-[#262335]" />
              <div className="mt-1.5 h-[3px] w-full bg-[#262335]" />
              <div className="mt-1.5 h-[3.5px] w-full bg-[#262335]" />
            </div>

            {/* Laser Horizon Line */}
            <div
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #36f9f6 22%, #ff7edb 50%, #36f9f6 78%, transparent 100%)",
              }}
              className="absolute inset-x-0 top-[54px] h-[1.5px]"
            />

            {/* Perspective Sun-Grid Floor */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(54, 249, 246, 0.42) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 126, 219, 0.48) 1px, transparent 1px)",
                backgroundSize: "18px 9px",
                transform: "perspective(95px) rotateX(60deg)",
                transformOrigin: "50% 0%",
              }}
              className="absolute inset-x-[-20px] top-[55px] h-[54px]"
            />
          </div>

          {/* SynthWave '84 Mini Code Bar */}
          <div
            style={{ backgroundColor: "#262335" }}
            className="space-y-1 px-3.5 py-2.5 font-mono text-[9.5px] leading-[1.45]"
          >
            <div>
              <span className="text-[#fede5d]">const</span>{" "}
              <span className="text-[#36f9f6]">synth84</span>{" "}
              <span className="text-[#ff99e5]">=</span>{" "}
              <span className="text-[#f7f2ff]">{"{"}</span>
            </div>
            <div style={{ backgroundColor: "#34294f" }} className="rounded-[3px] px-1.5 py-0.5">
              <span className="text-[#72f1b8]">horizon</span>
              <span className="text-[#b7a9d6]">: </span>
              <span className="text-[#ff99e5]">&quot;118bpm&quot;</span>
              <span className="text-[#b7a9d6]">,</span> <span className="text-[#fede5d]">glow</span>
              <span className="text-[#b7a9d6]">: </span>
              <span className="text-[#36f9f6]">true</span>
            </div>
            <div className="text-[#f7f2ff]">{"};"}</div>
          </div>

          {/* Chrome Title & 4-Channel Neon Swatches */}
          <div
            style={{ backgroundColor: "#1b1728", borderColor: "#40345f" }}
            className="flex items-center justify-between border-t px-3.5 py-2.5"
          >
            <div
              style={{ fontFamily: '"Oxanium", sans-serif' }}
              className="text-[14px] font-bold tracking-[0.02em] text-[#f7f2ff]"
            >
              SynthWave &apos;84
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff7edb]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#36f9f6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#fede5d]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#72f1b8]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hardware Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#40345f] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#b7a9d6]">
        <span>TWILIGHT · CHROME</span>
        <span className="font-semibold text-[#ff99e5]">#FF7EDB</span>
      </div>
    </div>
  );
}
