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
        backgroundColor: "#18171d",
        color: "#ececef",
        backgroundImage:
          "radial-gradient(circle at 88% 12%, rgba(252, 109, 38, 0.18) 0%, rgba(107, 79, 187, 0.12) 32%, rgba(24, 23, 29, 0) 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#3a3840] ring-inset`}
    >
      {/* Top Bar: Geometric Tanuki Prism Emblem + Catalog Number + Signal Dots */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
            <polygon points="12,21 4,9.5 9.2,9.5" fill="#e24329" />
            <polygon points="12,21 20,9.5 14.8,9.5" fill="#e24329" />
            <polygon points="12,21 9.2,9.5 14.8,9.5" fill="#fc6d26" />
            <polygon points="4,9.5 6.4,3 9.2,9.5" fill="#fca326" />
            <polygon points="20,9.5 17.6,3 14.8,9.5" fill="#fca326" />
          </svg>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#9e9da5]">
            {catalogNo}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#fc6d26]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#6b4fbb]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#1f75cb]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#108548]" />
        </div>
      </div>

      {/* Center Display Headline + High-Contrast Pajamas Light Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-wider text-[#fca326] uppercase">
            <span>PAJAMAS</span>
            <span className="text-[#535158]">/</span>
            <span className="text-[#c6b0fa]">DEVSECOPS</span>
          </div>
          <div
            style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
            className="text-[24px] leading-[1.06] font-bold tracking-[-0.03em] text-[#ececef] sm:text-[27px]"
          >
            One pipeline,
            <br />
            <span className="text-[#fc6d26]">zero gaps.</span>
          </div>
        </div>

        {/* Crisp #FBFBFD Pajamas MR & 4-Stage Pipeline Graph Card */}
        <div
          style={{
            boxShadow: "0 12px 26px rgba(0, 0, 0, 0.42)",
          }}
          className="space-y-2 rounded-[6px] border border-[#dcdcde] bg-[#fbfbfd] p-2.5 text-[#1f1e24]"
        >
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 font-mono text-[8.5px] font-semibold">
              <span className="text-[#6b4fbb]">!1842</span>
              <span className="rounded-[4px] bg-[#ececef] px-1 py-0.5 text-[7.5px] text-[#4c4b51]">
                #904218
              </span>
            </div>
            <span className="rounded-[4px] border border-[#108548]/35 bg-[#ecf4ee] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#0d6d3b]">
              2/2 Approved
            </span>
          </div>

          {/* 4-Stage CI/CD Mini Graph: passed -> passed -> running -> manual */}
          <svg viewBox="0 0 184 34" className="h-8 w-full" aria-hidden="true">
            <line x1="20" y1="13" x2="164" y2="13" stroke="#bfbfc3" strokeWidth="1.5" />

            <circle cx="20" cy="13" r="8.5" fill="#ecf4ee" stroke="#108548" strokeWidth="1.6" />
            <path
              d="M16.6 13.2L19 15.5L23.5 10.6"
              fill="none"
              stroke="#108548"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="20"
              y="31"
              textAnchor="middle"
              fill="#5e5d64"
              fontSize="6.8"
              fontFamily="monospace"
            >
              Lint
            </text>

            <circle cx="68" cy="13" r="8.5" fill="#ecf4ee" stroke="#108548" strokeWidth="1.6" />
            <path
              d="M64.6 13.2L67 15.5L71.5 10.6"
              fill="none"
              stroke="#108548"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="68"
              y="31"
              textAnchor="middle"
              fill="#5e5d64"
              fontSize="6.8"
              fontFamily="monospace"
            >
              SAST
            </text>

            <circle cx="116" cy="13" r="8.5" fill="#e9f3fc" stroke="#1f75cb" strokeWidth="1.6" />
            <path
              d="M116 8.6 A4.4 4.4 0 1 1 111.6 13"
              fill="none"
              stroke="#1f75cb"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <text
              x="116"
              y="31"
              textAnchor="middle"
              fill="#1068bf"
              fontSize="6.8"
              fontWeight="700"
              fontFamily="monospace"
            >
              Stage
            </text>

            <circle cx="164" cy="13" r="8.5" fill="#fff1e8" stroke="#fc6d26" strokeWidth="1.6" />
            <path d="M162.2 9.8L167.2 13L162.2 16.2Z" fill="#ad3d00" />
            <text
              x="164"
              y="31"
              textAnchor="middle"
              fill="#ad3d00"
              fontSize="6.8"
              fontWeight="700"
              fontFamily="monospace"
            >
              Prod
            </text>
          </svg>

          {/* Scoped Label Chips */}
          <div className="flex flex-wrap items-center gap-1 pt-0.5 font-mono text-[7.5px] font-semibold">
            <span className="inline-flex overflow-hidden rounded-[4px] border border-[#6b4fbb]">
              <span className="bg-[#6b4fbb] px-1 py-0.5 text-white">workflow</span>
              <span className="bg-[#f3effe] px-1 py-0.5 text-[#5943b6]">in-review</span>
            </span>
            <span className="inline-flex overflow-hidden rounded-[4px] border border-[#fc6d26]">
              <span className="bg-[#ad3d00] px-1 py-0.5 text-white">sec</span>
              <span className="bg-[#fff1e8] px-1 py-0.5 text-[#ad3d00]">0 cve</span>
            </span>
            <span className="rounded-[4px] bg-[#1f75cb] px-1.5 py-0.5 text-white">Merge</span>
          </div>
        </div>
      </div>

      {/* Footer Signature Hex Strip */}
      <div className="flex items-center justify-between border-t border-[#3a3840] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#9e9da5]">
        <span>#18171D · #FBFBFD</span>
        <span className="font-semibold text-[#fc6d26]">#FC6D26</span>
      </div>
    </div>
  );
}
