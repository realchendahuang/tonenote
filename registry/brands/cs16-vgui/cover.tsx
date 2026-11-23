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
        backgroundColor: "#2b3126",
        color: "#eef2e6",
        fontFamily: '"IBM Plex Sans", "Tahoma", sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#889180]/30 ring-inset`}
    >
      {/* Top Catalog & Tactical Build Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#c4b550]">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#c9d1be]">LAN-OPS 1.6 · VGUI</span>
      </div>

      {/* Iconic #4a5942 Olive-Khaki VGUI Server Browser Dialog with 1px Bevels */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#4a5942",
            borderTop: "1px solid #889180",
            borderLeft: "1px solid #889180",
            borderRight: "1px solid #21261c",
            borderBottom: "1px solid #21261c",
          }}
          className="p-2.5"
        >
          {/* Dialog Title Bar */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.06em] text-[#e5d877] uppercase">
              <span
                style={{
                  border: "1px solid #c4b550",
                  backgroundColor: "#2b3126",
                }}
                className="inline-block h-2.5 w-2.5"
              />
              <span>SERVERS</span>
            </div>
            <span
              style={{
                backgroundColor: "#3e4637",
                borderTop: "1px solid #889180",
                borderLeft: "1px solid #889180",
                borderRight: "1px solid #21261c",
                borderBottom: "1px solid #21261c",
              }}
              className="px-1.5 py-0 font-mono text-[9px] font-bold text-[#eef2e6]"
            >
              ×
            </span>
          </div>

          {/* VGUI Top Dialog Tabs */}
          <div className="flex items-end gap-1 text-[8.5px] font-bold">
            <span
              style={{
                backgroundColor: "#4a5942",
                color: "#e5d877",
                borderTop: "1px solid #889180",
                borderLeft: "1px solid #889180",
                borderRight: "1px solid #21261c",
              }}
              className="px-2 py-0.5"
            >
              Internet
            </span>
            <span
              style={{
                backgroundColor: "#3e4637",
                color: "#c9d1be",
                borderTop: "1px solid #889180",
                borderLeft: "1px solid #889180",
                borderRight: "1px solid #21261c",
                borderBottom: "1px solid #21261c",
              }}
              className="px-2 py-0.5"
            >
              LAN
            </span>
            <span
              style={{
                backgroundColor: "#3e4637",
                color: "#c9d1be",
                borderTop: "1px solid #889180",
                borderLeft: "1px solid #889180",
                borderRight: "1px solid #21261c",
                borderBottom: "1px solid #21261c",
              }}
              className="px-2 py-0.5"
            >
              Favorites
            </span>
          </div>

          {/* Sunken #2b3126 Server Ping List Well */}
          <div
            style={{
              backgroundColor: "#2b3126",
              borderTop: "1px solid #21261c",
              borderLeft: "1px solid #21261c",
              borderRight: "1px solid #889180",
              borderBottom: "1px solid #889180",
            }}
            className="font-mono text-[8.5px] tabular-nums"
          >
            <div
              style={{ backgroundColor: "#3e4637", borderBottom: "1px solid #21261c" }}
              className="grid grid-cols-12 px-2 py-1 text-[8px] font-bold text-[#e5d877]"
            >
              <span className="col-span-5">SERVER</span>
              <span className="col-span-4">MAP</span>
              <span className="col-span-3 text-right">PING</span>
            </div>
            {[
              { name: "LAN-01", map: "de_foundry", ping: "12ms", active: true, color: "#95e070" },
              { name: "CN-EAST", map: "cs_depot", ping: "24ms", active: false, color: "#95e070" },
              { name: "HK-TAC", map: "de_harbor", ping: "46ms", active: false, color: "#f2c15a" },
            ].map((row) => (
              <div
                key={row.name}
                style={{
                  backgroundColor: row.active ? "#4a5942" : "transparent",
                }}
                className="grid grid-cols-12 border-b border-[#21261c] px-2 py-1"
              >
                <span className="col-span-5 truncate font-semibold text-[#eef2e6]">{row.name}</span>
                <span className="col-span-4 truncate text-[#c9d1be]">{row.map}</span>
                <span style={{ color: row.color }} className="col-span-3 text-right font-bold">
                  {row.ping}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Raised Bevel Action Buttons */}
          <div className="mt-2 flex items-center justify-between gap-2 text-[8.5px] font-bold">
            <span className="font-mono text-[8px] text-[#c9d1be]">$16,000 · 100 FPS</span>
            <div className="flex items-center gap-1.5">
              <span
                style={{
                  backgroundColor: "#3e4637",
                  borderTop: "1px solid #889180",
                  borderLeft: "1px solid #889180",
                  borderRight: "1px solid #21261c",
                  borderBottom: "1px solid #21261c",
                }}
                className="px-2 py-0.5 text-[#eef2e6]"
              >
                Refresh
              </span>
              <span
                style={{
                  backgroundColor: "#4a5942",
                  borderTop: "1px solid #889180",
                  borderLeft: "1px solid #889180",
                  borderRight: "1px solid #21261c",
                  borderBottom: "1px solid #21261c",
                }}
                className="px-2 py-0.5 text-[#e5d877]"
              >
                Connect
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bevel Signature Metadata */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#5c6953] pt-2.5 font-mono text-[9.5px] tracking-[0.1em] text-[#c9d1be]">
        <span>1PX BEVEL · 0PX</span>
        <span className="text-[#c4b550]">#4A5942</span>
      </div>
    </div>
  );
}
