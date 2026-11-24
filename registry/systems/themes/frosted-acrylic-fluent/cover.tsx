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
        backgroundColor: "#e6eef7",
        color: "#0f1824",
        backgroundImage:
          "radial-gradient(ellipse 80% 56% at 18% 12%, rgba(255, 255, 255, 0.94) 0%, transparent 62%), radial-gradient(ellipse 72% 56% at 84% 78%, rgba(56, 130, 214, 0.24) 0%, transparent 64%), linear-gradient(155deg, #eef4fb 0%, #dfe9f6 52%, #cedff2 100%)",
      }}
      className={`${shellClass} ring-1 ring-[#b8cadc] ring-inset`}
    >
      {/* Soft Windows 11 Bloom Ribbon Wallpaper Petals */}
      <svg
        viewBox="0 0 260 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="acr-bloom-a"
            x1="20"
            y1="30"
            x2="240"
            y2="210"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#60b0ff" stopOpacity="0.48" />
            <stop offset="52%" stopColor="#2673cc" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#005a9e" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient
            id="acr-bloom-b"
            x1="230"
            y1="20"
            x2="40"
            y2="205"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#89c2ff" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#4c78c8" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient
            id="acr-bloom-c"
            x1="65"
            y1="185"
            x2="215"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#a7c4f2" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#0b6b63" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M28 164 C52 92, 136 44, 232 68 C212 132, 148 196, 56 196 C38 196, 20 184, 28 164 Z"
          fill="url(#acr-bloom-a)"
        />
        <path
          d="M54 148 C84 88, 168 62, 242 98 C214 146, 152 178, 86 172 C64 170, 44 164, 54 148 Z"
          fill="url(#acr-bloom-b)"
        />
        <path
          d="M18 118 C64 62, 148 76, 198 134 C150 170, 74 176, 26 146 C14 138, 10 128, 18 118 Z"
          fill="url(#acr-bloom-c)"
        />
      </svg>

      {/* Top Catalog Ribbon */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#2c3f54]">{catalogNo}</span>
        <span className="rounded-md border border-[#b6c8dc] bg-[#f8fbff]/90 px-2 py-0.5 text-[8.5px] text-[#004e8c]">
          FLUENT 2 · MICA
        </span>
      </div>

      {/* Centerpiece: Floating Frosted Acrylic Desktop Window + Floating Centered Taskbar */}
      <div className="relative z-10 my-auto flex flex-col items-center gap-2 py-1">
        <div
          style={{
            backgroundColor: "rgba(247, 250, 255, 0.84)",
            border: "1px solid rgba(132, 156, 184, 0.48)",
            borderTopColor: "rgba(255, 255, 255, 0.98)",
            borderLeftColor: "rgba(255, 255, 255, 0.96)",
            borderRadius: "11px",
            boxShadow:
              "0 18px 34px -16px rgba(15, 24, 36, 0.28), 0 4px 10px -4px rgba(15, 24, 36, 0.1), inset 1px 1px 0 rgba(255, 255, 255, 0.96)",
            backdropFilter: "blur(22px) saturate(145%)",
            WebkitBackdropFilter: "blur(22px) saturate(145%)",
          }}
          className="w-full max-w-[238px] overflow-hidden"
        >
          {/* Window Mica Chrome Header */}
          <div
            style={{ backgroundColor: "rgba(235, 242, 250, 0.78)" }}
            className="flex items-center justify-between border-b border-[#cfdceb] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-1.5">
              <span className="grid h-3 w-3 grid-cols-2 gap-[1.5px] rounded-[2px]">
                <span className="rounded-[1px] bg-[#005a9e]" />
                <span className="rounded-[1px] bg-[#2a82cc]" />
                <span className="rounded-[1px] bg-[#2a82cc]" />
                <span className="rounded-[1px] bg-[#0b6b63]" />
              </span>
              <span
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="text-[9.5px] font-bold tracking-[-0.01em] text-[#0f1824]"
              >
                FluentDesk 11
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[8.5px] leading-none text-[#405166]">
              <span>—</span>
              <span>□</span>
              <span>×</span>
            </div>
          </div>

          {/* Two-Column Interior: Left Nav Rail (with 3px Cobalt Pill) + Right Quick Settings */}
          <div className="grid grid-cols-12 gap-2 p-2.5">
            {/* Left Navigation Pane */}
            <div
              style={{ backgroundColor: "rgba(236, 243, 251, 0.72)" }}
              className="col-span-5 flex flex-col gap-1 rounded-[7px] border border-[#d6e2ef] p-1.5"
            >
              {/* Active Nav Item with 3px Vertical Rounded Fluent Cobalt Accent Pill */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  boxShadow: "0 2px 6px -3px rgba(15, 24, 36, 0.14)",
                }}
                className="relative flex items-center gap-1.5 rounded-[5px] py-1 pr-1.5 pl-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-[2px] w-[3px] rounded-full bg-[#005a9e]"
                />
                <span className="h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#005a9e]" />
                <span className="truncate text-[8.5px] font-semibold text-[#0f1824]">Home</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-[5px] py-1 pr-1.5 pl-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#7a92ad]" />
                <span className="truncate text-[8.5px] font-medium text-[#354659]">Files</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-[5px] py-1 pr-1.5 pl-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#7a92ad]" />
                <span className="truncate text-[8.5px] font-medium text-[#354659]">Focus</span>
              </div>
            </div>

            {/* Right Reveal Highlight Quick Settings Tiles + Brightness Slider */}
            <div className="col-span-7 flex flex-col justify-between gap-2">
              <div className="grid grid-cols-3 gap-1">
                <div className="flex flex-col items-center justify-center rounded-[6px] bg-[#005a9e] px-1 py-1.5 text-[#ffffff] shadow-[0_4px_10px_-4px_rgba(0,90,158,0.5)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffffff]" />
                  <span className="mt-1 text-[7.5px] font-semibold">Wi-Fi</span>
                </div>
                <div className="flex flex-col items-center justify-center rounded-[6px] bg-[#0b6b63] px-1 py-1.5 text-[#ffffff] shadow-[0_4px_10px_-4px_rgba(11,107,99,0.42)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffffff]" />
                  <span className="mt-1 text-[7.5px] font-semibold">Focus</span>
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.86)",
                    border: "1px solid #c3d4e6",
                  }}
                  className="flex flex-col items-center justify-center rounded-[6px] px-1 py-1.5 text-[#263547]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6280a0]" />
                  <span className="mt-1 text-[7.5px] font-semibold">Night</span>
                </div>
              </div>

              {/* Brightness Slider Preview */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.82)",
                  border: "1px solid #cedceb",
                }}
                className="rounded-[6px] px-2 py-1.5"
              >
                <div className="flex items-center justify-between font-mono text-[7px] font-semibold text-[#405166]">
                  <span>DISPLAY</span>
                  <span className="text-[#004e8c]">82%</span>
                </div>
                <div className="relative mt-1.5 h-1 w-full rounded-full bg-[#d3e0ee]">
                  <div className="h-1 w-[82%] rounded-full bg-[#005a9e]" />
                  <span className="absolute top-1/2 left-[82%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ffffff] bg-[#005a9e] shadow" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Floating Translucent Taskbar Dock */}
        <div
          style={{
            backgroundColor: "rgba(248, 251, 255, 0.86)",
            border: "1px solid rgba(143, 166, 191, 0.48)",
            borderTopColor: "rgba(255, 255, 255, 0.98)",
            borderRadius: "9px",
            boxShadow: "0 10px 22px -10px rgba(15, 24, 36, 0.24)",
            backdropFilter: "blur(20px) saturate(150%)",
            WebkitBackdropFilter: "blur(20px) saturate(150%)",
          }}
          className="flex w-full max-w-[218px] items-center justify-between px-2.5 py-1.5"
        >
          <div className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#005a9e]/12">
              <span className="grid h-2.5 w-2.5 grid-cols-2 gap-[1px]">
                <span className="rounded-[0.5px] bg-[#005a9e]" />
                <span className="rounded-[0.5px] bg-[#005a9e]" />
                <span className="rounded-[0.5px] bg-[#005a9e]" />
                <span className="rounded-[0.5px] bg-[#005a9e]" />
              </span>
            </span>
            <span className="h-2.5 w-6 rounded-full border border-[#c3d3e4] bg-[#ffffff]/90" />
            <span className="relative flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#ffffff]/90 ring-1 ring-[#c8d7e8]">
              <span className="h-2 w-2.5 rounded-[1.5px] bg-[#005a9e]" />
              <span className="absolute -bottom-[2px] h-[2px] w-2 rounded-full bg-[#005a9e]" />
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded-[4px]">
              <span className="h-2 w-2 rounded-full border-[1.5px] border-[#0b6b63]" />
            </span>
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#263547]">10:42</span>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#bccde0] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#354659]">MICA · ACRYLIC</span>
        <span className="rounded bg-[#1b2736] px-1.5 py-0.5 text-[#ffffff]">#005A9E</span>
      </div>
    </div>
  );
}
