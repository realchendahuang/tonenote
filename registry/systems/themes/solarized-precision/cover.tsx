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
        background: "linear-gradient(135deg, #002b36 0%, #002b36 50%, #fdf6e3 50%, #fdf6e3 100%)",
        color: "#fdf6e3",
      }}
      className={`${shellClass} ring-1 ring-[#586e75]/50 ring-inset`}
    >
      {/* Top CIELAB Polarity Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#93a1a1]">{catalogNo}</span>
        <span
          style={{
            backgroundColor: "#eee8d5",
            color: "#146e67",
            borderColor: "#d8d0ba",
          }}
          className="rounded border px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.12em]"
        >
          L* SYMMETRY
        </span>
      </div>

      {/* Centerpiece: Dual-Polarity CIELAB Calibration Card */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            borderRadius: "6px",
            borderColor: "#586e75",
            boxShadow: "0 14px 28px -16px rgba(0, 43, 54, 0.55)",
          }}
          className="mx-auto max-w-[232px] overflow-hidden border"
        >
          {/* Dark Half: Base03 / Base02 */}
          <div
            style={{ backgroundColor: "#073642", borderColor: "#144856" }}
            className="border-b px-3.5 py-3"
          >
            <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] tracking-[0.1em] text-[#8ca0a2]">
              <span>BASE03 · #002B36</span>
              <span className="text-[#3bc4b9]">L* 15</span>
            </div>
            <div className="font-mono text-[10.5px] leading-[1.45] text-[#c0cfd0]">
              <span className="text-[#a4bd1a]">const</span>{" "}
              <span className="text-[#5cb3eb]">deltaE</span>{" "}
              <span className="text-[#8ca0a2]">=</span> <span className="text-[#d9a91b]">0.00</span>
              <span className="text-[#8ca0a2]">;</span>
            </div>
          </div>

          {/* 8-Hue Solarized Spectral Bar */}
          <div className="grid h-2 grid-cols-8" aria-hidden="true">
            <span style={{ backgroundColor: "#b58900" }} />
            <span style={{ backgroundColor: "#cb4b16" }} />
            <span style={{ backgroundColor: "#dc322f" }} />
            <span style={{ backgroundColor: "#d33682" }} />
            <span style={{ backgroundColor: "#6c71c4" }} />
            <span style={{ backgroundColor: "#268bd2" }} />
            <span style={{ backgroundColor: "#2aa198" }} />
            <span style={{ backgroundColor: "#859900" }} />
          </div>

          {/* Light Half: Base3 / Base2 */}
          <div style={{ backgroundColor: "#fdf6e3" }} className="px-3.5 py-3">
            <div className="mb-1 flex items-center justify-between font-mono text-[9px] tracking-[0.1em] text-[#50646b]">
              <span>BASE3 · #FDF6E3</span>
              <span className="text-[#146e67]">L* 97</span>
            </div>
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif', color: "#3d5259" }}
              className="text-[17px] leading-tight font-semibold tracking-[-0.015em]"
            >
              Solarized
            </div>
            <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.06em] text-[#15639c]">
              PRECISION · 16 TONES
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Polarity Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between pt-2.5 font-mono text-[10px] tracking-[0.1em]">
        <span
          style={{ backgroundColor: "#002b36", color: "#93a1a1" }}
          className="rounded px-1.5 py-0.5"
        >
          CIELAB · DUAL
        </span>
        <span
          style={{ backgroundColor: "#fdf6e3", color: "#146e67" }}
          className="rounded px-1.5 py-0.5 font-semibold"
        >
          #2AA198
        </span>
      </div>
    </div>
  );
}
