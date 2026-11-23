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
        backgroundColor: "#0e1217",
        color: "#f5f7fa",
        backgroundImage:
          "radial-gradient(ellipse 75% 48% at 22% 16%, rgba(176, 198, 224, 0.24) 0%, transparent 62%), radial-gradient(ellipse 64% 48% at 84% 78%, rgba(140, 196, 255, 0.16) 0%, transparent 58%), linear-gradient(155deg, #151c25 0%, #0e1217 56%, #090c10 100%)",
      }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      {/* Top Spatial Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#aeb9c9]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.14em] text-[#d0d8e2]">BLUR · 24PX</span>
      </div>

      {/* Centerpiece: Layered Frosted Spatial Window + Specular 1px Top-Left Rim + Floating Bottom Pill Ornament */}
      <div className="relative z-10 my-auto flex flex-col items-center py-1">
        {/* Background Ambient Optical Horizon Depth Orb */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle, rgba(215, 228, 245, 0.28) 0%, rgba(140, 196, 255, 0.08) 54%, transparent 72%)",
          }}
          className="pointer-events-none absolute -top-2 h-28 w-44 rounded-full blur-xl"
        />

        {/* Z1 Primary Frosted Glass Window */}
        <div
          style={{
            backgroundColor: "rgba(38, 46, 58, 0.68)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            borderTopColor: "rgba(255, 255, 255, 0.54)",
            borderLeftColor: "rgba(255, 255, 255, 0.44)",
            borderRadius: "22px",
            boxShadow:
              "0 24px 42px -16px rgba(0, 0, 0, 0.72), inset 1px 1px 0 rgba(255, 255, 255, 0.36)",
            backdropFilter: "blur(24px) saturate(135%)",
            WebkitBackdropFilter: "blur(24px) saturate(135%)",
          }}
          className="relative w-full max-w-[238px] overflow-hidden p-3.5"
        >
          {/* Serene Top Gaze Specular Sheen */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 80% 48% at 24% 0%, rgba(255, 255, 255, 0.14), transparent 70%)",
            }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="relative flex items-center justify-between">
            <span className="rounded-full border border-white/22 bg-[#161c24]/80 px-2 py-0.5 font-mono text-[8.5px] tracking-[0.1em] text-[#e6edf5]">
              Z1 · SPACE
            </span>
            <span className="h-2 w-2 rounded-full bg-[#5ee2b4] shadow-[0_0_8px_rgba(94,226,180,0.75)]" />
          </div>

          <div
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="relative mt-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#f5f7fa]"
          >
            Spatial Vision
          </div>
          <div className="relative mt-0.5 text-[10px] text-[#c5d0df]">
            1px Specular Rim · Gaze Glow
          </div>

          {/* Z2 Nested Optical Platter */}
          <div
            style={{
              backgroundColor: "rgba(50, 60, 74, 0.62)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderTopColor: "rgba(255, 255, 255, 0.38)",
              borderRadius: "14px",
            }}
            className="relative mt-3 flex items-center justify-between px-3 py-2"
          >
            <div>
              <div className="font-mono text-[8.5px] tracking-[0.08em] text-[#c5d0df]">
                DEPTH PLANE
              </div>
              <div className="font-mono text-[11px] font-semibold text-[#f5f7fa]">1.85 m</div>
            </div>
            <div className="rounded-full bg-[#f0f4f8] px-2.5 py-1 text-[9.5px] font-semibold text-[#0e1217]">
              Focus
            </div>
          </div>
        </div>

        {/* Z3 Detached Floating Bottom Pill Ornament Bar */}
        <div
          style={{
            backgroundColor: "rgba(46, 56, 70, 0.84)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderTopColor: "rgba(255, 255, 255, 0.48)",
            boxShadow:
              "0 14px 28px -8px rgba(0, 0, 0, 0.72), inset 1px 1px 0 rgba(255, 255, 255, 0.36)",
          }}
          className="mt-2.5 flex items-center gap-1.5 rounded-full px-2.5 py-1.5"
        >
          <span className="h-4 rounded-full bg-[#f0f4f8] px-2 font-mono text-[8.5px] leading-4 font-semibold text-[#0e1217]">
            Home
          </span>
          <span className="h-4 rounded-full px-1.5 font-mono text-[8.5px] leading-4 text-[#d0d8e2]">
            Depth
          </span>
          <span className="h-4 rounded-full px-1.5 font-mono text-[8.5px] leading-4 text-[#aeb9c9]">
            Optics
          </span>
        </div>

        {/* Detached Spatial Window Grabber Handle */}
        <div className="mt-2 flex items-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-white/38" />
          <span className="h-1 w-14 rounded-full bg-white/46" />
        </div>
      </div>

      {/* Bottom Spatial Optical Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#aeb9c9]">
        <span>FROST · ORNAMENT</span>
        <span className="font-semibold text-[#9eceff]">#8CC4FF</span>
      </div>
    </div>
  );
}
