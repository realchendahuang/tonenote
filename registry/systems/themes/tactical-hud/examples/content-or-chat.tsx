import { Lock, Radio, Send, ShieldCheck, Signal, Terminal } from "lucide-react";
import * as React from "react";
import {
  HudBadge,
  HudButton,
  HudChamferPanel,
  HudIcon,
  HudTelemetryBar,
  type HudTone,
} from "../primitives";

type Locale = "zh" | "en";
type ChannelId = "ALL" | "CMD-01" | "UAV-04" | "SEC-09" | "SAT-LINK";

interface CommsPacket {
  id: string;
  channel: Exclude<ChannelId, "ALL">;
  time: string;
  callsign: string;
  snr: string;
  tone: HudTone;
  hex: string;
  zh: string;
  en: string;
}

const INITIAL_PACKETS: CommsPacket[] = [
  {
    id: "pkt-1",
    channel: "CMD-01",
    time: "14:21:08",
    callsign: "ORBIT-ACTUAL",
    snr: "+29.1 dB",
    tone: "cyan",
    hex: "0xA9 0x4F 0x11 0x8C 0x00 0xE2 0x7A 0x31",
    zh: "全体编队确认进入低轨 418KM 静默巡航姿态，密钥轮换周期 180 秒。",
    en: "All wings confirm entry into 418 KM low-orbit quiet cruise. Cipher rotation interval 180s.",
  },
  {
    id: "pkt-2",
    channel: "UAV-04",
    time: "14:23:42",
    callsign: "VANGUARD-4",
    snr: "+24.6 dB",
    tone: "green",
    hex: "0x7E 0x22 0x9B 0x04 0xF1 0x3D 0x88 0x10",
    zh: "扇区 B2 光电与合成孔径雷达回传完成，未发现地形遮挡异常。",
    en: "Sector B2 optical + SAR sweep transmitted. Zero terrain occlusion detected along corridor.",
  },
  {
    id: "pkt-3",
    channel: "SEC-09",
    time: "14:25:15",
    callsign: "AEGIS-WATCH",
    snr: "+19.8 dB",
    tone: "crimson",
    hex: "0xFF 0x2A 0x55 0xC0 0x99 0x14 0x07 0xDE",
    zh: "警告：方位 132° 捕获未认证高频信标，正在比对加密应答指纹。",
    en: "ALERT: Unverified high-frequency beacon acquired on bearing 132°. Matching IFF signature.",
  },
  {
    id: "pkt-4",
    channel: "SAT-LINK",
    time: "14:26:59",
    callsign: "RELAY-09",
    snr: "+27.4 dB",
    tone: "amber",
    hex: "0x4C 0x80 0xEE 0x0A 0x51 0x6B 0x12 0x9F",
    zh: "极地太阳风扰动上升 6%，前向纠错码率已自动提升至 FEC 3/4。",
    en: "Polar solar flux rose 6%; forward error correction automatically shifted to FEC 3/4.",
  },
];

const CHANNELS: ChannelId[] = ["ALL", "CMD-01", "UAV-04", "SEC-09", "SAT-LINK"];

export default function TacticalHudContentExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";
  const [activeChannel, setActiveChannel] = React.useState<ChannelId>("ALL");
  const [packets, setPackets] = React.useState<CommsPacket[]>(INITIAL_PACKETS);
  const [expandedHexId, setExpandedHexId] = React.useState<string | null>("pkt-3");
  const [draft, setDraft] = React.useState("");

  const visiblePackets = React.useMemo(() => {
    if (activeChannel === "ALL") return packets;
    return packets.filter((p) => p.channel === activeChannel);
  }, [activeChannel, packets]);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const targetChan: Exclude<ChannelId, "ALL"> =
      activeChannel === "ALL" ? "CMD-01" : activeChannel;
    const nextPacket: CommsPacket = {
      id: `pkt-${Date.now()}`,
      channel: targetChan,
      time: `14:28:${String(12 + (packets.length % 45)).padStart(2, "0")}`,
      callsign: "OPERATOR-01",
      snr: "+30.2 dB",
      tone: targetChan === "SEC-09" ? "crimson" : "cyan",
      hex: "0x1A 0xC4 0x90 0x77 0xB2 0x08 0x5E 0x41",
      zh: text,
      en: text,
    };
    setPackets((prev) => [...prev, nextPacket]);
    setDraft("");
  };

  return (
    <div className="hud-cockpit min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-4">
        {/* Top Encrypted Comms Header */}
        <HudChamferPanel chamfer="sm" tone="cyan" innerClassName="px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <HudIcon icon={Radio} size="md" className="text-[var(--hud-cyan-ink)]" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="truncate text-sm font-bold tracking-[0.06em] text-[var(--hud-ink)] uppercase"
                >
                  {isZh ? "任务加密通联与遥测日志流" : "MISSION COMMS & ENCRYPTED TELEMETRY STREAM"}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  CIPHER AES-256-GCM · KEY EPOCH #409 · ZERO PACKET LOSS
                </div>
              </div>
            </div>

            <HudBadge tone="green" pulse>
              <HudIcon icon={Lock} size="xs" />
              ENCRYPTED LINK
            </HudBadge>
          </div>
        </HudChamferPanel>

        {/* Live Channel Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {CHANNELS.map((chan) => {
            const active = activeChannel === chan;
            return (
              <button
                key={chan}
                type="button"
                onClick={() => setActiveChannel(chan)}
                className={[
                  "hud-btn hud-chamfer-sm border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase",
                  active
                    ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                    : "border-[var(--hud-border)] bg-[var(--hud-bg-panel)] text-[var(--hud-ink-muted)] hover:text-[var(--hud-ink)]",
                ].join(" ")}
              >
                {chan}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Main Encrypted Telemetry Log & Command Composer */}
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              reticles
              code={`FEED:${activeChannel}`}
              title={isZh ? "实时报文解码流" : "DECRYPTED TELEMETRY LOG"}
              rightSlot={
                <span className="font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  {visiblePackets.length} FRAMES
                </span>
              }
              innerClassName="space-y-3 p-4"
            >
              <div className="space-y-2.5">
                {visiblePackets.map((pkt) => {
                  const showHex = expandedHexId === pkt.id;
                  return (
                    <article
                      key={pkt.id}
                      className="hud-lock-in space-y-2 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <HudBadge tone={pkt.tone}>{pkt.channel}</HudBadge>
                          <span className="font-mono text-xs font-bold text-[var(--hud-ink)]">
                            {pkt.callsign}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                          <span>SNR {pkt.snr}</span>
                          <span>{pkt.time}Z</span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-[var(--hud-ink-secondary)]">
                        {isZh ? pkt.zh : pkt.en}
                      </p>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setExpandedHexId(showHex ? null : pkt.id)}
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[var(--hud-cyan-ink)] uppercase hover:underline"
                        >
                          <HudIcon icon={Terminal} size="xs" />
                          {showHex
                            ? isZh
                              ? "隐藏原始 HEX 帧"
                              : "HIDE RAW HEX"
                            : isZh
                              ? "检视原始 HEX 帧"
                              : "INSPECT RAW HEX"}
                        </button>
                        <span className="font-mono text-[9px] text-[var(--hud-green-ink)]">
                          HMAC OK
                        </span>
                      </div>

                      {showHex ? (
                        <div className="overflow-x-auto border border-[var(--hud-border-soft)] bg-[var(--hud-bg-panel)] px-2.5 py-2 font-mono text-[10px] text-[var(--hud-cyan-ink)] tabular-nums">
                          FRAME [{pkt.channel}] :: {pkt.hex}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>

              {/* Authenticated Command Dispatch Input */}
              <form
                onSubmit={handleDispatch}
                className="flex flex-col gap-2 border-t border-[var(--hud-border-soft)] pt-3 sm:flex-row"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? `向 ${activeChannel === "ALL" ? "CMD-01" : activeChannel} 签发加密指令...`
                      : `Transmit signed directive on ${activeChannel === "ALL" ? "CMD-01" : activeChannel}...`
                  }
                  className="min-w-0 flex-1 border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] px-3 py-2 font-mono text-xs text-[var(--hud-ink)] placeholder:text-[var(--hud-ink-muted)] focus:border-[var(--hud-cyan)] focus:outline-none"
                />
                <HudButton type="submit" variant="primary" size="md">
                  <HudIcon icon={Send} size="xs" />
                  {isZh ? "加密签发" : "TRANSMIT"}
                </HudButton>
              </form>
            </HudChamferPanel>
          </div>

          {/* Right Channel Integrity & Relay Diagnostics */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              code="RELAY-QA"
              title={isZh ? "链路完整性遥测" : "CHANNEL INTEGRITY"}
              rightSlot={
                <HudIcon icon={Signal} size="xs" className="text-[var(--hud-green-ink)]" />
              }
              innerClassName="space-y-3.5 p-4"
            >
              <HudTelemetryBar label="UPLINK SIGNAL" value={94} segments={12} tone="cyan" />
              <HudTelemetryBar label="CRYPTO ENTROPY" value={99} segments={12} tone="green" />
              <HudTelemetryBar label="SOLAR INTERFERENCE" value={24} segments={12} tone="amber" />

              <div className="space-y-2 border-t border-[var(--hud-border-soft)] pt-3 font-mono text-[11px]">
                <div className="text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                  {isZh ? "在线呼号编队" : "ACTIVE CALLSIGNS"}
                </div>
                {[
                  { id: "ORBIT-ACTUAL", role: "HQ", tone: "cyan" as HudTone },
                  { id: "VANGUARD-4", role: "UAV", tone: "green" as HudTone },
                  { id: "AEGIS-WATCH", role: "SEC", tone: "crimson" as HudTone },
                  { id: "RELAY-09", role: "SAT", tone: "amber" as HudTone },
                ].map((unit) => (
                  <div
                    key={unit.id}
                    className="flex items-center justify-between border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] px-2.5 py-1.5"
                  >
                    <span className="truncate font-semibold text-[var(--hud-ink)]">{unit.id}</span>
                    <HudBadge tone={unit.tone}>{unit.role}</HudBadge>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border border-[var(--hud-cyan-border)] bg-[var(--hud-cyan-tint)] p-2.5 font-mono text-[10px] text-[var(--hud-cyan-ink)]">
                <HudIcon icon={ShieldCheck} size="sm" />
                <span>
                  {isZh
                    ? "所有报文均附带零知识签章与时戳防重放。"
                    : "All frames carry hardware HMAC + anti-replay epoch."}
                </span>
              </div>
            </HudChamferPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
