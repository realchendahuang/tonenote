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
        backgroundColor: "#008080",
        backgroundImage: "radial-gradient(rgba(0,0,0,0.09) 1px, transparent 1px)",
        backgroundSize: "4px 4px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-black/25 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-white/90">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.1em]">95 · SYS7</span>
      </div>

      <div className="my-auto py-1">
        {/* Classic 90s 4-edge 2px 3D bevel window */}
        <div
          style={{
            backgroundColor: "#c0c0c0",
            color: "#000000",
            boxShadow:
              "inset 1.5px 1.5px 0 #ffffff, inset -1.5px -1.5px 0 #404040, 3px 3px 0 rgba(0,0,0,0.45)",
          }}
          className="p-[3px]"
        >
          {/* Navy gradient titlebar */}
          <div
            style={{
              background: "linear-gradient(90deg, #000080 0%, #1084d0 100%)",
            }}
            className="flex items-center justify-between px-2 py-1 font-mono text-[10px] font-bold text-white"
          >
            <span>TONENOTE.EXE</span>
            <div className="flex items-center gap-[2px]" aria-hidden="true">
              {["_", "×"].map((glyph) => (
                <span
                  key={glyph}
                  style={{
                    boxShadow: "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040",
                  }}
                  className="flex h-3.5 w-3.5 items-center justify-center bg-[#c0c0c0] text-[9px] leading-none text-black"
                >
                  {glyph}
                </span>
              ))}
            </div>
          </div>

          {/* Sunken white listbox */}
          <div className="space-y-2.5 p-2.5">
            <div
              style={{
                boxShadow: "inset 1.5px 1.5px 0 #808080, inset -1.5px -1.5px 0 #ffffff",
              }}
              className="bg-white px-2 py-2 font-mono text-[10px] text-black"
            >
              <div>C:\DESKTOP&gt; INIT</div>
              <div className="mt-1.5 flex items-center gap-[2px]" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 w-2 ${i < 6 ? "bg-[#000080]" : "bg-[#dfdfdf]"}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <span
                style={{
                  boxShadow: "inset 1.5px 1.5px 0 #ffffff, inset -1.5px -1.5px 0 #404040",
                }}
                className="bg-[#c0c0c0] px-3 py-1 font-mono text-[9px] font-bold text-black"
              >
                <span className="border border-dotted border-black px-1.5">OK</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/90">
        <span>BEVEL · 1995</span>
        <span>#008080</span>
      </div>
    </div>
  );
}
