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
        backgroundColor: "#0000aa",
        color: "#ffffff",
        fontFamily: '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace',
        backgroundImage:
          "repeating-linear-gradient(180deg, transparent 0, transparent 16px, rgba(255,255,255,0.03) 16px, rgba(255,255,255,0.03) 32px)",
      }}
      className={`${shellClass} !p-0 ring-1 ring-[#ffffff]/30 ring-inset`}
    >
      {/* Classic #b8b8b8 Top Menu Bar with #aa0000 Red Accelerator Letters */}
      <div
        style={{ backgroundColor: "#b8b8b8", color: "#000000" }}
        className="relative z-10 flex items-center justify-between border-b-2 border-[#000000] px-3 py-1.5 text-[9.5px] font-bold tracking-[0.04em]"
      >
        <div className="flex items-center gap-2.5">
          <span>
            <span style={{ color: "#aa0000" }}>F</span>ile
          </span>
          <span>
            <span style={{ color: "#aa0000" }}>E</span>dit
          </span>
          <span style={{ backgroundColor: "#00aa00", color: "#000000" }} className="px-1">
            <span style={{ color: "#aa0000" }}>R</span>un
          </span>
          <span>
            <span style={{ color: "#aa0000" }}>C</span>ompile
          </span>
        </div>
        <span className="text-[8.5px] tracking-[0.1em] text-[#222222]">{catalogNo}</span>
      </div>

      {/* Main Cobalt Workspace: Double-Line Editor Frame + Overlapping Cyan Dialog */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-4">
        {/* Double-line TurboBox Editor Window */}
        <div
          style={{
            borderStyle: "double",
            borderWidth: "4px",
            borderColor: "#ffffff",
            backgroundColor: "#000088",
            boxShadow: "8px 8px 0 #000000",
          }}
          className="relative px-3 pt-3.5 pb-3"
        >
          {/* Centered Window Title Plaque */}
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#000088] px-2 text-[9px] font-bold tracking-[0.08em] text-[#ffff55]">
            TURBOBOX.PAS [1]
          </div>

          <div className="space-y-1 text-[9.5px] leading-[1.45] tabular-nums">
            <div>
              <span className="text-[#55ffff]">01 </span>
              <span className="font-bold text-[#ffff55]">PROGRAM</span>{" "}
              <span className="text-[#ffffff]">TurboBox55;</span>
            </div>
            <div>
              <span className="text-[#55ffff]">02 </span>
              <span className="font-bold text-[#ffff55]">BEGIN</span>
            </div>
            <div>
              <span className="text-[#55ffff]">03 </span>
              <span className="pl-2 text-[#ffffff]">WriteLn(</span>
              <span className="text-[#55ff55]">&apos;DOS TUI&apos;</span>
              <span className="text-[#ffffff]">);</span>
            </div>
            <div className="flex items-center">
              <span className="text-[#55ffff]">04 </span>
              <span className="font-bold text-[#ffff55]">END</span>
              <span className="text-[#ffffff]">.</span>
              <span
                style={{ backgroundColor: "#ffff55" }}
                className="ml-1 inline-block h-2.5 w-1.5"
              />
            </div>
          </div>
        </div>

        {/* Overlapping #00aaaa Cyan Modal Dialog with Hard 8px 8px 0 Shadow */}
        <div
          style={{
            backgroundColor: "#00aaaa",
            color: "#000000",
            borderStyle: "double",
            borderWidth: "4px",
            borderColor: "#000000",
            boxShadow: "8px 8px 0 #000000",
          }}
          className="relative mt-2 ml-4 p-2.5"
        >
          <div className="mb-1.5 flex items-center justify-between border-b border-[#000000] pb-1 text-[9px] font-bold">
            <span>COMPILE: TURBOBOX 5.5</span>
            <span style={{ color: "#aa0000" }}>[■]</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[9px] tabular-nums">
            <div>
              <div className="font-bold">0 ERRORS · 4,820 B</div>
              <div className="text-[8px] text-[#002b2b]">MEM 612K FREE</div>
            </div>
            <span
              style={{
                backgroundColor: "#00aa00",
                color: "#000000",
                boxShadow: "3px 3px 0 #000000",
              }}
              className="px-2 py-0.5 text-[8.5px] font-bold"
            >
              [ OK ]
            </span>
          </div>
        </div>
      </div>

      {/* Classic Bottom F1–F10 Function Key Strip */}
      <div
        style={{ backgroundColor: "#b8b8b8", color: "#000000" }}
        className="relative z-10 flex items-center justify-between border-t-2 border-[#000000] px-2.5 py-1.5 text-[8.5px] font-bold tabular-nums"
      >
        <div className="flex items-center gap-2">
          <span>
            <span style={{ color: "#aa0000" }}>F1</span> Help
          </span>
          <span>
            <span style={{ color: "#aa0000" }}>F2</span> Save
          </span>
          <span>
            <span style={{ color: "#aa0000" }}>F9</span> Run
          </span>
          <span>
            <span style={{ color: "#aa0000" }}>F10</span> Menu
          </span>
        </div>
        <span className="text-[8px] text-[#0000aa]">#0000AA</span>
      </div>
    </div>
  );
}
