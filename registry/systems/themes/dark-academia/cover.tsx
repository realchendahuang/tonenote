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
        background: "linear-gradient(160deg, #211914 0%, #17110d 58%, #110c09 100%)",
        color: "#e8dec8",
      }}
      className={`${shellClass} ring-1 ring-[#c5a059]/30 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-[#c5a059]/85">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.16em]">EX LIBRIS</span>
      </div>

      <div className="my-auto py-1">
        <div className="border border-[#c5a059]/45 p-1.5">
          <div className="border border-[#c5a059]/22 bg-[#1c1510]/90 px-4 py-4">
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="text-[30px] leading-[1.0] font-normal tracking-[-0.01em] text-[#efe6d2] sm:text-[33px]"
            >
              Folio
              <br />
              <span className="text-[#c5a059] italic">Nocturne.</span>
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#c5a059]/25 pt-2.5">
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#b5a78e]">
                MDCCCXCII
              </span>
              {/* Wax-seal oxblood medallion */}
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#6e262e] ring-1 ring-[#c5a059]/60"
              >
                <span className="h-2 w-2 rounded-full border border-[#e8dec8]/65" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#c5a059]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#c5a059]/85">
        <span>FOLIO · BRASS</span>
        <span>#C5A059</span>
      </div>
    </div>
  );
}
