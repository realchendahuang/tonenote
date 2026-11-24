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
        backgroundColor: "#f7f3e8",
        backgroundImage: "radial-gradient(rgba(28,27,41,0.12) 1px, transparent 1px)",
        backgroundSize: "10px 10px",
        color: "#1c1b29",
      }}
      className={`${shellClass} ring-1 ring-[#1c1b29]/16 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-[#1c1b29]/80">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.1em]">⊕ 2-DRUM</span>
      </div>

      <div className="relative my-auto flex flex-col items-center justify-center py-2">
        {/* Genuine multiply overprint with deliberate misregistration */}
        <div
          style={{ isolation: "isolate" }}
          className="relative flex h-28 w-full items-center justify-center"
          aria-hidden="true"
        >
          <span
            style={{ mixBlendMode: "multiply" }}
            className="absolute h-20 w-20 -translate-x-5 -translate-y-2 rounded-full bg-[#ff48b0]"
          />
          <span
            style={{ mixBlendMode: "multiply" }}
            className="absolute h-20 w-20 translate-x-5 translate-y-1 rounded-full bg-[#0078bf]"
          />
          <span
            style={{ mixBlendMode: "multiply" }}
            className="absolute bottom-1 h-7 w-32 bg-[#ffd800]"
          />
        </div>

        <div className="relative z-10 -mt-1 flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[#1c1b29]">
          <span>⊕</span>
          <span>OVERPRINT +3PX</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#1c1b29]/22 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#1c1b29]/80">
        <span>RISO · MULTIPLY</span>
        <span>#FF48B0</span>
      </div>
    </div>
  );
}
