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
        background: "linear-gradient(180deg, #110524 0%, #2a0c4a 52%, #180731 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#ff71ce]/30 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#01cdfe]">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#ff71ce]">1984 · VHS</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-1">
        {/* Sliced synthwave sun + perspective neon horizon grid */}
        <svg viewBox="0 0 220 132" className="h-auto w-full max-w-[220px]" aria-hidden="true">
          <defs>
            <linearGradient id="tn-vap-sun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff380" />
              <stop offset="52%" stopColor="#ff71ce" />
              <stop offset="100%" stopColor="#b967ff" />
            </linearGradient>
          </defs>
          <circle cx="110" cy="54" r="40" fill="url(#tn-vap-sun)" />
          {/* Retro horizontal scan slices */}
          <rect x="66" y="56" width="88" height="3.5" fill="#230a3d" />
          <rect x="66" y="65" width="88" height="4.5" fill="#21093a" />
          <rect x="66" y="75" width="88" height="5.5" fill="#1e0835" />
          <rect x="66" y="86" width="88" height="7" fill="#180731" />
          {/* Horizon line & perspective wireframe grid */}
          <line x1="6" y1="90" x2="214" y2="90" stroke="#01cdfe" strokeWidth="1.5" />
          <line x1="6" y1="100" x2="214" y2="100" stroke="rgba(1,205,254,0.55)" strokeWidth="1" />
          <line x1="6" y1="112" x2="214" y2="112" stroke="rgba(255,113,206,0.55)" strokeWidth="1" />
          <line
            x1="6"
            y1="126"
            x2="214"
            y2="126"
            stroke="rgba(255,113,206,0.75)"
            strokeWidth="1.2"
          />
          {[-75, -45, -20, 0, 20, 45, 75].map((dx, i) => (
            <line
              key={i}
              x1={110 + dx * 0.45}
              y1="90"
              x2={110 + dx * 1.45}
              y2="130"
              stroke="rgba(1,205,254,0.5)"
              strokeWidth="1"
            />
          ))}
        </svg>
        <div className="mt-1 font-mono text-[10px] font-bold tracking-[0.26em] text-[#01cdfe]">
          OUTRUN · 80S
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#ff71ce]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#ff71ce]">
        <span>SYNTH · GRID</span>
        <span>#FF71CE</span>
      </div>
    </div>
  );
}
