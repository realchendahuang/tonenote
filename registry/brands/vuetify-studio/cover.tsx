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
        backgroundColor: "#f5f7fa",
        color: "#141a24",
      }}
      className={`${shellClass} ring-1 ring-[#d8e1ec] ring-inset`}
    >
      {/* Top Catalog & Blueprint Tag */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#4b586b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#b3d4f5] bg-[#eaf3fc] px-2 py-0.5 text-[9px] font-bold text-[#1459a8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1867c0]" />
          <span>BLUEPRINT · V3</span>
        </span>
      </div>

      {/* Center AppBar + NavigationDrawer + Elevation Cards + Snackbar Micro-Preview */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#00695c] uppercase">
              VELODECK STUDIO · MIT
            </div>
            <div className="text-[19px] leading-[1.1] font-bold tracking-[-0.025em] text-[#141a24]">
              Vuetify Cobalt
            </div>
          </div>
          <span className="rounded-[4px] bg-[#1867c0] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#ffffff] shadow-[0_2px_4px_rgba(24,103,192,0.3)]">
            EL-4
          </span>
        </div>

        {/* Mini AppBar + Drawer + DataIterator Shell */}
        <div className="overflow-hidden rounded-[6px] border border-[#d8e1ec] bg-[#ffffff] shadow-[0_3px_6px_-1px_rgba(20,26,36,0.12)]">
          {/* AppBar */}
          <div className="flex items-center justify-between bg-[#1867c0] px-2.5 py-1 text-[8px] font-bold text-[#ffffff]">
            <span>≡ V-APP SHELL</span>
            <span className="font-mono">MD2 / CUSTOM</span>
          </div>
          {/* Drawer + Cards */}
          <div className="grid grid-cols-12">
            <div className="col-span-4 space-y-1 border-r border-[#d8e1ec] bg-[#edf1f7] p-1.5 text-[7.5px] font-semibold">
              <div className="rounded-[3px] bg-[#eaf3fc] px-1.5 py-0.5 text-[#1459a8]">
                Iterator
              </div>
              <div className="px-1.5 py-0.5 text-[#4b586b]">Blueprints</div>
              <div className="px-1.5 py-0.5 text-[#4b586b]">Snackbar</div>
            </div>
            <div className="col-span-8 space-y-1.5 p-2">
              <div className="grid grid-cols-2 gap-1.5 text-[7.5px]">
                <div className="rounded-[4px] border border-[#d8e1ec] bg-[#ffffff] p-1.5 shadow-[0_2px_3px_rgba(20,26,36,0.08)]">
                  <div className="font-bold text-[#141a24]">EL-2</div>
                  <div className="font-mono text-[#1459a8]">Cobalt</div>
                </div>
                <div className="rounded-[4px] border border-[#9ad8d0] bg-[#e6f5f3] p-1.5">
                  <div className="font-bold text-[#00695c]">TEAL</div>
                  <div className="font-mono text-[#00695c]">#00796B</div>
                </div>
              </div>
              {/* Inverted Snackbar Micro-Toast */}
              <div className="flex items-center justify-between rounded-[4px] bg-[#1e242e] px-2 py-1 text-[7.5px] font-medium text-[#f5f7fa]">
                <span>Preset synced</span>
                <span className="font-mono font-bold text-[#7cc8ff]">UNDO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Blueprint Cobalt Footer */}
      <div className="flex items-center justify-between border-t border-[#d8e1ec] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#4b586b]">
        <span>SHELL · EL-8 · TOAST</span>
        <span className="font-bold text-[#1867c0]">#1867C0</span>
      </div>
    </div>
  );
}
