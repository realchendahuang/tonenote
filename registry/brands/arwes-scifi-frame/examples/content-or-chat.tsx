import { LockOpen, Radio, Send, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwFrame,
  ArwGauge,
  ArwIcon,
  ArwInput,
  type ArwLocale,
} from "../primitives";

interface TransmissionEntry {
  id: string;
  channel: "bridge" | "science";
  sender: string;
  time: string;
  tone: "cyan" | "amber" | "nominal";
  body: { zh: string; en: string };
}

const INITIAL_LOGS: TransmissionEntry[] = [
  {
    id: "m1",
    channel: "bridge",
    sender: "CMDR. VERA LIN",
    time: "08:14:22",
    tone: "cyan",
    body: {
      zh: "拉格朗日 L1 扇区已完成 45° 切角护盾校准，请求核对遥测波束同步率。",
      en: "Lagrange L1 sector completed 45-degree vector alignment. Confirm telemetry lock.",
    },
  },
  {
    id: "m2",
    channel: "bridge",
    sender: "HELIOS-AI // CORE",
    time: "08:14:49",
    tone: "nominal",
    body: {
      zh: "载体信号稳定在 99.84%，电光青与太阳琥珀双通道均无相位漂移。",
      en: "Carrier steady at 99.84%. Dual cyan/amber channels report zero phase drift.",
    },
  },
  {
    id: "m3",
    channel: "science",
    sender: "SPECTRO LAB-07",
    time: "08:16:05",
    tone: "amber",
    body: {
      zh: "日冕监测阵捕获高频脉冲，已切换至太阳琥珀冗余信道记录波形。",
      en: "Corona array captured a high-frequency burst; rerouted recording to solar amber channel.",
    },
  },
];

export default function ArwesSciFiFrameTransmission({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<"bridge" | "science">("bridge");
  const [logs, setLogs] = React.useState<TransmissionEntry[]>(INITIAL_LOGS);
  const [draft, setDraft] = React.useState("");
  const [decryptPct, setDecryptPct] = React.useState(88);

  const visibleLogs = logs.filter((l) => l.channel === channel);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setLogs((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        channel,
        sender: "OPERATOR // DECK-04",
        time: "08:18:30",
        tone: "cyan",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
    setDecryptPct(100);
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Channel & Decryption Rail */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <ArwFrame
              variant="octa"
              tone="cyan"
              title={isZh ? "子空间频道" : "SUBSPACE CHANNELS"}
              elevated
            >
              <div className="space-y-2">
                {[
                  {
                    id: "bridge" as const,
                    code: "CH-01 // BRIDGE",
                    desc: isZh ? "舰桥战术与导航通信" : "Bridge command & navigation",
                  },
                  {
                    id: "science" as const,
                    code: "CH-07 // SCIENCE",
                    desc: isZh ? "日冕光谱与深空遥测" : "Corona spectrum telemetry",
                  },
                ].map((ch) => {
                  const active = channel === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setChannel(ch.id)}
                      style={{
                        borderColor: active ? "var(--arw-border)" : "var(--arw-border-subtle)",
                        backgroundColor: active ? "var(--arw-cyan-soft)" : "var(--arw-bg-sunken)",
                      }}
                      className="block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-[var(--arw-focus)]"
                    >
                      <div className="arw-mono text-xs font-bold text-[var(--arw-cyan-text)]">
                        {ch.code}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--arw-ink-secondary)]">
                        {ch.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </ArwFrame>

            <ArwFrame
              variant="nefrex"
              tone="amber"
              title={isZh ? "信号解密模块" : "CIPHER DECRYPTOR"}
              elevated
            >
              <div className="space-y-3">
                <ArwGauge
                  value={decryptPct}
                  tone={decryptPct >= 100 ? "nominal" : "amber"}
                  label={isZh ? "量子报文完整性" : "QUANTUM PACKET LOCK"}
                />
                <ArwButton
                  size="sm"
                  variant="amber"
                  className="w-full"
                  onClick={() => setDecryptPct((v) => (v >= 100 ? 46 : Math.min(100, v + 18)))}
                >
                  <ArwIcon icon={LockOpen} size="xs" />
                  <span>{isZh ? "推进解密脉冲 (+18%)" : "STEP DECRYPTION (+18%)"}</span>
                </ArwButton>
              </div>
            </ArwFrame>
          </div>

          {/* Right Live Transmission Stream */}
          <div className="min-w-0 lg:col-span-8">
            <ArwFrame
              variant="kranox"
              tone="cyan"
              title={
                channel === "bridge"
                  ? isZh
                    ? "CH-01 舰桥实时通讯流"
                    : "CH-01 BRIDGE TRANSMISSION STREAM"
                  : isZh
                    ? "CH-07 日冕光谱简报流"
                    : "CH-07 CORONA SPECTRUM STREAM"
              }
              tag="AES-Q256"
            >
              <div className="space-y-4">
                <div className="space-y-3">
                  {visibleLogs.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        borderColor:
                          entry.tone === "amber" ? "var(--arw-amber)" : "var(--arw-border-subtle)",
                        backgroundColor: "var(--arw-bg-elevated)",
                      }}
                      className="border p-3.5"
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ArwIcon icon={Radio} size="xs" className="text-[var(--arw-cyan-text)]" />
                          <span className="arw-mono text-xs font-bold text-[var(--arw-ink)]">
                            {entry.sender}
                          </span>
                          <ArwBadge tone={entry.tone}>{entry.tone}</ArwBadge>
                        </div>
                        <span className="arw-mono text-[10.5px] text-[var(--arw-ink-muted)]">
                          UTC {entry.time}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                        {isZh ? entry.body.zh : entry.body.en}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Outgoing Command Composer */}
                <form
                  onSubmit={handleSend}
                  style={{ borderColor: "var(--arw-border-subtle)" }}
                  className="flex flex-col gap-2.5 border-t pt-4 sm:flex-row sm:items-end"
                >
                  <div className="min-w-0 flex-1">
                    <ArwInput
                      label={isZh ? "发送子空间指令报文" : "DISPATCH SUBSPACE TRANSMISSION"}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        isZh
                          ? "输入指令或状态回执并按发送..."
                          : "Enter tactical directive or acknowledgement..."
                      }
                    />
                  </div>
                  <ArwButton type="submit" variant="cyan" className="shrink-0">
                    <ArwIcon icon={Send} size="xs" />
                    <span>{isZh ? "发射报文" : "TRANSMIT"}</span>
                  </ArwButton>
                </form>

                <div className="arw-mono flex items-center gap-1.5 text-[10.5px] text-[var(--arw-nominal-text)]">
                  <ArwIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? "通道校验通过 · 所有文本色阶严格遵循 WCAG 2.1 AA"
                      : "CHANNEL VERIFIED · ALL TELEMETRY CONTRAST WCAG 2.1 AA"}
                  </span>
                </div>
              </div>
            </ArwFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
