export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const products = [
    { code: "TF", bg: "#7b42bc", fg: "#ffffff" },
    { code: "VT", bg: "#ffcf25", fg: "#1a1600" },
    { code: "CS", bg: "#e03875", fg: "#ffffff" },
    { code: "NM", bg: "#06d092", fg: "#042219" },
    { code: "PK", bg: "#02a8ef", fg: "#041926" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f7f8fa",
        color: "#11161f",
      }}
      className={`${shellClass} ring-1 ring-[#d7dce3] ring-inset`}
    >
      {/* Stark #000000 HCP Top Utility Bar */}
      <div className="-mx-5 -mt-5 mb-3 flex items-center justify-between border-b border-[#262932] bg-[#000000] px-4 py-2 text-[#ffffff]">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
            <polygon points="10,2 17,6 17,14 10,18 3,14 3,6" stroke="#ffffff" strokeWidth="1.6" />
            <polygon points="10,5.5 14,7.8 10,10.2 6,7.8" fill="#1060ff" />
          </svg>
          <span className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#ffffff]">
            HCP · acme / prod
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.12em] text-[#a8b0be]">{catalogNo}</span>
      </div>

      {/* 5 Official Product Color Tiles */}
      <div className="my-auto space-y-2.5">
        <div className="flex items-center justify-between gap-1.5">
          {products.map((p) => (
            <span
              key={p.code}
              style={{ backgroundColor: p.bg, color: p.fg }}
              className="flex h-6 flex-1 items-center justify-center rounded-[4px] font-mono text-[9px] font-bold tracking-[0.06em]"
            >
              {p.code}
            </span>
          ))}
        </div>

        {/* Crisp HCP Terraform Plan & Sentinel Card */}
        <div
          style={{
            boxShadow: "0 1px 2px rgba(17, 22, 31, 0.06), 0 6px 16px rgba(17, 22, 31, 0.07)",
          }}
          className="space-y-2 rounded-[6px] border border-[#d7dce3] bg-[#ffffff] p-2.5"
        >
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[2px] bg-[#7b42bc]" />
              <span className="font-mono text-[9px] font-semibold text-[#11161f]">
                prod-eu-core-vpc
              </span>
            </div>
            <span className="rounded-[4px] bg-[#e6f7f1] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#006b4d]">
              SENTINEL PASS
            </span>
          </div>

          <div className="space-y-1 rounded-[4px] border border-[#d7dce3] bg-[#f3f5f8] p-2 font-mono text-[8.5px] leading-tight">
            <div className="flex items-center justify-between text-[#006b4d]">
              <span className="truncate">+ aws_subnet.private[0]</span>
              <span className="shrink-0 font-semibold">ADD</span>
            </div>
            <div className="flex items-center justify-between text-[#7a5600]">
              <span className="truncate">~ vault_jwt_auth.oidc</span>
              <span className="shrink-0 font-semibold">MOD</span>
            </div>
            <div className="flex items-center justify-between text-[#a3161f]">
              <span className="truncate">- consul_intention.old</span>
              <span className="shrink-0 font-semibold">DEL</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="font-mono text-[8px] text-[#586173]">run-8f92c1a · +1 ~1 -1</span>
            <span className="rounded-[4px] bg-[#1060ff] px-2 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
              Confirm &amp; Apply
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Neutral Console Footer */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#d7dce3] pt-2 font-mono text-[9.5px] tracking-[0.12em] text-[#586173]">
        <span>HCP · HELIOS</span>
        <span className="font-semibold text-[#0a49c6]">#1060FF</span>
      </div>
    </div>
  );
}
