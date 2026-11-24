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
        backgroundColor: "#f3f3f3",
        color: "#181818",
      }}
      className={`${shellClass} ring-1 ring-[#181818]/10 ring-inset`}
    >
      {/* Top TDesign HeadMenu Strip */}
      <div className="flex items-center justify-between border-b border-[#e7e7e7] pb-2 font-mono text-[9.5px]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#0052d9] text-[8px] font-bold text-[#ffffff]">
            T
          </span>
          <span className="font-semibold tracking-[0.12em] text-[#595959]">{catalogNo}</span>
        </div>
        <span className="rounded-[3px] border border-[#b5c7ff] bg-[#f2f3ff] px-1.5 py-0.5 text-[8px] font-bold text-[#0047bd]">
          WEB · 小程序
        </span>
      </div>

      {/* Center Iconic TDesign Starter Solid #0052D9 Hero KPI + White Container */}
      <div className="my-auto space-y-2 py-1.5">
        <div className="grid grid-cols-12 gap-2">
          {/* Signature Solid TDesign Blue Stat Card */}
          <div className="col-span-7 flex flex-col justify-between rounded-[6px] bg-[#0052d9] p-2.5 text-[#ffffff]">
            <div className="text-[8px] font-medium opacity-85">跨端月活请求</div>
            <div className="mt-1 font-mono text-[15px] leading-none font-bold">284.6k</div>
            <div className="mt-2 flex items-end gap-1">
              {[38, 52, 46, 68, 84, 96].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.round(h / 5)}px` }}
                  className="w-2 rounded-[1px] bg-[#ffffff]/80"
                />
              ))}
            </div>
          </div>

          {/* Companion Mini-Program 9px Card */}
          <div className="col-span-5 flex flex-col justify-between rounded-[9px] border border-[#dcdcdc] bg-[#ffffff] p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7.5px] font-bold text-[#0052d9]">MINI</span>
              <span className="inline-flex h-3 items-center gap-0.5 rounded-full border border-[#dcdcdc] px-1">
                <span className="h-1 w-1 rounded-full bg-[#181818]" />
                <span className="h-1 w-1 rounded-full bg-[#181818]" />
              </span>
            </div>
            <div className="my-1">
              <div className="text-[8.5px] font-bold text-[#181818]">巡检签到</div>
              <div className="font-mono text-[8px] text-[#146b46]">64,120 / 日</div>
            </div>
            <div className="rounded-[3px] bg-[#0052d9] py-0.5 text-center text-[8px] font-semibold text-[#ffffff]">
              确认完工
            </div>
          </div>
        </div>

        {/* Clean White Release Status Bar */}
        <div className="flex items-center justify-between rounded-[6px] border border-[#e7e7e7] bg-[#ffffff] px-2.5 py-2 text-[9px]">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2ba471]" />
            <span className="font-semibold text-[#181818]">SVC-804 · v2.9.0</span>
          </div>
          <span className="rounded-[3px] bg-[#e3f9e9] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#146b46]">
            60% CANARY
          </span>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdcdc] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#595959]">
        <span>TDESIGN · 3/6/9PX</span>
        <span className="font-bold text-[#0052d9]">#0052D9</span>
      </div>
    </div>
  );
}
