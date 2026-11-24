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
        backgroundColor: "#0c0b0a",
        color: "#faf3e6",
        backgroundImage:
          "radial-gradient(ellipse 80% 56% at 80% 18%, rgba(255, 77, 61, 0.14) 0%, transparent 62%), radial-gradient(ellipse 76% 52% at 18% 84%, rgba(255, 176, 32, 0.14) 0%, transparent 64%)",
      }}
      className={`${shellClass} ring-1 ring-[#3d332a] ring-inset`}
    >
      {/* Pure-SVG Honeycomb Containment Hexagons & Dual-Channel Synchronized Waveform Monitor */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Top & Bottom Diagonal JIS Caution Rail Accents */}
        <path d="M0 34 H240 M0 206 H240" stroke="#ffb020" strokeWidth="0.7" strokeOpacity="0.28" />

        {/* Tessellated Warning Honeycomb Hexagons (Upper-Right) */}
        <polygon
          points="178,44 196,54 196,74 178,84 160,74 160,54"
          fill="#ff4d3d"
          fillOpacity="0.18"
          stroke="#ff4d3d"
          strokeWidth="1.4"
        />
        <polygon
          points="214,64 232,74 232,94 214,104 196,94 196,74"
          fill="#ffb020"
          fillOpacity="0.14"
          stroke="#ffb020"
          strokeWidth="1.2"
        />
        <polygon
          points="178,84 196,94 196,114 178,124 160,114 160,94"
          fill="#ffb020"
          fillOpacity="0.1"
          stroke="#ffb020"
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
        <polygon
          points="142,64 160,74 160,94 142,104 124,94 124,74"
          stroke="#ffb020"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
        <text
          x="178"
          y="67"
          textAnchor="middle"
          fill="#ff867a"
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          ALERT
        </text>
        <text
          x="214"
          y="87"
          textAnchor="middle"
          fill="#ffb833"
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          07
        </text>

        {/* Dual-Channel Synchronized Neural Waveform Scope (Lower Strip) */}
        <line
          x1="16"
          y1="184"
          x2="224"
          y2="184"
          stroke="#6b5847"
          strokeWidth="0.7"
          strokeDasharray="3 3"
        />
        <path
          d="M16 184 Q34 164, 52 184 T88 184 T124 184 T160 184 T196 184 T224 184"
          stroke="#ffb020"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        <path
          d="M16 184 Q34 168, 52 184 T88 184 T124 184 T160 184 T196 184 T224 184"
          stroke="#4ad8fa"
          strokeWidth="1.15"
          strokeDasharray="4 2"
          strokeOpacity="0.82"
        />
      </svg>

      {/* Top Tactical Condition Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] font-bold tracking-[0.12em]">
        <span className="text-[#bfb09b]">{catalogNo}</span>
        <span className="rounded-[2px] bg-[#ff4d3d] px-1.5 py-0.5 text-[8px] font-bold text-[#0c0b0a]">
          警戒 · SYNC 94.6%
        </span>
      </div>

      {/* Centerpiece: Stark Condensed Mecha Supercomputer Placard */}
      <div
        style={{
          backgroundColor: "#161412",
          borderColor: "#ffb020",
          boxShadow: "0 0 22px -8px rgba(255, 176, 32, 0.36)",
        }}
        className="relative z-10 my-auto max-w-[78%] overflow-hidden rounded-[4px] border"
      >
        <div
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(255, 176, 32, 0.32) 0px, rgba(255, 176, 32, 0.32) 5px, transparent 5px, transparent 10px)",
          }}
          className="h-1.5 w-full border-b border-[#3d332a]"
          aria-hidden="true"
        />
        <div className="p-3.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[8px] font-bold tracking-[0.14em] text-[#ffb833] uppercase">
            <span>AIGIS-07 // HUD</span>
            <span className="text-[#ff867a]">警告</span>
          </div>
          <div
            style={{ fontFamily: '"Oswald", "Noto Serif SC", sans-serif' }}
            className="mt-1 text-[21px] leading-[1.04] font-bold tracking-[0.02em] text-[#faf3e6] uppercase sm:text-[23px]"
          >
            Mecha Cockpit
            <br />
            <span className="text-[#ffb020]">Anime HUD</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-[#3d332a] pt-2">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-4 rounded-[1px] bg-[#ffb020]" />
              <span className="h-2.5 w-4 rounded-[1px] bg-[#ff4d3d]" />
              <span className="h-2.5 w-4 rounded-[1px] bg-[#3de89a]" />
            </div>
            <span className="font-mono text-[8px] font-bold text-[#bfb09b]">TRI-CORE LOCK</span>
          </div>
        </div>
      </div>

      {/* Bottom Avionics Telemetry Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#3d332a] pt-2 font-mono text-[9px] font-bold tracking-[0.1em]">
        <span className="text-[#bfb09b]">AMBER · VERMILION</span>
        <span className="rounded-[2px] bg-[#211d1a] px-1.5 py-0.5 text-[#ffb833]">#FFB020</span>
      </div>
    </div>
  );
}
