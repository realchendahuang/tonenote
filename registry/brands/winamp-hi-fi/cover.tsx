export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const bars = [52, 74, 88, 66, 94, 82, 58, 76, 90, 62, 46, 70, 84, 54];
  const faders = [72, 64, 48, 56, 78, 84, 68, 52];

  return (
    <div
      style={{
        backgroundColor: "#181b22",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, rgba(0,0,0,0.12) 1px, rgba(0,0,0,0.12) 3px)",
        color: "#eef2f8",
      }}
      className={`${shellClass} ring-1 ring-[#4e576b]/70 ring-inset`}
    >
      {/* Top Rack Catalog Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#98a4b8]">{catalogNo}</span>
        <span
          style={{
            backgroundColor: "#060906",
            borderColor: "#1e2922",
            color: "#00e676",
          }}
          className="border px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em]"
        >
          320 KBPS · 44 KHZ
        </span>
      </div>

      {/* Centerpiece Stacked Titanium Hi-Fi Rack Unit */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            backgroundColor: "#232730",
            borderColor: "#58637a",
            boxShadow:
              "inset 1px 1px 0 #4e576b, inset -1px -1px 0 #0e1015, 0 8px 20px rgba(0,0,0,0.5)",
          }}
          className="overflow-hidden rounded-[4px] border"
        >
          {/* Rack Titlebar with Grip Grooves */}
          <div
            style={{
              backgroundImage: "linear-gradient(180deg, #3c4354 0%, #252a35 100%)",
              borderColor: "#3d4556",
            }}
            className="flex items-center justify-between gap-2 border-b px-2.5 py-1"
          >
            <div className="flex items-center gap-1.5">
              <span
                style={{
                  backgroundColor: "#00e676",
                  boxShadow: "0 0 6px rgba(0,230,118,0.8)",
                }}
                className="h-1.5 w-1.5 rounded-full"
              />
              <span
                style={{ fontFamily: '"Chakra Petch", sans-serif' }}
                className="text-[9px] font-bold tracking-[0.16em] text-[#eef2f8] uppercase"
              >
                SONICDECK 2.9
              </span>
            </div>
            <div
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, #5e687f 0 1px, transparent 1px 3px)",
              }}
              className="h-2 flex-1 opacity-60"
            />
            <span className="font-mono text-[8px] font-bold text-[#ffaa00]">STEREO</span>
          </div>

          {/* Recessed Black LCD Readout + Segmented Phosphor Spectrum */}
          <div className="p-2.5">
            <div
              style={{
                backgroundColor: "#060906",
                borderColor: "#1d2b22",
                boxShadow: "inset 1px 1px 3px rgba(0,0,0,0.9), inset -1px -1px 0 #363e4f",
              }}
              className="mb-2.5 rounded-[2px] border p-2"
            >
              <div className="mb-1.5 flex items-baseline justify-between gap-2 font-mono">
                <span
                  style={{
                    color: "#00e676",
                    textShadow: "0 0 8px rgba(0,230,118,0.65)",
                  }}
                  className="text-lg leading-none font-bold tracking-[0.08em]"
                >
                  02:48
                </span>
                <div className="flex items-center gap-1 text-[8px]">
                  <span className="rounded-[1px] bg-[#0f2417] px-1 py-0.5 text-[#00e676]">
                    FLAC
                  </span>
                  <span className="rounded-[1px] bg-[#261a05] px-1 py-0.5 text-[#ffaa00]">
                    EQ ON
                  </span>
                </div>
              </div>

              {/* 14-Column Phosphor Green / Amber Peak / Clip Red Spectrum */}
              <div className="flex h-11 items-end gap-[3px] pt-1">
                {bars.map((pct, i) => {
                  const totalSegs = 8;
                  const activeSegs = Math.max(2, Math.round((pct / 100) * totalSegs));
                  return (
                    <div key={i} className="flex h-full flex-1 flex-col-reverse gap-[1.5px]">
                      {Array.from({ length: totalSegs }).map((_, seg) => {
                        const lit = seg < activeSegs;
                        const peak = seg === activeSegs && pct > 70;
                        let bg = "#102116";
                        if (lit) {
                          bg = seg >= 7 ? "#ff4757" : seg >= 5 ? "#ffaa00" : "#00e676";
                        } else if (peak) {
                          bg = "#ffaa00";
                        }
                        return (
                          <div
                            key={seg}
                            style={{ backgroundColor: bg }}
                            className="flex-1 rounded-[0.5px]"
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Beveled Transport Controls + Mini 8-Band Metallic EQ Fader Strip */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 font-mono text-[8.5px] font-bold">
                {["◀◀", "▶", "⏸", "■", "▶▶"].map((sym, idx) => (
                  <span
                    key={sym}
                    style={{
                      backgroundImage: "linear-gradient(180deg, #3f4759 0%, #262b36 100%)",
                      borderColor: idx === 1 ? "#00e676" : "#58637a",
                      color: idx === 1 ? "#00e676" : "#eef2f8",
                      boxShadow: "inset 1px 1px 0 #5b657c, inset -1px -1px 0 #0f1218",
                    }}
                    className="flex h-5 w-6 items-center justify-center rounded-[2px] border"
                  >
                    {sym}
                  </span>
                ))}
              </div>

              <div className="flex h-5 flex-1 items-center justify-end gap-1">
                {faders.map((pos, idx) => (
                  <div
                    key={idx}
                    style={{ backgroundColor: "#0c0f14", borderColor: "#3a4254" }}
                    className="relative h-5 w-1.5 rounded-[1px] border"
                  >
                    <div
                      style={{
                        bottom: `${Math.round(pos * 0.65)}%`,
                        backgroundColor: idx % 3 === 0 ? "#ffaa00" : "#c5cedd",
                      }}
                      className="absolute right-[-1px] left-[-1px] h-1.5 rounded-[0.5px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hardware Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#3d4556] pt-2 font-mono text-[10px] tracking-[0.12em]">
        <span className="text-[#c5cedd]">HI-FI RACK · EQ</span>
        <span className="font-bold text-[#00e676]">#00E676</span>
      </div>
    </div>
  );
}
