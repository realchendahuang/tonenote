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
        backgroundColor: "#fff5f8",
        backgroundImage: "radial-gradient(rgba(255, 111, 165, 0.28) 2px, transparent 2px)",
        backgroundSize: "14px 14px",
        color: "#3b2236",
      }}
      className={`${shellClass} ring-[2.5px] ring-[#3b2236] ring-inset`}
    >
      {/* Top Catalog Folio Pill Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="tracking-[0.12em] text-[#704d6a]">{catalogNo}</span>
        <span
          style={{
            backgroundColor: "#fef3c7",
            borderColor: "#3b2236",
            boxShadow: "0 2px 0 #3b2236",
          }}
          className="rounded-full border-[2px] px-2 py-0.5 text-[9px] font-extrabold tracking-[0.08em] text-[#3b2236]"
        >
          ★ CANDY POP
        </span>
      </div>

      {/* Centerpiece Chunky Cocoa-Bordered Pastel Sticker Card */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "2.5px solid #3b2236",
            boxShadow: "0 4px 0 #3b2236",
            borderRadius: "20px",
          }}
          className="relative overflow-hidden px-3.5 py-3.5"
        >
          {/* Floating Pastel Sparkle Star SVGs */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2.5 h-6 w-6"
          >
            <path
              d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
              fill="#fef3c7"
              stroke="#3b2236"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>

          {/* 3 Bouncy Candy Flavor Pills */}
          <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
            <span
              style={{
                backgroundColor: "#ffe0ec",
                borderColor: "#3b2236",
                boxShadow: "0 2px 0 #3b2236",
              }}
              className="rounded-full border-[2px] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#3b2236]"
            >
              STRAWBERRY
            </span>
            <span
              style={{
                backgroundColor: "#f3e8ff",
                borderColor: "#3b2236",
                boxShadow: "0 2px 0 #3b2236",
              }}
              className="rounded-full border-[2px] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#3b2236]"
            >
              LAVENDER
            </span>
            <span
              style={{
                backgroundColor: "#dbfae9",
                borderColor: "#3b2236",
                boxShadow: "0 2px 0 #3b2236",
              }}
              className="rounded-full border-[2px] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#3b2236]"
            >
              MINT
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div
                style={{ fontFamily: '"Fredoka", "Nunito", sans-serif' }}
                className="text-[26px] leading-[1] font-bold tracking-[-0.01em] text-[#3b2236]"
              >
                MochiPop
              </div>
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#3b2236] px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.1em] text-[#fff5f8]">
                <span>KAWAII PASTEL</span>
              </div>
            </div>

            {/* Clean-Room Smiling Mochi Sticker Emblem */}
            <div
              style={{
                backgroundColor: "#dbfae9",
                border: "2.5px solid #3b2236",
                boxShadow: "0 3px 0 #3b2236",
              }}
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl"
            >
              <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
                <path
                  d="M9 30C9 19 15 12 24 12C33 12 39 19 39 30C39 35.5 34.5 38 24 38C13.5 38 9 35.5 9 30Z"
                  fill="#fff5f8"
                  stroke="#3b2236"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <circle cx="18.5" cy="25.5" r="2.2" fill="#3b2236" />
                <circle cx="29.5" cy="25.5" r="2.2" fill="#3b2236" />
                <ellipse cx="14.5" cy="29" rx="2.6" ry="1.6" fill="#ff8fbc" />
                <ellipse cx="33.5" cy="29" rx="2.6" ry="1.6" fill="#ff8fbc" />
                <path
                  d="M21 28.5C22.2 30.5 25.8 30.5 27 28.5"
                  stroke="#3b2236"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M24 6.5L25.5 10.5L29.5 12L25.5 13.5L24 17.5L22.5 13.5L18.5 12L22.5 10.5L24 6.5Z"
                  fill="#fef3c7"
                  stroke="#3b2236"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pastel Palette Footer */}
      <div className="relative z-10 flex items-center justify-between border-t-[2px] border-[#3b2236] pt-2 font-mono text-[10px] font-bold tracking-[0.08em]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#3b2236] bg-[#ffe0ec]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#3b2236] bg-[#f3e8ff]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#3b2236] bg-[#dbfae9]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#3b2236] bg-[#fef3c7]" />
        </div>
        <span className="text-[#a91c57]">#FFF5F8</span>
      </div>
    </div>
  );
}
