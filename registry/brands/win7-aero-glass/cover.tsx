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
        background: "linear-gradient(150deg, #0d4b8c 0%, #1c78c8 38%, #58b4ec 66%, #144d8a 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#9bd5ff]/45 ring-inset`}
    >
      {/* Clean-Room Sky Aurora Ribbons */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 220 C70 110, 180 250, 340 80 L340 165 C195 290, 85 180, -20 275 Z"
          fill="#8ad8ff"
          opacity="0.28"
        />
        <path
          d="M-10 95 C95 30, 215 160, 335 35 L335 88 C210 198, 95 92, -10 142 Z"
          fill="#d6f2ff"
          opacity="0.22"
        />
        <circle cx="255" cy="72" r="56" fill="#a8e4ff" opacity="0.22" />
      </svg>

      {/* Top Catalog Metadata */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span
          style={{ textShadow: "0 1px 3px rgba(6, 28, 58, 0.78)" }}
          className="font-semibold tracking-[0.14em] text-[#eef8ff]"
        >
          {catalogNo}
        </span>
        <span
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(196,228,252,0.72) 100%)",
            border: "1px solid rgba(255,255,255,0.8)",
            borderRadius: "4px",
          }}
          className="px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.08em] text-[#0c2e52]"
        >
          AERO GLASS
        </span>
      </div>

      {/* Center Translucent Diagonal-Glint Win7 Glass Window */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "rgba(164, 210, 245, 0.62)",
            backgroundImage:
              "linear-gradient(124deg, transparent 10%, rgba(255,255,255,0.48) 23%, rgba(255,255,255,0.08) 32%, transparent 45%, rgba(255,255,255,0.34) 58%, transparent 69%)",
            border: "1px solid rgba(20, 56, 94, 0.72)",
            borderRadius: "7px",
            boxShadow:
              "0 14px 28px rgba(4, 22, 46, 0.44), inset 0 0 0 1px rgba(255, 255, 255, 0.82)",
            backdropFilter: "blur(8px)",
          }}
          className="p-[6px]"
        >
          {/* Glass Titlebar + Joined Caption Cluster with Glowing Ruby Close */}
          <div className="mb-[5px] flex items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, #ffffff 0%, #58b8ff 48%, #0a58a8 100%)",
                  border: "1px solid rgba(255,255,255,0.85)",
                }}
                className="h-3.5 w-3.5 shrink-0 rounded-full"
              />
              <span
                style={{
                  textShadow: "0 0 7px rgba(255,255,255,0.95), 0 0 3px rgba(255,255,255,0.95)",
                }}
                className="truncate text-[10px] font-semibold text-[#0b1f33]"
              >
                PrismGlass 7 — Libraries
              </span>
            </div>

            {/* Joined Glass Caption Buttons */}
            <div className="flex shrink-0 items-center overflow-hidden rounded-b-[4px] border border-[#244e78]/65 shadow-xs">
              <span
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(178,214,244,0.62) 100%)",
                }}
                className="flex h-4 w-4.5 items-center justify-center border-r border-[#244e78]/45 text-[8px] font-bold text-[#10263b]"
              >
                _
              </span>
              <span
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(178,214,244,0.62) 100%)",
                }}
                className="flex h-4 w-4.5 items-center justify-center border-r border-[#244e78]/45 text-[7.5px] font-bold text-[#10263b]"
              >
                □
              </span>
              <span
                style={{
                  background:
                    "linear-gradient(180deg, #f5948a 0%, #dc4336 46%, #b61c12 52%, #d4382c 100%)",
                  boxShadow:
                    "0 0 9px rgba(226, 44, 32, 0.78), inset 0 1px 0 rgba(255,255,255,0.65)",
                }}
                className="flex h-4 w-7 items-center justify-center text-[9.5px] leading-none font-bold text-[#ffffff]"
              >
                ×
              </span>
            </div>
          </div>

          {/* Crisp Opaque Client Interior */}
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #7f9bb8",
              borderRadius: "2px",
            }}
            className="overflow-hidden text-[#111c29]"
          >
            {/* Metallic Glass Explorer Command Bar */}
            <div
              style={{
                background:
                  "linear-gradient(180deg, #fafcfe 0%, #e7f0fa 50%, #d8e6f5 52%, #e6f0fb 100%)",
                borderBottom: "1px solid #c5d4e4",
              }}
              className="flex items-center justify-between px-2 py-1 text-[7.5px] font-medium text-[#1b3959]"
            >
              <div className="flex items-center gap-2">
                <span>Organize ▾</span>
                <span>Include in library</span>
              </div>
              <span className="font-mono text-[7px] text-[#0a5296]">DWM 6.1</span>
            </div>

            {/* Client Body: Libraries Tile + Emerald Shimmer Meter */}
            <div className="space-y-2 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold text-[#0a5296]">Aero Glass Chrome</div>
                  <div className="text-[7.5px] text-[#495d72]">Refractive DWM · 7px Frame</div>
                </div>
                <span
                  style={{
                    background:
                      "linear-gradient(180deg, #eef8ff 0%, #d8f0ff 48%, #b7e2fc 52%, #cdebfc 100%)",
                    border: "1px solid #267ec4",
                    borderRadius: "3px",
                  }}
                  className="px-2 py-0.5 text-[7.5px] font-semibold text-[#0c2c4a]"
                >
                  Apply
                </span>
              </div>

              {/* Signature Emerald Shimmer Progress Bar */}
              <div
                style={{
                  backgroundColor: "#edf2f7",
                  border: "1px solid #96adc4",
                  borderRadius: "2px",
                }}
                className="h-3 w-full overflow-hidden p-[1px]"
              >
                <div
                  style={{
                    width: "74%",
                    background:
                      "linear-gradient(180deg, #7cf09e 0%, #26c456 46%, #0d9938 52%, #1ab84b 100%)",
                  }}
                  className="relative h-full rounded-[1px]"
                >
                  <span
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.68), transparent)",
                    }}
                    className="absolute inset-y-0 left-1/3 w-7"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Smoked Glass Superbar with Start Orb */}
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(26,56,88,0.88) 0%, rgba(12,30,52,0.95) 52%, rgba(8,20,38,0.98) 100%)",
          borderTop: "1px solid rgba(182, 224, 255, 0.55)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.25)",
        }}
        className="relative z-10 -mx-6 -mb-6 flex h-7.5 items-center justify-between px-3"
      >
        <div className="flex items-center gap-2">
          {/* Glowing Glass Start Orb */}
          <span
            style={{
              background:
                "radial-gradient(circle at 50% 24%, #95e3ff 0%, #1d8ae6 44%, #0a4b90 78%, #05254d 100%)",
              border: "1px solid rgba(196, 236, 255, 0.8)",
              boxShadow: "0 0 10px rgba(64, 184, 255, 0.72), inset 0 1px 2px rgba(255,255,255,0.7)",
            }}
            className="flex h-5 w-5 items-center justify-center rounded-full"
          >
            <span className="grid h-2 w-2 grid-cols-2 gap-[1px]">
              <span className="bg-[#ff735c]" />
              <span className="bg-[#7ce86b]" />
              <span className="bg-[#5cc8ff]" />
              <span className="bg-[#ffd659]" />
            </span>
          </span>
          <span
            style={{
              background: "rgba(255, 255, 255, 0.16)",
              border: "1px solid rgba(186, 226, 255, 0.45)",
            }}
            className="rounded-[3px] px-2 py-0.5 font-mono text-[8px] font-semibold text-[#eef8ff]"
          >
            #5BA4E5
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[8.5px] text-[#dff0ff]">
          <span>2009 DWM</span>
          <span className="h-4 w-[1px] bg-[#9ac8f0]/40" />
          <span>11:07</span>
        </div>
      </div>
    </div>
  );
}
