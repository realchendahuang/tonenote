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
        backgroundColor: "#f7f8fa",
        color: "#11161f",
      }}
      className={`${shellClass} ring-1 ring-[#d7dce3] ring-inset`}
    >
      {/* Top Catalog & Multi-Product Accent Dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#586173]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#7b42bc]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#c47f00]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#ca2171]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#0b7a55]" />
        </div>
      </div>

      {/* Center Restrained Neutral Console & Plan Diff Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[24px] leading-[1.06] font-semibold tracking-[-0.03em] text-[#11161f] sm:text-[26px]">
          Policy &amp;
          <br />
          <span className="text-[#0c56e9]">infra plan.</span>
        </div>

        {/* Clean Neutral IaC Run Card */}
        <div
          style={{
            boxShadow: "0 1px 2px rgba(17, 22, 31, 0.06), 0 6px 16px rgba(17, 22, 31, 0.07)",
          }}
          className="space-y-2 rounded-[6px] border border-[#d7dce3] bg-[#ffffff] p-2.5"
        >
          {/* Multi-product badge row */}
          <div className="flex flex-wrap items-center justify-between gap-1">
            <div className="flex items-center gap-1">
              <span className="rounded-[4px] bg-[#f3ecfa] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#5c2b96]">
                IaC
              </span>
              <span className="rounded-[4px] bg-[#fef4de] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#784900]">
                KEY
              </span>
              <span className="rounded-[4px] bg-[#fcebf3] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#9c1454]">
                MESH
              </span>
            </div>
            <span className="rounded-[4px] bg-[#e7f7ef] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#07623b]">
              PASS 12/12
            </span>
          </div>

          {/* Crisp +/-/~ HCL Diff Well */}
          <div className="space-y-1 rounded-[4px] border border-[#d7dce3] bg-[#f3f5f8] p-2 font-mono text-[8.5px] leading-tight">
            <div className="flex items-center justify-between text-[#07623b]">
              <span className="truncate">+ module.vpc.subnet[0]</span>
              <span className="shrink-0 font-semibold">ADD</span>
            </div>
            <div className="flex items-center justify-between text-[#824500]">
              <span className="truncate">~ iam.oidc_trust.prod</span>
              <span className="shrink-0 font-semibold">MOD</span>
            </div>
            <div className="flex items-center justify-between text-[#a3161f]">
              <span className="truncate">- legacy.ingress_rule</span>
              <span className="shrink-0 font-semibold">DEL</span>
            </div>
          </div>

          {/* Action Cobalt CTA & Policy Status */}
          <div className="flex items-center justify-between pt-0.5">
            <span className="font-mono text-[8px] text-[#586173]">run-8f92c1a</span>
            <span className="rounded-[4px] bg-[#0c56e9] px-2 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
              Confirm Apply
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Neutral Console Footer */}
      <div className="flex items-center justify-between border-t border-[#d7dce3] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#586173]">
        <span>IAC · POLICY</span>
        <span className="text-[#0c56e9]">#0C56E9</span>
      </div>
    </div>
  );
}
