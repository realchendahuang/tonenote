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
        <span className="bg-[#ececfe] px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.06em] text-[#000091]">
          RGAA · AA
        </span>
      </div>

      {/* Centerpiece: Sharp 0px institutional typography, 4px Callout & Stepper */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="text-[26px] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#161616] sm:text-[29px]">
            Service
            <br />
            <span className="text-[#000091]">public.</span>
          </div>
          {/* Clean-room minimal geometric tricolor emblem */}
          <div className="mb-1 flex h-2.5 w-10 border border-[#dddddd]" aria-hidden="true">
            <span className="h-full flex-1 bg-[#000091]" />
            <span className="h-full flex-1 bg-[#ffffff]" />
            <span className="h-full flex-1 bg-[#e1000f]" />
          </div>
        </div>

        {/* Iconic 4px left-bordered Mise en avant Callout + 2px bottom-bordered input */}
        <div className="space-y-2 border-l-4 border-[#000091] bg-[#f6f6f6] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold tracking-[0.02em] text-[#161616]">
              Portail Civique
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
            <span className="bg-[#000091] px-2 py-0.5 text-[9px] font-bold text-[#ffffff]">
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
