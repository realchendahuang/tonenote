import {
  Calendar,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Wind,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  AeroVortexMark,
  DysonAlert,
  DysonBadge,
  DysonButton,
  DysonCard,
  DysonInput,
  DysonSegmented,
  DysonSpecMatrix,
  DysonSwitch,
} from "../primitives";

interface RegisteredMachine {
  serial: string;
  model: string;
  registeredOn: string;
  warrantyUntil: string;
  firmware: string;
}

const INITIAL_FLEET: RegisteredMachine[] = [
  {
    serial: "E8A-UK-NHA4821A",
    model: "V15 Detect Absolute (Nickel / Yellow)",
    registeredOn: "2025-03-14",
    warrantyUntil: "2027-03-14",
    firmware: "v4.2.1-uk",
  },
  {
    serial: "BP0-UK-KMA1904C",
    model: "Purifier Big+Quiet Formaldehyde",
    registeredOn: "2025-09-02",
    warrantyUntil: "2027-09-02",
    firmware: "v5.1.0-uk",
  },
];

export default function DysonAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Machine serial registration (authentic XXX-XX-XXXXXXXX pattern)
  const [fleet, setFleet] = React.useState<RegisteredMachine[]>(INITIAL_FLEET);
  const [serial, setSerial] = React.useState("E8A-UK-NHA4821A");
  const [email, setEmail] = React.useState("owner@mydyson-lab.example");
  const [submitted, setSubmitted] = React.useState(false);

  // HEPA & Carbon Filter Lifecycle state
  const [hepaPct, setHepaPct] = React.useState(84);
  const [carbonPct, setCarbonPct] = React.useState(67);
  const [filterResetDone, setFilterResetDone] = React.useState(false);

  // Auto-Purify Air Quality & Acoustic Thresholds
  const [pmThreshold, setPmThreshold] = React.useState(25);
  const [vocSensitivity, setVocSensitivity] = React.useState<"sensitive" | "standard" | "heavy">(
    "standard"
  );
  const [nightCeiling, setNightCeiling] = React.useState(true);
  const [autoBoost, setAutoBoost] = React.useState(true);
  const [telemetryRate, setTelemetryRate] = React.useState<"1hz" | "5hz" | "15khz">("5hz");

  // MyDyson warranty & service scheduling state
  const [serviceBooked, setServiceBooked] = React.useState<Record<string, boolean>>({});

  const normalizedSerial = serial.trim().toUpperCase();
  const serialError = !/^[A-Z0-9]{3}-[A-Z]{2}-[A-Z0-9]{8}$/.test(normalizedSerial)
    ? isZh
      ? "序列号格式需符合 XXX-XX-XXXXXXXX（例如 E8A-UK-NHA4821A）。"
      : "Serial must match XXX-XX-XXXXXXXX format (e.g., E8A-UK-NHA4821A)."
    : undefined;

  const emailError =
    !email.includes("@") || !email.includes(".")
      ? isZh
        ? "请输入有效的 MyDyson 账户邮箱。"
        : "Enter a valid MyDyson account email."
      : undefined;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialError && !emailError) {
      setFleet((prev) => {
        if (prev.some((m) => m.serial === normalizedSerial)) return prev;
        return [
          {
            serial: normalizedSerial,
            model: normalizedSerial.startsWith("HD")
              ? "Supersonic Nural Intelligent Dryer"
              : normalizedSerial.startsWith("BP")
                ? "Purifier Big+Quiet"
                : "V15 Detect Precision Vacuum",
            registeredOn: "2026-11-24",
            warrantyUntil: "2028-11-24",
            firmware: "v4.2.1-uk",
          },
          ...prev,
        ];
      });
      setSubmitted(true);
    }
  };

  const handleFilterReset = () => {
    setHepaPct(100);
    setCarbonPct(100);
    setFilterResetDone(true);
  };

  const serviceTasks = [
    {
      id: "wash-hepa",
      due: "2026-12-10",
      titleZh: "冷水冲洗 V15 HEPA 滤网并静置晾干 24 小时",
      titleEn: "Cold-water rinse V15 HEPA cassette & air-dry 24h",
      tag: isZh ? "周期保养" : "ROUTINE",
    },
    {
      id: "gasket-check",
      due: "2027-01-18",
      titleZh: "整机密封胶圈与集尘筒压降检测",
      titleEn: "Whole-machine gasket seal & pressure-drop inspection",
      tag: isZh ? "质保巡检" : "GUARANTEE",
    },
    {
      id: "carbon-swap",
      due: "2027-04-05",
      titleZh: "Big+Quiet 钾碳滤层（K-Carbon）更换提醒",
      titleEn: "Big+Quiet K-Carbon NO₂ cassette replacement",
      tag: isZh ? "滤芯耗材" : "FILTER",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Support Banner */}
        <div
          style={{
            backgroundColor: "var(--dys-bg-card)",
            borderColor: "var(--dys-border)",
            borderRadius: "var(--dys-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AeroVortexMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                MYDYSON · HARDWARE REGISTRY & MAINTENANCE
              </div>
              <h1
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-lg font-bold tracking-[-0.02em]"
              >
                {isZh
                  ? "设备序列号注册、滤芯寿命与质保日程"
                  : "Machine Registration, Filter Lifecycle & Service"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DysonBadge tone="hepa">
              <ShieldCheck size={11} />
              <span>
                {fleet.length} {isZh ? "台在保设备" : "REGISTERED"}
              </span>
            </DysonBadge>
            <DysonBadge tone="copper">FW 4.2.1-UK</DysonBadge>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Machine Serial Registration + Registered Fleet */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <DysonCard
              indexCode="REG-01"
              title={
                isZh
                  ? "主机序列号注册 (XXX-XX-XXXXXXXX)"
                  : "Register Machine Serial (XXX-XX-XXXXXXXX)"
              }
            >
              <form onSubmit={handleRegister} className="space-y-4 p-5">
                <DysonInput
                  label={isZh ? "机身 13 位序列号" : "13-Character Machine Serial"}
                  value={serial}
                  onChange={(e) => {
                    setSerial(e.target.value);
                    setSubmitted(false);
                  }}
                  error={serialError}
                  hint={
                    isZh
                      ? "印制于机身底部电池仓或滤网铭牌（如 E8A-UK-NHA4821A）"
                      : "Printed behind the battery pack or base rating label (e.g. E8A-UK-NHA4821A)"
                  }
                />

                <DysonInput
                  type="email"
                  label={isZh ? "MyDyson 绑定邮箱" : "MyDyson Account Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  error={emailError}
                />

                {submitted && !serialError && !emailError && (
                  <DysonAlert
                    tone="clean"
                    title={
                      isZh ? "序列号注册与质保激活成功" : "Machine Registered & Guarantee Active"
                    }
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {isZh
                        ? `已绑定主机 ${normalizedSerial}，原厂质保与自动固件推送已开启。`
                        : `Bound machine ${normalizedSerial} with official guarantee & automatic firmware sync.`}
                    </span>
                  </DysonAlert>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <DysonButton
                    type="submit"
                    variant="primary"
                    size="md"
                    className="flex-1"
                    disabled={Boolean(serialError || emailError)}
                  >
                    <KeyRound size={14} />
                    <span>{isZh ? "验证并注册设备" : "Verify & Register"}</span>
                  </DysonButton>
                  <DysonButton
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setSerial("HD1-UK-NRL7720B");
                      setSubmitted(false);
                    }}
                  >
                    <span>{isZh ? "填入 Nural 示例" : "Sample Nural"}</span>
                  </DysonButton>
                </div>
              </form>
            </DysonCard>

            {/* Registered Machine Fleet List */}
            <DysonCard
              indexCode={`FLEET-02 · ${fleet.length}`}
              title={isZh ? "MyDyson 已登记设备清单" : "MyDyson Registered Hardware Fleet"}
            >
              <div className="divide-y divide-[var(--dys-border)] p-4">
                {fleet.map((unit) => (
                  <div
                    key={unit.serial}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div
                        style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink)" }}
                        className="dys-tabular text-xs font-bold"
                      >
                        {unit.serial}
                      </div>
                      <div
                        style={{ color: "var(--dys-ink-secondary)" }}
                        className="truncate text-xs font-medium"
                      >
                        {unit.model}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--dys-font-mono)",
                          color: "var(--dys-ink-muted)",
                        }}
                        className="text-[10px]"
                      >
                        {isZh ? "保修至" : "COVER UNTIL"} {unit.warrantyUntil} · {unit.firmware}
                      </div>
                    </div>
                    <DysonBadge tone="clean">{isZh ? "在保" : "ACTIVE"}</DysonBadge>
                  </div>
                ))}
              </div>
            </DysonCard>
          </div>

          {/* Right Column: HEPA/Carbon Gauges, Auto-Purify AQI Thresholds & Service Schedule */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* HEPA & Carbon Filter Lifecycle Gauges */}
            <DysonCard
              indexCode="FILTER-03"
              title={
                isZh ? "HEPA H13 与活性炭滤芯寿命仪表" : "HEPA H13 & K-Carbon Filter Lifecycle"
              }
              action={
                <DysonButton variant="outline" size="sm" onClick={handleFilterReset}>
                  <RefreshCw size={12} />
                  <span>{isZh ? "重置清洗寿命" : "Reset After Rinse"}</span>
                </DysonButton>
              }
            >
              <div className="space-y-4 p-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      name: isZh ? "HEPA H13 玻纤滤网" : "HEPA H13 Glass Media",
                      pct: hepaPct,
                      hours: hepaPct === 100 ? "500 hrs" : "412 hrs",
                      barColor: "var(--dys-hepa)",
                    },
                    {
                      name: isZh ? "K-Carbon 钾碳吸附层" : "K-Carbon VOC / NO₂",
                      pct: carbonPct,
                      hours: carbonPct === 100 ? "450 hrs" : "298 hrs",
                      barColor: "var(--dys-primary)",
                    },
                    {
                      name: isZh ? "催化分解甲醛滤网" : "Catalytic Formaldehyde",
                      pct: 100,
                      hours: isZh ? "终身免更换" : "Permanent",
                      barColor: "var(--dys-success)",
                    },
                  ].map((f) => (
                    <div
                      key={f.name}
                      style={{
                        backgroundColor: "var(--dys-bg-subtle)",
                        borderColor: "var(--dys-border)",
                        borderRadius: "var(--dys-radius-md)",
                      }}
                      className="space-y-2 border p-3.5"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <Wind size={13} style={{ color: f.barColor }} />
                        <span
                          style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink)" }}
                          className="dys-tabular text-sm font-bold"
                        >
                          {f.pct}%
                        </span>
                      </div>
                      <div className="text-xs font-semibold">{f.name}</div>
                      <div
                        style={{ backgroundColor: "var(--dys-bg-muted)" }}
                        className="h-2 w-full overflow-hidden rounded-full"
                      >
                        <div
                          style={{ width: `${f.pct}%`, backgroundColor: f.barColor }}
                          className="h-full transition-all duration-200"
                        />
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--dys-font-mono)",
                          color: "var(--dys-ink-muted)",
                        }}
                        className="text-[10px]"
                      >
                        {isZh ? "预计剩余" : "REMAINING"}: {f.hours}
                      </div>
                    </div>
                  ))}
                </div>

                {filterResetDone ? (
                  <DysonAlert
                    tone="hepa"
                    title={
                      isZh ? "滤芯计时器已校准至 100%" : "Filter Lifecycle Recalibrated to 100%"
                    }
                  >
                    {isZh
                      ? "机身传感器已完成压降基线重置，下一次冲洗提醒已顺延 30 天。"
                      : "Differential pressure baseline recalibrated; next rinse reminder scheduled in 30 days."}
                  </DysonAlert>
                ) : null}
              </div>
            </DysonCard>

            {/* Auto-Purify Air Quality Thresholds & Acoustic Controls */}
            <DysonCard
              indexCode="AQI-04"
              title={
                isZh
                  ? "自动净化空气质量阈值与声学上限"
                  : "Auto-Purify Air Quality & Acoustic Ceiling"
              }
              action={
                <DysonBadge tone="copper">
                  <Sliders size={11} />
                  <span>AUTO-PURIFY</span>
                </DysonBadge>
              }
            >
              <div className="space-y-4 p-5">
                {/* PM2.5 Trigger Threshold Slider */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">
                      {isZh ? "PM2.5 自动拉升风速触发阈值" : "PM2.5 Auto-Purify Trigger Threshold"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--dys-font-mono)",
                        color: "var(--dys-primary-ink)",
                      }}
                      className="dys-tabular font-bold"
                    >
                      {pmThreshold} µg/m³
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={pmThreshold}
                    onChange={(e) => setPmThreshold(Number(e.target.value))}
                    aria-label={isZh ? "调节 PM2.5 触发阈值" : "Adjust PM2.5 trigger threshold"}
                    style={{ accentColor: "var(--dys-primary)" }}
                    className="h-2 w-full cursor-pointer"
                  />
                  <div
                    style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                    className="flex justify-between text-[10px]"
                  >
                    <span>10 µg/m³ ({isZh ? "敏感" : "STRICT"})</span>
                    <span>25 µg/m³ (WHO)</span>
                    <span>50 µg/m³ ({isZh ? "宽容" : "RELAXED"})</span>
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--dys-border)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                >
                  <div>
                    <div className="text-[13px] font-semibold">
                      {isZh ? "VOC / NO₂ 气体响应灵敏度" : "VOC & NO₂ Gas Sensor Sensitivity"}
                    </div>
                    <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "控制厨房油烟与交通尾气引发的自动净化加速曲线"
                        : "Controls automatic ramp speed for cooking fumes & urban NO₂"}
                    </div>
                  </div>
                  <DysonSegmented
                    ariaLabel={isZh ? "气体灵敏度" : "Gas sensitivity"}
                    value={vocSensitivity}
                    onChange={setVocSensitivity}
                    options={[
                      { value: "sensitive", label: isZh ? "高敏" : "High" },
                      { value: "standard", label: isZh ? "标准" : "Std" },
                      { value: "heavy", label: isZh ? "强排" : "Heavy" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--dys-border)" }}
                  className="space-y-4 border-t pt-4"
                >
                  <DysonSwitch
                    checked={nightCeiling}
                    onChange={setNightCeiling}
                    label={isZh ? "夜间 44 dBA 声学上限锁" : "Nocturnal 44 dBA Acoustic Ceiling"}
                    description={
                      isZh
                        ? "22:00–07:00 自动限制叶轮上限转速并调暗 LCD 屏幕亮度。"
                        : "Caps impeller speed and dims LCD screen between 22:00–07:00."
                    }
                  />
                  <DysonSwitch
                    checked={autoBoost}
                    onChange={setAutoBoost}
                    label={isZh ? "PM0.1 突增自动切入 Boost" : "Auto-Engage Boost on PM0.1 Spike"}
                    description={
                      isZh
                        ? "光学微粒浓度超过设定阈值时自动拉升气流，回落后切回静音巡航。"
                        : "Escalates torque above the PM threshold and glides back once cleared."
                    }
                  />
                </div>

                <div
                  style={{ borderColor: "var(--dys-border)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                >
                  <div>
                    <div className="text-[13px] font-semibold">
                      {isZh ? "压电光学采样频率" : "Piezo Optical Telemetry Rate"}
                    </div>
                    <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "调节实时推送至 MyDyson 曲线的颗粒度"
                        : "Controls MyDyson particle graph sampling cadence"}
                    </div>
                  </div>
                  <DysonSegmented
                    ariaLabel={isZh ? "采样频率" : "Telemetry frequency"}
                    value={telemetryRate}
                    onChange={setTelemetryRate}
                    options={[
                      { value: "1hz", label: "1 Hz" },
                      { value: "5hz", label: "5 Hz" },
                      { value: "15khz", label: "15 kHz Raw" },
                    ]}
                  />
                </div>
              </div>
            </DysonCard>

            {/* MyDyson Warranty Service Schedule & Firmware Matrix */}
            <DysonCard
              indexCode="SERVICE-05"
              title={isZh ? "MyDyson 保养服务日程与固件检定" : "MyDyson Warranty Service Schedule"}
              action={
                <DysonBadge tone="clean">
                  <Wrench size={11} />
                  <span>{isZh ? "原厂质保生效" : "COVERED"}</span>
                </DysonBadge>
              }
            >
              <div className="space-y-4 p-4">
                <div className="space-y-2">
                  {serviceTasks.map((task) => {
                    const done = Boolean(serviceBooked[task.id]);
                    return (
                      <div
                        key={task.id}
                        style={{
                          backgroundColor: "var(--dys-bg-subtle)",
                          borderColor: "var(--dys-border)",
                          borderRadius: "var(--dys-radius-md)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              style={{
                                fontFamily: "var(--dys-font-mono)",
                                color: "var(--dys-ink-muted)",
                              }}
                              className="inline-flex items-center gap-1 text-[10px] font-semibold"
                            >
                              <Calendar size={11} />
                              {task.due}
                            </span>
                            <DysonBadge tone="neutral">{task.tag}</DysonBadge>
                          </div>
                          <div className="text-xs font-medium">
                            {isZh ? task.titleZh : task.titleEn}
                          </div>
                        </div>
                        <DysonButton
                          variant={done ? "outline" : "primary"}
                          size="sm"
                          onClick={() =>
                            setServiceBooked((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                          }
                        >
                          {done
                            ? isZh
                              ? "已设日历提醒"
                              : "Reminder Set"
                            : isZh
                              ? "加入保养日程"
                              : "Schedule"}
                        </DysonButton>
                      </div>
                    );
                  })}
                </div>

                <DysonSpecMatrix
                  locale={locale}
                  rows={[
                    {
                      parameter: isZh ? "数字马达控制固件" : "Digital Motor DSP Firmware",
                      value: "v4.2.1-uk",
                      tolerance: "CRC32 Verified",
                      status: isZh ? "最新" : "CURRENT",
                    },
                    {
                      parameter: isZh ? "自动净化触发基线" : "Auto-Purify Trigger",
                      value: `${pmThreshold} µg/m³ · ${vocSensitivity.toUpperCase()}`,
                      tolerance: nightCeiling ? "Night <= 44 dBA" : "Unrestricted",
                      status: isZh ? "已同步" : "SYNCED",
                    },
                    {
                      parameter: isZh ? "实时传感器推送频率" : "Active Telemetry Rate",
                      value: telemetryRate.toUpperCase(),
                      tolerance: `HEPA ${hepaPct}% / K-Carbon ${carbonPct}%`,
                      status: isZh ? "正常" : "NOMINAL",
                    },
                  ]}
                />
              </div>
            </DysonCard>
          </div>
        </div>
      </div>
    </div>
  );
}
