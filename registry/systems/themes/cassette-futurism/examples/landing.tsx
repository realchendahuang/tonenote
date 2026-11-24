import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Cpu,
  Disc,
  FastForward,
  Gauge,
  Orbit,
  Play,
  Power,
  Radio,
  Rewind,
  Satellite,
  ShieldCheck,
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
  CstLed,
  CstOrbitMark,
  CstTapeReel,
  type CstLocale,
  type CstTapeMode,
} from "../primitives";

interface MissionTapePreset {
  id: string;
  code: string;
  bpi: string;
  initialProgress: number;
  title: { zh: string; en: string };
  orbit: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const HERO_TAPES: MissionTapePreset[] = [
  {
    id: "apogee",
    code: "ORB-07A · APOGEE",
    bpi: "6250 BPI · TRK 1–4",
    initialProgress: 44,
    title: { zh: "七号轨道远地点姿态磁带", en: "ORBIT-7 Apogee Attitude Tape" },
    orbit: { zh: "近地轨道 418 KM · 倾角 51.6°", en: "LEO 418 KM · INCL 51.6°" },
    summary: {
      zh: "记录主推力器 18 秒轨道圆化点火期间的三轴陀螺读数、星敏感器偏差与推进剂压力波形。",
      en: "Captures 3-axis gyro rates, star-tracker residuals, and propellant manifold pressure across the 18s circularization burn.",
    },
  },
  {
    id: "relay",
    code: "ORB-07B · S-BAND",
    bpi: "3200 BPI · TRK 2–3",
    initialProgress: 68,
    title: { zh: "地空 S 波段信标回传卷盘", en: "S-Band Ground Relay Cartridge" },
    orbit: { zh: "2287.5 MHZ · 信噪比 +18.4 DB", en: "2287.5 MHZ · SNR +18.4 DB" },
    summary: {
      zh: "地面深空测控站过境 9 分 40 秒内录制的下行遥测校验帧，带双奇偶校验磁道与语音时间戳。",
      en: "Nine-minute ground-pass telemetry capture encoded with dual-parity verification tracks and voice timecode.",
    },
  },
  {
    id: "thermal",
    code: "ORB-07C · THERMAL",
    bpi: "1600 BPI · TRK 1–2",
    initialProgress: 22,
    title: { zh: "阳照区热控回路采样带", en: "Sunlit Thermal Loop Sample Reel" },
    orbit: { zh: "散热辐射板 34.2°C · 乙二醇循环", en: "RADIATOR 34.2°C · GLYCOL LOOP" },
    summary: {
      zh: "跨越地影进入阳照面 42 分钟的舱壁温差曲线，用于校准冷板泵流量与百叶散热窗开度。",
      en: "42-minute eclipse-to-sunlight hull gradient trace calibrating cold-plate pump cadence and louver aperture.",
    },
  },
];

interface HardwareModuleSpec {
  id: string;
  bay: string;
  partNo: string;
  power: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  spec: string;
}

const HARDWARE_MODULES: HardwareModuleSpec[] = [
  {
    id: "tape-drive",
    bay: "BAY A1",
    partNo: "MTD-740",
    power: "28V · 1.8A",
    icon: Disc,
    title: { zh: "MK-IV 双轴磁带驱动器", en: "MK-IV Dual-Capstan Tape Drive" },
    desc: {
      zh: "直驱无刷绞盘配合光学码盘计数，在零重力环境下提供 15 / 90 IPS 双速无抖动磁带寻道。",
      en: "Direct-drive capstans paired with optical encoders deliver vibration-free 15 / 90 IPS zero-G tape transport.",
    },
    spec: "6250 BPI · 4-TRACK PARITY",
  },
  {
    id: "inertial-core",
    bay: "BAY A2",
    partNo: "IMU-709",
    power: "28V · 2.4A",
    icon: Cpu,
    title: { zh: "磁芯内存惯性导航核心", en: "Ferrite-Core Guidance Processor" },
    desc: {
      zh: "抗辐射编织磁芯存储 32K 固定轨道姿态解算程序，掉电后所有指令寄存器保持非易失状态。",
      en: "Radiation-hardened 32K core memory retaining attitude-control subroutines across hard bus power cycles.",
    },
    spec: "32K CORE · 1.024 MHZ CLOCK",
  },
  {
    id: "transceiver",
    bay: "BAY B1",
    partNo: "RFX-228",
    power: "28V · 3.1A",
    icon: Radio,
    title: { zh: "S 波段高增益遥测发信机", en: "S-Band High-Gain Transceiver" },
    desc: {
      zh: "支持 1200–19200 BAUD 阶梯切换与物理载波锁定继电器，过境窗口内即时回放磁带遥测帧。",
      en: "Stepped 1200–19200 BAUD telemetry downlink with mechanical carrier-lock relays for live tape dump passes.",
    },
    spec: "2287.5 MHZ · BPSK MODEM",
  },
  {
    id: "env-control",
    bay: "BAY B2",
    partNo: "ECL-412",
    power: "28V · 1.2A",
    icon: Thermometer,
    title: { zh: "舱压与百叶热控继电器组", en: "Cabin Pressure & Thermal Relay" },
    desc: {
      zh: "实时监测 14.7 PSI 氧氮混合舱压与辐射冷板温差，超限时触发声光琥珀告警灯与备用泵。",
      en: "Monitors 14.7 PSI atmosphere and radiator thermal differential with redundant amber annunciator interlocks.",
    },
    spec: "14.7 PSI · DUAL GLYCOL LOOP",
  },
];

const GROUND_PASSES = [
  {
    id: "pass-1",
    station: "STA-01 · GOLDSTONE RIDGE",
    window: "T+04:42 UTC · 11 MIN",
    title: {
      zh: "第 19 圈 S 波段全量磁带回放窗口",
      en: "Orbit 19 Full-Reel S-Band Telemetry Dump",
    },
    detail: {
      zh: "频段 2287.5 MHz · 9600 BAUD · 自动校验 TRK 1–4",
      en: "2287.5 MHz · 9600 BAUD · Auto-verify TRK 1–4",
    },
  },
  {
    id: "pass-2",
    station: "STA-04 · CANBERRA DEEP DISH",
    window: "T+06:15 UTC · 08 MIN",
    title: { zh: "轨道修正参数上行与磁带归档校时", en: "Orbital Burn Vector Uplink & Clock Sync" },
    detail: {
      zh: "写入 ORB-07A 备用区 · 需双工程师指令确认",
      en: "Writes ORB-07A reserve sector · Dual-signoff",
    },
  },
];

export default function CassetteFuturismLanding({ locale = "zh" }: { locale?: CstLocale }) {
  const isZh = locale === "zh";

  const [activeTapeId, setActiveTapeId] = React.useState<string>("apogee");
  const [tapeMode, setTapeMode] = React.useState<CstTapeMode>("play");
  const [progress, setProgress] = React.useState<number>(44);

  // Physical Mission-Bus Flip Toggles
  const [busMain, setBusMain] = React.useState(true);
  const [busGyro, setBusGyro] = React.useState(true);
  const [busWriteLock, setBusWriteLock] = React.useState(false);
  const [busBeacon, setBusBeacon] = React.useState(true);

  const [testedModules, setTestedModules] = React.useState<string[]>([
    "tape-drive",
    "inertial-core",
  ]);
  const [armedPasses, setArmedPasses] = React.useState<string[]>(["pass-1"]);

  const activeTape = HERO_TAPES.find((t) => t.id === activeTapeId) ?? HERO_TAPES[0];

  React.useEffect(() => {
    if (tapeMode === "idle" || !busMain) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (tapeMode === "play") return prev >= 98 ? 4 : prev + 1;
        if (tapeMode === "ff") return prev >= 98 ? 4 : prev + 3.2;
        return prev <= 2 ? 96 : prev - 3.2;
      });
    }, 450);
    return () => window.clearInterval(timer);
  }, [tapeMode, busMain]);

  const activeBusCount = [busMain, busGyro, busWriteLock, busBeacon].filter(Boolean).length;
  const busWatts =
    (busMain ? 52 : 0) + (busGyro ? 68 : 0) + (busWriteLock ? 12 : 0) + (busBeacon ? 86 : 0);

  const selectTape = (preset: MissionTapePreset) => {
    setActiveTapeId(preset.id);
    setProgress(preset.initialProgress);
  };

  const toggleModuleTest = (id: string) => {
    setTestedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePass = (id: string) => {
    setArmedPasses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="cst-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Flight-Deck Top Instrument Plate
         * ================================================================ */}
        <header className="mb-10">
          <div className="cst-chassis mb-6 overflow-hidden">
            <div className="cst-flight-stripe" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <CstOrbitMark className="h-8 w-8 shrink-0 text-[var(--cst-ink)]" />
                <div className="min-w-0">
                  <div className="cst-display text-sm font-bold tracking-[0.08em] uppercase text-[var(--cst-ink)]">
                    ORBIT-7 FLIGHT SYSTEMS
                  </div>
                  <div className="cst-mono text-[10px] text-[var(--cst-ink-secondary)]">
                    {isZh
                      ? "七号轨道磁带终端 · 1978 航天仪器控制规范"
                      : "MAGNETIC DATA CASSETTE CONSOLE · 1978 AEROSPACE SPEC"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <CstBadge tone="well">
                  <CstIcon icon={Clock} size="xs" />
                  <span>MET 04:19:08</span>
                </CstBadge>
                <CstBadge tone={busMain ? "olive" : "alert"}>
                  <CstLed tone={busMain ? "olive" : "alert"} pulse={busMain} size="xs" />
                  <span>{busMain ? "28.4V NOMINAL" : "BUS STANDBY"}</span>
                </CstBadge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <CstBadge tone="orange">
                  <CstIcon icon={Orbit} size="xs" />
                  <span>{isZh ? "飞行甲板主控台 · REV 7.4" : "FLIGHT DECK CONSOLE · REV 7.4"}</span>
                </CstBadge>
                <CstBadge tone="muted">
                  <CstIcon icon={Satellite} size="xs" />
                  <span>LEO 418 KM · ORBIT #19</span>
                </CstBadge>
              </div>
              <h1 className="cst-display text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.04] font-bold uppercase text-[var(--cst-ink)]">
                {isZh
                  ? "把轨道遥测刻录在双轴磁带与物理拨片之间"
                  : "Record Orbital Telemetry on Dual-Spool Tape & Physical Switches"}
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-[var(--cst-ink-secondary)]">
                {isZh
                  ? "暖灰白模塑 ABS 宇航机箱、纯 CSS 散热百叶格栅、双轴数据磁带传输舱与高对比琥珀荧光读数——专为硬核工业仪器与航天控制界面打造。"
                  : "Warm molded putty-beige ABS bezels, pure-CSS ribbed vent grilles, live magnetic tape reels, and amber phosphor readouts built for tactile spacecraft computing."}
              </p>
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Front-Panel Console Hero: Live Tape Transport + Mission-Bus Switchboard
         * ================================================================ */}
        <section className="mb-12">
          <CstChassisPanel
            bayCode="CONSOLE-01"
            title={
              isZh
                ? "七号轨道前舱磁带传输与任务总线面板"
                : "ORBIT-7 FRONT-PANEL CASSETTE DECK & BUS SWITCHBOARD"
            }
            statusLed={busMain ? (tapeMode === "idle" ? "amber" : "olive") : "alert"}
            statusLabel={
              busMain
                ? `${busWatts}W · ${activeBusCount}/4 BUS`
                : isZh
                  ? "主总线断开"
                  : "MAIN BUS OFF"
            }
            ventGrille="top"
            flightStripe
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left (7): Live Dual-Spool Magnetic Data Cassette Transport */}
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <CstTapeReel
                  tapeCode={activeTape.code}
                  label={`${activeTape.bpi} · ${isZh ? activeTape.orbit.zh : activeTape.orbit.en}`}
                  progress={progress}
                  mode={busMain ? tapeMode : "idle"}
                  statusLabel={
                    !busMain ? (isZh ? "总线断电 · 停机" : "BUS OFF · HALTED") : undefined
                  }
                />

                {/* Tactile Transport Keycaps */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <CstButton
                      size="sm"
                      variant={tapeMode === "rew" && busMain ? "amber" : "outline"}
                      disabled={!busMain}
                      onClick={() => setTapeMode("rew")}
                    >
                      <CstIcon icon={Rewind} size="xs" />
                      <span>{isZh ? "倒带" : "REW"}</span>
                    </CstButton>
                    <CstButton
                      size="sm"
                      variant={tapeMode === "play" && busMain ? "orange" : "outline"}
                      disabled={!busMain}
                      onClick={() => setTapeMode("play")}
                    >
                      <CstIcon icon={Play} size="xs" />
                      <span>{isZh ? "读取" : "PLAY"}</span>
                    </CstButton>
                    <CstButton
                      size="sm"
                      variant={tapeMode === "ff" && busMain ? "amber" : "outline"}
                      disabled={!busMain}
                      onClick={() => setTapeMode("ff")}
                    >
                      <CstIcon icon={FastForward} size="xs" />
                      <span>{isZh ? "快进" : "FFWD"}</span>
                    </CstButton>
                    <CstButton
                      size="sm"
                      variant={tapeMode === "idle" || !busMain ? "solid" : "outline"}
                      onClick={() => setTapeMode("idle")}
                    >
                      <CstIcon icon={Square} size="xs" />
                      <span>{isZh ? "停止" : "STOP"}</span>
                    </CstButton>
                  </div>

                  <CstButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const idx = HERO_TAPES.findIndex((t) => t.id === activeTape.id);
                      selectTape(HERO_TAPES[(idx + 1) % HERO_TAPES.length]);
                    }}
                  >
                    <span>{isZh ? "切换磁带盒" : "Load Next Reel"}</span>
                    <CstIcon icon={ArrowRight} size="xs" />
                  </CstButton>
                </div>

                {/* Loaded Cartridge Description + 3-Slot Selector */}
                <div className="cst-chassis-elevated p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="cst-display text-base font-bold uppercase text-[var(--cst-ink)] sm:text-lg">
                      {isZh ? activeTape.title.zh : activeTape.title.en}
                    </h2>
                    <CstBadge tone="orange">{activeTape.bpi}</CstBadge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                    {isZh ? activeTape.summary.zh : activeTape.summary.en}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {HERO_TAPES.map((tape) => {
                      const selected = tape.id === activeTape.id;
                      return (
                        <button
                          key={tape.id}
                          type="button"
                          onClick={() => selectTape(tape)}
                          style={{
                            borderColor: selected ? "var(--cst-orange)" : "var(--cst-rule-strong)",
                            backgroundColor: selected ? "var(--cst-orange-soft)" : "var(--cst-bg)",
                          }}
                          className="cst-transition min-w-0 cursor-pointer rounded-[2px] border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]"
                        >
                          <div className="cst-mono truncate text-[10px] font-bold text-[var(--cst-orange-text)]">
                            {tape.code}
                          </div>
                          <div className="mt-0.5 truncate text-[11px] font-medium text-[var(--cst-ink)]">
                            {isZh ? tape.title.zh : tape.title.en}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right (5): Physical Mission-Bus Flip Toggle Switchboard + Speaker Vent Grille */}
              <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
                <div className="cst-chassis-recessed space-y-3.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="cst-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--cst-orange-text)]">
                      {isZh ? "任务总线物理拨片阵" : "MISSION-BUS FLIP TOGGLES"}
                    </span>
                    <CstLed tone={busMain ? "olive" : "alert"} pulse={busMain} size="xs" />
                  </div>

                  <div className="space-y-3">
                    <CstFlipSwitch
                      checked={busMain}
                      onChange={setBusMain}
                      code="BUS-01"
                      label={isZh ? "主飞行甲板 28V 电源" : "Primary 28V Deck Power"}
                      tone="olive"
                    />
                    <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                      <CstFlipSwitch
                        checked={busGyro}
                        onChange={setBusGyro}
                        code="BUS-02"
                        label={isZh ? "三轴惯性陀螺稳态锁" : "3-Axis Inertial Gyro Lock"}
                        tone="amber"
                      />
                    </div>
                    <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                      <CstFlipSwitch
                        checked={busWriteLock}
                        onChange={setBusWriteLock}
                        code="BUS-03"
                        label={isZh ? "磁带防擦写物理插销" : "Cassette Write-Protect Pin"}
                        tone="orange"
                      />
                    </div>
                    <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                      <CstFlipSwitch
                        checked={busBeacon}
                        onChange={setBusBeacon}
                        code="BUS-04"
                        label={isZh ? "S 波段地空信标广播" : "S-Band Downlink Beacon"}
                        tone="olive"
                      />
                    </div>
                  </div>
                </div>

                {/* Recessed Phosphor Bus Power Readout */}
                <div className="cst-phosphor-screen p-3.5">
                  <div className="cst-mono mb-2 flex items-center justify-between text-[10px] uppercase text-[var(--cst-well-muted)]">
                    <span>{isZh ? "总线遥测摘要" : "LIVE BUS TELEMETRY"}</span>
                    <span className="text-[var(--cst-well-olive)]">
                      {busMain ? "ONLINE" : "OFFLINE"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="cst-mono text-[9px] text-[var(--cst-well-muted)]">LOAD</div>
                      <div className="cst-mono text-sm font-bold text-[var(--cst-well-amber)]">
                        {busWatts} W
                      </div>
                    </div>
                    <div>
                      <div className="cst-mono text-[9px] text-[var(--cst-well-muted)]">WRITE</div>
                      <div className="cst-mono text-sm font-bold text-[var(--cst-well-orange)]">
                        {busWriteLock ? "LOCK" : "OPEN"}
                      </div>
                    </div>
                    <div>
                      <div className="cst-mono text-[9px] text-[var(--cst-well-muted)]">GYRO</div>
                      <div className="cst-mono text-sm font-bold text-[var(--cst-well-olive)]">
                        {busGyro ? "SYNC" : "DRIFT"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recessed Acoustic Speaker Grille */}
                <div>
                  <div className="cst-mono mb-1 flex items-center justify-between text-[9px] uppercase text-[var(--cst-ink-secondary)]">
                    <span>{isZh ? "舱内语音监听扬声器格栅" : "CABIN INTERCOM SPEAKER GRILLE"}</span>
                    <span>8 OHM · 2W</span>
                  </div>
                  <div className="cst-vent-grille" aria-hidden="true" />
                </div>
              </div>
            </div>
          </CstChassisPanel>
        </section>

        {/* ================================================================
         * 3. Orbital Hardware Module Specs Grid
         * ================================================================ */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="cst-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--cst-orange-text)]">
                {isZh ? "HARDWARE BAYS · 轨道硬件模块规格" : "HARDWARE BAYS · ORBITAL MODULE SPECS"}
              </span>
              <h2 className="cst-display mt-1 text-2xl font-bold uppercase text-[var(--cst-ink)]">
                {isZh
                  ? "四大可插拔机箱舱位与自检状态"
                  : "Four Modular Flight Bays & Built-In Self-Test"}
              </h2>
            </div>
            <CstBadge tone="muted">
              <CstIcon icon={ShieldCheck} size="xs" />
              <span>
                {testedModules.length}/4 {isZh ? "舱位自检通过" : "BAYS VERIFIED"}
              </span>
            </CstBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_MODULES.map((mod) => {
              const verified = testedModules.includes(mod.id);
              return (
                <article
                  key={mod.id}
                  className="cst-chassis-elevated flex min-w-0 flex-col justify-between p-4"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="cst-mono text-[10px] font-bold text-[var(--cst-orange-text)]">
                        {mod.bay} · {mod.partNo}
                      </span>
                      <CstLed tone={verified ? "olive" : "amber"} pulse={verified} size="xs" />
                    </div>

                    <div className="mb-3 flex items-center gap-2.5">
                      <div className="cst-chassis-recessed flex h-9 w-9 shrink-0 items-center justify-center">
                        <CstIcon
                          icon={mod.icon}
                          size="md"
                          className="text-[var(--cst-orange-text)]"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="cst-display text-sm font-bold leading-snug text-[var(--cst-ink)]">
                          {isZh ? mod.title.zh : mod.title.en}
                        </h3>
                        <div className="cst-mono text-[10px] text-[var(--cst-ink-muted)]">
                          {mod.power}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                      {isZh ? mod.desc.zh : mod.desc.en}
                    </p>
                  </div>

                  <div style={{ borderColor: "var(--cst-rule)" }} className="mt-4 border-t pt-3">
                    <div className="cst-mono mb-2.5 text-[10px] font-medium text-[var(--cst-ink-muted)]">
                      {mod.spec}
                    </div>
                    <CstButton
                      size="sm"
                      variant={verified ? "outline" : "orange"}
                      className="w-full"
                      onClick={() => toggleModuleTest(mod.id)}
                    >
                      <CstIcon icon={verified ? Check : Activity} size="xs" />
                      <span>
                        {verified
                          ? isZh
                            ? "自检正常 · NOMINAL"
                            : "VERIFIED · NOMINAL"
                          : isZh
                            ? "运行硬件自检"
                            : "RUN SELF-TEST"}
                      </span>
                    </CstButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================
         * 4. Ground Station Telemetry Pass Schedule
         * ================================================================ */}
        <CstChassisPanel
          bayCode="GND-PASS"
          title={
            isZh
              ? "深空地面站过境窗口与磁带回放排班"
              : "GROUND STATION PASS WINDOWS & TAPE DUMP SCHEDULE"
          }
          statusLed="amber"
          statusLabel={isZh ? "轨道 #19–20" : "ORBITS #19–20"}
          ventGrille="bottom"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GROUND_PASSES.map((pass) => {
              const armed = armedPasses.includes(pass.id);
              return (
                <div
                  key={pass.id}
                  style={{
                    borderColor: armed ? "var(--cst-orange)" : "var(--cst-rule-strong)",
                  }}
                  className="cst-chassis-elevated flex min-w-0 flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <CstBadge tone="well">
                        <CstIcon icon={Gauge} size="xs" />
                        <span>{pass.station}</span>
                      </CstBadge>
                      <span className="cst-mono inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--cst-orange-text)]">
                        <CstIcon icon={Calendar} size="xs" />
                        <span>{pass.window}</span>
                      </span>
                    </div>
                    <h3 className="cst-display text-sm font-bold text-[var(--cst-ink)]">
                      {isZh ? pass.title.zh : pass.title.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--cst-ink-secondary)]">
                      {isZh ? pass.detail.zh : pass.detail.en}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <CstButton
                      size="sm"
                      variant={armed ? "solid" : "orange"}
                      onClick={() => togglePass(pass.id)}
                    >
                      <CstIcon icon={armed ? Check : Power} size="xs" />
                      <span>
                        {armed
                          ? isZh
                            ? "已预置窗口"
                            : "PASS ARMED"
                          : isZh
                            ? "预置回放"
                            : "ARM PASS"}
                      </span>
                    </CstButton>
                  </div>
                </div>
              );
            })}
          </div>
        </CstChassisPanel>
      </div>
    </div>
  );
}
