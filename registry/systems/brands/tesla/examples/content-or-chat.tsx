import { Compass, Home, Mic, Navigation, Send, Sun, Zap } from "lucide-react";
import * as React from "react";
import {
  EnergyEcosystemFlowSvg,
  TeslaBadge,
  TeslaButton,
  TeslaCard,
  TeslaIcon,
  VoltaicMark,
} from "../primitives";

interface TripLeg {
  id: string;
  label: { zh: string; en: string };
  distanceKm: number;
  avgWhKm: number;
  ratedWhKm: number;
  arrivalSoc: number;
  points: number[];
  ratedPoints: number[];
  impacts: { label: { zh: string; en: string }; deltaPct: string }[];
  chargeStop: { zh: string; en: string };
}

const ROUTES: TripLeg[] = [
  {
    id: "sh-hz",
    label: { zh: "上海 → 杭州高速", en: "Shanghai → Hangzhou" },
    distanceKm: 184,
    avgWhKm: 146,
    ratedWhKm: 152,
    arrivalSoc: 52,
    points: [82, 77, 72, 68, 63, 57, 52],
    ratedPoints: [82, 76, 70, 65, 59, 54, 49],
    impacts: [
      { label: { zh: "行驶速度与风阻", en: "Driving & Aero" }, deltaPct: "+1.8%" },
      { label: { zh: "双区空调与热泵", en: "Climate & Heat Pump" }, deltaPct: "-0.9%" },
      { label: { zh: "动能回收增益", en: "Regenerative Gain" }, deltaPct: "+2.1%" },
    ],
    chargeStop: {
      zh: "无需中途补能 · 预计剩余 52%（较额定续航多 3%）",
      en: "No stop required · 52% on arrival (+3% vs rated)",
    },
  },
  {
    id: "sf-tahoe",
    label: { zh: "旧金山 → 太浩湖爬坡", en: "SF → Lake Tahoe Climb" },
    distanceKm: 318,
    avgWhKm: 189,
    ratedWhKm: 152,
    arrivalSoc: 28,
    points: [90, 82, 73, 61, 49, 37, 28],
    ratedPoints: [90, 84, 78, 71, 64, 57, 50],
    impacts: [
      { label: { zh: "海拔爬升 (+1,900 m)", en: "Elevation Gain (+1,900 m)" }, deltaPct: "-14.2%" },
      { label: { zh: "电池快充预热", en: "Pack Preconditioning" }, deltaPct: "-2.8%" },
      { label: { zh: "低温风阻修正", en: "Cold Ambient Drag" }, deltaPct: "-5.0%" },
    ],
    chargeStop: {
      zh: "建议在 Truckee V4 站快充 12 分钟（峰值 250 kW）",
      en: "12-min V4 stop at Truckee recommended (250 kW peak)",
    },
  },
];

interface CabinMsg {
  id: string;
  sender: "driver" | "vehicle";
  text: { zh: string; en: string };
  meta: string;
}

const INITIAL_MSGS: CabinMsg[] = [
  {
    id: "m-1",
    sender: "driver",
    text: {
      zh: "导航至前滩 V4 超充站并提前预热电池",
      en: "Route to Qiantan V4 and precondition battery",
    },
    meta: "08:14",
  },
  {
    id: "m-2",
    sender: "vehicle",
    text: {
      zh: "已锁定 4.2 km 路线，电池组已启动 38°C 最优快充预热（预计耗时 6 分钟）。",
      en: "Routed (4.2 km). Pack thermal preconditioning active for peak 250 kW+ intake.",
    },
    meta: "08:14 · HMI",
  },
];

const toPolyline = (pts: number[]) =>
  pts
    .map((soc, idx) => {
      const x = 14 + (idx * 272) / (pts.length - 1);
      const y = 104 - (soc / 100) * 88;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

export default function TeslaContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [energyTab, setEnergyTab] = React.useState<"trip" | "home">("trip");
  const [routeId, setRouteId] = React.useState(ROUTES[0].id);
  const [solarKw, setSolarKw] = React.useState(7.4);
  const [evChargeKw, setEvChargeKw] = React.useState(3.2);
  const [messages, setMessages] = React.useState<CabinMsg[]>(INITIAL_MSGS);
  const [input, setInput] = React.useState("");

  const activeRoute = ROUTES.find((r) => r.id === routeId) ?? ROUTES[0];

  const svgPoints = toPolyline(activeRoute.points);
  const ratedPolyline = toPolyline(activeRoute.ratedPoints);

  const sendCommand = (cmdZh: string, cmdEn: string, replyZh: string, replyEn: string) => {
    const now = "08:19";
    setMessages((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        sender: "driver",
        text: { zh: cmdZh, en: cmdEn },
        meta: now,
      },
      {
        id: `v-${Date.now() + 1}`,
        sender: "vehicle",
        text: { zh: replyZh, en: replyEn },
        meta: `${now} · HMI`,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim();
    if (!cleaned) return;
    sendCommand(
      cleaned,
      cleaned,
      `已执行座舱指令：「${cleaned}」，车辆状态已实时同步。`,
      `Executed cabin command: "${cleaned}". Telemetry updated.`
    );
    setInput("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Bar with Trip Energy / Home Solar+Powerwall Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <VoltaicMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="text-lg font-semibold tracking-[-0.02em] text-[var(--tsl-ink)]"
              >
                {isZh ? "能源应用与座舱语音交互" : "Energy App & Voice HMI"}
              </h1>
              <p className="text-xs text-[var(--tsl-ink-muted)]">
                {isZh
                  ? "行程电耗预测、家庭 Solar + Powerwall 能源流向与座舱指令流"
                  : "Trip consumption curves, Solar + Powerwall home flow & cabin voice commands"}
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--tsl-bg-subtle)",
              borderRadius: "var(--tsl-radius-sm)",
            }}
            className="inline-flex gap-1 p-1"
          >
            {(
              [
                { id: "trip", icon: Navigation, zh: "行程能耗", en: "Trip Energy" },
                { id: "home", icon: Home, zh: "家庭光储", en: "Home Energy" },
              ] as const
            ).map((t) => {
              const active = energyTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEnergyTab(t.id)}
                  style={{
                    backgroundColor: active ? "var(--tsl-electric)" : "transparent",
                    color: active ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-btn inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
                >
                  <TeslaIcon icon={t.icon} size="xs" />
                  <span>{isZh ? t.zh : t.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left 7-Col: Trip Energy Telemetry OR Home Solar + Powerwall Flow */}
          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            {energyTab === "trip" ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {ROUTES.map((r) => {
                      const active = r.id === routeId;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setRouteId(r.id)}
                          style={{
                            backgroundColor: active
                              ? "var(--tsl-solid-bg)"
                              : "var(--tsl-bg-subtle)",
                            color: active ? "var(--tsl-solid-fg)" : "var(--tsl-ink-secondary)",
                            borderRadius: "var(--tsl-radius-sm)",
                          }}
                          className="tsl-btn cursor-pointer px-2.5 py-1.5 text-xs font-semibold"
                        >
                          {r.label[locale]}
                        </button>
                      );
                    })}
                  </div>
                  <TeslaBadge tone="charge" dot>
                    {activeRoute.arrivalSoc}% {isZh ? "抵达电量" : "Arrival SOC"}
                  </TeslaBadge>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: isZh ? "行程总距" : "Distance", val: `${activeRoute.distanceKm} km` },
                    {
                      label: isZh ? "平均能耗" : "Avg Consumption",
                      val: `${activeRoute.avgWhKm} Wh/km`,
                    },
                    {
                      label: isZh ? "额定参考" : "Rated Baseline",
                      val: `${activeRoute.ratedWhKm} Wh/km`,
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        backgroundColor: "var(--tsl-bg-elevated)",
                        borderColor: "var(--tsl-border)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="border p-3"
                    >
                      <div className="text-[11px] text-[var(--tsl-ink-muted)]">{stat.label}</div>
                      <div className="tsl-tabular mt-1 font-mono text-base font-semibold text-[var(--tsl-ink)]">
                        {stat.val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Vector SOC Projection Curve (Projected vs Rated Baseline) */}
                <div
                  style={{
                    backgroundColor: "var(--tsl-bg-elevated)",
                    borderColor: "var(--tsl-border)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="border p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--tsl-ink-muted)]">
                    <span>
                      {isZh
                        ? "预计电量曲线 vs 额定基准 (%)"
                        : "Projected SOC vs Rated Baseline (%)"}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[10px]">
                      <span className="inline-flex items-center gap-1 text-[var(--tsl-electric)]">
                        <span className="h-0.5 w-3 bg-[var(--tsl-electric)]" />
                        {isZh ? "实际预测" : "Projected"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--tsl-ink-muted)]">
                        <span className="h-0.5 w-3 border-t border-dashed border-[var(--tsl-ink-muted)]" />
                        {isZh ? "额定基准" : "Rated"}
                      </span>
                    </div>
                  </div>
                  <svg viewBox="0 0 300 116" className="h-32 w-full" aria-hidden="true">
                    {[24, 52, 80, 104].map((y) => (
                      <line
                        key={y}
                        x1="12"
                        y1={y}
                        x2="288"
                        y2={y}
                        stroke="var(--tsl-border)"
                        strokeWidth="1"
                      />
                    ))}
                    <polyline
                      points={ratedPolyline}
                      fill="none"
                      stroke="var(--tsl-ink-muted)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <polyline
                      points={svgPoints}
                      fill="none"
                      stroke="var(--tsl-electric)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {activeRoute.points.map((soc, idx) => {
                      const x = 14 + (idx * 272) / (activeRoute.points.length - 1);
                      const y = 104 - (soc / 100) * 88;
                      return (
                        <circle
                          key={idx}
                          cx={x}
                          cy={y}
                          r="3.2"
                          fill="var(--tsl-bg-canvas)"
                          stroke="var(--tsl-charge)"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Consumption Impact Breakdown */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {activeRoute.impacts.map((imp) => (
                    <div
                      key={imp.label.en}
                      style={{
                        backgroundColor: "var(--tsl-bg-elevated)",
                        borderColor: "var(--tsl-border)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="flex items-center justify-between border px-3 py-2 text-xs sm:flex-col sm:items-start sm:gap-1"
                    >
                      <span className="text-[11px] text-[var(--tsl-ink-muted)]">
                        {imp.label[locale]}
                      </span>
                      <span
                        style={{
                          color: imp.deltaPct.startsWith("+")
                            ? "var(--tsl-charge-ink)"
                            : "var(--tsl-warning-ink)",
                        }}
                        className="tsl-tabular font-mono font-semibold"
                      >
                        {imp.deltaPct}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    backgroundColor: "var(--tsl-electric-soft)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-[var(--tsl-electric)]"
                >
                  <TeslaIcon icon={Zap} size="xs" />
                  <span>{activeRoute.chargeStop[locale]}</span>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <EnergyEcosystemFlowSvg
                  solarKw={solarKw}
                  homeKw={2.5}
                  powerwallSoc={88}
                  evChargingKw={evChargeKw}
                  locale={locale}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tsl-ink-secondary)]">
                        <TeslaIcon icon={Sun} size="xs" className="text-[var(--tsl-solar)]" />
                        <span>{isZh ? "屋顶光伏发电" : "Solar Generation"}</span>
                      </span>
                      <span className="tsl-tabular font-mono font-semibold text-[var(--tsl-ink)]">
                        {solarKw.toFixed(1)} kW
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={11}
                      step={0.2}
                      value={solarKw}
                      onChange={(e) => setSolarKw(Number(e.target.value))}
                      aria-label={isZh ? "调整光伏发电功率" : "Adjust solar output"}
                      style={{ accentColor: "var(--tsl-solar)" }}
                      className="w-full cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tsl-ink-secondary)]">
                        <TeslaIcon icon={Zap} size="xs" className="text-[var(--tsl-electric)]" />
                        <span>{isZh ? "壁挂家充功率" : "Wall Connector Draw"}</span>
                      </span>
                      <span className="tsl-tabular font-mono font-semibold text-[var(--tsl-ink)]">
                        {evChargeKw.toFixed(1)} kW
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={11.5}
                      step={0.5}
                      value={evChargeKw}
                      onChange={(e) => setEvChargeKw(Number(e.target.value))}
                      aria-label={isZh ? "调整家充功率" : "Adjust EV charging rate"}
                      style={{ accentColor: "var(--tsl-electric)" }}
                      className="w-full cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}
          </TeslaCard>

          {/* Right 5-Col: Minimalist Cabin Voice Command Feed */}
          <TeslaCard className="flex min-w-0 flex-col gap-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[var(--tsl-border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={Mic} size="sm" className="text-[var(--tsl-electric)]" />
                <span>{isZh ? "座舱语音与快速指令" : "Cabin Voice & Quick Commands"}</span>
              </span>
              <TeslaBadge tone="neutral">{isZh ? "离线就绪" : "Offline Ready"}</TeslaBadge>
            </div>

            <div className="space-y-2.5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  style={{
                    backgroundColor:
                      m.sender === "driver" ? "var(--tsl-electric-soft)" : "var(--tsl-bg-elevated)",
                    borderColor:
                      m.sender === "driver" ? "var(--tsl-electric-border)" : "var(--tsl-border)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-reveal space-y-1 border p-3 text-xs"
                >
                  <div className="flex items-center justify-between text-[10.5px] text-[var(--tsl-ink-muted)]">
                    <span className="font-semibold text-[var(--tsl-ink)]">
                      {m.sender === "driver"
                        ? isZh
                          ? "驾驶员"
                          : "Driver"
                        : isZh
                          ? "Voltaic 座舱"
                          : "Voltaic HMI"}
                    </span>
                    <span className="font-mono">{m.meta}</span>
                  </div>
                  <p className="leading-relaxed text-[var(--tsl-ink-secondary)]">
                    {m.text[locale]}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Action Chips */}
            <div className="flex flex-wrap gap-1.5">
              {[
                {
                  zh: "空调调至 21°C",
                  en: "Set climate 21°C",
                  rzh: "双区空调已设为 21.0°C AUTO。",
                  ren: "Dual-zone climate set to 21.0°C AUTO.",
                },
                {
                  zh: "开启露营模式",
                  en: "Enable Camp Mode",
                  rzh: "露营模式已启用，空调与 USB 供电保持常开。",
                  ren: "Camp Mode active. Airflow and USB power kept online.",
                },
                {
                  zh: "打开手套箱",
                  en: "Open Glovebox",
                  rzh: "已验证身份并弹开中控手套箱。",
                  ren: "Glovebox latch released.",
                },
              ].map((chip) => (
                <button
                  key={chip.en}
                  type="button"
                  onClick={() => sendCommand(chip.zh, chip.en, chip.rzh, chip.ren)}
                  style={{
                    backgroundColor: "var(--tsl-bg-subtle)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-btn inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[var(--tsl-ink-secondary)] hover:text-[var(--tsl-ink)]"
                >
                  <TeslaIcon icon={Compass} size="xs" />
                  <span>{isZh ? chip.zh : chip.en}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--tsl-border)] pt-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isZh ? "输入语音或座舱控制指令…" : "Type a voice or cockpit command…"}
                style={{
                  backgroundColor: "var(--tsl-bg-subtle)",
                  borderColor: "var(--tsl-border-strong)",
                  borderRadius: "var(--tsl-radius-sm)",
                  color: "var(--tsl-ink)",
                }}
                className="tsl-btn tsl-input-focus min-w-0 flex-1 border px-3 py-2 text-xs outline-none"
              />
              <TeslaButton type="submit" variant="electric" size="sm">
                <TeslaIcon icon={Send} size="xs" />
                <span>{isZh ? "执行" : "Run"}</span>
              </TeslaButton>
            </form>
          </TeslaCard>
        </div>
      </div>
    </div>
  );
}
