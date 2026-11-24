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
        background: "linear-gradient(148deg, #093b75 0%, #156bc0 34%, #4cb2ee 66%, #0f4685 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#a6dcff]/50 ring-inset`}
    >
      {/* Luminous 2009 Sky-Aurora Wallpaper Ribbons */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="w7a-cov-sun" cx="76%" cy="20%" r="48%">
            <stop offset="0%" stopColor="#d9f6ff" stopOpacity="0.58" />
            <stop offset="48%" stopColor="#72ceff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1b74c6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="w7a-cov-ribbon" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8f4ff" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#6ed0ff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="320" height="320" fill="url(#w7a-cov-sun)" />
        <path
          d="M-24 236 C68 118, 184 252, 344 74 L344 156 C198 286, 86 184, -24 282 Z"
          fill="url(#w7a-cov-ribbon)"
        />
        <path
          d="M-16 106 C92 36, 214 158, 338 30 L338 82 C212 192, 92 94, -16 146 Z"
          fill="#e2f6ff"
          opacity="0.24"
        />
        <path
          d="M-10 278 C110 218, 220 264, 340 184 L340 226 C214 294, 108 258, -10 304 Z"
          fill="#78d4ff"
          opacity="0.18"
        />
      </svg>

      {/* Top Catalog Metadata */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span
          style={{ textShadow: "0 1px 3px rgba(6, 26, 54, 0.82)" }}
          className="font-semibold tracking-[0.14em] text-[#eef8ff]"
        >
          {catalogNo}
        </span>
        <span
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(196,230,255,0.74) 50%, rgba(164,210,248,0.78) 54%, rgba(206,234,255,0.8) 100%)",
            border: "1px solid rgba(255,255,255,0.86)",
            borderRadius: "4px",
            boxShadow: "0 2px 6px rgba(6, 30, 62, 0.28)",
          }}
          className="px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.08em] text-[#0c2d4f]"
        >
          AERO GLASS
        </span>
      </div>

      {/* Center Translucent Diagonal-Glint 2009 Glass Desktop Window */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "rgba(150, 202, 242, 0.58)",
            backgroundImage:
              "linear-gradient(124deg, transparent 8%, rgba(255,255,255,0.54) 21%, rgba(255,255,255,0.08) 30%, transparent 43%, rgba(255,255,255,0.38) 56%, transparent 67%)",
            border: "1px solid rgba(16, 48, 84, 0.78)",
            borderRadius: "7px",
            boxShadow:
              "0 16px 32px rgba(4, 20, 44, 0.48), inset 0 0 0 1px rgba(255, 255, 255, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(9px)",
          }}
          className="overflow-hidden p-[6px] pt-0"
        >
          {/* Glossy Curved Blue-Glass Titlebar with Specular Top-Half Reflection */}
          <div
            style={{
              backgroundImage:
                "radial-gradient(ellipse 92% 130% at 50% -26%, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.28) 52%, rgba(255,255,255,0) 56%), linear-gradient(180deg, rgba(232,246,255,0.72) 0%, rgba(168,212,248,0.52) 48%, rgba(114,174,228,0.58) 52%, rgba(154,204,244,0.56) 100%)",
            }}
            className="-mx-[6px] mb-[5px] flex items-start justify-between gap-2 px-2 pb-[5px]"
          >
            <div className="flex min-w-0 items-center gap-1.5 pt-[5px]">
              <span
                style={{
                  background:
                    "radial-gradient(circle at 34% 26%, #ffffff 0%, #6ac8ff 46%, #0b5cb0 100%)",
                  border: "1px solid rgba(255,255,255,0.88)",
                  boxShadow: "0 1px 3px rgba(8, 32, 64, 0.35)",
                }}
                className="h-3.5 w-3.5 shrink-0 rounded-full"
              />
              <span
                style={{
                  textShadow: "0 0 8px rgba(255,255,255,0.98), 0 0 3px rgba(255,255,255,0.95)",
                }}
                className="truncate text-[10px] font-semibold text-[#0b1f33]"
              >
                Libraries — Pictures
              </span>
            </div>

            {/* Flush Top-Anchored Joined Caption Cluster with Glowing Ruby Close */}
            <div className="flex shrink-0 items-center overflow-hidden rounded-b-[4px] border border-t-0 border-[#1c446c]/75 shadow-xs">
              <span
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(208,232,252,0.55) 48%, rgba(156,198,234,0.62) 52%, rgba(196,224,248,0.68) 100%)",
                }}
                className="flex h-[17px] w-4.5 items-center justify-center border-r border-[#1c446c]/45 text-[8px] font-bold text-[#0f253b]"
              >
                _
              </span>
              <span
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(208,232,252,0.55) 48%, rgba(156,198,234,0.62) 52%, rgba(196,224,248,0.68) 100%)",
                }}
                className="flex h-[17px] w-4.5 items-center justify-center border-r border-[#1c446c]/45 text-[7.5px] font-bold text-[#0f253b]"
              >
                □
              </span>
              <span
                style={{
                  background:
                    "linear-gradient(180deg, #ef7a6e 0%, #c92a22 46%, #9b150d 52%, #c4281d 100%)",
                  boxShadow: "0 0 11px rgba(201, 42, 34, 0.9), inset 0 1px 0 rgba(255,255,255,0.7)",
                }}
                className="flex h-[17px] w-8 items-center justify-center text-[10px] leading-none font-bold text-[#ffffff]"
              >
                ×
              </span>
            </div>
          </div>

          {/* Crisp Opaque Explorer Client Pane */}
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #7594b3",
              borderRadius: "2px",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.65)",
            }}
            className="overflow-hidden text-[#111c29]"
          >
            {/* Glass Navigation + Address Strip */}
            <div
              style={{
                background:
                  "linear-gradient(180deg, #eef6fd 0%, #dceaf8 50%, #cde0f3 52%, #e2eefb 100%)",
                borderBottom: "1px solid #b8cde2",
              }}
              className="flex items-center gap-1.5 px-2 py-1"
            >
              <div className="flex items-center gap-0.5">
                <span
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #9ce2ff 0%, #1d80d8 58%, #0d4b8c 100%)",
                    border: "1px solid #2b6ca8",
                  }}
                  className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[7px] font-bold text-[#ffffff]"
                >
                  ‹
                </span>
                <span
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #e4f1fb 0%, #a5c6e4 75%, #7c9fc0 100%)",
                    border: "1px solid #6e8fad",
                  }}
                  className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-[7px] font-bold text-[#2b4d6f]"
                >
                  ›
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.88)",
                  border: "1px solid #96b0ca",
                }}
                className="flex min-w-0 flex-1 items-center gap-1 rounded-[2px] px-1.5 py-[1px] text-[7px] font-medium text-[#1b3652]"
              >
                <span>Libraries</span>
                <span className="text-[#6984a0]">▸</span>
                <span className="truncate font-semibold text-[#0a5296]">Summer 2009</span>
              </div>
            </div>

            {/* Metallic Explorer Command Bar */}
            <div
              style={{
                background:
                  "linear-gradient(180deg, #fafcfe 0%, #e8f1fa 50%, #d8e6f5 52%, #e6f0fb 100%)",
                borderBottom: "1px solid #c5d4e4",
              }}
              className="flex items-center justify-between px-2 py-1 text-[7.5px] font-medium text-[#1b3959]"
            >
              <div className="flex items-center gap-2">
                <span>Organize ▾</span>
                <span>Share with</span>
                <span>Burn</span>
              </div>
              <span className="font-mono text-[7px] text-[#0a5296]">14 items</span>
            </div>

            {/* Client Body: Photo Transfer & Shimmering Emerald Progress Bar */}
            <div className="space-y-2 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-[9.5px] font-bold text-[#0a5296]">
                    Copying to Summer 2009
                  </div>
                  <div className="truncate text-[7.5px] text-[#495d72]">
                    Lake_Sunset_0428.jpg · 4.2 MB/s
                  </div>
                </div>
                <span
                  style={{
                    background:
                      "linear-gradient(180deg, #eef8ff 0%, #d8f0ff 48%, #b7e2fc 52%, #cdebfc 100%)",
                    border: "1px solid #267ec4",
                    borderRadius: "3px",
                  }}
                  className="shrink-0 px-2 py-0.5 text-[7.5px] font-semibold text-[#0c2c4a]"
                >
                  Details
                </span>
              </div>

              {/* Signature Emerald Shimmer Progress Bar */}
              <div
                style={{
                  backgroundColor: "#e9eff6",
                  border: "1px solid #8ea7c0",
                  borderRadius: "2px",
                  boxShadow: "inset 0 1px 2px rgba(10,30,54,0.14)",
                }}
                className="h-3 w-full overflow-hidden p-[1px]"
              >
                <div
                  style={{
                    width: "76%",
                    background:
                      "linear-gradient(180deg, #8ef5ac 0%, #27c759 46%, #0b9636 52%, #19ba4c 100%)",
                  }}
                  className="relative h-full rounded-[1px]"
                >
                  <span
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)",
                    }}
                    className="absolute inset-y-0 left-1/3 w-8"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Smoked Glass Superbar with Raised Translucent Vista/7 Start Orb */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(30,66,104,0.86) 0%, rgba(14,34,58,0.94) 48%, rgba(8,20,38,0.97) 52%, rgba(12,30,52,0.96) 100%)",
          borderTop: "1px solid rgba(188, 228, 255, 0.58)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.3)",
        }}
        className="relative z-10 -mx-6 -mb-6 flex h-8 items-center justify-between pr-0 pl-2.5"
      >
        <div className="flex items-center gap-2">
          {/* Raised Glossy Vista/7 Start Orb */}
          <span
            style={{
              background:
                "radial-gradient(circle at 50% 20%, #a8eeff 0%, #2292ee 40%, #0a4d94 76%, #042147 100%)",
              border: "1px solid rgba(208, 240, 255, 0.88)",
              boxShadow:
                "0 0 12px rgba(72, 194, 255, 0.8), 0 2px 4px rgba(4, 16, 36, 0.55), inset 0 2px 2px rgba(255,255,255,0.78)",
            }}
            className="relative -mt-1.5 flex h-6.5 w-6.5 items-center justify-center rounded-full"
          >
            <span
              style={{
                background:
                  "radial-gradient(ellipse 90% 55% at 50% 15%, rgba(255,255,255,0.75) 0%, transparent 100%)",
              }}
              className="pointer-events-none absolute inset-[1px] rounded-full"
            />
            <span className="relative grid h-2.5 w-2.5 -rotate-6 grid-cols-2 gap-[1.5px]">
              <span className="rounded-[0.5px] bg-[#ff6f56]" />
              <span className="rounded-[0.5px] bg-[#7ae868]" />
              <span className="rounded-[0.5px] bg-[#5bc8ff]" />
              <span className="rounded-[0.5px] bg-[#ffd854]" />
            </span>
          </span>

          {/* Active Glass Taskbar Plate */}
          <span
            style={{
              background:
                "linear-gradient(180deg, rgba(162,218,255,0.42) 0%, rgba(92,166,226,0.28) 50%, rgba(56,128,196,0.34) 100%)",
              border: "1px solid rgba(194, 232, 255, 0.68)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
            }}
            className="rounded-[3px] px-2 py-0.5 text-[8px] font-semibold text-[#eef8ff]"
          >
            Libraries
          </span>
          <span
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(186, 224, 255, 0.28)",
            }}
            className="rounded-[3px] px-1.5 py-0.5 text-[8px] text-[#cfe8ff]"
          >
            Media
          </span>
        </div>

        <div className="flex h-full items-center gap-2 font-mono text-[8.5px] text-[#e2f2ff]">
          <span>11:07</span>
          {/* Far-right Show Desktop / Aero Peek Glass Sliver */}
          <span
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(164,212,248,0.14) 50%, rgba(255,255,255,0.18) 100%)",
              borderLeft: "1px solid rgba(206, 236, 255, 0.55)",
            }}
            className="h-full w-2.5"
          />
        </div>
      </div>
    </div>
  );
}
