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
        backgroundImage:
          "radial-gradient(rgba(13, 13, 13, 0.03) 0.6px, transparent 0.6px), linear-gradient(180deg, #ffffff 0%, #fafbfc 100%)",
        backgroundSize: "14px 14px, 100% 100%",
        color: "#0d0d0d",
        fontFamily: '"STIX Two Text", "EB Garamond", Georgia, serif',
      }}
      className={`${shellClass} ring-1 ring-[#0d0d0d]/14 ring-inset`}
    >
      {/* Top Running Manuscript Folio */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#525660]">{catalogNo}</span>
        <span className="font-medium tracking-[0.12em] text-[#1a4b8c]">TEX · VOL. 42</span>
      </div>

      {/* Centered LaTeX Monograph Plate */}
      <div className="my-auto py-1">
        <div className="border-t-[1.5px] border-b-[1.5px] border-[#1a1c20] bg-[#fcfcfb] px-3 py-2.5">
          {/* Centered Title & Author Frontmatter */}
          <div className="text-center">
            <div className="font-mono text-[7.5px] tracking-[0.18em] uppercase text-[#525660]">
              Annals of Formal Computation
            </div>
            <div className="mt-0.5 text-[14px] leading-tight font-bold tracking-[-0.01em] text-[#0d0d0d]">
              Spectral Proof Convergence
            </div>
            <div className="mt-0.5 text-[8.5px] italic text-[#525660]">
              Q. Lin · Y. Su{" "}
              <span className="font-mono not-italic font-semibold text-[#1a4b8c]">[1]</span>
            </div>
          </div>

          {/* Numbered Theorem 1.1 Callout with Display Equation (1.1) */}
          <div className="mt-2.5 border border-[#d4d7de] border-l-[2.5px] border-l-[#1a4b8c] bg-[#f6f7f9] px-2.5 py-2">
            <div className="flex items-baseline justify-between gap-2 text-[9px] leading-snug">
              <div>
                <span className="font-bold text-[#1a4b8c]">Theorem 1.1.</span>{" "}
                <span className="italic text-[#2a2c32]">
                  For strict gap γ &gt; 0, certificate depth contracts{" "}
                  <span className="font-mono not-italic font-semibold text-[#1a4b8c]">[1]</span>:
                </span>
              </div>
            </div>

            {/* Display Integral & Summation Equation with Flush-Right Tag (1.1) */}
            <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[#e7e9ee] pt-1.5">
              <div className="flex flex-1 items-center justify-center gap-1 text-[11px] leading-none text-[#0d0d0d]">
                <span className="inline-flex flex-col items-center leading-none">
                  <span className="text-[6.5px]">∞</span>
                  <span className="text-[14px] leading-[0.85]">∫</span>
                  <span className="text-[6.5px]">0</span>
                </span>
                <span className="italic">
                  e<sup className="text-[7px] not-italic">−γt</sup>
                </span>
                <span className="inline-flex flex-col items-center leading-none">
                  <span className="text-[6px]">n</span>
                  <span className="text-[12px] leading-[0.88]">∑</span>
                  <span className="text-[6px]">k=1</span>
                </span>
                <span className="italic">
                  w<sub className="text-[7px] not-italic">k</sub> dt
                </span>
                <span>=</span>
                <span className="inline-flex flex-col items-center text-[8.5px] leading-[1.05]">
                  <span className="border-b border-[#0d0d0d] px-1">1</span>
                  <span className="px-1 italic">γ</span>
                </span>
              </div>
              <span className="font-mono text-[8.5px] text-[#525660]">(1.1)</span>
            </div>

            {/* Proof lead-in & Flush-Right Halmos QED Tombstone □ */}
            <div className="mt-1.5 flex items-center justify-between text-[8.5px] text-[#525660]">
              <span className="italic">Proof. By spectral decomposition.</span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 border-[1.25px] border-[#0d0d0d]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Colophon Rule */}
      <div className="flex items-center justify-between border-t border-[#d4d7de] pt-3 font-mono text-[10px] tracking-[0.12em]">
        <span className="text-[#525660]">LATEX · PAPER</span>
        <span className="font-semibold text-[#1a4b8c]">#1A4B8C</span>
      </div>
    </div>
  );
}
