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
        backgroundColor: "#edf3f0",
        color: "#11211d",
        backgroundImage:
          "radial-gradient(ellipse 76% 48% at 20% 10%, rgba(255, 255, 255, 0.88) 0%, transparent 62%), radial-gradient(ellipse 68% 54% at 84% 84%, rgba(27, 77, 122, 0.12) 0%, transparent 64%), linear-gradient(155deg, #f4f9f7 0%, #edf3f0 56%, #dfe9e4 100%)",
      }}
      className={`${shellClass} ring-1 ring-[#bcd0c7] ring-inset`}
    >
      {/* Pure-SVG Celadon Craquelure Network & Kiln-Cobalt Medallion */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Delicate Porcelain Ice-Crackle Hairlines */}
        <path
          d="M-8 46 L38 62 L74 36 L118 54 L154 24 L208 42 L248 28"
          stroke="#38564e"
          strokeWidth="0.75"
          strokeOpacity="0.22"
        />
        <path
          d="M38 62 L52 108 L18 148 L48 192 L24 246"
          stroke="#38564e"
          strokeWidth="0.7"
          strokeOpacity="0.2"
        />
        <path
          d="M118 54 L104 94 L144 128 L124 176 L168 214 L156 248"
          stroke="#8a662a"
          strokeWidth="0.7"
          strokeOpacity="0.24"
        />
        <path
          d="M52 108 L104 94 M144 128 L196 146 L246 124 M124 176 L72 198 L48 192"
          stroke="#38564e"
          strokeWidth="0.65"
          strokeOpacity="0.18"
        />
        <path
          d="M154 24 L172 68 L216 90 L246 76"
          stroke="#8a662a"
          strokeWidth="0.65"
          strokeOpacity="0.2"
        />

        {/* Kiln Cobalt & Celadon Porcelain Medallion (Upper Right) */}
        <circle
          cx="182"
          cy="76"
          r="46"
          fill="#f9fcfb"
          fillOpacity="0.72"
          stroke="#bcd0c7"
          strokeWidth="1"
        />
        <circle cx="182" cy="76" r="38" stroke="#1b4d7a" strokeWidth="1.2" strokeOpacity="0.72" />
        <circle
          cx="182"
          cy="76"
          r="32"
          stroke="#175b4b"
          strokeWidth="0.85"
          strokeDasharray="3 3"
          strokeOpacity="0.65"
        />
        <circle cx="182" cy="76" r="21" fill="#e6f0eb" stroke="#1b4d7a" strokeWidth="1.35" />
        {/* Incised Song Lotus-Petal Geometry inside Medallion */}
        <path
          d="M182 58 C186 66, 186 70, 182 76 C178 70, 178 66, 182 58 Z"
          fill="#1b4d7a"
          fillOpacity="0.86"
        />
        <path
          d="M182 94 C186 86, 186 82, 182 76 C178 82, 178 86, 182 94 Z"
          fill="#1b4d7a"
          fillOpacity="0.86"
        />
        <path
          d="M164 76 C172 72, 176 72, 182 76 C176 80, 172 80, 164 76 Z"
          fill="#175b4b"
          fillOpacity="0.82"
        />
        <path
          d="M200 76 C192 72, 188 72, 182 76 C188 80, 192 80, 200 76 Z"
          fill="#175b4b"
          fillOpacity="0.82"
        />
        <circle cx="182" cy="76" r="3.2" fill="#f9fcfb" stroke="#1b4d7a" strokeWidth="1.2" />
        {/* Specular Ceramic Glaze Rim Reflection Arc */}
        <path
          d="M150 56 A38 38 0 0 1 196 41"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Top Museum Vitrine Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#3b554e]">{catalogNo}</span>
        <span className="rounded-full border border-[#1b4d7a]/35 bg-[#f9fcfb] px-2 py-0.5 text-[8.5px] text-[#154168]">
          1,285 °C · RU-YAO
        </span>
      </div>

      {/* Centerpiece: Vitrified Kaolin Porcelain Vitrine Placard */}
      <div
        style={{
          backgroundColor: "#f9fcfb",
          borderColor: "#bcd0c7",
          borderTopColor: "rgba(255, 255, 255, 0.96)",
          borderLeftColor: "rgba(255, 255, 255, 0.96)",
          boxShadow:
            "0 16px 34px -18px rgba(17, 33, 29, 0.24), inset 1px 1px 0 rgba(255, 255, 255, 0.96)",
        }}
        className="relative z-10 my-auto max-w-[82%] rounded-[15px] border p-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.13em] text-[#124d3f] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#175b4b]" />
            RU-YAO VITRINE
          </span>
          <span className="rounded border border-[#942024]/45 bg-[#f9fcfb] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#881b1f]">
            景窑
          </span>
        </div>

        <div
          style={{ fontFamily: '"Cormorant Garamond", "Noto Serif SC", Georgia, serif' }}
          className="mt-1.5 text-[21px] leading-[1.06] font-bold tracking-[-0.01em] text-[#11211d] sm:text-[23px]"
        >
          Porcelain
          <br />
          <span className="text-[#154168]">Celadon Glaze</span>
        </div>

        <div className="mt-1 font-sans text-[10px] font-medium text-[#293f39]">
          Craquelure · Kiln Cobalt · Vitrine
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-[#d8e5df] pt-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#edf3f0] ring-1 ring-[#6f8e81]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1b4d7a]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#175b4b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#744508]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#3b554e]">nD 1.53</span>
        </div>
      </div>

      {/* Bottom Ceramic Glaze Spec Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#bcd0c7] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#3b554e]">GLAZE · CRAQUELURE</span>
        <span className="rounded bg-[#1b4d7a] px-1.5 py-0.5 text-[#f7fbf9]">#1B4D7A</span>
      </div>
    </div>
  );
}
