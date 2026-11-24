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
        backgroundColor: "#faf8f4",
        color: "#111111",
        fontFamily:
          '"DM Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d8d0c0] ring-inset`}
    >
      {/* Top Issue Colophon & Print Masthead */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold tracking-[0.11em] text-[#524d44]">
          <span>{catalogNo}</span>
          <span className="bg-[#c48a18] px-1.5 py-[1px] font-bold text-[#111111]">
            ISSUE 186 · TOKYO / ZÜRICH / LONDON
          </span>
        </div>

        <div className="border-t-2 border-[#111111] pt-1.5">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#d8d0c0] pb-1.5">
            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-[15.5px] leading-none font-bold tracking-[-0.015em] text-[#111111]"
            >
              MERIDIAN DISPATCH
            </div>
            <span className="font-mono text-[7.5px] font-semibold tracking-[0.08em] text-[#6b4700]">
              MIDORI HOUSE · 24/7
            </span>
          </div>
        </div>
      </div>

      {/* Center: Crisp Print-Dispatch Plate + Bespoke Bureau Meridians & Radio Waveform SVGs */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        <div className="col-span-7 flex flex-col justify-between border border-[#d8d0c0] bg-[#ffffff] p-2">
          <div>
            <div className="flex items-center justify-between gap-1 text-[7px] font-bold tracking-[0.09em] text-[#163454] uppercase">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 bg-[#d99b26]" />
                <span>BUREAU MERIDIANS</span>
              </span>
              <span className="font-mono text-[#524d44]">5 STUDIOS</span>
            </div>

            {/* Bespoke World Bureau Meridians Geometric SVG */}
            <svg viewBox="0 0 180 62" className="my-1.5 h-[50px] w-full" aria-hidden="true">
              {/* Latitude & Meridian Hairlines */}
              <rect
                x="0.5"
                y="0.5"
                width="179"
                height="61"
                fill="#faf8f4"
                stroke="#e4ddd0"
                strokeWidth="1"
              />
              <line x1="1" y1="21" x2="179" y2="21" stroke="#e4ddd0" strokeWidth="0.7" />
              <line x1="1" y1="41" x2="179" y2="41" stroke="#e4ddd0" strokeWidth="0.7" />
              <ellipse
                cx="90"
                cy="31"
                rx="76"
                ry="25"
                fill="none"
                stroke="#d8d0c0"
                strokeWidth="0.8"
              />
              <ellipse
                cx="90"
                cy="31"
                rx="44"
                ry="25"
                fill="none"
                stroke="#d8d0c0"
                strokeWidth="0.7"
              />
              <line x1="90" y1="6" x2="90" y2="56" stroke="#d8d0c0" strokeWidth="0.7" />
              {/* Broadcast Relay Arcs: London -> Zürich -> Milan -> Hong Kong -> Tokyo */}
              <path
                d="M 42 23 Q 56 14 68 26 Q 76 34 80 32 Q 112 16 134 39 Q 146 28 156 26"
                fill="none"
                stroke="#c48a18"
                strokeWidth="1.4"
                strokeDasharray="2.5 1.5"
              />
              {/* Bureau Nodes */}
              <circle cx="42" cy="23" r="3.4" fill="#b5261e" />
              <circle
                cx="42"
                cy="23"
                r="6"
                fill="none"
                stroke="#b5261e"
                strokeWidth="0.8"
                strokeOpacity="0.45"
              />
              <circle cx="68" cy="26" r="2.4" fill="#111111" />
              <circle cx="80" cy="33" r="2.2" fill="#1d4269" />
              <circle cx="134" cy="39" r="2.3" fill="#1d5c45" />
              <circle cx="156" cy="26" r="2.6" fill="#d99b26" />
              {/* Minimalist Bureau Codes */}
              <text
                x="42"
                y="14"
                textAnchor="middle"
                fill="#111111"
                fontSize="6.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                LDN
              </text>
              <text
                x="68"
                y="19"
                textAnchor="middle"
                fill="#524d44"
                fontSize="6"
                fontFamily="monospace"
              >
                ZRH
              </text>
              <text
                x="80"
                y="45"
                textAnchor="middle"
                fill="#524d44"
                fontSize="6"
                fontFamily="monospace"
              >
                MIL
              </text>
              <text
                x="134"
                y="51"
                textAnchor="middle"
                fill="#524d44"
                fontSize="6"
                fontFamily="monospace"
              >
                HKG
              </text>
              <text
                x="156"
                y="18"
                textAnchor="middle"
                fill="#6b4700"
                fontSize="6.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                TYO
              </text>
            </svg>

            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-[12px] leading-[1.15] font-bold tracking-[-0.015em] text-[#111111]"
            >
              Alpine rail corridors reshape European night trade
            </div>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-[#efe9dc] pt-1 font-mono text-[7px] text-[#524d44]">
            <span>P. 024 · FOLIO</span>
            <span className="font-bold text-[#154735]">AFFAIRS · DESIGN</span>
          </div>
        </div>

        {/* Right Column: Print Dispatch + Bespoke Radio 24 Waveform SVG */}
        <div className="col-span-5 flex flex-col justify-between gap-1.5">
          <div className="border border-[#d8d0c0] bg-[#efe9dc] p-2">
            <div className="text-[7px] font-bold tracking-[0.1em] text-[#154735] uppercase">
              TOKYO · DESIGN
            </div>
            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="mt-0.5 text-[10.5px] leading-[1.2] font-semibold text-[#111111]"
            >
              Timber civic halls built for a century
            </div>
          </div>

          <div className="border border-[#d8d0c0] bg-[#ffffff] p-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 bg-[#b5261e] px-1.5 py-[1px] text-[6.5px] font-bold tracking-[0.08em] text-[#ffffff] uppercase">
                <span className="inline-block h-1 w-1 rounded-full bg-[#ffffff]" />
                ON AIR
              </span>
              <span className="font-mono text-[7px] font-semibold text-[#524d44]">RADIO 24</span>
            </div>
            <div className="mt-1 text-[8.5px] font-bold text-[#111111]">The Globalist</div>
            {/* Bespoke Monocle 24 Geometric Radio Waveform SVG */}
            <svg viewBox="0 0 112 22" className="mt-1 h-[20px] w-full" aria-hidden="true">
              {[7, 13, 18, 10, 16, 20, 14, 9, 17, 12, 19, 15, 8, 14, 11, 6, 13, 9].map((h, i) => (
                <rect
                  key={i}
                  x={i * 6 + 2}
                  y={21 - h}
                  width="3.4"
                  height={h}
                  fill={i < 11 ? "#c48a18" : "#d8d0c0"}
                />
              ))}
              <line x1="0" y1="21.5" x2="112" y2="21.5" stroke="#111111" strokeWidth="0.8" />
            </svg>
            <div className="mt-0.5 flex items-center justify-between font-mono text-[6.5px] text-[#524d44]">
              <span>14:22</span>
              <span>LONDON LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Archival Colophon Strip */}
      <div className="border-t border-[#d8d0c0] pt-2">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.08em] text-[#524d44]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-[#111111]" />
            <span className="inline-block h-2 w-2 bg-[#d99b26]" />
            <span className="inline-block h-2 w-2 bg-[#b5261e]" />
            <span className="inline-block h-2 w-2 bg-[#1d5c45]" />
            <span className="ml-0.5 text-[#111111]">RADIO 24 · PRINT</span>
          </div>
          <span className="font-bold text-[#6b4700]">#D99B26</span>
        </div>
      </div>
    </div>
  );
}
