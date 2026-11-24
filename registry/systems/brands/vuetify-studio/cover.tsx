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
      {/* Top Catalog & Blueprint MD1/MD2/MD3 Strip */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#4b586b]">{catalogNo}</span>
        <div className="flex items-center gap-0.5 rounded-[4px] border border-[#b3d4f5] bg-[#eaf3fc] p-0.5 text-[8px] font-bold">
          <span className="px-1 text-[#4b586b]">MD1</span>
          <span className="rounded-[3px] bg-[#1867c0] px-1.5 py-0.5 text-[#ffffff]">MD2</span>
          <span className="px-1 text-[#1459a8]">MD3</span>
        </div>
      </div>

      {/* Authentic Vuetify 3 AppBar + NavigationDrawer + Elevation Cards + Snackbar */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#00695c] uppercase">
              VUE 3 · ROBOTO
            </div>
            <div className="text-[20px] leading-[1.08] font-bold tracking-[-0.025em] text-[#141a24]">
              Vuetify 3
            </div>
          </div>
          <span className="rounded-[4px] bg-[#00796b] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#ffffff]">
            TEAL
          </span>
        </div>

        {/* Nested <v-app> Frame */}
        <div className="overflow-hidden rounded-[6px] border border-[#d8e1ec] bg-[#ffffff] shadow-[0_4px_10px_-2px_rgba(20,26,36,0.14)]">
          {/* Signature Cobalt v-app-bar */}
          <div className="flex items-center justify-between bg-[#1867c0] px-2.5 py-1.5 text-[8px] font-bold text-[#ffffff]">
            <span>≡ v-app-bar</span>
            <span className="rounded-[3px] bg-[#1355a1] px-1.5 py-0.5 font-mono text-[7px]">
              EL-4
            </span>
          </div>

          <div className="grid grid-cols-12">
            {/* v-navigation-drawer rail */}
            <div className="col-span-4 space-y-1 border-r border-[#d8e1ec] bg-[#edf1f7] p-1.5 text-[7.5px] font-semibold">
              <div className="rounded-[3px] border-l-2 border-[#1867c0] bg-[#eaf3fc] px-1.5 py-0.5 text-[#1459a8]">
                DataTable
              </div>
              <div className="px-1.5 py-0.5 text-[#4b586b]">Drawer</div>
              <div className="px-1.5 py-0.5 text-[#4b586b]">Blueprints</div>
            </div>

            {/* Elevation Stack + Snackbar */}
            <div className="col-span-8 space-y-1.5 p-2">
              <div className="grid grid-cols-3 gap-1 text-center font-mono text-[7px] font-bold">
                <div className="rounded-[4px] border border-[#d8e1ec] bg-[#ffffff] py-1 text-[#4b586b] shadow-[0_1px_2px_rgba(20,26,36,0.08)]">
                  EL-1
                </div>
                <div className="rounded-[4px] border border-[#b3d4f5] bg-[#ffffff] py-1 text-[#1459a8] shadow-[0_3px_5px_rgba(20,26,36,0.14)]">
                  EL-4
                </div>
                <div className="rounded-[4px] bg-[#1867c0] py-1 text-[#ffffff] shadow-[0_5px_8px_rgba(24,103,192,0.3)]">
                  EL-8
                </div>
              </div>
              <div className="flex items-center justify-between rounded-[4px] bg-[#1e242e] px-2 py-1 text-[7.5px] font-medium text-[#f5f7fa]">
                <span>Blueprint synced</span>
                <span className="font-mono font-bold text-[#7cc8ff]">UNDO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cobalt Footer */}
      <div className="flex items-center justify-between border-t border-[#d8e1ec] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#4b586b]">
        <span>APP-BAR · BLUEPRINTS</span>
        <span className="font-bold text-[#1867c0]">#1867C0</span>
      </div>
    </div>
  );
}
