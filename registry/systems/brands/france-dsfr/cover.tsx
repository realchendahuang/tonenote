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
        backgroundColor: "#ffffff",
        color: "#161616",
        fontFamily: '"Public Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#000091]/18 ring-inset`}
    >
      {/* Signature France DSFR tricolor top discipline bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 grid h-2 grid-cols-3"
      >
        <span className="bg-[#000091]" />
        <span className="border-b border-[#dddddd] bg-[#ffffff]" />
        <span className="bg-[#e1000f]" />
      </div>

      {/* Top institutional catalog metadata */}
      <div className="flex items-center justify-between pt-1.5">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#666666]">
          {catalogNo}
        </span>
        <span className="bg-[#ececfe] px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.06em] text-[#000091]">
          SERVICE PUBLIC
        </span>
      </div>

      {/* Centerpiece: Sharp 0px typography + Two-Tone DSFR Civic Hall Pictogram + Callout */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="text-[25px] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#161616] sm:text-[28px]">
            Portail
            <br />
            <span className="text-[#000091]">Civique.</span>
          </div>

          {/* DSFR-style two-tone geometric Civic Hall pictogram SVG */}
          <svg viewBox="0 0 56 48" className="h-11 w-13 shrink-0" fill="none" aria-hidden="true">
            <rect x="6" y="42" width="44" height="3" fill="#000091" />
            <rect
              x="10"
              y="38"
              width="36"
              height="3"
              fill="#ececfe"
              stroke="#000091"
              strokeWidth="1.2"
            />
            <path
              d="M8 18L28 7L48 18H8Z"
              fill="#ececfe"
              stroke="#000091"
              strokeWidth="1.6"
              strokeLinejoin="miter"
            />
            <rect x="26" y="3" width="4" height="5" fill="#e1000f" />
            <line x1="15" y1="20" x2="15" y2="38" stroke="#000091" strokeWidth="2.4" />
            <line x1="23.5" y1="20" x2="23.5" y2="38" stroke="#000091" strokeWidth="2.4" />
            <line x1="32.5" y1="20" x2="32.5" y2="38" stroke="#000091" strokeWidth="2.4" />
            <line x1="41" y1="20" x2="41" y2="38" stroke="#000091" strokeWidth="2.4" />
            <rect x="25" y="29" width="6" height="9" fill="#e1000f" />
          </svg>
        </div>

        {/* Iconic 4px left-bordered Mise en avant Callout + 2px bottom-bordered input */}
        <div className="space-y-2 border-l-4 border-[#000091] bg-[#f6f6f6] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9.5px] font-bold tracking-[0.02em] text-[#161616]">
              Dossier · Mise en avant
            </span>
            <span className="h-1.5 w-6 bg-[#e1000f]" />
          </div>
          <div className="border-b-2 border-[#3a3a3a] bg-[#eeeeee] px-2 py-1 font-mono text-[9.5px] font-medium text-[#3a3a3a]">
            PCP-2026-4812
          </div>
        </div>

        {/* Segmented DSFR Stepper bar (Indicateur d'étapes) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[9px] font-semibold text-[#666666]">
            <span>ÉTAPE 2 / 4</span>
            <span className="bg-[#000091] px-2 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
              CONTINUER
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1" aria-hidden="true">
            <span className="h-1.5 bg-[#000091]" />
            <span className="h-1.5 bg-[#000091]" />
            <span className="h-1.5 bg-[#e5e5e5]" />
            <span className="h-1.5 bg-[#e5e5e5]" />
          </div>
        </div>
      </div>

      {/* Crisp Bleu France structural footer rule */}
      <div className="flex items-center justify-between border-t-2 border-[#000091] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#666666]">
        <span>DSFR · 0PX</span>
        <span className="text-[#000091]">#000091</span>
      </div>
    </div>
  );
}
