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
        background:
          "radial-gradient(circle at 76% 18%, rgba(250,204,21,0.28) 0%, transparent 46%), radial-gradient(circle at 18% 82%, rgba(20,122,66,0.12) 0%, transparent 48%), linear-gradient(162deg, #fffdf7 0%, #faf7ee 52%, #f1ebd8 100%)",
        color: "#16261d",
      }}
      className={`${shellClass} ring-1 ring-[#9b957d]/30 ring-inset`}
    >
      {/* Top Catalog & Solar Honey Badge */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#4a5e52]">{catalogNo}</span>
        <span
          style={{
            borderColor: "rgba(217,144,0,0.45)",
            backgroundColor: "rgba(217,144,0,0.14)",
            color: "#855300",
          }}
          className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-[0.08em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#d99000]" />
          SOLAR +16 kW
        </span>
      </div>

      {/* Centerpiece: Arched Botanical-Glass Dome Silhouette */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            borderRadius: "28px 28px 14px 14px",
            border: "1px solid #d7cfb8",
            background:
              "linear-gradient(180deg, rgba(255,253,245,0.92) 0%, rgba(241,235,216,0.82) 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), 0 12px 24px -14px rgba(22,38,29,0.18)",
          }}
          className="relative overflow-hidden px-3.5 pt-3 pb-3"
        >
          {/* Sunbeam Glass Crown Bar */}
          <div
            aria-hidden="true"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #d99000 50%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] opacity-85"
          />

          {/* Botanical-Glass Dome SVG with Golden Sunbeams & Emerald Leaf Mullions */}
          <svg
            viewBox="0 0 220 108"
            fill="none"
            className="mx-auto block h-auto w-full max-w-[204px]"
            aria-hidden="true"
          >
            {/* Warm sunbeam rays behind dome */}
            <circle cx="110" cy="40" r="22" fill="#facc15" opacity="0.28" />
            <circle cx="110" cy="40" r="12" fill="#d99000" opacity="0.88" />
            <line
              x1="110"
              y1="6"
              x2="110"
              y2="18"
              stroke="#d99000"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.7"
            />
            <line
              x1="80"
              y1="14"
              x2="88"
              y2="23"
              stroke="#d99000"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="140"
              y1="14"
              x2="132"
              y2="23"
              stroke="#d99000"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="62"
              y1="32"
              x2="74"
              y2="36"
              stroke="#d99000"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.5"
            />
            <line
              x1="158"
              y1="32"
              x2="146"
              y2="36"
              stroke="#d99000"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.5"
            />

            {/* Conservatory glass fill */}
            <path
              d="M34 94V56C34 25.07 68.03 10 110 10C151.97 10 186 25.07 186 56V94H34Z"
              fill="#e6eedf"
              opacity="0.45"
            />
            {/* Main arched dome rib */}
            <path
              d="M34 94V56C34 25.07 68.03 10 110 10C151.97 10 186 25.07 186 56V94H34Z"
              stroke="#147a42"
              strokeWidth="1.8"
            />
            {/* Inner botanical mullions */}
            <path
              d="M62 94V56C62 32 82 14 110 10C138 14 158 32 158 56V94"
              stroke="#147a42"
              strokeWidth="1.15"
              opacity="0.55"
            />
            <path
              d="M88 94V56C88 35 97 16 110 10C123 16 132 35 132 56V94"
              stroke="#147a42"
              strokeWidth="1"
              opacity="0.45"
            />
            <line
              x1="35"
              y1="56"
              x2="185"
              y2="56"
              stroke="#9b957d"
              strokeWidth="1.1"
              opacity="0.65"
            />
            <line
              x1="42"
              y1="74"
              x2="178"
              y2="74"
              stroke="#9b957d"
              strokeWidth="0.9"
              opacity="0.45"
            />

            {/* Emerald foliage silhouettes inside the arch */}
            <path d="M110 93V54" stroke="#0e6334" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M110 82C92 82 81 71 81 58C97 58 108 68 110 82Z" fill="#147a42" />
            <path
              d="M110 74C128 74 139 63 139 50C123 50 112 60 110 74Z"
              fill="#147a42"
              opacity="0.9"
            />
            <path
              d="M72 93C61 88 55 80 56 69C67 71 74 80 76 93H72Z"
              fill="#0e6334"
              opacity="0.72"
            />
            <path
              d="M148 93C159 88 165 80 164 69C153 71 146 80 144 93H148Z"
              fill="#0e6334"
              opacity="0.72"
            />

            {/* Terracotta clay planter base */}
            <rect x="28" y="92" width="164" height="8" rx="4" fill="#c25932" />
            <rect x="44" y="95" width="132" height="2" rx="1" fill="#faf7ee" opacity="0.45" />
          </svg>

          {/* Conservatory Title & Microgrid Strip */}
          <div className="mt-2 flex items-end justify-between gap-2 border-t border-[#d7cfb8]/80 pt-2">
            <div>
              <div
                style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                className="text-[20px] leading-[1.05] font-semibold tracking-[-0.02em] text-[#16261d]"
              >
                Helios <span className="text-[#0e6334]">Glass.</span>
              </div>
              <div className="mt-0.5 font-mono text-[8.5px] tracking-[0.12em] text-[#4a5e52] uppercase">
                ARCHED CONSERVATORY
              </div>
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#147a42]" />
              <span className="h-2 w-2 rounded-full bg-[#d99000]" />
              <span className="h-2 w-2 rounded-full bg-[#c25932]" />
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#d7cfb8] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#4a5e52]">
        <span>SOLARPUNK · DOME</span>
        <span className="font-semibold text-[#0e6334]">#147A42</span>
      </div>
    </div>
  );
}
