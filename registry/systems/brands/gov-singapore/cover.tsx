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
        backgroundColor: "#f7f8fa",
        color: "#1a202c",
        fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d0d7e2] ring-inset`}
    >
      {/* Signature SGDS Official Expandable Masthead Verification Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 border-b border-[#d4dbe6] bg-[#edf0f5] px-3.5 py-1.5"
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[8px] font-semibold text-[#374151]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#c8102e]" />
            <span>{catalogNo} · OFFICIAL AGENCY SITE</span>
          </span>
          <span className="font-semibold text-[#0f5ca8] underline">How to identify ▾</span>
        </div>
        {/* Subtle Expanded Trust Strip Preview */}
        <div className="mt-1 flex items-center justify-between border-t border-[#d4dbe6] pt-1 font-mono text-[7px] text-[#4b5563]">
          <span className="inline-flex items-center gap-1">
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 10.5H10M3 10.5V4.5L6 2L9 4.5V10.5M5 6.5H7"
                stroke="#0f5ca8"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>.meridiancivic.example</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#0a6c32]">
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
              <rect
                x="2.5"
                y="5.5"
                width="7"
                height="5"
                rx="1"
                stroke="#0a6c32"
                strokeWidth="1.2"
              />
              <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" stroke="#0a6c32" strokeWidth="1.2" />
            </svg>
            <span>HTTPS VERIFIED</span>
          </span>
        </div>
      </div>

      {/* Spacer for expandable Masthead */}
      <div className="h-9" aria-hidden="true" />

      {/* Centerpiece: Deep Civic Navy Authority Hero + CivicPass Shield SVG + 4-Language Pills */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="relative overflow-hidden rounded-[8px] bg-[#1a2b49] p-3 text-[#ffffff]">
          {/* Crimson top institutional bar */}
          <div className="absolute top-0 right-0 left-0 h-[3px] bg-[#c8102e]" aria-hidden="true" />

          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1">
                {(["EN", "中文", "BM", "தமிழ்"] as const).map((pill, idx) => (
                  <span
                    key={pill}
                    className={`rounded-[4px] px-1.5 py-0.5 font-mono text-[7px] font-bold ${
                      idx === 0 ? "bg-[#c8102e] text-[#ffffff]" : "bg-[#24385c] text-[#cbd5e1]"
                    }`}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-2 text-[15px] leading-[1.18] font-bold tracking-[-0.02em] text-[#ffffff]">
                Digital public services built for every resident.
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <span className="rounded-[6px] bg-[#c8102e] px-2.5 py-1 text-[8px] font-bold text-[#ffffff]">
                  Log in with CivicPass
                </span>
                <span className="font-mono text-[7.5px] font-semibold text-[#cbd5e1]">
                  MyData Auto-Fill
                </span>
              </div>
            </div>

            {/* Clean Geometric CivicPass Shield SVG Emblem */}
            <svg
              width="48"
              height="52"
              viewBox="0 0 48 52"
              fill="none"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="46"
                height="50"
                rx="8"
                fill="#24385c"
                stroke="#3b5687"
                strokeWidth="1.2"
              />
              <path
                d="M24 8L37 14V25.5C37 34 31.4 40.6 24 43.5C16.6 40.6 11 34 11 25.5V14L24 8Z"
                fill="#c8102e"
              />
              <path
                d="M24 12.5L33 16.8V25C33 31.3 29.1 36.2 24 38.5C18.9 36.2 15 31.3 15 25V16.8L24 12.5Z"
                fill="#1a2b49"
                stroke="#ffffff"
                strokeWidth="1.4"
              />
              <path
                d="M19.5 25.2L22.6 28.3L28.8 21.8"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Crisp Civic Life-Moment e-Service Progress Card */}
        <div className="rounded-[8px] border border-[#d0d7e2] bg-[#ffffff] p-2.5">
          <div className="flex items-center justify-between text-[8.5px] font-bold text-[#1a2b49]">
            <span>Housing &amp; Family Grant</span>
            <span className="rounded-[4px] bg-[#ecfdf3] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#0a6c32]">
              MYDATA VERIFIED
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
            <span className="h-1.5 rounded-full bg-[#c8102e]" />
            <span className="h-1.5 rounded-full bg-[#c8102e]" />
            <span className="h-1.5 rounded-full bg-[#1a2b49]" />
            <span className="h-1.5 rounded-full bg-[#d0d7e2]" />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[7.5px] text-[#4b5563]">
            <span>STEP 3 OF 4 · DECLARATION</span>
            <span className="font-bold text-[#0f5ca8]">S(520214)</span>
          </div>
        </div>
      </div>

      {/* Footer SGDS Palette Bar */}
      <div className="flex items-center justify-between border-t border-[#d0d7e2] pt-2 font-mono text-[9px] font-semibold tracking-[0.08em] text-[#4b5563]">
        <span>SGDS · 4 LANGUAGES</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="font-bold text-[#1a2b49]">#1A2B49</span>
          <span className="font-bold text-[#c8102e]">#C8102E</span>
        </span>
      </div>
    </div>
  );
}
