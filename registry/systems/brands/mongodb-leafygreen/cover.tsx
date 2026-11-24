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
        color: "#f9fbfa",
        backgroundImage:
          "radial-gradient(circle at 86% 14%, rgba(0, 237, 100, 0.14) 0%, rgba(0, 30, 43, 0) 48%)",
      }}
      className={`${shellClass} ring-1 ring-[#3d4f58]/70 ring-inset`}
    >
      {/* Top Catalog Bar & LeafyGreen Signature Swatch Dots */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[5px] border border-[#00ed64]/40 bg-[#112733]">
            <svg viewBox="0 0 18 18" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
              <path
                d="M6.2 4.2C5.2 4.2 4.8 4.8 4.8 5.8V7.4C4.8 8.2 4.2 9 3.4 9C4.2 9 4.8 9.8 4.8 10.6V12.2C4.8 13.2 5.2 13.8 6.2 13.8"
                stroke="#00ed64"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M11.8 4.2C12.8 4.2 13.2 4.8 13.2 5.8V7.4C13.2 8.2 13.8 9 14.6 9C13.8 9 13.2 9.8 13.2 10.6V12.2C13.2 13.2 12.8 13.8 11.8 13.8"
                stroke="#00ed64"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <polygon points="9,5.8 11.4,9 9,12.2 6.6,9" fill="#00ed64" />
            </svg>
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#9fb1ad]">
            {catalogNo}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#00ed64]" />
          <span className="h-2 w-2 rounded-full bg-[#00684a]" />
          <span className="h-2 w-2 rounded-full bg-[#e3fcf7]" />
          <span className="h-2 w-2 rounded-full bg-[#016bf8]" />
        </div>
      </div>

      {/* Center Editorial Serif Display + Mini $vectorSearch BSON Pipeline Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#00ed64]/30 bg-[#05332a] px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-wide text-[#00ed64]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00ed64]" />
            ATLAS · LEAFYGREEN
          </div>
          <div
            style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
            className="text-[25px] leading-[1.04] font-semibold tracking-[-0.02em] text-[#f9fbfa] sm:text-[28px]"
          >
            LeafyGreen
            <br />
            <span className="text-[#00ed64]">Atlas grid.</span>
          </div>
        </div>

        {/* Mini $vectorSearch BSON Pipeline Card */}
        <div
          style={{
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.45)",
          }}
          className="space-y-2 rounded-[10px] border border-[#3d4f58] bg-[#112733] p-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[8px] font-semibold text-[#00ed64]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00ed64]" />
              PRIMARY · AWS + GCP
            </span>
            <span className="rounded-[4px] bg-[#1c2d38] px-1.5 py-0.5 font-mono text-[7.5px] text-[#c1c7c6]">
              M40 · 3-NODE
            </span>
          </div>

          <div className="space-y-0.5 rounded-[6px] border border-[#2a3e49] bg-[#081822] px-2 py-1.5 font-mono text-[8px] leading-snug">
            <div className="truncate">
              <span className="text-[#00ed64]">$vectorSearch</span>
              <span className="text-[#9fb1ad]">: </span>
              <span className="text-[#c1c7c6]">{"{ path: 'emb', limit: 8 }"}</span>
            </div>
            <div className="truncate">
              <span className="text-[#7ec2ff]">$match</span>
              <span className="text-[#9fb1ad]">: </span>
              <span className="text-[#e3fcf7]">{"{ region: 'eu-central' }"}</span>
            </div>
            <div className="flex items-center justify-between pt-0.5 text-[7.5px]">
              <span className="text-[#9fb1ad]">IXSCAN · score 0.964</span>
              <span className="text-[#ffc010]">3.8ms</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <div className="flex items-center gap-1">
              <span className="rounded-[4px] bg-[#00684a] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffffff]">
                #00684A
              </span>
              <span className="rounded-[4px] bg-[#e3fcf7] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#001e2b]">
                #E3FCF7
              </span>
              <span className="rounded-[4px] bg-[#016bf8] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffffff]">
                #016BF8
              </span>
            </div>
            <span className="rounded-[5px] bg-[#00ed64] px-2 py-0.5 font-mono text-[7.5px] font-bold text-[#001e2b]">
              RUN
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Signature Hex Footer */}
      <div className="flex items-center justify-between border-t border-[#2a3e49] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#9fb1ad]">
        <span>#001E2B · VALUE SERIF</span>
        <span className="font-semibold text-[#00ed64]">#00ED64</span>
      </div>
    </div>
  );
}
