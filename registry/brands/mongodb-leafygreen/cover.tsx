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
        backgroundColor: "#001e2b",
        color: "#f3f7f5",
      }}
      className={`${shellClass} ring-1 ring-[#1c3f4f] ring-inset`}
    >
      {/* Top Catalog & Botanical Swatch Dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#98b0aa]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#00ed64]" />
          <span className="h-2 w-2 rounded-full bg-[#00684a]" />
          <span className="h-2 w-2 rounded-full bg-[#54aeff]" />
        </div>
      </div>

      {/* Center Editorial Serif Display + BSON Document Cluster Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div
          style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
          className="text-[26px] leading-[1.04] font-semibold tracking-[-0.02em] text-[#f3f7f5] sm:text-[28px]"
        >
          Document
          <br />
          <span className="text-[#00ed64]">atlas grid.</span>
        </div>

        {/* Forest-Slate Cluster & Pipeline Card */}
        <div
          style={{
            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.42)",
          }}
          className="space-y-2 rounded-[10px] border border-[#1c3f4f] bg-[#062836] p-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] font-semibold text-[#4ff293]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00ed64]" />
              PRIMARY · M40
            </span>
            <span className="rounded-[4px] bg-[#0e3546] px-1.5 py-0.5 font-mono text-[8px] text-[#bdd0ca]">
              3-NODE RS
            </span>
          </div>

          {/* Crisp BSON Aggregation Snippet */}
          <div className="space-y-0.5 rounded-[6px] border border-[#1c3f4f] bg-[#00151f] px-2 py-1.5 font-mono text-[8.5px] leading-snug">
            <div className="text-[#98b0aa]">{"{"}</div>
            <div className="truncate pl-2">
              <span className="text-[#4ff293]">&quot;$vectorSearch&quot;</span>
              <span className="text-[#bdd0ca]">: {"{ limit: 12 }"},</span>
            </div>
            <div className="truncate pl-2">
              <span className="text-[#85c7ff]">&quot;latencyMs&quot;</span>
              <span className="text-[#ffd15c]">: 4.8</span>
            </div>
            <div className="text-[#98b0aa]">{"}"}</div>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="font-mono text-[8px] text-[#98b0aa]">IXSCAN · 100%</span>
            <span className="rounded-[6px] bg-[#00ed64] px-2 py-0.5 font-mono text-[8px] font-bold text-[#001e2b]">
              RUN PIPELINE
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Signature Hex Footer */}
      <div className="flex items-center justify-between border-t border-[#1c3f4f] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#98b0aa]">
        <span>#001E2B · SERIF</span>
        <span className="text-[#00ed64]">#00ED64</span>
      </div>
    </div>
  );
}
