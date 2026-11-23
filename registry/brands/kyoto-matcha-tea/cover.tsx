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
        backgroundColor: "#efead8",
        color: "#171a16",
        backgroundImage:
          "radial-gradient(ellipse 76% 54% at 84% 18%, rgba(47, 89, 44, 0.14) 0%, transparent 62%), radial-gradient(ellipse 68% 52% at 14% 88%, rgba(127, 78, 26, 0.1) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#cbc2a4] ring-inset`}
    >
      {/* Pure-SVG Asymmetric Shoji Grid + Top-Down Black-Raku Chawan Matcha Bowl */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Asymmetric Tatami & Shoji Grid Rules */}
        <line x1="0" y1="42" x2="240" y2="42" stroke="#cbc2a4" strokeWidth="1" />
        <line x1="0" y1="196" x2="240" y2="196" stroke="#3c5439" strokeWidth="2.5" />
        <line x1="174" y1="42" x2="174" y2="196" stroke="#cbc2a4" strokeWidth="1" />

        {/* Hand-Pinched Black Raku Chawan Bowl on Right */}
        <circle cx="176" cy="120" r="52" fill="#171a16" stroke="#586353" strokeWidth="1.8" />
        <circle cx="176" cy="120" r="44" fill="#20241e" />
        {/* Stone-Milled Uji Matcha Jade Pool & Whisk Swirls */}
        <circle cx="176" cy="120" r="36" fill="#2f592c" />
        <circle cx="176" cy="120" r="28" fill="#4d7c42" fillOpacity="0.55" />
        <path
          d="M156 120 A20 20 0 0 1 196 120"
          stroke="#8cd186"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M164 126 A14 14 0 0 0 188 114"
          stroke="#efead8"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Fine Microfoam Bubbles */}
        <circle cx="168" cy="112" r="2" fill="#8cd186" />
        <circle cx="185" cy="126" r="1.6" fill="#8cd186" />
        <circle cx="176" cy="106" r="1.4" fill="#efead8" fillOpacity="0.7" />
      </svg>

      {/* Top Uji Tea-Room Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#4c5448]">{catalogNo}</span>
        <span className="rounded-full border border-[#2f592c]/45 bg-[#f8f5ea] px-2 py-0.5 text-[8.5px] text-[#284d25]">
          78°C · UJI TENCHA
        </span>
      </div>

      {/* Centerpiece: Asymmetric Shoji Alcove Card with Vertical Tokonoma Scroll */}
      <div
        style={{
          backgroundColor: "#f8f5ea",
          borderColor: "#968d70",
          boxShadow: "0 16px 32px -18px rgba(23, 26, 22, 0.3)",
        }}
        className="relative z-10 my-auto flex max-w-[174px] overflow-hidden rounded-[8px] border border-b-[3px] border-b-[#3c5439]"
      >
        {/* Vertical Tokonoma Matcha Scroll */}
        <div
          style={{
            backgroundColor: "#2f592c",
            color: "#f8f5ea",
            writingMode: "vertical-rl",
          }}
          className="flex shrink-0 items-center justify-between px-2 py-2.5 text-[8.5px] font-semibold tracking-[0.16em]"
        >
          <span>和敬清寂</span>
          <span className="font-mono text-[7.5px] text-[#d4f2cf]">MTC-08</span>
        </div>

        {/* Shoji Tea-Room Typography */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-3 text-[#171a16]">
          <div className="font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#6e4214] uppercase">
            CHASHITSU · KYOTO
          </div>
          <div
            style={{ fontFamily: '"Shippori Mincho", Georgia, serif' }}
            className="mt-1 text-[19px] leading-[1.08] font-bold text-[#171a16]"
          >
            宇治翠
            <span className="mt-0.5 block text-[12.5px] font-semibold text-[#284d25]">
              Kyoto Matcha
            </span>
          </div>

          <div className="mt-2.5 border-t border-[#cbc2a4] pt-2">
            <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold text-[#4c5448]">
              <span>KOICHA</span>
              <span className="text-[#284d25]">RAKU</span>
            </div>
            <div className="mt-1 flex gap-1" aria-hidden="true">
              <span className="h-1.5 flex-1 rounded-full bg-[#2f592c]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#7f4e1a]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#171a16]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tatami Hem Swatch Footer */}
      <div className="relative z-10 flex items-center justify-between pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#4c5448]">TATAMI · RAKU · UJI</span>
        <span className="rounded bg-[#2f592c] px-1.5 py-0.5 text-[#f8f5ea]">#2F592C</span>
      </div>
    </div>
  );
}
