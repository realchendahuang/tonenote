import { CheckCircle2, Flag, Gauge, KeyRound, ShieldAlert } from "lucide-react";
import * as React from "react";
import {
  PorscheButton,
  PorscheCard,
  PorscheHeader,
  PorscheSegmentedControl,
  PorscheSwitch,
  PorscheTag,
  PorscheTextField,
} from "../primitives";

const CIRCUITS = {
  nordschleife: {
    name: "Nürburgring Nordschleife",
    length: "20.832 km",
    bestLap: "6:49.328",
    delta: "-1.42 s",
    sectors: ["1:42.1", "2:08.4", "1:36.9", "1:21.9"],
    targetBar: "2.0 / 2.2 bar",
  },
  hockenheim: {
    name: "Hockenheimring GP",
    length: "4.574 km",
    bestLap: "1:45.180",
    delta: "-0.64 s",
    sectors: ["0:22.4", "0:46.8", "0:35.9", "—"],
    targetBar: "2.1 / 2.3 bar",
  },
  spa: {
    name: "Spa-Francorchamps",
    length: "7.004 km",
    bestLap: "2:24.912",
    delta: "-0.88 s",
    sectors: ["0:41.2", "1:04.1", "0:39.6", "—"],
    targetBar: "2.0 / 2.2 bar",
  },
};

export default function PorscheAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [driverEmail, setDriverEmail] = React.useState("k.meier@stuttgart-dynamics.de");
  const [vinCode, setVinCode] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [vinError, setVinError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);
  const [circuitId, setCircuitId] = React.useState<keyof typeof CIRCUITS>("nordschleife");

  const [prefs, setPrefs] = React.useState({
    metricUnits: true,
    redlineChime: true,
    lapTelemetrySync: true,
    pitLimiter: false,
  });

  const circuit = CIRCUITS[circuitId];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let failed = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(driverEmail.trim())) {
      setEmailError(
        isZh ? "请输入有效的车主 ID 电子邮箱。" : "Enter a valid Driver ID email address."
      );
      failed = true;
    } else {
      setEmailError(null);
    }

    if (!/^SD91-\d{4}$/.test(vinCode.trim().toUpperCase())) {
      setVinError(
        isZh
          ? "请输入 8 位交付识别码（格式 SD91-0000，例如 SD91-4420）。"
          : "Enter a valid commission code in format SD91-0000 (e.g. SD91-4420)."
      );
      failed = true;
    } else {
      setVinError(null);
    }

    if (failed) {
      setVerified(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <PorscheHeader locale={locale} activeNav="telemetry" />

      <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-7 sm:px-8 lg:grid-cols-12">
        {/* Left: Driver ID Verification & Paired Vehicle Key Card */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <PorscheCard surface="canvas" className="space-y-5 p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--prs-ink-muted)] uppercase">
                  MY GARAGE ACCESS
                </div>
                <h1
                  style={{ fontFamily: "var(--prs-font-display)" }}
                  className="text-lg font-bold tracking-[-0.02em]"
                >
                  {isZh ? "车主 ID 与车辆绑定" : "Driver ID & Vehicle Pairing"}
                </h1>
              </div>
              <PorscheTag tone={verified ? "success" : "neutral"}>
                {verified ? (isZh ? "已绑定" : "Linked") : isZh ? "待验证" : "Unlinked"}
              </PorscheTag>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <PorscheTextField
                id="prs-driver-email"
                type="email"
                label={isZh ? "车主电子邮箱" : "Driver ID Email"}
                value={driverEmail}
                onChange={(e) => {
                  setDriverEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                error={emailError}
              />

              <PorscheTextField
                id="prs-commission-code"
                label={isZh ? "工厂交付识别码" : "Factory Commission Code"}
                value={vinCode}
                onChange={(e) => {
                  setVinCode(e.target.value.toUpperCase());
                  if (vinError) setVinError(null);
                }}
                placeholder="SD91-4420"
                error={vinError}
                hint={
                  isZh
                    ? "输入交付识别码（如 SD91-4420）以同步座舱遥测与数字钥匙"
                    : "Enter commission code (e.g. SD91-4420) to sync telemetry & digital key"
                }
              />

              {emailError || vinError ? (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "var(--prs-racing-red-soft)",
                    borderColor: "var(--prs-border-error)",
                    borderRadius: "var(--prs-radius-sm)",
                    color: "var(--prs-racing-red-ink)",
                  }}
                  className="border px-3.5 py-2 text-xs font-semibold"
                >
                  {isZh
                    ? "请修正上方标记的车主邮箱或交付识别码。"
                    : "Please correct the highlighted Driver ID or commission code above."}
                </div>
              ) : null}

              <PorscheButton
                type="submit"
                variant="primary"
                loading={submitting}
                className="w-full"
              >
                <KeyRound size={15} />
                <span>
                  {submitting
                    ? isZh
                      ? "核验车辆钥匙…"
                      : "Verifying Key…"
                    : isZh
                      ? "绑定座舱遥测账号"
                      : "Link Cockpit Telemetry"}
                </span>
              </PorscheButton>

              {verified ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--prs-success-soft)",
                    color: "var(--prs-success-ink)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold"
                >
                  <CheckCircle2 size={15} />
                  <span>
                    {isZh
                      ? `车辆 ${vinCode} 已同步至车主账户。`
                      : `Vehicle ${vinCode} paired with Driver ID.`}
                  </span>
                </div>
              ) : null}
            </form>
          </PorscheCard>
        </div>

        {/* Right: Track Precision Lap Board + Cockpit Telemetry Switches */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Dark Studio Circuit Lap Telemetry Card */}
          <div
            style={{
              backgroundColor: "var(--prs-stage-bg)",
              borderColor: "var(--prs-stage-border)",
              color: "var(--prs-stage-ink)",
              borderRadius: "var(--prs-radius-md)",
            }}
            className="space-y-4 border p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Flag size={15} className="text-[#d5001c]" />
                <span className="font-mono text-xs font-bold tracking-[0.1em] uppercase">
                  TRACK PRECISION · CIRCUIT TELEMETRY
                </span>
              </div>
              <PorscheSegmentedControl
                ariaLabel="Circuit"
                value={circuitId}
                onChange={setCircuitId}
                options={[
                  { value: "nordschleife", label: "Nordschleife" },
                  { value: "hockenheim", label: "Hockenheim" },
                  { value: "spa", label: "Spa" },
                ]}
              />
            </div>

            <div className="prs-tabular grid gap-4 border-y border-[#2c2e36] py-4 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[10px] text-[#a3a6b2]">
                  BEST LAP · {circuit.length}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#fbfcff]">
                  {circuit.bestLap}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#a3a6b2]">REF DELTA</div>
                <div className="mt-1 font-mono text-2xl font-bold text-[#7ae072]">
                  {circuit.delta}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#a3a6b2]">HOT TIRE TARGET</div>
                <div className="mt-1 font-mono text-xl font-bold text-[#fbfcff]">
                  {circuit.targetBar}
                </div>
              </div>
            </div>

            <div className="prs-tabular grid grid-cols-4 gap-2 font-mono text-xs">
              {circuit.sectors.map((sec, idx) => (
                <div key={idx} className="rounded-[4px] bg-[#16171c] px-3 py-2">
                  <div className="text-[10px] text-[#a3a6b2]">S{idx + 1}</div>
                  <div className="font-bold text-[#fbfcff]">{sec}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cockpit Telemetry & Track Alert Preferences */}
          <PorscheCard surface="surface" className="space-y-4 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  style={{ fontFamily: "var(--prs-font-display)" }}
                  className="text-lg font-bold tracking-[-0.02em]"
                >
                  {isZh ? "座舱遥测与赛道警示偏好" : "Cockpit Telemetry & Track Alerts"}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--prs-ink-muted)]">
                  {isZh
                    ? "仅在触及制动温度或红区转速阈值时激活竞速红警示。"
                    : "Racing Red alerts engage strictly on brake-temp or redline thresholds."}
                </p>
              </div>
              <Gauge size={18} strokeWidth={1.65} />
            </div>

            <div className="space-y-3">
              {[
                {
                  key: "metricUnits" as const,
                  zhTitle: "公制工程单位 (km/h · kW · bar)",
                  enTitle: "Metric Telemetry Units (km/h · kW · bar)",
                  zhDesc: "关闭后切换为英制 mph / hp / psi",
                  enDesc: "Disable to switch to imperial mph / hp / psi",
                },
                {
                  key: "redlineChime" as const,
                  zhTitle: "8,800 RPM 升挡红区声光提示",
                  enTitle: "8,800 RPM Shift-Point Redline Alert",
                  zhDesc: "在赛道模式下提前 200 转触发仪表红线提示",
                  enDesc: "Triggers cockpit redline bar 200 RPM prior to cutoff",
                },
                {
                  key: "lapTelemetrySync" as const,
                  zhTitle: "自动云端同步赛道单圈遥测",
                  enTitle: "Auto-Sync Circuit Lap Telemetry",
                  zhDesc: "记录 G 值轨迹、制动压力与转向角数据",
                  enDesc: "Records G-force trace, brake pressure, and steering angle",
                },
                {
                  key: "pitLimiter" as const,
                  zhTitle: "维修区 60 km/h 电子限速开关",
                  enTitle: "Pit-Lane 60 km/h Speed Limiter",
                  zhDesc: "进入维修区通道时防止超速判罚",
                  enDesc: "Prevents pit-lane speed infractions during track days",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  style={{
                    backgroundColor: "var(--prs-bg-canvas)",
                    borderColor: "var(--prs-border)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-4 border p-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--prs-ink)]">
                      {item.key === "redlineChime" ? (
                        <ShieldAlert size={14} className="text-[var(--prs-racing-red-ink)]" />
                      ) : null}
                      <span>{isZh ? item.zhTitle : item.enTitle}</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--prs-ink-muted)]">
                      {isZh ? item.zhDesc : item.enDesc}
                    </p>
                  </div>
                  <PorscheSwitch
                    checked={prefs[item.key]}
                    onChange={(next) => setPrefs((prev) => ({ ...prev, [item.key]: next }))}
                    label={isZh ? item.zhTitle : item.enTitle}
                  />
                </div>
              ))}
            </div>
          </PorscheCard>
        </div>
      </div>
    </div>
  );
}
