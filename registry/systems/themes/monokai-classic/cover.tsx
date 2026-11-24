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
        backgroundColor: "#272822",
        color: "#f8f8f2",
        backgroundImage:
          "radial-gradient(circle at 18% 16%, rgba(166, 226, 46, 0.14) 0%, transparent 48%), radial-gradient(circle at 86% 80%, rgba(249, 38, 114, 0.14) 0%, transparent 46%)",
      }}
      className={`${shellClass} ring-1 ring-[#434237] ring-inset`}
    >
      {/* Top Olive-Charcoal Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#b4b2a1]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#a6e22e]">TEXTMATE · 2006</span>
      </div>

      {/* Centerpiece: Classic Sublime / TextMate Editor Window with Minimap & Syntax Spectrum */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#1e1f1c",
            borderColor: "#5c5b4d",
            borderRadius: "6px",
            boxShadow: "0 16px 32px -18px rgba(10, 10, 8, 0.9)",
          }}
          className="mx-auto max-w-[238px] overflow-hidden border"
        >
          {/* Editor Tab Strip */}
          <div
            style={{ backgroundColor: "#1e1f1c", borderColor: "#3e3d32" }}
            className="flex items-center justify-between border-b px-2.5 pt-2"
          >
            <div className="flex items-center gap-1">
              <span
                style={{ backgroundColor: "#272822", borderColor: "#434237" }}
                className="rounded-t-[4px] border border-b-0 px-2 py-1 font-mono text-[9px] font-semibold text-[#f8f8f2]"
              >
                monokai.ts
              </span>
              <span className="px-1.5 py-1 font-mono text-[9px] text-[#b4b2a1]">base16.yml</span>
            </div>
            <span className="mb-1 h-2 w-2 rounded-full bg-[#a6e22e]" aria-hidden="true" />
          </div>

          {/* Syntax Code Buffer + Iconic Minimap Column */}
          <div style={{ backgroundColor: "#272822" }} className="flex items-stretch">
            <div className="flex-1 space-y-1 px-3 py-2.5 font-mono text-[9.5px] leading-[1.45]">
              <div>
                <span className="text-[#ff8ab3]">export</span>{" "}
                <span className="italic text-[#66d9ef]">fn</span>{" "}
                <span className="text-[#a6e22e]">tokenize</span>
                <span className="text-[#f8f8f2]">(</span>
                <span className="italic text-[#ffad47]">src</span>
                <span className="text-[#f8f8f2]">)</span>
              </div>
              <div style={{ backgroundColor: "#3e3d32" }} className="rounded-[2px] px-1 py-0.5">
                <span className="text-[#ff8ab3]">return</span>{" "}
                <span className="text-[#e6db74]">&quot;#272822&quot;</span>
                <span className="text-[#f8f8f2]">;</span>
              </div>
              <div>
                <span className="text-[#b4b2a1]">{"// "}</span>
                <span className="text-[#ccb0ff]">true</span>
                <span className="text-[#b4b2a1]"> · multi-cursor</span>
              </div>
            </div>

            {/* Right Minimap Density Strip */}
            <div
              style={{ backgroundColor: "#1e1f1c", borderColor: "#3e3d32" }}
              className="flex w-7 flex-col gap-1 border-l px-1.5 py-2.5"
              aria-hidden="true"
            >
              <span className="h-[2.5px] w-full rounded-[1px] bg-[#f92672]" />
              <span className="h-[2.5px] w-3/4 rounded-[1px] bg-[#66d9ef]" />
              <span className="h-[2.5px] w-full rounded-[1px] bg-[#a6e22e]" />
              <span className="h-[2.5px] w-2/3 rounded-[1px] bg-[#e6db74]" />
              <span className="h-[2.5px] w-4/5 rounded-[1px] bg-[#fd971f]" />
              <span className="h-[2.5px] w-1/2 rounded-[1px] bg-[#ae81ff]" />
            </div>
          </div>

          {/* Title & Five-Hue Monokai Spectrum Bar */}
          <div
            style={{ backgroundColor: "#1e1f1c", borderColor: "#3e3d32" }}
            className="flex items-center justify-between border-t px-3 py-2.5"
          >
            <div
              style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
              className="text-[14.5px] font-bold tracking-[-0.02em] text-[#f8f8f2]"
            >
              Monokai Classic
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#a6e22e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f92672]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#66d9ef]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#fd971f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ae81ff]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Olive Status Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#434237] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#b4b2a1]">
        <span>CHARCOAL · SYNTAX</span>
        <span className="font-semibold text-[#a6e22e]">#A6E22E</span>
      </div>
    </div>
  );
}
