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
        background:
          "radial-gradient(circle at 50% 45%, rgba(255,159,28,0.12) 0%, transparent 62%), #11100f",
        color: "#f2ece1",
      }}
      className={`${shellClass} ring-1 ring-white/12 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#ff9f1c]/85">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#ff9f1c]/85">ISO 400 · 35MM</span>
      </div>

      <div className="my-auto py-1">
        {/* Authentic 35mm celluloid film strip frame */}
        <div className="rounded-[4px] border border-white/12 bg-[#0a0908] px-2 py-2">
          <div className="flex items-center justify-between gap-1.5 px-1" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="h-2 w-3.5 rounded-[2px] bg-[#24211e]" />
            ))}
          </div>

          <div
            style={{
              background:
                "radial-gradient(circle at 74% 34%, rgba(255,159,28,0.68) 0%, transparent 45%), linear-gradient(145deg, #241e1a 0%, #5c3a25 56%, #9f5b34 100%)",
            }}
            className="relative my-2 flex h-20 flex-col justify-between overflow-hidden rounded-[2px] border border-white/10 p-2.5"
          >
            <div className="flex items-center justify-between font-mono text-[8.5px] text-[#ffcf70]">
              <span>36A</span>
              <span className="inline-flex items-center gap-1 text-[#ff6b6b]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e63946] shadow-[0_0_6px_#e63946]" />
                EXP 24
              </span>
            </div>
            <div className="flex items-end justify-between font-mono text-[9.5px] tracking-[0.14em] text-white/90">
              <span>HALATION</span>
              <span className="text-[8.5px] text-[#ffcf70]">f/2.0</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5 px-1" aria-hidden="true">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="h-2 w-3.5 rounded-[2px] bg-[#24211e]" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#ff9f1c]/85">
        <span>35MM · DARKROOM</span>
        <span>#FF9F1C</span>
      </div>
    </div>
  );
}
