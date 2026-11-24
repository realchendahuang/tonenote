import {
  Activity,
  AlertTriangle,
  Check,
  Database,
  Disc,
  FastForward,
  Gauge,
  HardDrive,
  Play,
  Radio,
  Rewind,
  RotateCcw,
  Search,
  Square,
  Thermometer,
} from "lucide-react";
import * as React from "react";
import {
  CstBadge,
  CstButton,
  CstChassisPanel,
  CstFlipSwitch,
  CstIcon,
  CstInput,
  CstLed,
  CstTabs,
  CstTapeReel,
  type CstLocale,
  type CstTapeMode,
} from "../primitives";

type SubsystemFilter = "all" | "attitude" | "thermal" | "comms" | "life";
type StatusFilter = "all" | "verified" | "standby" | "flagged";

interface ArchiveTape {
  id: string;
  code: string;
  subsystem: Exclude<SubsystemFilter, "all">;
  status: Exclude<StatusFilter, "all">;
  footage: string;
  progress: number;
  bpi: string;
  recordedAt: string;
  title: { zh: string; en: string };
  note: { zh: string; en: string };
  sensors: {
    cabinPsi: string;
    busVolts: string;
    coreTemp: string;
    signalDbm: string;
  };
}

const ARCHIVE_TAPES: ArchiveTape[] = [
  {
    id: "t-07a",
    code: "ORB-07A",
    subsystem: "attitude",
    status: "verified",
    footage: "0418.4 FT",
    progress: 44,
    bpi: "6250 BPI",
    recordedAt: "MET 02:14:09",
    title: { zh: "远地点点火姿态陀螺磁带", en: "Apogee Burn Gyro Attitude Reel" },
    note: {
      zh: "双奇偶校验 0 误码；三轴反作用轮角动量卸载曲线完整。",
      en: "Zero parity errors across 4 tracks; complete reaction-wheel desaturation trace.",
    },
    sensors: {
      cabinPsi: "14.7 PSI",
      busVolts: "28.4 V",
      coreTemp: "21.4 °C",
      signalDbm: "-82 dBm",
    },
  },
  {
    id: "t-07b",
    code: "ORB-07B",
    subsystem: "comms",
    status: "verified",
    footage: "0682.1 FT",
    progress: 71,
    bpi: "3200 BPI",
    recordedAt: "MET 03:05:40",
    title: { zh: "深空 S 波段过境遥测带", en: "Deep-Space S-Band Downlink Tape" },
    note: {
      zh: "金石站 11 分钟过境数据包与地面校准脉冲全部归档。",
      en: "11-minute Goldstone pass telemetry packets and ground timing pulses archived.",
    },
    sensors: {
      cabinPsi: "14.7 PSI",
      busVolts: "28.1 V",
      coreTemp: "23.8 °C",
      signalDbm: "-76 dBm",
    },
  },
  {
    id: "t-07c",
    code: "ORB-07C",
    subsystem: "thermal",
    status: "flagged",
    footage: "0294.0 FT",
    progress: 31,
    bpi: "1600 BPI",
    recordedAt: "MET 03:41:22",
    title: { zh: "阳照区辐射散热板温升带", en: "Sunlit Radiator Thermal Spike Reel" },
    note: {
      zh: "第 3 轨检测到冷板温升 +4.6°C 告警标记，建议复核乙二醇副泵。",
      en: "Track 3 carries a +4.6°C radiator excursion flag; inspect backup glycol loop.",
    },
    sensors: {
      cabinPsi: "14.6 PSI",
      busVolts: "27.9 V",
      coreTemp: "34.2 °C",
      signalDbm: "-85 dBm",
    },
  },
  {
    id: "t-07d",
    code: "ORB-07D",
    subsystem: "life",
    status: "verified",
    footage: "0512.8 FT",
    progress: 53,
    bpi: "1600 BPI",
    recordedAt: "MET 03:58:11",
    title: { zh: "环境控制氧氮循环记录带", en: "ECLSS O2/N2 Loop Log Cartridge" },
    note: {
      zh: "二氧化碳吸附罐压差稳定，舱内湿度维持 41% 标准区间。",
      en: "CO2 scrubber differential steady with cabin relative humidity holding at 41%.",
    },
    sensors: {
      cabinPsi: "14.8 PSI",
      busVolts: "28.5 V",
      coreTemp: "20.6 °C",
      signalDbm: "-83 dBm",
    },
  },
  {
    id: "t-07e",
    code: "ORB-07E",
    subsystem: "attitude",
    status: "standby",
    footage: "0120.0 FT",
    progress: 14,
    bpi: "6250 BPI",
    recordedAt: "MET 04:12:55",
    title: { zh: "星敏感器光学基准标定带", en: "Star-Tracker Optical Calibration Reel" },
    note: {
      zh: "待装载复核卷盘，包含天狼星与老人星双基准视轴校准帧。",
      en: "Standby verification tape holding Sirius and Canopus optical boresight vectors.",
    },
    sensors: {
      cabinPsi: "14.7 PSI",
      busVolts: "28.3 V",
      coreTemp: "19.9 °C",
      signalDbm: "-84 dBm",
    },
  },
  {
    id: "t-07f",
    code: "ORB-07F",
    subsystem: "comms",
    status: "standby",
    footage: "0845.6 FT",
    progress: 88,
    bpi: "3200 BPI",
    recordedAt: "MET 04:18:02",
    title: { zh: "舱内通话语音备份磁带", en: "Flight-Deck Voice Backup Cassette" },
    note: {
      zh: "近尾段备份带，剩余可录时长 14 分钟，已开启奇偶保护。",
      en: "Near end-of-reel voice cassette with 14 minutes reserve and parity guard active.",
    },
    sensors: {
      cabinPsi: "14.7 PSI",
      busVolts: "28.2 V",
      coreTemp: "22.1 °C",
      signalDbm: "-79 dBm",
    },
  },
];

export default function CassetteFuturismWorkspace({ locale = "zh" }: { locale?: CstLocale }) {
  const isZh = locale === "zh";

  const [subsystem, setSubsystem] = React.useState<SubsystemFilter>("all");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [query, setQuery] = React.useState("");
  const [loadedTapeId, setLoadedTapeId] = React.useState<string>("t-07a");
  const [deckMode, setDeckMode] = React.useState<CstTapeMode>("play");
  const [deckProgress, setDeckProgress] = React.useState<number>(44);

  // Subsystem Hardware Circuit Breakers
  const [brkTelemetry, setBrkTelemetry] = React.useState(true);
  const [brkThermalPump, setBrkThermalPump] = React.useState(true);
  const [brkHighGain, setBrkHighGain] = React.useState(true);

  const loadedTape = ARCHIVE_TAPES.find((t) => t.id === loadedTapeId) ?? ARCHIVE_TAPES[0];

  React.useEffect(() => {
    if (deckMode === "idle" || !brkTelemetry) return;
    const timer = window.setInterval(() => {
      setDeckProgress((prev) => {
        if (deckMode === "play") return prev >= 98 ? 4 : prev + 1.1;
        if (deckMode === "ff") return prev >= 98 ? 4 : prev + 3.4;
        return prev <= 2 ? 96 : prev - 3.4;
      });
    }, 450);
    return () => window.clearInterval(timer);
  }, [deckMode, brkTelemetry]);

  const filteredTapes = ARCHIVE_TAPES.filter((tape) => {
    if (subsystem !== "all" && tape.subsystem !== subsystem) return false;
    if (statusFilter !== "all" && tape.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${tape.code} ${tape.title.zh} ${tape.title.en} ${tape.note.zh} ${tape.note.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const handleLoadTape = (tape: ArchiveTape) => {
    setLoadedTapeId(tape.id);
    setDeckProgress(tape.progress);
    setDeckMode("play");
  };

  const resetFilters = () => {
    setSubsystem("all");
    setStatusFilter("all");
    setQuery("");
  };

  const statusTone = (st: ArchiveTape["status"]) =>
    st === "verified" ? "olive" : st === "flagged" ? "alert" : "amber";

  const statusText = (st: ArchiveTape["status"]) => {
    if (st === "verified") return isZh ? "校验通过" : "VERIFIED";
    if (st === "flagged") return isZh ? "异常标记" : "FLAGGED";
    return isZh ? "待装载" : "STANDBY";
  };

  return (
    <div className="cst-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Telemetry Archive Header */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CstBadge tone="orange">
                  <CstIcon icon={Database} size="xs" />
                  <span>{isZh ? "遥测磁带归档舱 · BAY 02" : "TELEMETRY TAPE BAY · BAY 02"}</span>
                </CstBadge>
                <CstBadge tone="well">
                  <CstIcon icon={Disc} size="xs" />
                  <span>{isZh ? `已装载：${loadedTape.code}` : `MOUNTED: ${loadedTape.code}`}</span>
                </CstBadge>
              </div>
              <h1 className="cst-display mt-2 text-2xl font-bold uppercase text-[var(--cst-ink)] sm:text-3xl">
                {isZh
                  ? "轨道任务磁带库与传感器断路器控制台"
                  : "Mission Data Tape Archive & Orbital Sensor Deck"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <CstLed
                tone={brkTelemetry ? "olive" : "alert"}
                pulse={brkTelemetry}
                label={isZh ? "遥测总线" : "TELEM BUS"}
              />
              <CstLed tone={brkThermalPump ? "amber" : "off"} label={isZh ? "冷板泵" : "PUMP"} />
            </div>
          </div>

          {/* Filter Strip: Subsystem Tabs + Status Tabs + Search Input */}
          <div className="cst-chassis p-4">
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-5">
                <CstTabs
                  value={subsystem}
                  onChange={setSubsystem}
                  options={[
                    { value: "all", code: "06", label: isZh ? "全部" : "All" },
                    { value: "attitude", label: isZh ? "姿态" : "Attitude" },
                    { value: "thermal", label: isZh ? "热控" : "Thermal" },
                    { value: "comms", label: isZh ? "通信" : "Comms" },
                    { value: "life", label: isZh ? "环控" : "ECLSS" },
                  ]}
                />
              </div>

              <div className="min-w-0 lg:col-span-4">
                <CstTabs
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: "all", label: isZh ? "全部状态" : "Any" },
                    { value: "verified", label: isZh ? "已校验" : "Verified" },
                    { value: "standby", label: isZh ? "待装载" : "Standby" },
                    { value: "flagged", label: isZh ? "异常" : "Flagged" },
                  ]}
                />
              </div>

              <div className="min-w-0 lg:col-span-3">
                <div className="relative">
                  <CstInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    mono
                    aria-label={isZh ? "按编号或关键词检索磁带" : "Filter tapes by code or keyword"}
                    placeholder={isZh ? "检索 ORB-07C / 热控..." : "Search ORB-07C / thermal..."}
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[var(--cst-ink-muted)]">
                    <CstIcon icon={Search} size="xs" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main 12-Col Deck: Left Archive Cassette Grid (7) + Right Active Bay & Breakers (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Mission Cassette Tape Archive */}
          <section className="min-w-0 lg:col-span-7">
            {filteredTapes.length === 0 ? (
              /* Empty-State Recovery Panel */
              <CstChassisPanel
                bayCode="EMPTY-BAY"
                title={isZh ? "未匹配到对应磁带盒" : "NO MATCHING CASSETTE CARTRIDGES"}
                statusLed="amber"
                ventGrille="bottom"
              >
                <div className="py-8 text-center">
                  <div className="cst-chassis-recessed mx-auto mb-4 flex h-12 w-12 items-center justify-center">
                    <CstIcon
                      icon={AlertTriangle}
                      size="lg"
                      className="text-[var(--cst-amber-text)]"
                    />
                  </div>
                  <h2 className="cst-display text-lg font-bold uppercase text-[var(--cst-ink)]">
                    {isZh ? "当前筛选条件下磁带仓为空" : "Cassette Rack Empty for Active Filter"}
                  </h2>
                  <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                    {isZh
                      ? "子系统、校验状态或搜索关键词组合下没有可用卷盘。可立即重置筛选器恢复全部 6 盘轨道任务磁带。"
                      : "No mission reels match the selected subsystem, integrity state, and search keyword. Reset filters to restore all 6 ORBIT-7 tapes."}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    <CstButton size="sm" variant="orange" onClick={resetFilters}>
                      <CstIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重置全部筛选条件" : "Reset All Filters"}</span>
                    </CstButton>
                    <CstButton
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSubsystem("all");
                        setStatusFilter("flagged");
                        setQuery("");
                      }}
                    >
                      <span>{isZh ? "仅查看异常标记带" : "Inspect Flagged Tape"}</span>
                    </CstButton>
                  </div>
                </div>
              </CstChassisPanel>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredTapes.map((tape) => {
                  const isLoaded = tape.id === loadedTape.id;
                  return (
                    <article
                      key={tape.id}
                      style={{
                        borderColor: isLoaded ? "var(--cst-orange)" : "var(--cst-rule-strong)",
                      }}
                      className="cst-chassis-elevated flex min-w-0 flex-col justify-between p-4"
                    >
                      <div>
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <CstLed
                              tone={
                                isLoaded ? "olive" : tape.status === "flagged" ? "alert" : "amber"
                              }
                              pulse={isLoaded}
                              size="xs"
                            />
                            <span className="cst-mono text-xs font-bold text-[var(--cst-orange-text)]">
                              {tape.code}
                            </span>
                          </div>
                          <CstBadge tone={statusTone(tape.status)}>
                            {statusText(tape.status)}
                          </CstBadge>
                        </div>

                        <h2 className="cst-display text-sm font-bold text-[var(--cst-ink)]">
                          {isZh ? tape.title.zh : tape.title.en}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                          {isZh ? tape.note.zh : tape.note.en}
                        </p>

                        {/* Mini Cassette Footage Progress Strip */}
                        <div className="cst-chassis-recessed mt-3 p-2.5">
                          <div className="cst-mono mb-1 flex items-center justify-between text-[10px] text-[var(--cst-ink-secondary)]">
                            <span>{tape.bpi}</span>
                            <span className="font-semibold text-[var(--cst-ink)]">
                              {tape.footage}
                            </span>
                          </div>
                          <div
                            style={{ backgroundColor: "var(--cst-rule)" }}
                            className="h-1.5 w-full overflow-hidden rounded-[1px]"
                          >
                            <div
                              style={{
                                width: `${tape.progress}%`,
                                backgroundColor:
                                  tape.status === "flagged"
                                    ? "var(--cst-alert)"
                                    : "var(--cst-orange)",
                              }}
                              className="h-full"
                            />
                          </div>
                        </div>
                      </div>

                      <div
                        style={{ borderColor: "var(--cst-rule)" }}
                        className="mt-3.5 flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <span className="cst-mono text-[10px] text-[var(--cst-ink-muted)]">
                          {tape.recordedAt}
                        </span>
                        <CstButton
                          size="sm"
                          variant={isLoaded ? "solid" : "orange"}
                          onClick={() => handleLoadTape(tape)}
                        >
                          <CstIcon icon={isLoaded ? Check : HardDrive} size="xs" />
                          <span>
                            {isLoaded
                              ? isZh
                                ? "已装载卷盘"
                                : "MOUNTED"
                              : isZh
                                ? "装载至舱位"
                                : "LOAD REEL"}
                          </span>
                        </CstButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right: Active Reel Transport Bay + Orbital Sensor Readout & Circuit Breakers */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <CstChassisPanel
              bayCode="ACTIVE-DECK"
              title={isZh ? "当前装载磁带传输舱" : "ACTIVE REEL TRANSPORT BAY"}
              statusLed={brkTelemetry ? (deckMode === "idle" ? "amber" : "olive") : "alert"}
              statusLabel={loadedTape.code}
              flightStripe
            >
              <CstTapeReel
                tapeCode={`${loadedTape.code} · ${loadedTape.subsystem.toUpperCase()}`}
                label={isZh ? loadedTape.title.zh : loadedTape.title.en}
                progress={deckProgress}
                mode={brkTelemetry ? deckMode : "idle"}
                compact
              />

              <div className="mt-3.5 flex flex-wrap gap-2">
                <CstButton
                  size="sm"
                  variant={deckMode === "rew" && brkTelemetry ? "amber" : "outline"}
                  disabled={!brkTelemetry}
                  onClick={() => setDeckMode("rew")}
                >
                  <CstIcon icon={Rewind} size="xs" />
                  <span>REW</span>
                </CstButton>
                <CstButton
                  size="sm"
                  variant={deckMode === "play" && brkTelemetry ? "orange" : "outline"}
                  disabled={!brkTelemetry}
                  onClick={() => setDeckMode("play")}
                >
                  <CstIcon icon={Play} size="xs" />
                  <span>PLAY</span>
                </CstButton>
                <CstButton
                  size="sm"
                  variant={deckMode === "ff" && brkTelemetry ? "amber" : "outline"}
                  disabled={!brkTelemetry}
                  onClick={() => setDeckMode("ff")}
                >
                  <CstIcon icon={FastForward} size="xs" />
                  <span>FFWD</span>
                </CstButton>
                <CstButton
                  size="sm"
                  variant={deckMode === "idle" || !brkTelemetry ? "solid" : "outline"}
                  onClick={() => setDeckMode("idle")}
                >
                  <CstIcon icon={Square} size="xs" />
                  <span>STOP</span>
                </CstButton>
              </div>
            </CstChassisPanel>

            {/* Orbital Sensor Matrix + Subsystem Circuit Breakers */}
            <CstChassisPanel
              bayCode="SENS-BRK"
              title={isZh ? "轨道传感器读数与子系统断路器" : "ORBITAL SENSORS & SUBSYSTEM BREAKERS"}
              statusLed={brkTelemetry && brkThermalPump && brkHighGain ? "olive" : "amber"}
              ventGrille="bottom"
            >
              <div className="cst-phosphor-screen mb-4 grid grid-cols-2 gap-3 p-3.5">
                {[
                  {
                    icon: Gauge,
                    label: isZh ? "舱内气压" : "CABIN PRESS",
                    value: brkTelemetry ? loadedTape.sensors.cabinPsi : "--- PSI",
                    color: "var(--cst-well-olive)",
                  },
                  {
                    icon: Activity,
                    label: isZh ? "总线电压" : "BUS VOLTS",
                    value: brkTelemetry ? loadedTape.sensors.busVolts : "00.0 V",
                    color: "var(--cst-well-amber)",
                  },
                  {
                    icon: Thermometer,
                    label: isZh ? "冷板温度" : "CORE TEMP",
                    value: brkThermalPump ? loadedTape.sensors.coreTemp : "48.9 °C!",
                    color: brkThermalPump ? "var(--cst-well-amber)" : "var(--cst-well-orange)",
                  },
                  {
                    icon: Radio,
                    label: isZh ? "下行增益" : "RF SIGNAL",
                    value: brkHighGain ? loadedTape.sensors.signalDbm : "NO LOCK",
                    color: brkHighGain ? "var(--cst-well-olive)" : "var(--cst-well-orange)",
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    style={{ borderColor: "var(--cst-well-rule)" }}
                    className="min-w-0 rounded-[2px] border bg-[var(--cst-bg-well-surface)] p-2.5"
                  >
                    <div className="cst-mono flex items-center gap-1 text-[9px] uppercase text-[var(--cst-well-muted)]">
                      <CstIcon icon={metric.icon} size="xs" />
                      <span className="truncate">{metric.label}</span>
                    </div>
                    <div
                      style={{ color: metric.color }}
                      className="cst-mono mt-1 text-sm font-bold"
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="cst-chassis-recessed space-y-3 p-3.5">
                <div className="cst-mono text-[10px] font-bold uppercase text-[var(--cst-orange-text)]">
                  {isZh ? "子系统物理断路器" : "SUBSYSTEM CIRCUIT BREAKERS"}
                </div>
                <CstFlipSwitch
                  checked={brkTelemetry}
                  onChange={setBrkTelemetry}
                  code="CB-101"
                  label={isZh ? "磁带读取与遥测采样断路器" : "Tape Reader & Telemetry Bus"}
                  tone="olive"
                />
                <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-2.5">
                  <CstFlipSwitch
                    checked={brkThermalPump}
                    onChange={setBrkThermalPump}
                    code="CB-102"
                    label={isZh ? "散热冷板乙二醇主泵" : "Primary Glycol Radiator Pump"}
                    tone="amber"
                  />
                </div>
                <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-2.5">
                  <CstFlipSwitch
                    checked={brkHighGain}
                    onChange={setBrkHighGain}
                    code="CB-103"
                    label={isZh ? "S 波段高增益天线锁相环" : "S-Band High-Gain Dish Lock"}
                    tone="orange"
                  />
                </div>
              </div>
            </CstChassisPanel>
          </aside>
        </div>
      </div>
    </div>
  );
}
