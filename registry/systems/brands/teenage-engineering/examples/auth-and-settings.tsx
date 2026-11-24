import { Cpu, HardDrive, ShieldCheck, Usb } from "lucide-react";
import * as React from "react";
import {
  KlangverkMark,
  TgeBadge,
  TgeBanner,
  TgeButton,
  TgeInput,
  TgePanel,
  TgeSwitch,
} from "../primitives";

export default function TeenageEngineeringAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [serial, setSerial] = React.useState("KV1-4820-A9F2");
  const [rigLabel, setRigLabel] = React.useState("STOCKHOLM-UNIT-01");
  const [usbAudio32, setUsbAudio32] = React.useState(true);
  const [bleMidi, setBleMidi] = React.useState(true);
  const [tapeProtect, setTapeProtect] = React.useState(false);
  const [clickSync, setClickSync] = React.useState(true);
  const [pairedBanner, setPairedBanner] = React.useState(false);

  const serialTrimmed = serial.trim().toUpperCase();
  const serialValid = /^KV(?:1|6|133)-\d{4}-[A-Z0-9]{4}$/.test(serialTrimmed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialValid) {
      setPairedBanner(false);
      return;
    }
    setPairedBanner(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tge-bg)",
        color: "var(--tge-ink)",
        fontFamily: "var(--tge-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--tge-surface)",
          borderColor: "var(--tge-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <KlangverkMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="tge-silk text-[var(--tge-ink-muted)]">
                FIRMWARE UTILITY · USB-C CALIBRATION
              </div>
              <h1
                style={{ fontFamily: "var(--tge-font-display)" }}
                className="truncate text-base font-bold text-[var(--tge-ink)] sm:text-lg"
              >
                {isZh
                  ? "硬件序列号配对与 USB-C 音频校准"
                  : "Hardware Pairing & USB-C Audio Calibration"}
              </h1>
            </div>
          </div>
          <TgeBadge tone="mint" dot mono>
            OS 2.4.1 VERIFIED
          </TgeBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Hardware Serial Pairing Form */}
          <TgePanel
            className="lg:col-span-6"
            silkLabel="01 · DEVICE REGISTRATION & FIRMWARE LOCK"
            header={
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={15} style={{ color: "var(--tge-primary-ink)" }} />
                <span>{isZh ? "便携主机配对凭证" : "Field Unit Pairing Credentials"}</span>
              </span>
            }
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <TgeInput
                label={isZh ? "机身激光蚀刻序列号" : "Laser-Etched Hardware Serial"}
                value={serial}
                onChange={(e) => {
                  setSerial(e.target.value);
                  setPairedBanner(false);
                }}
                mono
                placeholder="KV1-4820-A9F2"
                error={
                  serialValid
                    ? undefined
                    : isZh
                      ? "格式错误：请输入 KV1 / KV6 / KV133 开头的完整序列号（如 KV1-4820-A9F2）"
                      : "Invalid format: enter a KV1 / KV6 / KV133 serial (e.g. KV1-4820-A9F2)"
                }
                hint={
                  serialValid
                    ? isZh
                      ? "格式匹配 CNC 铝壳底板校验位，可同步云端音色包。"
                      : "Matches CNC aluminum chassis checksum for firmware & patch sync."
                    : undefined
                }
              />

              <TgeInput
                label={isZh ? "主机工作站代号" : "Studio Rig Identifier"}
                value={rigLabel}
                onChange={(e) => setRigLabel(e.target.value)}
                mono
                hint={
                  isZh
                    ? "将显示于蓝牙 MIDI 广播名称与 USB-C 多轨声卡端点。"
                    : "Broadcast over BLE MIDI discovery and USB-C audio host ports."
                }
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <TgeButton type="submit" variant="primary" size="md" disabled={!serialValid}>
                  <Usb size={14} />
                  <span>{isZh ? "验证并配对主机" : "Verify & Pair Unit"}</span>
                </TgeButton>
                <TgeButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setSerial("KV1-4820-A9F2");
                    setRigLabel("STOCKHOLM-UNIT-01");
                    setPairedBanner(false);
                  }}
                >
                  {isZh ? "恢复出厂序列号" : "Reset Unit"}
                </TgeButton>
              </div>

              {pairedBanner ? (
                <TgeBanner
                  tone="mint"
                  title={isZh ? `已锁定主机 ${serialTrimmed}` : `Unit ${serialTrimmed} Paired`}
                  description={
                    isZh
                      ? `主机 "${rigLabel}" 已通过 USB-C 签名握手，随时可备份 4 轨磁带工程。`
                      : `Rig "${rigLabel}" passed USB-C handshake and is ready for 4-track tape backup.`
                  }
                />
              ) : null}
            </form>
          </TgePanel>

          {/* Right: Hardware Switches & Flush OLED Diagnostics */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <TgePanel
              silkLabel="02 · I/O & TAPE HARDWARE SWITCHES"
              header={
                <span className="inline-flex items-center gap-2">
                  <Cpu size={15} style={{ color: "var(--tge-cobalt-ink)" }} />
                  <span>{isZh ? "音频接口与保护开关" : "Audio I/O & Protection Toggles"}</span>
                </span>
              }
            >
              <div className="space-y-4">
                <TgeSwitch
                  checked={usbAudio32}
                  onChange={setUsbAudio32}
                  label={isZh ? "32-bit 浮点 USB-C 音频流" : "32-Bit Float USB-C Audio"}
                  description={
                    isZh
                      ? "48 kHz 无削波录音直通，消除外景动态过载风险。"
                      : "48 kHz clip-free floating-point stereo stream to desktop or mobile DAW."
                  }
                />
                <TgeSwitch
                  checked={bleMidi}
                  onChange={setBleMidi}
                  label={isZh ? "低延迟蓝牙 MIDI 广播" : "Low-Latency BLE MIDI"}
                  description={
                    isZh
                      ? "无线同步 Field 系列便携鼓机与主时钟节拍。"
                      : "Wireless clock & note sync across companion Field pocket rigs."
                  }
                />
                <TgeSwitch
                  checked={tapeProtect}
                  onChange={setTapeProtect}
                  label={isZh ? "4 轨母带写保护锁" : "4-Track Master Tape Write Lock"}
                  description={
                    isZh
                      ? "防止现场演出误触 REC 键覆盖已录制音轨。"
                      : "Prevents accidental live REC overwrites across all four virtual tape tracks."
                  }
                />
                <TgeSwitch
                  checked={clickSync}
                  onChange={setClickSync}
                  label={isZh ? "线路输出模拟同步脉冲" : "3.5mm Analog Sync Pulse"}
                  description={
                    isZh
                      ? "左声道输出 2 PPQN 同步信号，右声道输出单声道监听。"
                      : "Left channel carries 2 PPQN clock pulse while right carries mono audio."
                  }
                />
              </div>
            </TgePanel>

            <TgePanel
              silkLabel="03 · CHASSIS DIAGNOSTICS & OLED CALIBRATION"
              header={
                <span className="inline-flex items-center gap-2">
                  <HardDrive size={15} style={{ color: "var(--tge-ochre-ink)" }} />
                  <span>{isZh ? "机身闪存与编码器校准" : "Storage & Encoder Calibration"}</span>
                </span>
              }
            >
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: isZh ? "剩余电量" : "BATTERY", val: "94%", tone: "mint" as const },
                  { label: isZh ? "闪存占用" : "FLASH", val: "148 MB", tone: "cobalt" as const },
                  {
                    label: isZh ? "写保护" : "TAPE",
                    val: tapeProtect ? "LOCKED" : "ARMED",
                    tone: tapeProtect ? ("ochre" as const) : ("signal" as const),
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      backgroundColor: "var(--tge-elevated)",
                      borderColor: "var(--tge-hairline)",
                      borderRadius: "var(--tge-radius-sm)",
                    }}
                    className="border p-2.5 text-center"
                  >
                    <div className="tge-silk text-[var(--tge-ink-muted)]">{m.label}</div>
                    <div
                      style={{ fontFamily: "var(--tge-font-mono)" }}
                      className="tge-tabular mt-1.5 text-sm font-bold text-[var(--tge-ink)]"
                    >
                      {m.val}
                    </div>
                    <div className="mt-1.5 flex justify-center">
                      <TgeBadge tone={m.tone} mono>
                        OK
                      </TgeBadge>
                    </div>
                  </div>
                ))}
              </div>

              {/* Flush Pitch-Black OLED Audio Routing & 4-Channel Encoder Trim */}
              <div className="mt-4 space-y-2 border-t border-[var(--tge-hairline)] pt-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--tge-ink-muted)]">
                  <span>OLED · SIGNAL ROUTING & ENCODER TRIM</span>
                  <span>{usbAudio32 ? "32-BIT / 48 kHz" : "16-BIT / 44.1 kHz"}</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--tge-oled)",
                    borderColor: "var(--tge-line-strong)",
                    borderRadius: "var(--tge-radius-sm)",
                  }}
                  className="border p-3"
                >
                  <svg
                    viewBox="0 0 360 88"
                    className="h-22 w-full"
                    role="img"
                    aria-label={
                      isZh
                        ? "OLED 音频路由与四色编码器校准图"
                        : "OLED audio routing and four-encoder calibration schematic"
                    }
                  >
                    <line
                      x1="22"
                      y1="24"
                      x2="338"
                      y2="24"
                      stroke="var(--tge-oled-grid)"
                      strokeWidth="1.6"
                    />
                    <line
                      x1="22"
                      y1="24"
                      x2={usbAudio32 ? 338 : 220}
                      y2="24"
                      stroke="var(--tge-oled-orange)"
                      strokeWidth="2"
                    />
                    <rect
                      x="18"
                      y="12"
                      width="64"
                      height="24"
                      rx="2"
                      fill="var(--tge-oled)"
                      stroke="var(--tge-oled-orange)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="50"
                      y="27"
                      textAnchor="middle"
                      fill="var(--tge-oled-ink)"
                      fontSize="8.5"
                      fontFamily="var(--tge-font-mono)"
                    >
                      SYNTH DSP
                    </text>
                    <rect
                      x="136"
                      y="12"
                      width="76"
                      height="24"
                      rx="2"
                      fill="var(--tge-oled)"
                      stroke={bleMidi ? "var(--tge-oled-cobalt)" : "var(--tge-oled-muted)"}
                      strokeWidth="1.2"
                    />
                    <text
                      x="174"
                      y="27"
                      textAnchor="middle"
                      fill="var(--tge-oled-ink)"
                      fontSize="8.5"
                      fontFamily="var(--tge-font-mono)"
                    >
                      {bleMidi ? "BLE MIDI" : "MIDI OFF"}
                    </text>
                    <rect
                      x="264"
                      y="12"
                      width="76"
                      height="24"
                      rx="2"
                      fill="var(--tge-oled)"
                      stroke="var(--tge-oled-mint)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="302"
                      y="27"
                      textAnchor="middle"
                      fill="var(--tge-oled-ink)"
                      fontSize="8.5"
                      fontFamily="var(--tge-font-mono)"
                    >
                      USB-C OUT
                    </text>

                    {[
                      { x: 18, label: "ENC-1", val: 84, color: "var(--tge-oled-orange)" },
                      { x: 104, label: "ENC-2", val: 72, color: "var(--tge-oled-cobalt)" },
                      { x: 190, label: "ENC-3", val: 91, color: "var(--tge-oled-ochre)" },
                      { x: 276, label: "ENC-4", val: 66, color: "var(--tge-oled-mint)" },
                    ].map((enc) => (
                      <g key={enc.label}>
                        <text
                          x={enc.x}
                          y="56"
                          fill="var(--tge-oled-muted)"
                          fontSize="8"
                          fontFamily="var(--tge-font-mono)"
                        >
                          {enc.label}
                        </text>
                        <rect
                          x={enc.x}
                          y="62"
                          width="66"
                          height="8"
                          rx="1"
                          fill="var(--tge-oled-grid)"
                        />
                        <rect
                          x={enc.x}
                          y="62"
                          width={Math.round((66 * enc.val) / 100)}
                          height="8"
                          rx="1"
                          fill={enc.color}
                        />
                        <text
                          x={enc.x + 66}
                          y="56"
                          textAnchor="end"
                          fill="var(--tge-oled-ink)"
                          fontSize="8"
                          fontFamily="var(--tge-font-mono)"
                        >
                          {enc.val}%
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </TgePanel>
          </div>
        </div>
      </main>
    </div>
  );
}
