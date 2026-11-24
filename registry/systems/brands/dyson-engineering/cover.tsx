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
        backgroundColor: "#18191b",
        color: "#f2f3f5",
      }}
      className={`${shellClass} ring-1 ring-[#32363e] ring-inset`}
    >
      {/* Top Precision Catalog & Lab Stamp */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#a4aab6]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#8a2c5b] bg-[#381628] px-2 py-0.5 text-[9px] font-semibold text-[#ff85bd]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6eb0]" />
          <span>AERO · CMF</span>
        </span>
      </div>

      {/* Center Cutaway Radial Cyclone + Telemetry Readout */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-medium tracking-[0.1em] text-[#f0aa7b] uppercase">
              AEROVORTEX LABS
            </div>
            <div className="text-[19px] leading-[1.1] font-bold tracking-[-0.03em] text-[#f2f3f5]">
              Precision Airflow
            </div>
          </div>
          <span className="rounded-[3px] border border-[#256873] bg-[#112e33] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#7ae6f3]">
            0.1µm
          </span>
        </div>

        {/* Mini Cutaway Chamber Schematic */}
        <div className="overflow-hidden rounded-[6px] border border-[#32363e] bg-[#202226] p-2">
          <svg viewBox="0 0 220 62" fill="none" className="h-auto w-full" aria-hidden="true">
            {/* Outer polycarbonate shell */}
            <rect
              x="2"
              y="5"
              width="216"
              height="52"
              rx="4"
              stroke="#464b56"
              strokeWidth="1"
              fill="#18191b"
            />
            {/* Stage 1 Intake */}
            <path
              d="M12 20H54M12 31H54M12 42H54"
              stroke="#4fd9ea"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            {/* Stage 2 Radial Cyclone Cones */}
            <polygon
              points="64,13 110,22 110,40 64,49"
              fill="#2a2d33"
              stroke="#ff6eb0"
              strokeWidth="1.3"
            />
            <circle cx="84" cy="31" r="9" stroke="#ff6eb0" strokeWidth="1.2" />
            <circle cx="84" cy="31" r="3.5" fill="#ff6eb0" />
            {/* Stage 3 Copper Motor Stator */}
            <rect
              x="120"
              y="15"
              width="36"
              height="32"
              rx="2"
              fill="#332014"
              stroke="#e3945e"
              strokeWidth="1.3"
            />
            <line x1="128" y1="15" x2="128" y2="47" stroke="#e3945e" strokeWidth="1" />
            <line x1="138" y1="15" x2="138" y2="47" stroke="#e3945e" strokeWidth="1" />
            <line x1="148" y1="15" x2="148" y2="47" stroke="#e3945e" strokeWidth="1" />
            {/* Stage 4 HEPA H13 Pleat Array */}
            <path
              d="M168 15L175 47L182 15L189 47L196 15L203 47"
              stroke="#4adea8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-[#cfd3da]">
            <span>CYCLONE · 14 CONES</span>
            <span className="font-semibold text-[#7aeac0]">99.97% HEPA</span>
          </div>
        </div>

        {/* Performance Telemetry Strip */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="rounded-[4px] border border-[#32363e] bg-[#202226] px-2 py-1">
            <div className="font-mono text-[7px] text-[#a4aab6]">MOTOR</div>
            <div className="font-mono text-[10px] font-bold text-[#f2f3f5]">125k RPM</div>
          </div>
          <div className="rounded-[4px] bg-[#ff6eb0] px-2 py-1">
            <div className="font-mono text-[7px] font-semibold text-[#180610]">SUCTION</div>
            <div className="font-mono text-[10px] font-bold text-[#180610]">280 AW</div>
          </div>
          <div className="rounded-[4px] bg-[#e3945e] px-2 py-1">
            <div className="font-mono text-[7px] font-semibold text-[#1a0e06]">NOISE</div>
            <div className="font-mono text-[10px] font-bold text-[#1a0e06]">61 dBA</div>
          </div>
        </div>
      </div>

      {/* Bottom Engineering Spec Bar */}
      <div className="flex items-center justify-between border-t border-[#32363e] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#a4aab6]">
        <span>NICKEL · CARBON</span>
        <span className="font-bold text-[#ff85bd]">#B0135B</span>
      </div>
    </div>
  );
}
