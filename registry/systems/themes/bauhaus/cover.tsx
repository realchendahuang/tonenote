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
        backgroundColor: "#f5f1e6",
        color: "#111111",
        backgroundImage:
          "linear-gradient(to right, rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
      className={`${shellClass} ring-2 ring-[#111111] ring-inset`}
    >
      {/* Top catalog & primary triad bar */}
      <div className="relative z-10 flex items-center justify-between border-b-[2.5px] border-[#111111] pb-2.5 font-mono text-[10px] font-bold tracking-[0.14em]">
        <span>{catalogNo}</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 bg-[#d62828]" />
          <span className="h-2.5 w-2.5 bg-[#f2be22]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1d4ed8]" />
        </div>
      </div>

      {/* Asymmetric Constructivist modular poster core */}
      <div className="relative z-10 my-auto grid grid-cols-12 border-[2.5px] border-[#111111] bg-[#fbf9f2] shadow-[4px_4px_0_#111111]">
        {/* Left geometric typography column */}
        <div className="col-span-7 flex flex-col justify-between border-r-[2.5px] border-[#111111] p-3">
          <div className="font-mono text-[8.5px] font-bold tracking-[0.18em] text-[#57544c] uppercase">
            DESSAU · 1919
          </div>
          <div
            style={{ fontFamily: '"Jost", "Space Grotesk", sans-serif' }}
            className="my-2 text-[28px] leading-[0.9] font-extrabold tracking-[-0.03em] text-[#111111] sm:text-[31px]"
          >
            FORM
            <br />
            <span className="text-[#d62828]">BAU</span>
            <br />
            HAUS
          </div>
          <div className="h-1.5 w-full bg-[#111111]" />
        </div>

        {/* Right Kandinsky primary shape stack */}
        <div className="col-span-5 grid grid-rows-3">
          {/* Cadmium Yellow Triangle */}
          <div className="flex items-center justify-center border-b-[2.5px] border-[#111111] bg-[#f2be22] p-2">
            <svg viewBox="0 0 36 32" className="h-7 w-7" aria-hidden="true">
              <polygon points="18,2 34,30 2,30" fill="#111111" />
            </svg>
          </div>
          {/* Bauhaus Cobalt Circle */}
          <div className="flex items-center justify-center border-b-[2.5px] border-[#111111] bg-[#f5f1e6] p-2">
            <span className="h-7 w-7 rounded-full border-[2.5px] border-[#111111] bg-[#1d4ed8]" />
          </div>
          {/* Crimson Square Bar */}
          <div className="flex items-center justify-center bg-[#d62828] p-2">
            <span className="h-4 w-4 border-2 border-[#f5f1e6] bg-[#111111]" />
          </div>
        </div>
      </div>

      {/* Bottom architectural metadata strip */}
      <div className="relative z-10 flex items-center justify-between border-t-[2.5px] border-[#111111] pt-2.5 font-mono text-[10px] font-bold tracking-[0.12em]">
        <span>PRIMARY · 0PX</span>
        <span>#D62828</span>
      </div>
    </div>
  );
}
