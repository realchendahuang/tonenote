import {
  BatteryCharging,
  Compass,
  MapPin,
  Mic,
  Navigation,
  Send,
  Thermometer,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AudAlert,
  AudBadge,
  AudButton,
  AudIcon,
  AudInput,
  AudModeTabs,
  AudRule,
  AudSectionHeader,
  AudSwitch,
  AudTelemetryRing,
  VorsprungMark,
} from "../primitives";

type CorridorKey = "alpine" | "autobahn" | "north";

interface CorridorData {
  id: CorridorKey;
  title: { zh: string; en: string };
  distanceKm: number;
  eta: string;
  arrivalSoc: number;
  regenGainKm: number;
  elevDeltaM: string;
  stops: Array<{
    hub: string;
    kmMark: string;
    powerKw: number;
    dwellMin: number;
    targetSoc: string;
  }>;
}

const CORRIDORS: Record<CorridorKey, CorridorData> = {
  alpine: {
    id: "alpine",
    title: { zh: "英戈尔施塔特 → 因斯布鲁克山脊", en: "Ingolstadt → Innsbruck Alpine Pass" },
    distanceKm: 248,
    eta: "02h 34m",
    arrivalSoc: 38,
    regenGainKm: 42,
    elevDeltaM: "+1,140 m / -860 m",
    stops: [
      {
        hub: "Munich South Ion-Hub",
        kmMark: "84 km",
        powerKw: 270,
        dwellMin: 12,
        targetSoc: "82%",
      },
      { hub: "Garmisch 800V Deck", kmMark: "176 km", powerKw: 240, dwellMin: 8, targetSoc: "74%" },
    ],
  },
  autobahn: {
    id: "autobahn",
    title: { zh: "英戈尔施塔特 → 苏黎世高速走廊", en: "Ingolstadt → Zurich Autobahn" },
    distanceKm: 364,
    eta: "03h 18m",
    arrivalSoc: 29,
    regenGainKm: 19,
    elevDeltaM: "+420 m / -290 m",
    stops: [
      {
        hub: "Ulm West 800V Plaza",
        kmMark: "142 km",
        powerKw: 270,
        dwellMin: 16,
        targetSoc: "80%",
      },
      {
        hub: "Bregenz Lake Super-Bay",
        kmMark: "256 km",
        powerKw: 260,
        dwellMin: 10,
        targetSoc: "68%",
      },
    ],
  },
  north: {
    id: "north",
    title: { zh: "法兰克福 → 汉堡干线巡航", en: "Frankfurt → Hamburg Express" },
    distanceKm: 492,
    eta: "04h 12m",
    arrivalSoc: 24,
    regenGainKm: 14,
    elevDeltaM: "+210 m / -310 m",
    stops: [
      {
        hub: "Kassel Ridge 800V Hub",
        kmMark: "194 km",
        powerKw: 270,
        dwellMin: 18,
        targetSoc: "80%",
      },
      {
        hub: "Hanover North Charging Lounge",
        kmMark: "348 km",
        powerKw: 270,
        dwellMin: 14,
        targetSoc: "76%",
      },
    ],
  },
};

interface CopilotMessage {
  id: string;
  role: "driver" | "os";
  time: string;
  zh: string;
  en: string;
  tag?: { zh: string; en: string };
}

const INITIAL_MESSAGES: CopilotMessage[] = [
  {
    id: "m1",
    role: "driver",
    time: "08:14",
    zh: "规划前往因斯布鲁克的 800V 最快补能方案，并预估下坡段动能回收里程。",
    en: "Plot the fastest 800V route to Innsbruck and forecast downhill recuperation range.",
  },
  {
    id: "m2",
    role: "os",
    time: "08:14",
    tag: { zh: "能效预见引擎", en: "PREDICTIVE EFFICIENCY" },
    zh: "已锁定 2 处 800V 270 kW 节点（总停留 20 分钟）。帕滕基兴长下坡预计通过三挡回收补充 +42 km 续航，抵达剩余电量 38%。",
    en: "Locked two 800V 270 kW hubs (20 min total dwell). The Garmisch descent projects +42 km regen recovery, arriving at 38% SoC.",
  },
];

export default function AudiUiContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [corridor, setCorridor] = React.useState<CorridorKey>("alpine");
  const [preheatOn, setPreheatOn] = React.useState(true);
  const [messages, setMessages] = React.useState<CopilotMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");

  const route = CORRIDORS[corridor];

  const appendPrompt = (promptZh: string, promptEn: string, replyZh: string, replyEn: string) => {
    const stamp = "08:18";
    const baseId = `msg-${messages.length + 1}`;
    setMessages((prev) => [
      ...prev,
      { id: `${baseId}-u`, role: "driver", time: stamp, zh: promptZh, en: promptEn },
      {
        id: `${baseId}-a`,
        role: "os",
        time: stamp,
        tag: { zh: "VORSPRUNG CO-PILOT", en: "VORSPRUNG CO-PILOT" },
        zh: replyZh,
        en: replyEn,
      },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    appendPrompt(
      cleaned,
      cleaned,
      `已结合当前 ${route.title.zh}（${route.distanceKm} km）坡度曲线与 ${preheatOn ? "已开启" : "未开启"}的电芯热预调，建议维持 130 km/h 巡航以最大化 800V 效率。`,
      `Evaluated against ${route.title.en} (${route.distanceKm} km) elevation profile with thermal pre-conditioning ${preheatOn ? "armed" : "paused"}; 130 km/h cruise yields optimal 800V efficiency.`
    );
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--aud-bg)",
        color: "var(--aud-ink)",
        fontFamily: "var(--aud-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <VorsprungMark compact />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="text-[10.5px] font-bold tracking-[0.12em] uppercase"
                >
                  {isZh ? "预见性能效导航与语音副驾" : "PREDICTIVE EFFICIENCY & VOICE CO-PILOT"}
                </span>
                <AudBadge tone="regen">{isZh ? "在线路由" : "LIVE HORIZON"}</AudBadge>
              </div>
              <h1 className="aud-display text-[21px] font-bold sm:text-[26px]">
                {isZh ? route.title.zh : route.title.en}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
            <AudBadge tone="neutral">{route.distanceKm} km</AudBadge>
            <AudBadge tone="quattro">ETA {route.eta}</AudBadge>
          </div>
        </header>

        <AudRule laserLead />

        {/* Corridor Tabs */}
        <AudModeTabs
          ariaLabel={isZh ? "城际走廊路线选择" : "Intercity route corridor selector"}
          value={corridor}
          onChange={setCorridor}
          tabs={[
            { id: "alpine", label: isZh ? "阿尔卑斯山脊" : "Alpine Pass", meta: "248 km" },
            { id: "autobahn", label: isZh ? "苏黎世高速" : "Zurich Autobahn", meta: "364 km" },
            { id: "north", label: isZh ? "汉堡干线" : "Hamburg Express", meta: "492 km" },
          ]}
        />

        {/* Split: 7-Col Voice Co-Pilot Stream + 5-Col Route Telemetry & Pre-Heat */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="min-w-0 space-y-4 lg:col-span-7">
            <div
              style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
              className="space-y-3 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                  className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.1em] uppercase"
                >
                  <AudIcon icon={Mic} size="xs" />
                  <span>{isZh ? "座舱语音与能效指令流" : "COCKPIT VOICE & ROUTE STREAM"}</span>
                </span>
                <AudBadge tone="laser" dot>
                  {isZh ? "低延迟本地唤醒" : "ON-DEVICE NLU"}
                </AudBadge>
              </div>

              <div className="space-y-3">
                {messages.map((msg) => {
                  const isOs = msg.role === "os";
                  return (
                    <div
                      key={msg.id}
                      style={{
                        backgroundColor: isOs
                          ? "var(--aud-surface-inset)"
                          : "var(--aud-surface-elevated)",
                        borderLeftColor: isOs ? "var(--aud-primary)" : "var(--aud-border-strong)",
                      }}
                      className="aud-panel-in border-l-2 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span
                          style={{
                            color: isOs ? "var(--aud-primary-ink)" : "var(--aud-ink)",
                            fontFamily: "var(--aud-font-mono)",
                          }}
                          className="font-bold uppercase"
                        >
                          {isOs
                            ? isZh
                              ? (msg.tag?.zh ?? "VORSPRUNG OS")
                              : (msg.tag?.en ?? "VORSPRUNG OS")
                            : isZh
                              ? "驾驶员指令"
                              : "DRIVER"}
                        </span>
                        <span
                          style={{
                            color: "var(--aud-ink-muted)",
                            fontFamily: "var(--aud-font-mono)",
                          }}
                          className="aud-tabular"
                        >
                          {msg.time}
                        </span>
                      </div>
                      <p
                        style={{ color: "var(--aud-ink-secondary)" }}
                        className="mt-1.5 text-[13.5px] leading-[1.68]"
                      >
                        {isZh ? msg.zh : msg.en}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Quick Cockpit Prompts */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <AudButton
                  variant="default"
                  size="sm"
                  leftIcon={<AudIcon icon={Zap} size="xs" />}
                  onClick={() =>
                    appendPrompt(
                      "优化下一个 800V 超充站停留时间",
                      "Optimize dwell time at next 800V Ion-Hub",
                      `已将首站目标电量由 82% 调整为 76%，可节省 4 分钟停留时间，总行程缩短至 ${route.eta}。`,
                      `Trimmed first-stop target from 82% to 76%, cutting 4 min dwell while holding ${route.eta} ETA.`
                    )
                  }
                >
                  {isZh ? "压缩超充停留" : "Trim Charge Dwell"}
                </AudButton>
                <AudButton
                  variant="default"
                  size="sm"
                  leftIcon={<AudIcon icon={Compass} size="xs" />}
                  onClick={() =>
                    appendPrompt(
                      "前方湿滑发卡弯建议何种 quattro 分配？",
                      "Recommend quattro split for wet alpine hairpin",
                      "前视路面附着系数估算 0.62，已将 quattro 扭矩偏置设为 48:52 并预收紧主动防倾杆。",
                      "Surface grip estimated at 0.62 mu; shifted quattro torque split to 48:52 with active roll stabilization."
                    )
                  }
                >
                  {isZh ? "湿滑弯道配比" : "Wet Hairpin Bias"}
                </AudButton>
              </div>

              <form
                onSubmit={handleSend}
                className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-end"
              >
                <div className="min-w-0 flex-1">
                  <AudInput
                    id="aud-copilot-input"
                    label={isZh ? "输入语音或导航指令" : "Enter Voice or Route Command"}
                    value={draft}
                    onChange={setDraft}
                    placeholder={
                      isZh
                        ? "例如：切换高效模式并优先 270 kW 桩..."
                        : "e.g. Prioritize 270 kW bays and enable regen..."
                    }
                    leftIcon={<AudIcon icon={Navigation} size="sm" />}
                  />
                </div>
                <AudButton
                  type="submit"
                  variant="primary"
                  leftIcon={<AudIcon icon={Send} size="xs" />}
                >
                  {isZh ? "发送指令" : "Dispatch"}
                </AudButton>
              </form>
            </div>
          </section>

          {/* Right 5 Columns: Telemetry Outlook & Pre-Conditioning */}
          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <AudTelemetryRing
                value={route.arrivalSoc}
                max={100}
                displayValue={`${route.arrivalSoc}%`}
                unit="DEST SOC"
                label={isZh ? "抵达预计电量" : "Arrival SoC"}
                sublabel={route.elevDeltaM}
                tone="quattro"
                size={126}
              />
              <AudTelemetryRing
                value={route.regenGainKm}
                max={60}
                displayValue={`+${route.regenGainKm}`}
                unit="km"
                label={isZh ? "下坡动能回收" : "Descent Regen"}
                sublabel={isZh ? "预见性滑行估算" : "Predictive coasting"}
                tone="regen"
                size={126}
              />
            </div>

            <div
              style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
              className="space-y-3.5 border p-4"
            >
              <AudSwitch
                label={
                  isZh ? "800V 超充站抵达前电池热预调" : "800V Ion-Hub Battery Pre-Conditioning"
                }
                description={
                  isZh
                    ? "自动提前 22 km 将电池组升温至 31°C，入桩即刻跑满 270 kW。"
                    : "Warms pack to 31°C starting 22 km prior to bay arrival for immediate 270 kW draw."
                }
                checked={preheatOn}
                onChange={setPreheatOn}
              />
              <AudRule />
              <div className="flex items-center justify-between text-[12px]">
                <span
                  style={{ color: "var(--aud-ink-muted)" }}
                  className="flex items-center gap-1.5"
                >
                  <AudIcon icon={Thermometer} size="xs" />
                  {isZh ? "目标电芯温度" : "Target Pack Temp"}
                </span>
                <span
                  style={{ fontFamily: "var(--aud-font-mono)", color: "var(--aud-thermal-ink)" }}
                  className="aud-tabular font-bold"
                >
                  {preheatOn ? "31.0°C · ARMED" : "24.5°C · PASSIVE"}
                </span>
              </div>
            </div>

            <AudAlert
              tone={preheatOn ? "regen" : "thermal"}
              title={
                preheatOn
                  ? isZh
                    ? "800V 峰值功率已锁定"
                    : "800V Peak Curve Locked"
                  : isZh
                    ? "热预调处于关闭状态"
                    : "Thermal Pre-Heat Inactive"
              }
            >
              {preheatOn
                ? isZh
                  ? "首站充电预计仅耗 12–18 分钟，桩位空闲度已通过 V2X 云端核验。"
                  : "First bay dwell projected at 12–18 min with live V2X stall availability verified."
                : isZh
                  ? "未开启热预调可能导致寒冷路段首 5 分钟充电速率降至 170 kW。"
                  : "Passive pack temperature may cap initial 5-minute charge draw near 170 kW."}
            </AudAlert>
          </aside>
        </div>

        {/* Waypoint Charging Schedule Table */}
        <section className="space-y-3">
          <AudSectionHeader
            kicker={isZh ? "800V 补能排期表" : "800V WAYPOINT SCHEDULE"}
            title={isZh ? "沿途超充站与目标电量计划" : "Planned Fast-Charge Hubs & Target SoC"}
          />
          <div style={{ borderColor: "var(--aud-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--aud-surface-elevated)",
                    borderBottomColor: "var(--aud-rule)",
                    color: "var(--aud-ink-muted)",
                  }}
                  className="border-b text-[10.5px] font-bold tracking-[0.08em] uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "超充站节点" : "Charging Hub"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "里程碑" : "Distance"}</th>
                  <th className="px-3.5 py-2.5 text-right">{isZh ? "峰值功率" : "Peak kW"}</th>
                  <th className="px-3.5 py-2.5 text-right">{isZh ? "预计停留" : "Dwell"}</th>
                  <th className="px-3.5 py-2.5 text-right">
                    {isZh ? "离站电量" : "Departure SoC"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {route.stops.map((stop) => (
                  <tr
                    key={stop.hub}
                    style={{
                      backgroundColor: "var(--aud-bg)",
                      borderBottomColor: "var(--aud-border)",
                    }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3.5 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <AudIcon icon={MapPin} size="xs" />
                        {stop.hub}
                      </span>
                    </td>
                    <td
                      style={{ fontFamily: "var(--aud-font-mono)", color: "var(--aud-ink-muted)" }}
                      className="aud-tabular px-3.5 py-3 text-[12px]"
                    >
                      {stop.kmMark}
                    </td>
                    <td
                      style={{ fontFamily: "var(--aud-font-mono)", color: "var(--aud-regen-ink)" }}
                      className="aud-tabular px-3.5 py-3 text-right text-[12px] font-bold"
                    >
                      {stop.powerKw} kW
                    </td>
                    <td
                      style={{ fontFamily: "var(--aud-font-mono)" }}
                      className="aud-tabular px-3.5 py-3 text-right text-[12px]"
                    >
                      {stop.dwellMin} min
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--aud-font-mono)",
                        color: "var(--aud-primary-ink)",
                      }}
                      className="aud-tabular px-3.5 py-3 text-right text-[12px] font-bold"
                    >
                      {stop.targetSoc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AudRule />

        <footer
          style={{ color: "var(--aud-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <span className="flex items-center gap-1.5">
            <AudIcon icon={BatteryCharging} size="xs" />
            {isZh
              ? "Vorsprung Drive OS · 预见性能效路由引擎"
              : "Vorsprung Drive OS · Predictive Efficiency Routing"}
          </span>
          <span style={{ fontFamily: "var(--aud-font-mono)" }} className="aud-tabular">
            {route.stops.length} HUBS · {route.elevDeltaM}
          </span>
        </footer>
      </div>
    </div>
  );
}
