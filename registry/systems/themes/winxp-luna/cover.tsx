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
        background:
          "linear-gradient(180deg, #2b7de9 0%, #5ca8f8 46%, #88c7fc 58%, #63b946 60%, #449e35 82%, #2f7d26 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#0046c7]/45 ring-inset`}
    >
      {/* Rolling Clean-Room Meadow Hill Silhouette */}
      <svg
        viewBox="0 0 320 140"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-7 left-0 h-32 w-full"
        preserveAspectRatio="none"
      >
        <path d="M0 78 Q92 26 196 56 T320 44 L320 140 L0 140 Z" fill="#58b941" />
        <path d="M0 98 Q128 54 246 84 T320 74 L320 140 L0 140 Z" fill="#3f9a31" />
        <ellipse cx="78" cy="24" rx="44" ry="12" fill="#ffffff" opacity="0.58" />
        <ellipse cx="238" cy="18" rx="52" ry="13" fill="#ffffff" opacity="0.46" />
      </svg>

      {/* Top Catalog Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span
          style={{ textShadow: "0 1px 2px rgba(0, 36, 102, 0.72)" }}
          className="font-semibold tracking-[0.14em] text-[#ffffff]"
        >
          {catalogNo}
        </span>
        <span
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, #e7e3d4 100%)",
            border: "1px solid #003c74",
            borderRadius: "3px",
          }}
          className="px-1.5 py-0.5 text-[9px] font-bold tracking-[0.08em] text-[#003c74]"
        >
          LUNA 2001
        </span>
      </div>

      {/* Center Glossy Cobalt XP Window */}
      <div className="relative z-10 my-auto py-1.5">
        <div
          style={{
            backgroundColor: "#ece9d8",
            border: "2px solid #0054e3",
            borderRadius: "8px 8px 3px 3px",
            boxShadow: "0 10px 24px rgba(0, 28, 88, 0.38)",
          }}
          className="overflow-hidden"
        >
          {/* Glossy Cobalt Titlebar */}
          <div
            style={{
              background:
                "linear-gradient(180deg, #0997ff 0%, #0053ee 14%, #0050ee 86%, #0066ff 100%)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.5)",
            }}
            className="flex items-center justify-between gap-2 px-2.5 py-1.5"
          >
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="grid h-3.5 w-3.5 shrink-0 grid-cols-2 gap-[1px]">
                <span className="rounded-[1px] bg-[#f25c3b]" />
                <span className="rounded-[1px] bg-[#6cc24a]" />
                <span className="rounded-[1px] bg-[#3aa7ff]" />
                <span className="rounded-[1px] bg-[#ffcb2b]" />
              </span>
              <span
                style={{ textShadow: "1px 1px 0 #002882" }}
                className="truncate text-[10px] font-bold tracking-[0.02em] text-[#ffffff]"
              >
                LunaDesk 2001 — Properties
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <span
                style={{
                  background: "linear-gradient(180deg, #6bb4ff 0%, #2468df 100%)",
                  border: "1px solid #ffffff",
                }}
                className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] text-[8px] font-bold text-[#ffffff]"
              >
                _
              </span>
              <span
                style={{
                  background: "linear-gradient(180deg, #f37b63 0%, #d63220 100%)",
                  border: "1px solid #ffffff",
                }}
                className="flex h-3.5 w-3.5 items-center justify-center rounded-[2px] text-[9px] leading-none font-bold text-[#ffffff]"
              >
                ×
              </span>
            </div>
          </div>

          {/* Warm Beige Dialog Body with Explorer Card & Segmented Progress */}
          <div className="grid grid-cols-12 gap-2 p-2.5 text-[#11141a]">
            <div
              style={{
                background: "linear-gradient(180deg, #7ba2e7 0%, #6375d6 100%)",
                borderRadius: "3px",
              }}
              className="col-span-5 p-1.5"
            >
              <div
                style={{
                  backgroundColor: "#d6dff7",
                  borderRadius: "3px",
                }}
                className="overflow-hidden border border-[#ffffff]/70"
              >
                <div
                  style={{
                    background: "linear-gradient(90deg, #ffffff 0%, #c6d3f7 100%)",
                  }}
                  className="px-1.5 py-0.5 text-[7.5px] font-bold text-[#173a82]"
                >
                  System Tasks
                </div>
                <div className="space-y-1 px-1.5 py-1 text-[7px] font-medium text-[#12449c]">
                  <div>▸ Luna Blue</div>
                  <div>▸ Zune Noir</div>
                </div>
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-between gap-2">
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #7f9db9",
                  borderRadius: "2px",
                }}
                className="p-1.5"
              >
                <div className="font-mono text-[8px] font-semibold text-[#0044c2]">
                  XP LUNA THEME
                </div>
                <div className="mt-1 flex items-center gap-[2px] border border-[#7f9db9] bg-[#ffffff] p-[2px]">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <span
                      key={idx}
                      style={{
                        background:
                          "linear-gradient(180deg, #7ef27a 0%, #34c23a 55%, #239d29 100%)",
                      }}
                      className="h-2 w-2 rounded-[1px]"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-1.5">
                <span
                  style={{
                    background: "linear-gradient(180deg, #ffffff 0%, #e5e2d7 100%)",
                    border: "1px solid #e59700",
                    boxShadow: "inset 0 0 0 1.5px #f6b647",
                    borderRadius: "3px",
                  }}
                  className="px-2 py-0.5 text-[8px] font-semibold text-[#11141a]"
                >
                  OK
                </span>
                <span
                  style={{
                    background: "linear-gradient(180deg, #ffffff 0%, #e5e2d7 100%)",
                    border: "1px solid #003c74",
                    borderRadius: "3px",
                  }}
                  className="px-2 py-0.5 text-[8px] font-medium text-[#2f3542]"
                >
                  Apply
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glossy Blue Taskbar with Grassy Green Start Pill */}
      <div
        style={{
          background: "linear-gradient(180deg, #3168d5 0%, #245edb 22%, #1941a5 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.35)",
        }}
        className="relative z-10 -mx-6 -mb-6 flex h-7 items-center justify-between overflow-hidden"
      >
        <div className="flex h-full items-center gap-2">
          <div
            style={{
              background:
                "linear-gradient(180deg, #62b859 0%, #3c9a3c 44%, #2f862f 90%, #246f24 100%)",
              borderRadius: "0 12px 12px 0",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.45), 1px 0 3px rgba(0, 0, 0, 0.28)",
            }}
            className="flex h-full items-center gap-1.5 pr-3.5 pl-3 text-[10px] font-bold italic text-[#ffffff]"
          >
            <span className="h-2 w-2 rounded-full bg-[#ffffff]/90" />
            <span>start</span>
          </div>
          <span className="rounded-[2px] bg-[#1c4ec4] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#dce8ff]">
            #0053EE
          </span>
        </div>

        <div
          style={{
            background: "linear-gradient(180deg, #1294ee 0%, #0f8dea 52%, #0c7ad2 100%)",
            borderLeft: "1px solid #095ba8",
          }}
          className="flex h-full items-center px-2.5 font-mono text-[9px] font-medium text-[#ffffff]"
        >
          10:25 AM
        </div>
      </div>
    </div>
  );
}
