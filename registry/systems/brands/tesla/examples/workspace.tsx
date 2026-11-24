import {
  BatteryCharging,
  Car,
  Fan,
  Flame,
  Gauge,
  Lock,
  MapPin,
  Minus,
  Music,
  Navigation,
  Plus,
  RotateCcw,
  Search,
  Snowflake,
  Unlock,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AutopilotLaneViz,
  type DriveMode,
  EvBatteryGauge,
  TeslaBadge,
  TeslaButton,
  TeslaCard,
  TeslaDriveSelector,
  TeslaIcon,
  TeslaSwitch,
  VoltaicMark,
} from "../primitives";

interface SuperchargerStation {
  id: string;
  name: { zh: string; en: string };
  distanceKm: number;
  maxKw: number;
  availableStalls: number;
  totalStalls: number;
  amenity: { zh: string; en: string };
}

const STATIONS: SuperchargerStation[] = [
  {
    id: "sc-1",
    name: { zh: "前滩中心 V4 超充站", en: "Qiantan V4 Supercharger" },
    distanceKm: 4.2,
    maxKw: 350,
    availableStalls: 9,
    totalStalls: 12,
    amenity: { zh: "地库 B2 · 24h 营业", en: "Garage B2 · Open 24h" },
  },
  {
    id: "sc-2",
    name: { zh: "张江科学城超充枢纽", en: "Zhangjiang Science Hub" },
    distanceKm: 11.8,
    maxKw: 250,
    availableStalls: 5,
    totalStalls: 16,
    amenity: { zh: "咖啡休息区 · 免停 1h", en: "Lounge · 1h Free Parking" },
  },
  {
    id: "sc-3",
    name: { zh: "虹桥枢纽东广场超充站", en: "Hongqiao East Plaza" },
    distanceKm: 18.5,
    maxKw: 250,
    availableStalls: 0,
    totalStalls: 8,
    amenity: { zh: "预计等待 8 分钟", en: "Est. 8 min wait" },
  },
  {
    id: "sc-4",
    name: { zh: "滨江星环能源补能站", en: "Riverside Solar Megacharger" },
    distanceKm: 24.0,
    maxKw: 350,
    availableStalls: 11,
    totalStalls: 14,
    amenity: { zh: "光储充一体 · 绿电优先", en: "Solar + Megapack · Green Grid" },
  },
];

export default function TeslaWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Left Driving Visualization & Quick Latches
  const [gear, setGear] = React.useState<"P" | "R" | "N" | "D">("D");
  const [autosteer, setAutosteer] = React.useState(true);
  const [doorsLocked, setDoorsLocked] = React.useState(true);
  const [frunkOpen, setFrunkOpen] = React.useState(false);

  // Battery & Charge Limit State
  const [chargeLimit, setChargeLimit] = React.useState(80);
  const [charging, setCharging] = React.useState(true);
  const currentSoc = 76;

  // Dual-Zone Climate State
  const [driverTemp, setDriverTemp] = React.useState(21.5);
  const [passTemp, setPassTemp] = React.useState(22.0);
  const [syncClimate, setSyncClimate] = React.useState(false);
  const [seatHeat, setSeatHeat] = React.useState<0 | 1 | 2 | 3>(2);
  const [defrost, setDefrost] = React.useState(false);

  // Drive Mode & Dynamics State
  const [driveMode, setDriveMode] = React.useState<DriveMode>("standard");
  const [steering, setSteering] = React.useState<"comfort" | "standard" | "sport">("standard");
  const [holdRegen, setHoldRegen] = React.useState(true);

  // Filterable Supercharger Planner (with Empty-State Recovery)
  const [query, setQuery] = React.useState("");
  const [onlyAvailable, setOnlyAvailable] = React.useState(false);
  const [onlyV4, setOnlyV4] = React.useState(false);
  const [selectedStationId, setSelectedStationId] = React.useState<string>("sc-1");
  const [dockTab, setDockTab] = React.useState<"controls" | "charge" | "nav" | "media">("charge");

  const adjustDriverTemp = (delta: number) => {
    setDriverTemp((prev) => {
      const next = Math.max(16, Math.min(28, Number((prev + delta).toFixed(1))));
      if (syncClimate) setPassTemp(next);
      return next;
    });
  };

  const adjustPassTemp = (delta: number) => {
    setSyncClimate(false);
    setPassTemp((prev) => Math.max(16, Math.min(28, Number((prev + delta).toFixed(1)))));
  };

  const filteredStations = STATIONS.filter((s) => {
    if (onlyAvailable && s.availableStalls === 0) return false;
    if (onlyV4 && s.maxKw < 350) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay = `${s.name.zh} ${s.name.en} ${s.amenity.zh} ${s.amenity.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const resetStationFilters = () => {
    setQuery("");
    setOnlyAvailable(false);
    setOnlyV4(false);
  };

  const estMinutes = Math.max(0, Math.round((chargeLimit - currentSoc) * 1.4));

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Cabin Touchscreen Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <VoltaicMark className="h-7 w-7" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="truncate text-lg font-semibold tracking-[-0.02em] text-[var(--tsl-ink)]"
              >
                {isZh ? "Model S-7 中央触控座舱" : "Model S-7 Center Touchscreen"}
              </h1>
              <p className="truncate text-xs text-[var(--tsl-ink-muted)]">
                {isZh
                  ? "09:42 · 车外 19°C · 5G 满格 · 2026.18.4"
                  : "09:42 · Outside 19°C · 5G Connected · v2026.18.4"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TeslaBadge tone={charging ? "charge" : "neutral"} dot pulse={charging}>
              {charging
                ? isZh
                  ? `快充中 · 剩余 ${estMinutes} 分钟`
                  : `Charging · ${estMinutes} min left`
                : isZh
                  ? "已暂停充电"
                  : "Charging Paused"}
            </TeslaBadge>
            <TeslaBadge tone="electric">{driveMode.toUpperCase()}</TeslaBadge>
          </div>
        </div>

        {/* 35 / 65 Center Touchscreen Split: Left Autopilot Visualization + Right Controls */}
        <section className="grid items-stretch gap-4 lg:grid-cols-12">
          {/* Left 4-Col: Top-Down Driving Visualization, Gear Selector & Quick Latches */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-4">
            <div className="flex-1">
              <AutopilotLaneViz
                gear={gear}
                speedKmh={gear === "D" ? 92 : gear === "R" ? 12 : 0}
                autosteer={autosteer}
                onToggleAutosteer={() => setAutosteer((v) => !v)}
                locale={locale}
              />
            </div>

            <TeslaCard className="space-y-3 p-3.5">
              {/* Gear Selector Strip */}
              <div className="grid grid-cols-4 gap-1">
                {(["P", "R", "N", "D"] as const).map((g) => {
                  const active = gear === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGear(g)}
                      style={{
                        backgroundColor: active ? "var(--tsl-solid-bg)" : "var(--tsl-bg-subtle)",
                        color: active ? "var(--tsl-solid-fg)" : "var(--tsl-ink-secondary)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn cursor-pointer py-1.5 font-mono text-xs font-bold"
                    >
                      {g}
                    </button>
                  );
                })}
              </div>

              {/* Quick Latches */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDoorsLocked((v) => !v)}
                  style={{
                    backgroundColor: doorsLocked
                      ? "var(--tsl-bg-elevated)"
                      : "var(--tsl-warning-soft)",
                    borderColor: doorsLocked ? "var(--tsl-border)" : "var(--tsl-warning)",
                    color: doorsLocked ? "var(--tsl-ink)" : "var(--tsl-warning-ink)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-btn inline-flex cursor-pointer items-center justify-center gap-1.5 border py-2 text-xs font-semibold"
                >
                  <TeslaIcon icon={doorsLocked ? Lock : Unlock} size="xs" />
                  <span>
                    {doorsLocked ? (isZh ? "车门已锁" : "Locked") : isZh ? "已解锁" : "Unlocked"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFrunkOpen((v) => !v)}
                  style={{
                    backgroundColor: frunkOpen
                      ? "var(--tsl-electric-soft)"
                      : "var(--tsl-bg-elevated)",
                    borderColor: frunkOpen ? "var(--tsl-electric)" : "var(--tsl-border)",
                    color: frunkOpen ? "var(--tsl-electric)" : "var(--tsl-ink)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-btn inline-flex cursor-pointer items-center justify-center gap-1.5 border py-2 text-xs font-semibold"
                >
                  <TeslaIcon icon={Car} size="xs" />
                  <span>
                    {frunkOpen ? (isZh ? "前备箱开启" : "Frunk Open") : isZh ? "前备箱" : "Frunk"}
                  </span>
                </button>
              </div>
            </TeslaCard>
          </div>

          {/* Right 8-Col: Battery Charge-Limit + Dual-Zone Climate & Drive Dynamics */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <TeslaCard className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                  <TeslaIcon
                    icon={BatteryCharging}
                    size="sm"
                    className="text-[var(--tsl-charge)]"
                  />
                  <span>{isZh ? "电池续航与充电上限" : "Battery Range & Charge Limit"}</span>
                </h2>
                <div className="flex items-center gap-1.5">
                  {[80, 90, 100].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setChargeLimit(pct)}
                      style={{
                        backgroundColor:
                          chargeLimit === pct ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
                        color:
                          chargeLimit === pct
                            ? "var(--tsl-ink-on-electric)"
                            : "var(--tsl-ink-secondary)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn tsl-tabular cursor-pointer px-2 py-1 font-mono text-[11px] font-semibold"
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              <EvBatteryGauge
                currentSoc={currentSoc}
                chargeLimit={chargeLimit}
                charging={charging}
                locale={locale}
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--tsl-ink-secondary)]">
                    {isZh ? "拖动设定充电上限" : "Set Charge Limit"}
                  </span>
                  <span className="tsl-tabular font-mono font-semibold text-[var(--tsl-ink)]">
                    {chargeLimit}%
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  step={5}
                  value={chargeLimit}
                  onChange={(e) => setChargeLimit(Number(e.target.value))}
                  aria-label={isZh ? "电池充电上限滑块" : "Battery charge limit slider"}
                  style={{ accentColor: "var(--tsl-charge)" }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tsl-border)] pt-3.5">
                <div className="tsl-tabular font-mono text-xs text-[var(--tsl-ink-secondary)]">
                  {charging
                    ? "242 kW · 815 V · +1,380 km/hr"
                    : isZh
                      ? "待机 · 0 kW"
                      : "Idle · 0 kW"}
                </div>
                <TeslaButton
                  variant={charging ? "outline" : "electric"}
                  size="sm"
                  onClick={() => setCharging((v) => !v)}
                >
                  <TeslaIcon icon={Zap} size="xs" />
                  <span>
                    {charging
                      ? isZh
                        ? "停止充电"
                        : "Stop Charging"
                      : isZh
                        ? "恢复充电"
                        : "Start Charging"}
                  </span>
                </TeslaButton>
              </div>
            </TeslaCard>

            {/* Dual-Zone Climate & Drive Dynamics Card */}
            <TeslaCard className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                  <TeslaIcon icon={Fan} size="sm" className="text-[var(--tsl-electric)]" />
                  <span>{isZh ? "双区智能空调与底盘响应" : "Dual-Zone Climate & Dynamics"}</span>
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !syncClimate;
                      setSyncClimate(next);
                      if (next) setPassTemp(driverTemp);
                    }}
                    style={{
                      backgroundColor: syncClimate ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
                      color: syncClimate
                        ? "var(--tsl-ink-on-electric)"
                        : "var(--tsl-ink-secondary)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn cursor-pointer px-2.5 py-1 text-[11px] font-semibold"
                  >
                    SYNC
                  </button>
                  <button
                    type="button"
                    onClick={() => setDefrost((v) => !v)}
                    style={{
                      backgroundColor: defrost ? "var(--tsl-danger-soft)" : "var(--tsl-bg-subtle)",
                      color: defrost ? "var(--tsl-danger-ink)" : "var(--tsl-ink-secondary)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11px] font-semibold"
                  >
                    <TeslaIcon icon={Snowflake} size="xs" />
                    <span>{isZh ? "除霜" : "Defrost"}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    label: isZh ? "主驾温区" : "Driver Zone",
                    val: driverTemp,
                    onMinus: () => adjustDriverTemp(-0.5),
                    onPlus: () => adjustDriverTemp(0.5),
                  },
                  {
                    label: isZh ? "副驾温区" : "Passenger Zone",
                    val: passTemp,
                    onMinus: () => adjustPassTemp(-0.5),
                    onPlus: () => adjustPassTemp(0.5),
                  },
                ].map((zone) => (
                  <div
                    key={zone.label}
                    style={{
                      backgroundColor: "var(--tsl-bg-elevated)",
                      borderColor: "var(--tsl-border)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="flex items-center justify-between border px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={zone.onMinus}
                      aria-label={`${zone.label} -`}
                      style={{
                        backgroundColor: "var(--tsl-bg-subtle)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--tsl-ink)] hover:opacity-85"
                    >
                      <TeslaIcon icon={Minus} size="xs" />
                    </button>
                    <div className="text-center">
                      <div className="text-[10.5px] text-[var(--tsl-ink-muted)]">{zone.label}</div>
                      <div className="tsl-tabular text-lg font-semibold text-[var(--tsl-ink)]">
                        {zone.val.toFixed(1)}°C
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={zone.onPlus}
                      aria-label={`${zone.label} +`}
                      style={{
                        backgroundColor: "var(--tsl-bg-subtle)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--tsl-ink)] hover:opacity-85"
                    >
                      <TeslaIcon icon={Plus} size="xs" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-[var(--tsl-border)] pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--tsl-ink)]">
                    <TeslaIcon icon={Gauge} size="xs" className="text-[var(--tsl-electric)]" />
                    <span>{isZh ? "加速与转向模式" : "Acceleration & Steering"}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSeatHeat(((seatHeat + 1) % 4) as 0 | 1 | 2 | 3)}
                    style={{
                      backgroundColor:
                        seatHeat > 0 ? "var(--tsl-warning-soft)" : "var(--tsl-bg-subtle)",
                      color: seatHeat > 0 ? "var(--tsl-warning-ink)" : "var(--tsl-ink-secondary)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold"
                  >
                    <TeslaIcon icon={Flame} size="xs" />
                    <span>
                      {isZh ? `座椅加热 · ${seatHeat} 挡` : `Seat Heater · Lv ${seatHeat}`}
                    </span>
                  </button>
                </div>

                <TeslaDriveSelector value={driveMode} onChange={setDriveMode} locale={locale} />

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[var(--tsl-ink-muted)]">
                      {isZh ? "转向手感：" : "Steering:"}
                    </span>
                    {(["comfort", "standard", "sport"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSteering(st)}
                        style={{
                          backgroundColor:
                            steering === st ? "var(--tsl-solid-bg)" : "var(--tsl-bg-subtle)",
                          color:
                            steering === st ? "var(--tsl-solid-fg)" : "var(--tsl-ink-secondary)",
                          borderRadius: "var(--tsl-radius-sm)",
                        }}
                        className="tsl-btn cursor-pointer px-2 py-1 text-[11px] font-semibold capitalize"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tsl-ink-secondary)]">
                    <span>{isZh ? "单踏板能量回收" : "Hold Regen"}</span>
                    <TeslaSwitch
                      checked={holdRegen}
                      onChange={setHoldRegen}
                      ariaLabel={isZh ? "单踏板能量回收" : "Toggle Hold Regen"}
                    />
                  </label>
                </div>
              </div>
            </TeslaCard>
          </div>
        </section>

        {/* Filterable Supercharger Network List with Empty-State Recovery */}
        <TeslaCard className="space-y-4 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[var(--tsl-ink)]">
                {isZh ? "附近超充站与电池预热导航" : "Nearby Superchargers & Preconditioning"}
              </h2>
              <p className="text-xs text-[var(--tsl-ink-muted)]">
                {isZh
                  ? "选择任意站点即可规划路线并自动启动抵达前电池最佳温度预热"
                  : "Select any station to route navigation and preheat the pack before arrival"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-0 flex-1 sm:w-52">
                <TeslaIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--tsl-ink-muted)]"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索超充站点…" : "Search stations…"}
                  style={{
                    backgroundColor: "var(--tsl-bg-subtle)",
                    borderColor: "var(--tsl-border-strong)",
                    borderRadius: "var(--tsl-radius-sm)",
                    color: "var(--tsl-ink)",
                  }}
                  className="tsl-btn tsl-input-focus w-full border py-1.5 pr-3 pl-8 text-xs outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setOnlyAvailable((v) => !v)}
                style={{
                  backgroundColor: onlyAvailable ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
                  color: onlyAvailable ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn cursor-pointer px-2.5 py-1.5 text-xs font-semibold"
              >
                {isZh ? "仅看空闲" : "Available"}
              </button>
              <button
                type="button"
                onClick={() => setOnlyV4((v) => !v)}
                style={{
                  backgroundColor: onlyV4 ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
                  color: onlyV4 ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn cursor-pointer px-2.5 py-1.5 text-xs font-semibold"
              >
                350 kW V4
              </button>
            </div>
          </div>

          {filteredStations.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--tsl-bg-elevated)",
                borderColor: "var(--tsl-border)",
                borderRadius: "var(--tsl-radius-sm)",
              }}
              className="flex flex-col items-center justify-center gap-3 border px-6 py-10 text-center"
            >
              <TeslaIcon icon={MapPin} size="lg" className="text-[var(--tsl-ink-muted)]" />
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[var(--tsl-ink)]">
                  {isZh ? "未找到符合条件的超充站点" : "No Superchargers match your filters"}
                </div>
                <p className="text-xs text-[var(--tsl-ink-muted)]">
                  {isZh
                    ? "请清除关键词或功率筛选，恢复附近全部可用超充桩列表。"
                    : "Clear your search or V4/availability filters to restore nearby stations."}
                </p>
              </div>
              <TeslaButton variant="electric" size="sm" onClick={resetStationFilters}>
                <TeslaIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置站点筛选" : "Reset Station Filters"}</span>
              </TeslaButton>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filteredStations.map((st) => {
                const selected = st.id === selectedStationId;
                const full = st.availableStalls === 0;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStationId(st.id)}
                    style={{
                      backgroundColor: selected
                        ? "var(--tsl-electric-soft)"
                        : "var(--tsl-bg-elevated)",
                      borderColor: selected ? "var(--tsl-electric)" : "var(--tsl-border)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn flex min-w-0 cursor-pointer flex-col justify-between gap-3 border p-3.5 text-left"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="tsl-tabular font-mono text-[11px] font-semibold text-[var(--tsl-electric)]">
                          {st.maxKw} kW
                        </span>
                        <TeslaBadge tone={full ? "warning" : "charge"}>
                          {st.availableStalls}/{st.totalStalls}
                        </TeslaBadge>
                      </div>
                      <div className="truncate text-xs font-semibold text-[var(--tsl-ink)]">
                        {st.name[locale]}
                      </div>
                      <div className="truncate text-[11px] text-[var(--tsl-ink-muted)]">
                        {st.amenity[locale]}
                      </div>
                    </div>
                    <div className="tsl-tabular flex items-center justify-between border-t border-[var(--tsl-border)] pt-2 font-mono text-[11px] text-[var(--tsl-ink-secondary)]">
                      <span>{st.distanceKm.toFixed(1)} km</span>
                      <span>{selected ? (isZh ? "预热已启用" : "Routing") : "→"}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </TeslaCard>

        {/* Bottom Center-Touchscreen Persistent Cabin Dock */}
        <div
          style={{
            backgroundColor: "var(--tsl-bg-surface)",
            borderColor: "var(--tsl-border)",
            borderRadius: "var(--tsl-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-2.5"
        >
          <span className="tsl-tabular font-mono text-sm font-semibold text-[var(--tsl-ink)]">
            {driverTemp.toFixed(1)}°
          </span>
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: "controls", icon: Car, label: isZh ? "车控" : "Controls" },
                { id: "charge", icon: Zap, label: isZh ? "充电" : "Charging" },
                { id: "nav", icon: Navigation, label: isZh ? "导航" : "Nav" },
                { id: "media", icon: Music, label: isZh ? "音频" : "Media" },
              ] as const
            ).map((item) => {
              const active = dockTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDockTab(item.id)}
                  style={{
                    backgroundColor: active ? "var(--tsl-electric-soft)" : "transparent",
                    color: active ? "var(--tsl-electric)" : "var(--tsl-ink-secondary)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-btn inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold"
                >
                  <TeslaIcon icon={item.icon} size="xs" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="tsl-tabular font-mono text-sm font-semibold text-[var(--tsl-ink)]">
            {passTemp.toFixed(1)}°
          </span>
        </div>
      </div>
    </div>
  );
}
