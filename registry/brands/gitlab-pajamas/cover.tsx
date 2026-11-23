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
        backgroundColor: "#fbfafd",
        color: "#1f1e24",
      }}
      className={`${shellClass} ring-1 ring-[#dcdcde] ring-inset`}
    >
      {/* Top catalog & Indigo / Orange / Green dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#626168]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#6b4fbb]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#fc6d26]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#108548]" />
        </div>
      </div>

      {/* Center DevSecOps hero & connected CI/CD pipeline widget */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[26px] leading-[1.04] font-semibold tracking-[-0.03em] text-[#1f1e24] sm:text-[29px]">
          Ship every
          <br />
          <span className="text-[#6b4fbb]">pipeline.</span>
        </div>

        {/* Pajamas MR & Connected Circular Stage Card */}
        <div className="space-y-2.5 rounded-[6px] border border-[#dcdcde] bg-white p-3 shadow-[0_1px_3px_rgba(31,30,36,0.06)]">
          {/* Header with MR IID + Weight badge + 4px status pill */}
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 font-mono text-[9px] font-semibold text-[#1f1e24]">
              <span className="text-[#5943b6]">!1842</span>
              <span className="rounded-[4px] border border-[#dcdcde] bg-[#ececef] px-1 py-0.5 text-[8px] text-[#4c4b51]">
                W:5
              </span>
            </div>
            <span className="rounded-[4px] border border-[#108548]/30 bg-[#ecf4ee] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#0d6d3b]">
              Passed · 2/2
            </span>
          </div>

          {/* Connected Circular CI/CD Stage Chain (SVG) */}
          <svg viewBox="0 0 184 34" className="h-8.5 w-full" aria-hidden="true">
            {/* Horizontal connecting hairlines */}
            <line x1="20" y1="13" x2="164" y2="13" stroke="#bfbfc3" strokeWidth="1.5" />
            {/* Stage 1: Build (Passed) */}
            <circle cx="20" cy="13" r="9" fill="#ecf4ee" stroke="#108548" strokeWidth="1.6" />
            <path
              d="M16.5 13.2L19 15.6L23.8 10.6"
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
              fill="#626168"
              fontSize="7"
              fontFamily="monospace"
            >
              Build
            </text>

            {/* Stage 2: Test (Passed) */}
            <circle cx="68" cy="13" r="9" fill="#ecf4ee" stroke="#108548" strokeWidth="1.6" />
            <path
              d="M64.5 13.2L67 15.6L71.8 10.6"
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
              fill="#626168"
              fontSize="7"
              fontFamily="monospace"
            >
              SAST
            </text>

            {/* Stage 3: Staging (Running Blue) */}
            <circle cx="116" cy="13" r="9" fill="#e9f3fc" stroke="#1f75cb" strokeWidth="1.6" />
            <path
              d="M116 8.5 A4.5 4.5 0 1 1 111.5 13"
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
              fontSize="7"
              fontWeight="700"
              fontFamily="monospace"
            >
              Run
            </text>

            {/* Stage 4: Prod (Manual Orange Accent) */}
            <circle cx="164" cy="13" r="9" fill="#fff1e8" stroke="#fc6d26" strokeWidth="1.6" />
            <path d="M162.2 9.8L167.2 13L162.2 16.2Z" fill="#c44700" />
            <text
              x="164"
              y="31"
              textAnchor="middle"
              fill="#c44700"
              fontSize="7"
              fontWeight="700"
              fontFamily="monospace"
            >
              Prod
            </text>
          </svg>

          {/* 4px Status Pill Bar */}
          <div className="flex items-center justify-between gap-1 pt-0.5 font-mono text-[8px] font-semibold">
            <span className="rounded-[4px] bg-[#f3effe] px-1.5 py-0.5 text-[#5943b6]">Indigo</span>
            <span className="rounded-[4px] bg-[#fff1e8] px-1.5 py-0.5 text-[#c44700]">Manual</span>
            <span className="rounded-[4px] bg-[#e9f3fc] px-1.5 py-0.5 text-[#1068bf]">Running</span>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#dcdcde] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#626168]">
        <span>PAJAMAS · 4PX</span>
        <span className="text-[#5943b6]">#6B4FBB</span>
      </div>
    </div>
  );
}
