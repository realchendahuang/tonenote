import { CheckCircle2, KeyRound, ShieldCheck, Sliders } from "lucide-react";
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

export default function DysonAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [serial, setSerial] = React.useState("AV-X15-8842");
  const [email, setEmail] = React.useState("ops@aerovortex.example");
  const [submitted, setSubmitted] = React.useState(false);
  const [nightCeiling, setNightCeiling] = React.useState(true);
  const [autoBoost, setAutoBoost] = React.useState(true);
  const [telemetryRate, setTelemetryRate] = React.useState<"1hz" | "5hz" | "15khz">("5hz");

  const serialError = !/^[A-Z]{2}-[A-Z0-9]{3}-[0-9]{4}$/i.test(serial.trim())
    ? isZh
      ? "序列号格式需符合 XX-XXX-0000（例如 AV-X15-8842）。"
      : "Serial must match XX-XXX-0000 format (e.g., AV-X15-8842)."
    : undefined;

  const emailError =
    !email.includes("@") || !email.includes(".")
      ? isZh
        ? "请输入有效的工程注册邮箱。"
        : "Enter a valid engineering account email."
      : undefined;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialError && !emailError) {
      setSubmitted(true);
    }
  };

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
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Hardware Serial Auth */}
          <div className="min-w-0 lg:col-span-5">
            <DysonCard
              indexCode="AUTH-01"
              title={isZh ? "主机序列号注册与实验室鉴权" : "Hardware Serial & Lab Sign-In"}
            >
              <form onSubmit={handleRegister} className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                  <AeroVortexMark className="h-9 w-9" />
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--dys-font-display)" }}
                      className="text-sm font-bold"
                    >
                      AeroVortex Hardware Registry
                    </div>
                    <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "绑定机身序列号以同步固件与 HEPA 检定报告"
                        : "Bind serial number for firmware & HEPA telemetry"}
                    </div>
                  </div>
                </div>

                <DysonInput
                  label={isZh ? "机身序列号 (Serial ID)" : "Machine Serial ID"}
                  value={serial}
                  onChange={(e) => {
                    setSerial(e.target.value);
                    setSubmitted(false);
                  }}
                  error={serialError}
                  hint={isZh ? "位于集尘筒底部阳极铝铭牌" : "Stamped on the anodized base plate"}
                />

                <DysonInput
                  type="email"
                  label={isZh ? "工程账户邮箱" : "Engineering Account Email"}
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
                    title={isZh ? "序列号校验通过" : "Hardware Authenticated"}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {isZh
                        ? `已绑定主机 ${serial.toUpperCase()}（5 年精密马达质保已激活）。`
                        : `Bound machine ${serial.toUpperCase()} with active 5-year precision motor coverage.`}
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
                    <span>{isZh ? "验证并绑定主机" : "Verify & Bind Machine"}</span>
                  </DysonButton>
                  <DysonButton
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setSerial("AV-X15-8842");
                      setEmail("ops@aerovortex.example");
                      setSubmitted(false);
                    }}
                  >
                    <span>{isZh ? "示例填充" : "Sample"}</span>
                  </DysonButton>
                </div>
              </form>
            </DysonCard>
          </div>

          {/* Right: Calibration Settings & Warranty Matrix */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <DysonCard
              indexCode="CALIB-02"
              title={isZh ? "声学上限与 HEPA 校准策略" : "Acoustic Ceiling & HEPA Calibration"}
              action={
                <DysonBadge tone="copper">
                  <Sliders size={11} />
                  <span>FW 4.2.1</span>
                </DysonBadge>
              }
            >
              <div className="space-y-4 p-5">
                <DysonSwitch
                  checked={nightCeiling}
                  onChange={setNightCeiling}
                  label={isZh ? "夜间 44 dBA 声学上限锁" : "Nocturnal 44 dBA Acoustic Ceiling"}
                  description={
                    isZh
                      ? "22:00–07:00 自动限制叶轮上限转速，保持卧室环境静谧。"
                      : "Caps impeller speed between 22:00–07:00 to hold acoustic floor <= 44 dBA."
                  }
                />
                <div style={{ borderColor: "var(--dys-border)" }} className="border-t pt-4">
                  <DysonSwitch
                    checked={autoBoost}
                    onChange={setAutoBoost}
                    label={isZh ? "PM0.1 突增自动切入 Boost" : "Auto-Engage Boost on PM0.1 Spike"}
                    description={
                      isZh
                        ? "光学计数超过 25 µg/m³ 时瞬时拉升气动功率并在净化后回落。"
                        : "Automatically escalates torque above 25 µg/m³ and steps down once cleared."
                    }
                  />
                </div>
                <div
                  style={{ borderColor: "var(--dys-border)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                >
                  <div>
                    <div style={{ color: "var(--dys-ink)" }} className="text-[13px] font-semibold">
                      {isZh ? "光学传感器采样频率" : "Optical Sensor Telemetry Rate"}
                    </div>
                    <div style={{ color: "var(--dys-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "决定微粒计数曲线的实时推送颗粒度"
                        : "Controls diffraction counter reporting interval"}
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

            <DysonCard
              indexCode="CERT-03"
              title={isZh ? "核心模组固件与质保检定表" : "Subsystem Firmware & Warranty Matrix"}
              action={
                <DysonBadge tone="clean">
                  <ShieldCheck size={11} />
                  <span>{isZh ? "整机在保" : "ACTIVE"}</span>
                </DysonBadge>
              }
            >
              <div className="p-4">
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
                      parameter: isZh ? "HEPA H13 滤芯剩余寿命" : "HEPA H13 Cassette Remaining",
                      value: "84% (412 hrs)",
                      tolerance: "Replace < 10%",
                      status: isZh ? "良好" : "HEALTHY",
                    },
                    {
                      parameter: isZh ? "当前光学采样速率" : "Active Telemetry Rate",
                      value: telemetryRate.toUpperCase(),
                      tolerance: nightCeiling ? "Night <= 44 dBA" : "Unrestricted",
                      status: isZh ? "已同步" : "SYNCED",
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
