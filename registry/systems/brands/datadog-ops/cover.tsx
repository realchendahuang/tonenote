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
        backgroundColor: "#f5f6fa",
        color: "#14161f",
        fontFamily:
          '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d8dde8] ring-inset`}
    >
      {/* Top Observability Violet Telemetry Header */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.11em] text-[#52586b]">
          <span>{catalogNo}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e2e6f0] px-1.5 py-0.5 text-[7.5px] font-bold text-[#4d1e88]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#117a4d]" />
            LIVE APM
          </span>
        </div>

        <div className="flex items-center justify-between rounded-[4px] border border-[#d8dde8] bg-[#ffffff] px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#632ca6] font-mono text-[8px] font-bold text-[#ffffff]">
              HT
            </span>
            <span
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="text-[11px] font-bold tracking-[-0.02em] text-[#14161f]"
            >
              HoundTrace APM
            </span>
          </div>
          <span className="rounded-[3px] bg-[#632ca6] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffffff]">
            p99 142ms
          </span>
        </div>
      </div>

      {/* Center: Distributed Trace Flamegraph + SLO Error-Budget Burn Gauge */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* 4-Lane Distributed Trace Flamegraph */}
        <div className="col-span-7 flex flex-col justify-between rounded-[4px] border border-[#d8dde8] bg-[#ffffff] p-2">
          <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold text-[#52586b]">
            <span>TRACE FLAMEGRAPH</span>
            <span className="text-[#4d1e88]">142.8ms</span>
          </div>

          <div className="my-1.5 space-y-1 font-mono text-[7px] font-semibold">
            <div className="w-full rounded-[2px] bg-[#632ca6] px-1.5 py-[2.5px] text-[#ffffff]">
              POST /v2/checkout
            </div>
            <div className="ml-[8%] w-[82%] rounded-[2px] bg-[#1d5fa8] px-1.5 py-[2.5px] text-[#ffffff]">
              redis.lock · 18ms
            </div>
            <div className="ml-[24%] w-[68%] rounded-[2px] bg-[#0f766e] px-1.5 py-[2.5px] text-[#ffffff]">
              pg.orders_insert · 74ms
            </div>
            <div className="ml-[58%] w-[38%] rounded-[2px] bg-[#9a5400] px-1.5 py-[2.5px] text-[#ffffff]">
              worker.emit · 29ms
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#edf0f7] pt-1 font-mono text-[7px] text-[#52586b]">
            <span>0ms</span>
            <span>70ms</span>
            <span>142ms</span>
          </div>
        </div>

        {/* SLO Error-Budget Burn Gauge (Dark On-Call Preview Plate) */}
        <div className="col-span-5 flex flex-col justify-between rounded-[4px] border border-[#2a3042] bg-[#0e1017] p-2 text-[#f2f4fa]">
          <div className="flex items-center justify-between font-mono text-[7px] font-semibold text-[#a4adc4]">
            <span>SLO BURN</span>
            <span className="text-[#4cd495]">OK</span>
          </div>

          <svg viewBox="0 0 100 58" className="my-0.5 h-[44px] w-full" aria-hidden="true">
            <path
              d="M 12 50 A 38 38 0 0 1 88 50"
              fill="none"
              stroke="#1f2433"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M 12 50 A 38 38 0 0 1 78 24"
              fill="none"
              stroke="#b388ff"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="78" cy="24" r="3.5" fill="#4cd495" />
          </svg>

          <div className="text-center">
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="font-mono text-[11px] leading-none font-bold text-[#f2f4fa]"
            >
              99.96%
            </div>
            <div className="mt-0.5 font-mono text-[7px] font-semibold text-[#ceb0ff]">
              0.4x BURN · 30D
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Palette Strip */}
      <div className="border-t border-[#d8dde8] pt-2">
        <div className="flex items-center justify-between font-mono text-[8.5px] font-semibold tracking-[0.06em] text-[#52586b]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#632ca6]" />
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#0f766e]" />
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#1d5fa8]" />
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#9a5400]" />
            <span className="ml-0.5 text-[#14161f]">APM · SLO</span>
          </div>
          <span className="font-bold text-[#4d1e88]">#632CA6</span>
        </div>
      </div>
    </div>
  );
}
