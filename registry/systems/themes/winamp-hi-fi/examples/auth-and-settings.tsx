import {
  CheckCircle2,
  Cpu,
  Headphones,
  KeyRound,
  LogOut,
  Radio,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import * as React from "react";
import {
  AmpChassisMark,
  AmpIcon,
  AmpInput,
  AmpLcdPanel,
  AmpLedBadge,
  AmpRackChassis,
  AmpRackTabs,
  AmpToggle,
  AmpTransportButton,
  type AmpLocale,
} from "../primitives";

type DriverMode = "wasapi" | "coreaudio" | "spdif";
type BufferSize = "64" | "128" | "256" | "512";

export default function WinampHiFiAuthAndSettings({ locale = "zh" }: { locale?: AmpLocale }) {
  const isZh = locale === "zh";
  const [handle, setHandle] = React.useState("SD-079");
  const [email, setEmail] = React.useState("audio@sonicdeck.fm");
  const [passkey, setPasskey] = React.useState("hifi-2026");
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    handle?: string;
    email?: string;
    passkey?: string;
  }>({});

  // Audio Engine Settings
  const [driver, setDriver] = React.useState<DriverMode>("coreaudio");
  const [bufferSize, setBufferSize] = React.useState<BufferSize>("128");
  const [replayGain, setReplayGain] = React.useState(true);
  const [gapless, setGapless] = React.useState(true);
  const [dither, setDither] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validateAndSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { handle?: string; email?: string; passkey?: string } = {};

    if (!/^SD-[A-Z0-9]{3,}$/i.test(handle.trim())) {
      nextErrors.handle = isZh
        ? "节点代号需以 SD- 开头且至少包含 3 位字母或数字（例如 SD-079）。"
        : "Relay handle must start with SD- followed by 3+ alphanumeric characters (e.g. SD-079).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的电台绑定邮箱地址。"
        : "Please enter a valid relay email address.";
    }
    if (passkey.trim().length < 8) {
      nextErrors.passkey = isZh
        ? "设备密钥至少需要 8 位字符。"
        : "Hardware passkey must be at least 8 characters long.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 450);
  };

  return (
    <div className="amp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Rack Banner */}
        <header className="amp-chassis flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <AmpChassisMark className="h-8 w-8 shrink-0 text-[var(--amp-ink)]" />
            <div className="min-w-0">
              <div className="amp-display text-sm font-bold tracking-[0.12em] uppercase">
                {isZh
                  ? "SONICDECK 2.9 · 电台凭证与音频引擎"
                  : "SONICDECK 2.9 · RELAY AUTH & ENGINE"}
              </div>
              <div className="amp-mono text-[10px] text-[var(--amp-ink-muted)]">
                {isZh
                  ? "本地无损独占驱动与加密串流节点管理"
                  : "EXCLUSIVE DAC OUTPUT & ENCRYPTED RELAY CREDENTIALS"}
              </div>
            </div>
          </div>
          <AmpLedBadge tone={signedIn ? "phosphor" : "amber"} pulse={signedIn}>
            {signedIn
              ? isZh
                ? `已连接 · ${handle.toUpperCase()}`
                : `ONLINE · ${handle.toUpperCase()}`
              : isZh
                ? "待认证节点"
                : "AUTH REQUIRED"}
          </AmpLedBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5: Stream Relay Sign-In with Validation */}
          <AmpRackChassis
            title={isZh ? "电台串流节点登录" : "SHOUTCAST RELAY SIGN-IN"}
            unitCode="AUTH-01"
            active={signedIn}
            className="lg:col-span-5"
          >
            {signedIn ? (
              <div className="space-y-4">
                <AmpLcdPanel>
                  <div className="mb-2 flex items-center gap-2 text-[var(--amp-lcd-ink)]">
                    <AmpIcon icon={CheckCircle2} size="sm" />
                    <span className="amp-mono text-xs font-bold uppercase">
                      {isZh ? "TLS 1.3 串流链路已握手" : "TLS 1.3 STREAM LINK VERIFIED"}
                    </span>
                  </div>
                  <div className="amp-mono space-y-1 text-[11px] text-[var(--amp-lcd-ink-soft)]">
                    <div>HANDLE: {handle.toUpperCase()}</div>
                    <div>EMAIL: {email}</div>
                    <div>BITRATE CAP: 1411 KBPS LOSSLESS</div>
                  </div>
                </AmpLcdPanel>

                <div className="flex flex-wrap gap-2">
                  <AmpTransportButton size="sm" variant="danger" onClick={() => setSignedIn(false)}>
                    <AmpIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "断开节点连接" : "Disconnect Relay"}</span>
                  </AmpTransportButton>
                </div>
              </div>
            ) : (
              <form onSubmit={validateAndSignIn} noValidate className="space-y-3.5">
                <AmpInput
                  label={isZh ? "电台节点代号 (SD-*)" : "RELAY HANDLE (SD-*)"}
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  error={errors.handle}
                  hint={isZh ? "示例格式：SD-079" : "Format example: SD-079"}
                  mono
                />
                <AmpInput
                  type="email"
                  label={isZh ? "绑定邮箱" : "RELAY EMAIL"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                  mono
                />
                <AmpInput
                  type="password"
                  label={isZh ? "硬件串流密钥（至少 8 位）" : "HARDWARE PASSKEY (8+ CHARS)"}
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  error={errors.passkey}
                  mono
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <AmpTransportButton
                    type="submit"
                    variant="phosphor"
                    loading={submitting}
                    className="flex-1"
                  >
                    <AmpIcon icon={KeyRound} size="xs" />
                    <span>
                      {submitting
                        ? isZh
                          ? "握手中..."
                          : "HANDSHAKING..."
                        : isZh
                          ? "校验并接入电台"
                          : "VERIFY & CONNECT"}
                    </span>
                  </AmpTransportButton>
                  <AmpTransportButton
                    size="sm"
                    onClick={() => {
                      setHandle("INVALID");
                      setEmail("bad-email");
                      setPasskey("123");
                    }}
                  >
                    {isZh ? "触发校验错误" : "Test Errors"}
                  </AmpTransportButton>
                </div>
              </form>
            )}

            {/* Live Hardware Identity Plate */}
            <div
              style={{
                backgroundColor: "var(--amp-bg-elevated)",
                borderColor: "var(--amp-border)",
                boxShadow: "var(--amp-shadow-bevel)",
              }}
              className="mt-5 rounded-[2px] border p-3.5"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="amp-mono inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-[var(--amp-phosphor-text)]">
                  <AmpIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "本机机架档案卡" : "LOCAL RACK PROFILE"}</span>
                </span>
                <span className="amp-mono text-[10px] text-[var(--amp-amber-text)]">v2.95</span>
              </div>
              <div className="amp-mono grid grid-cols-2 gap-2 text-[11px] text-[var(--amp-ink-secondary)]">
                <div>DRIVER: {driver.toUpperCase()}</div>
                <div>BUFFER: {bufferSize} MS</div>
                <div>REPLAYGAIN: {replayGain ? "ON" : "OFF"}</div>
                <div>GAPLESS: {gapless ? "ON" : "OFF"}</div>
              </div>
            </div>
          </AmpRackChassis>

          {/* Right 7: Audio Output & Hardware Preferences */}
          <AmpRackChassis
            title={isZh ? "音频输出驱动与 DSP 偏好" : "AUDIO ENGINE & OUTPUT ROUTING"}
            unitCode="DAC-24"
            className="lg:col-span-7"
            rightSlot={
              savedNotice ? (
                <AmpLedBadge tone="phosphor">
                  {isZh ? "已写入机架 EEPROM" : "SAVED TO RACK"}
                </AmpLedBadge>
              ) : null
            }
          >
            <div className="space-y-5">
              {/* Output Driver Selector */}
              <div>
                <div className="amp-mono mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--amp-ink-muted)]">
                  <AmpIcon icon={Headphones} size="xs" />
                  <span>{isZh ? "独占音频输出通道" : "EXCLUSIVE OUTPUT PATH"}</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: "coreaudio" as const,
                        name: "CoreAudio 24-bit",
                        spec: "96 kHz · Integer Mode",
                      },
                      {
                        id: "wasapi" as const,
                        name: "WASAPI Exclusive",
                        spec: "Bit-Perfect · 0 Mix",
                      },
                      {
                        id: "spdif" as const,
                        name: "Optical S/PDIF",
                        spec: "192 kHz · Pass-Through",
                      },
                    ] as const
                  ).map((item) => {
                    const active = driver === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setDriver(item.id);
                          setSavedNotice(false);
                        }}
                        style={{
                          backgroundColor: active ? "var(--amp-lcd-bg)" : "var(--amp-bg-elevated)",
                          borderColor: active ? "var(--amp-phosphor)" : "var(--amp-border)",
                          color: active ? "var(--amp-lcd-ink)" : "var(--amp-ink)",
                          boxShadow: active
                            ? "var(--amp-shadow-recessed)"
                            : "var(--amp-shadow-bevel)",
                        }}
                        className="amp-transition cursor-pointer rounded-[2px] border p-3 text-left focus-visible:outline-2 focus-visible:outline-[var(--amp-phosphor)]"
                      >
                        <div className="amp-display text-xs font-bold">{item.name}</div>
                        <div
                          className="amp-mono mt-1 text-[10px]"
                          style={{
                            color: active ? "var(--amp-lcd-muted)" : "var(--amp-ink-muted)",
                          }}
                        >
                          {item.spec}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Buffer Size Tabs */}
              <div>
                <div className="amp-mono mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--amp-ink-muted)]">
                  <AmpIcon icon={Cpu} size="xs" />
                  <span>{isZh ? "硬件时钟缓冲窗口" : "HARDWARE CLOCK BUFFER WINDOW"}</span>
                </div>
                <AmpRackTabs<BufferSize>
                  value={bufferSize}
                  onChange={(next) => {
                    setBufferSize(next);
                    setSavedNotice(false);
                  }}
                  items={[
                    { id: "64", label: "64 MS · LOW" },
                    { id: "128", label: "128 MS · STD" },
                    { id: "256", label: "256 MS · SAFE" },
                    { id: "512", label: "512 MS · RADIO" },
                  ]}
                />
              </div>

              {/* Physical Toggle Switches */}
              <div className="space-y-2.5">
                <div className="amp-mono flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--amp-ink-muted)]">
                  <AmpIcon icon={Sliders} size="xs" />
                  <span>{isZh ? "母带播放链路开关" : "PLAYBACK PIPELINE SWITCHES"}</span>
                </div>
                <AmpToggle
                  checked={replayGain}
                  onChange={(v) => {
                    setReplayGain(v);
                    setSavedNotice(false);
                  }}
                  label={
                    isZh ? "专辑级 ReplayGain 响度均衡" : "Album-Mode ReplayGain Normalization"
                  }
                  description={
                    isZh
                      ? "保持整张专辑曲目间原始动态比例，避免跨专辑音量骤变"
                      : "Preserves intra-album dynamics while leveling loud masters"
                  }
                />
                <AmpToggle
                  checked={gapless}
                  onChange={(v) => {
                    setGapless(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "现场专辑无缝切轨 (Gapless)" : "Gapless Live Album Playback"}
                  description={
                    isZh
                      ? "预读下一首音频帧，消除连续演出与电子混音间断"
                      : "Pre-buffers next track boundary for uninterrupted live sets"
                  }
                />
                <AmpToggle
                  checked={dither}
                  onChange={(v) => {
                    setDither(v);
                    setSavedNotice(false);
                  }}
                  tone="amber"
                  label={
                    isZh ? "TPDF 三角波抖动降噪 (16-Bit)" : "TPDF Triangular Dithering (16-Bit Out)"
                  }
                  description={
                    isZh
                      ? "仅当外接老式 16-bit DAC 时建议开启"
                      : "Recommended only when downsampling to legacy 16-bit DACs"
                  }
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--amp-border)] pt-4">
                <span className="amp-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--amp-ink-muted)]">
                  <AmpIcon icon={Radio} size="xs" />
                  <span>
                    {isZh ? "输出采样率自动跟随源母带" : "Auto sample-rate clock lock enabled"}
                  </span>
                </span>
                <AmpTransportButton variant="phosphor" onClick={() => setSavedNotice(true)}>
                  <span>{isZh ? "保存音频引擎设定" : "Commit Engine Config"}</span>
                </AmpTransportButton>
              </div>
            </div>
          </AmpRackChassis>
        </div>
      </div>
    </div>
  );
}
