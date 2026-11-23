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
        backgroundColor: "#f4f6f8",
        color: "#000716",
      }}
      className={`${shellClass} ring-1 ring-[#d5dbdb] ring-inset`}
    >
      {/* Persistent Slate-Blue Cloudscape TopNav Strip */}
      <div className="flex items-center justify-between rounded-[8px] bg-[#0f1b2a] px-2.5 py-1.5 font-mono text-[9.5px] tracking-[0.12em] text-[#f2f5f8]">
        <span>{catalogNo}</span>
        <span className="flex items-center gap-1.5 text-[8.5px] text-[#8ac4f8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#29ad32]" />
          us-east-1
        </span>
      </div>

      {/* Center Flashbar + Split-Panel Console Card */}
      <div className="my-auto space-y-2 py-1">
        {/* Alert Flashbar */}
        <div className="flex items-center justify-between rounded-[8px] border border-[#0972d3] bg-[#eaf3fc] px-2.5 py-1.5 text-[9px] font-semibold text-[#065fb0]">
          <span className="truncate">Flashbar · 24 nodes synced</span>
          <span className="shrink-0 font-mono text-[8px]">INFO</span>
        </div>

        {/* Visual Refresh 16px Split-Panel Container */}
        <div className="space-y-2 rounded-[14px] border border-[#d5dbdb] bg-[#ffffff] p-2.5 shadow-[0_2px_8px_rgba(0,7,22,0.06)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-[-0.01em] text-[#000716]">
              Compute Fleet
            </span>
            <span className="rounded-full bg-[#0972d3] px-2.5 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
              Launch
            </span>
          </div>

          {/* Dense Table Rows */}
          <div className="space-y-1 font-mono text-[8.5px]">
            <div className="flex items-center justify-between rounded-[6px] border border-[#0972d3] bg-[#eaf3fc] px-2 py-1 text-[#000716]">
              <span className="font-semibold">sg-09a4f2</span>
              <span className="font-sans text-[8.5px] font-semibold text-[#036b12]">● Running</span>
            </div>
            <div className="flex items-center justify-between rounded-[6px] bg-[#fafafa] px-2 py-1 text-[#414d5c]">
              <span>sg-07c2e1</span>
              <span className="font-sans text-[8.5px] font-semibold text-[#804d00]">● Scaling</span>
            </div>
          </div>

          {/* Mini Split-Panel Drawer Bar */}
          <div className="flex items-center justify-between border-t border-[#d5dbdb] pt-1.5 font-mono text-[8px] text-[#596573]">
            <span>SPLIT PANEL · 10.24.0.0/16</span>
            <span className="font-semibold text-[#065fb0]">c7g.2xl</span>
          </div>
        </div>
      </div>

      {/* Bottom Spec Bar */}
      <div className="flex items-center justify-between border-t border-[#d5dbdb] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#596573]">
        <span>CLOUD · SPLIT</span>
        <span>#0972D3</span>
      </div>
    </div>
  );
}
