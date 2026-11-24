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
        backgroundColor: "#f4f4f4",
        color: "#161616",
      }}
      className={`${shellClass} ring-1 ring-[#c6c6c6] ring-inset`}
    >
      {/* Iconic IBM Carbon #161616 UI Shell Header (Strictly 0px Corners) */}
      <div className="-mx-5 -mt-5 flex items-center justify-between border-b border-[#393939] bg-[#161616] px-4 py-2 text-[#f4f4f4]">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold tracking-[0.04em]">
            CARBON <span className="font-normal text-[#c6c6c6]">Cloud Ops</span>
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[#a8a8a8]">{catalogNo}</span>
      </div>

      {/* Carbon 2x Grid: Sharp 0px Tiles + #0F62FE Primary Action + Compact DataTable */}
      <div className="my-auto space-y-2 py-1.5">
        {/* Sharp 0px Metric Row */}
        <div className="grid grid-cols-2 gap-[1px] bg-[#e0e0e0]">
          <div className="bg-[#ffffff] p-2">
            <div className="text-[8px] font-medium text-[#525252]">CLUSTER UPTIME</div>
            <div className="mt-0.5 font-mono text-[14px] font-semibold text-[#161616]">99.98%</div>
          </div>
          <div className="bg-[#ffffff] p-2">
            <div className="text-[8px] font-medium text-[#525252]">ACTIVE NODES</div>
            <div className="mt-0.5 font-mono text-[14px] font-semibold text-[#0f62fe]">48 / 48</div>
          </div>
        </div>

        {/* Sharp 0px Carbon DataTable */}
        <div className="border border-[#e0e0e0] bg-[#ffffff]">
          <div className="flex items-center justify-between bg-[#e0e0e0] px-2.5 py-1 font-mono text-[8px] font-semibold text-[#161616]">
            <span>REGION · WORKLOAD</span>
            <span>STATE</span>
          </div>
          <div className="divide-y divide-[#e0e0e0] text-[9px]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="font-mono text-[#161616]">us-south · k8s-core</span>
              <span className="bg-[#defbe6] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#0e6027]">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between bg-[#edf5ff] px-2.5 py-1.5">
              <span className="font-mono font-semibold text-[#161616]">eu-de · db-replica</span>
              <span className="bg-[#d0e2ff] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#0043ce]">
                Syncing
              </span>
            </div>
          </div>
        </div>

        {/* Iconic Sharp 0px #0F62FE Button Strip */}
        <div className="flex items-center gap-[1px]">
          <div className="flex-1 bg-[#0f62fe] px-2.5 py-1.5 text-[9px] font-medium text-[#ffffff]">
            Provision cluster →
          </div>
          <div className="bg-[#393939] px-2.5 py-1.5 text-[9px] font-medium text-[#ffffff]">
            Logs
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#c6c6c6] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#525252]">
        <span>CARBON V11 · 0PX</span>
        <span>#0F62FE</span>
      </div>
    </div>
  );
}
