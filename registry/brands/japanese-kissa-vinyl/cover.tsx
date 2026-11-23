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
        backgroundColor: "#1c1511",
        color: "#f6efe2",
        backgroundImage:
          "radial-gradient(ellipse 76% 54% at 82% 20%, rgba(245, 158, 66, 0.16) 0%, transparent 62%), radial-gradient(ellipse 68% 52% at 16% 88%, rgba(141, 180, 232, 0.12) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#4a392d] ring-inset`}
    >
      {/* Pure-SVG Spinning Vinyl LP Disc Peeking Behind Sleeve + Tonearm Silhouette */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Warm walnut tabletop hairline grain */}
        <line x1="0" y1="42" x2="240" y2="42" stroke="#33271f" strokeWidth="1" />
        <line x1="0" y1="196" x2="240" y2="196" stroke="#33271f" strokeWidth="1" />

        {/* Vinyl 12-inch LP Disc peeking right */}
        <circle cx="176" cy="120" r="64" fill="#120d0a" stroke="#4a392d" strokeWidth="1.2" />
        <circle cx="176" cy="120" r="54" stroke="#f6efe2" strokeOpacity="0.14" strokeWidth="0.9" />
        <circle cx="176" cy="120" r="44" stroke="#f6efe2" strokeOpacity="0.12" strokeWidth="0.9" />
        <circle cx="176" cy="120" r="34" stroke="#f6efe2" strokeOpacity="0.14" strokeWidth="0.9" />
        {/* Warm Vacuum-Tube Amber Center Record Label */}
        <circle cx="176" cy="120" r="20" fill="#f59e42" />
        <circle cx="176" cy="120" r="15" stroke="#1c1511" strokeWidth="0.8" strokeOpacity="0.45" />
        <circle cx="176" cy="120" r="3.2" fill="#1c1511" />

        {/* S-shaped Tonearm & Headshell Accent */}
        <path
          d="M214 52 C214 78, 206 94, 198 112"
          stroke="#c4b099"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="214" cy="52" r="5" fill="#33271f" stroke="#f59e42" strokeWidth="1.2" />
      </svg>

      {/* Top Showa Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#c4b099]">{catalogNo}</span>
        <span className="rounded-full border border-[#f59e42]/55 bg-[#261d17] px-2 py-0.5 text-[8.5px] text-[#f59e42]">
          33⅓ RPM · STEREO
        </span>
      </div>

      {/* Centerpiece: Cream Rag-Paper Vinyl Sleeve Wrapped by Deep Aizome Indigo Obi-Strip */}
      <div
        style={{
          backgroundColor: "#f6efe2",
          borderColor: "#9c8669",
          boxShadow: "0 16px 32px -16px rgba(10, 6, 4, 0.85)",
        }}
        className="relative z-10 my-auto flex max-w-[178px] overflow-hidden rounded-[8px] border"
      >
        {/* Vertical Aizome Indigo Obi-Strip (帯) */}
        <div
          style={{
            backgroundColor: "#203b66",
            color: "#f6efe2",
            writingMode: "vertical-rl",
          }}
          className="flex shrink-0 items-center justify-between px-2 py-2.5 text-[8.5px] font-semibold tracking-[0.16em]"
        >
          <span>昭和四九年 · 帯</span>
          <span className="font-mono text-[7.5px] text-[#f59e42]">KSA-74</span>
        </div>

        {/* Cream Liner-Note Jacket Typography */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-3 text-[#1c1511]">
          <div className="font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#853805] uppercase">
            KISSA HIBIKI · TOKYO
          </div>
          <div
            style={{ fontFamily: '"Shippori Mincho", Georgia, serif' }}
            className="mt-1 text-[20px] leading-[1.06] font-bold tracking-[-0.01em] text-[#1c1511]"
          >
            喫茶 響
            <span className="mt-0.5 block text-[13px] font-semibold text-[#203b66]">
              Jazz Kissa
            </span>
          </div>
          {/* Miniature Analog VU Scale Bar */}
          <div className="mt-2.5 border-t border-[#cfbfa6] pt-2">
            <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold text-[#58473a]">
              <span>-20</span>
              <span>-3</span>
              <span className="text-[#9a231b]">0 dB</span>
            </div>
            <div className="mt-1 flex gap-1" aria-hidden="true">
              <span className="h-1.5 flex-1 rounded-full bg-[#b34f0b]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#b34f0b]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#203b66]" />
              <span className="h-1.5 w-3 rounded-full bg-[#9a231b]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Listening-Room Swatch Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#4a392d] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#c4b099]">TUBE · OBI · VINYL</span>
        <span className="rounded bg-[#261d17] px-1.5 py-0.5 text-[#f59e42]">#F59E42</span>
      </div>
    </div>
  );
}
