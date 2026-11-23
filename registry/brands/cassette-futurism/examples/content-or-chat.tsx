import {
  Activity,
  Disc,
  FastForward,
  Play,
  Radio,
  Rewind,
  RotateCcw,
  Send,
  Signal,
  Square,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CstBadge,
  CstButton,
  CstChassisPanel,
  CstFlipSwitch,
  CstIcon,
  CstLed,
  CstTabs,
  CstTapeReel,
  type CstLocale,
  type CstTapeMode,
} from "../primitives";

type TrackChannel = "trk1" | "trk2" | "trk3";

interface TerminalEntry {
  id: string;
  met: string;
  footage: string;
  kind: "cmd" | "ack" | "relay" | "warn";
  code: string;
  text: string | { zh: string; en: string };
}

const PRESET_COMMANDS = [
  {
    code: "PING S-BAND",
    replyZh: "金石地面站回波锁定 · 往返延迟 184 MS · 载波 SNR +18.2 DB。",
    replyEn: "GOLDSTONE ECHO LOCKED · RTT 184 MS · CARRIER SNR +18.2 DB.",
  },
  {
    code: "DUMP TELEM",
    replyZh: "已将 TRK-1 遥测帧块 #408–#419 写入下行缓冲，奇偶校验 0 错。",
    replyEn: "QUEUED TRK-1 FRAMES #408–#419 TO DOWNLINK BUFFER · 0 PARITY ERRORS.",
  },
  {
    code: "SYNC GYRO",
    replyZh: "星敏感器视轴校准完毕 · 三轴漂移修正 +0.02 DEG/HR。",
    replyEn: "STAR-TRACKER BORESIGHT SYNCED · 3-AXIS DRIFT TRIM +0.02 DEG/HR.",
  },
  {
    code: "MARK REEL",
    replyZh: "已在当前磁带英尺位置写入光学索引标记段（INDEX #14）。",
    replyEn: "OPTICAL INDEX MARKER (#14) STAMPED AT CURRENT TAPE FOOTAGE.",
  },
];

function formatFootage(feet: number): string {
  const clamped = Math.max(0, Math.min(960, feet));
  return `${String(Math.floor(clamped)).padStart(4, "0")}.${Math.floor((clamped % 1) * 10)} FT`;
}

export default function CassetteFuturismContentOrChat({ locale = "zh" }: { locale?: CstLocale }) {
  const isZh = locale === "zh";

  const [track, setTrack] = React.useState<TrackChannel>("trk1");
  const [tapeMode, setTapeMode] = React.useState<CstTapeMode>("play");
  const [footageFeet, setFootageFeet] = React.useState<number>(392.4);

  // Physical Telemetry Relay Switches
  const [relayCarrier, setRelayCarrier] = React.useState(true);
  const [relayAutoRecord, setRelayAutoRecord] = React.useState(true);
  const [relayParity, setRelayParity] = React.useState(true);
  const [relayEcho, setRelayEcho] = React.useState(true);

  const [cmdDraft, setCmdDraft] = React.useState("");
  const [entries, setEntries] = React.useState<TerminalEntry[]>([
    {
      id: "e-1",
      met: "04:16:02",
      footage: "0384.2 FT",
      kind: "ack",
      code: "GND <<",
      text: {
        zh: "七号轨道终端握手成功 · S 波段 2287.5 MHZ 载波锁定。",
        en: "ORBIT-7 HANDSHAKE VERIFIED · S-BAND 2287.5 MHZ CARRIER LOCK.",
      },
    },
    {
      id: "e-2",
      met: "04:17:19",
      footage: "0388.6 FT",
      kind: "cmd",
      code: "CMD >>",
      text: "VERIFY TAPE ORB-07A TRACK=1..4",
    },
    {
      id: "e-3",
      met: "04:17:21",
      footage: "0389.0 FT",
      kind: "ack",
      code: "TAPE <<",
      text: {
        zh: "磁带校验完成 · 6250 BPI 读磁头电平正常 · 奇偶检错 0 处。",
        en: "TAPE VERIFY OK · 6250 BPI READ HEAD NOMINAL · ZERO PARITY FAULTS.",
      },
    },
  ]);

  const progressPct = Math.round((footageFeet / 960) * 100);

  // Live magnetic tape footage advance/rewind engine
  React.useEffect(() => {
    if (tapeMode === "idle") return;
    const timer = window.setInterval(() => {
      setFootageFeet((prev) => {
        if (tapeMode === "play") return prev >= 954 ? 12 : prev + 1.4;
        if (tapeMode === "ff") return prev >= 954 ? 12 : prev + 8.6;
        return prev <= 6 ? 948 : prev - 8.6;
      });
    }, 350);
    return () => window.clearInterval(timer);
  }, [tapeMode]);

  const nextMetStamp = () => {
    const baseSec = 19 + entries.length * 7;
    const mins = 17 + Math.floor(baseSec / 60);
    const secs = baseSec % 60;
    return `04:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const appendRelayLog = (code: string, enabled: boolean, zhName: string, enName: string) => {
    setEntries((prev) => [
      {
        id: `rel-${Date.now()}-${Math.random()}`,
        met: nextMetStamp(),
        footage: formatFootage(footageFeet),
        kind: "relay",
        code: `RLY ${code}`,
        text: {
          zh: `${zhName}已切换至 ${enabled ? "闭合 [ON]" : "断开 [OFF]"}。`,
          en: `${enName} switched ${enabled ? "CLOSED [ON]" : "OPEN [OFF]"}.`,
        },
      },
      ...prev,
    ]);
  };

  const dispatchCommand = (rawCmd: string, customReply?: { zh: string; en: string }) => {
    const cleaned = rawCmd.trim().toUpperCase();
    if (!cleaned) return;

    const currentFt = formatFootage(footageFeet);
    const met = nextMetStamp();

    if (!relayCarrier) {
      setEntries((prev) => [
        {
          id: `warn-${Date.now()}`,
          met,
          footage: currentFt,
          kind: "warn",
          code: "ERR !!",
          text: {
            zh: `载波继电器 (RLY-01) 处于断开状态，无法发送指令「${cleaned}」。请先闭合载波锁。`,
            en: `CARRIER RELAY (RLY-01) OPEN — CANNOT TRANSMIT "${cleaned}". CLOSE CARRIER LOCK FIRST.`,
          },
        },
        ...prev,
      ]);
      return;
    }

    // Advance magnetic tape slightly if auto-record relay is active
    const nextFeet = relayAutoRecord ? Math.min(958, footageFeet + 3.2) : footageFeet;
    if (relayAutoRecord) {
      setFootageFeet(nextFeet);
    }

    const ackText = customReply ?? {
      zh: `地空链路已确认「${cleaned}」· ${
        relayAutoRecord ? `已同步刻录至 ${track.toUpperCase()}` : "仅暂存内存缓冲"
      } · ${relayParity ? "偶校验通过" : "未校验"}。`,
      en: `GROUND-LINK ACK "${cleaned}" · ${
        relayAutoRecord ? `COMMITTED TO ${track.toUpperCase()}` : "BUFFER ONLY"
      } · ${relayParity ? "PARITY OK" : "PARITY BYPASS"}.`,
    };

    const newRows: TerminalEntry[] = [
      {
        id: `cmd-${Date.now()}`,
        met,
        footage: currentFt,
        kind: "cmd",
        code: "CMD >>",
        text: cleaned,
      },
    ];

    if (relayEcho) {
      newRows.unshift({
        id: `ack-${Date.now() + 1}`,
        met,
        footage: formatFootage(nextFeet),
        kind: "ack",
        code: relayAutoRecord ? "TAPE <<" : "GND <<",
        text: ackText,
      });
    }

    setEntries((prev) => [...newRows, ...prev]);
    setCmdDraft("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatchCommand(cmdDraft);
  };

  const handleTransport = (nextMode: CstTapeMode) => {
    setTapeMode(nextMode);
    const modeZh =
      nextMode === "play"
        ? "磁带进入 15 IPS 稳速读取"
        : nextMode === "ff"
          ? "磁带进入 90 IPS 高速快进"
          : nextMode === "rew"
            ? "磁带进入 90 IPS 倒带寻道"
            : "磁带绞盘机械制动停止";
    const modeEn =
      nextMode === "play"
        ? "TAPE TRANSPORT ENGAGED AT 15 IPS READ"
        : nextMode === "ff"
          ? "FAST-FORWARD ENGAGED AT 90 IPS"
          : nextMode === "rew"
            ? "HIGH-SPEED REWIND ENGAGED AT 90 IPS"
            : "CAPSTAN BRAKE ENGAGED — DECK STANDBY";
    setEntries((prev) => [
      {
        id: `tr-${Date.now()}`,
        met: nextMetStamp(),
        footage: formatFootage(footageFeet),
        kind: "relay",
        code: "DECK",
        text: { zh: modeZh, en: modeEn },
      },
      ...prev,
    ]);
  };

  return (
    <div className="cst-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Header Bar */}
        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CstBadge tone="orange">
                <CstIcon icon={Terminal} size="xs" />
                <span>
                  {isZh ? "磁带指令与地空终端 · COM-07" : "TAPE COMMAND & GROUND-LINK · COM-07"}
                </span>
              </CstBadge>
              <CstBadge tone="well">
                <CstIcon icon={Disc} size="xs" />
                <span>{formatFootage(footageFeet)}</span>
              </CstBadge>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CstLed
                tone={relayCarrier ? "olive" : "alert"}
                pulse={relayCarrier}
                label={
                  relayCarrier
                    ? isZh
                      ? "载波锁定"
                      : "CARRIER LOCK"
                    : isZh
                      ? "载波断开"
                      : "NO CARRIER"
                }
              />
              <CstLed
                tone={relayAutoRecord ? "amber" : "off"}
                pulse={relayAutoRecord && tapeMode !== "idle"}
                label={isZh ? "自动录带" : "AUTO-TAPE"}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <h1 className="cst-display text-2xl font-bold uppercase text-[var(--cst-ink)] sm:text-3xl">
                {isZh
                  ? "飞行甲板磁带指令与琥珀荧光下行终端"
                  : "Flight-Deck Magnetic Tape & Ground-Link Terminal"}
              </h1>
              <p className="mt-1 text-xs text-[var(--cst-ink-secondary)]">
                {isZh
                  ? "操控磁带正转/快进/倒带、拨动物理遥测继电器并下发结构化指令，实时追踪磁带英尺里程。"
                  : "Control magnetic reel play/fast-forward/rewind, flip hardware telemetry relays, and dispatch uplink commands with live footage tracking."}
              </p>
            </div>

            <CstTabs
              value={track}
              onChange={setTrack}
              options={[
                { value: "trk1", code: "T1", label: isZh ? "遥测主轨" : "Telemetry" },
                { value: "trk2", code: "T2", label: isZh ? "指令校验" : "Uplink" },
                { value: "trk3", code: "T3", label: isZh ? "语音时间码" : "Voice TC" },
              ]}
            />
          </div>
        </header>

        {/* Main 12-Col Layout: Left Transport + Amber Phosphor Terminal (7) / Right Relay Switchboard (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column (7): Dual-Spool Transport + CRT Phosphor Uplink Console */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <CstChassisPanel
              bayCode="REEL-CMD"
              title={
                isZh ? "双轴磁带里程计数与传输控制" : "LIVE MAGNETIC TAPE ODOMETER & TRANSPORT"
              }
              statusLed={tapeMode === "idle" ? "off" : tapeMode === "play" ? "olive" : "amber"}
              statusLabel={track.toUpperCase()}
              flightStripe
            >
              <CstTapeReel
                tapeCode={`ORB-07A · ${track.toUpperCase()} LINK`}
                label={
                  isZh
                    ? "S 波段地空指令双向磁带缓冲 · 9600 BAUD"
                    : "S-BAND DUPLEX COMMAND TAPE BUFFER · 9600 BAUD"
                }
                progress={progressPct}
                footage={formatFootage(footageFeet)}
                mode={tapeMode}
                compact
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CstButton
                    size="sm"
                    variant={tapeMode === "rew" ? "amber" : "outline"}
                    onClick={() => handleTransport("rew")}
                  >
                    <CstIcon icon={Rewind} size="xs" />
                    <span>{isZh ? "倒带" : "REW"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "play" ? "orange" : "outline"}
                    onClick={() => handleTransport("play")}
                  >
                    <CstIcon icon={Play} size="xs" />
                    <span>{isZh ? "播放" : "PLAY"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "ff" ? "amber" : "outline"}
                    onClick={() => handleTransport("ff")}
                  >
                    <CstIcon icon={FastForward} size="xs" />
                    <span>{isZh ? "快进" : "FFWD"}</span>
                  </CstButton>
                  <CstButton
                    size="sm"
                    variant={tapeMode === "idle" ? "solid" : "outline"}
                    onClick={() => handleTransport("idle")}
                  >
                    <CstIcon icon={Square} size="xs" />
                    <span>{isZh ? "停止" : "STOP"}</span>
                  </CstButton>
                </div>

                <CstButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setTapeMode("idle");
                    setFootageFeet(0);
                  }}
                >
                  <CstIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "归零计数" : "ZERO FT"}</span>
                </CstButton>
              </div>
            </CstChassisPanel>

            {/* Recessed Amber Phosphor Ground-Link Log & Structured Command Entry */}
            <CstChassisPanel
              bayCode="CRT-LOG"
              title={
                isZh ? "琥珀荧光指令回显与上行控制台" : "AMBER PHOSPHOR UPLINK LOG & COMMAND INPUT"
              }
              statusLed={relayCarrier ? "amber" : "alert"}
              statusLabel={`${entries.length} ${isZh ? "条帧日志" : "FRAMES"}`}
            >
              {/* Quick Structured Preset Commands */}
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {PRESET_COMMANDS.map((preset) => (
                  <CstButton
                    key={preset.code}
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      dispatchCommand(preset.code, {
                        zh: preset.replyZh,
                        en: preset.replyEn,
                      })
                    }
                  >
                    <CstIcon icon={Zap} size="xs" />
                    <span>{preset.code}</span>
                  </CstButton>
                ))}
              </div>

              {/* Command Input Form */}
              <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={cmdDraft}
                  onChange={(e) => setCmdDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入结构化上行指令（如 SET ATTITUDE +0.4）..."
                      : "Enter uplink command (e.g. SET ATTITUDE +0.4)..."
                  }
                  aria-label={isZh ? "输入地空上行指令" : "Enter ground-link command"}
                  style={{
                    borderColor: "var(--cst-rule-strong)",
                    backgroundColor: "var(--cst-bg-well)",
                    color: "var(--cst-well-amber)",
                    boxShadow: "var(--cst-bevel-recessed)",
                  }}
                  className="cst-mono h-10 min-w-0 flex-1 rounded-[2px] border px-3 text-xs tracking-[0.04em] uppercase placeholder:text-[var(--cst-well-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cst-orange)]"
                />
                <CstButton type="submit" variant="orange" className="shrink-0">
                  <CstIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送上行指令" : "TX UPLINK"}</span>
                </CstButton>
              </form>

              {/* Amber Phosphor Log Readout */}
              <div className="cst-phosphor-screen max-h-[340px] space-y-2.5 overflow-y-auto p-3.5">
                {entries.map((entry) => {
                  const codeColor =
                    entry.kind === "warn"
                      ? "var(--cst-well-orange)"
                      : entry.kind === "ack"
                        ? "var(--cst-well-olive)"
                        : entry.kind === "cmd"
                          ? "var(--cst-well-amber)"
                          : "var(--cst-well-secondary)";

                  return (
                    <div
                      key={entry.id}
                      style={{ borderColor: "var(--cst-well-rule)" }}
                      className="cst-panel-boot border-b pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <div className="cst-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <div className="flex items-center gap-2">
                          <span style={{ color: codeColor }} className="font-bold">
                            {entry.code}
                          </span>
                          <span className="text-[var(--cst-well-muted)]">MET {entry.met}</span>
                        </div>
                        <span className="text-[var(--cst-well-amber)]">{entry.footage}</span>
                      </div>
                      <p className="cst-mono mt-1 text-xs leading-relaxed text-[var(--cst-well-ink)]">
                        {typeof entry.text === "string"
                          ? entry.text
                          : isZh
                            ? entry.text.zh
                            : entry.text.en}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CstChassisPanel>
          </section>

          {/* Right Column (5): Physical Telemetry Relay Switchboard & Link Diagnostics */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <CstChassisPanel
              bayCode="RLY-BANK"
              title={isZh ? "遥测继电器物理拨片盘" : "TELEMETRY RELAY SWITCHBOARD"}
              statusLed={relayCarrier ? "olive" : "alert"}
              ventGrille="top"
            >
              <div className="cst-chassis-recessed space-y-3.5 p-4">
                <CstFlipSwitch
                  checked={relayCarrier}
                  onChange={(next) => {
                    setRelayCarrier(next);
                    appendRelayLog("01", next, "S 波段载波锁继电器", "S-Band Carrier Lock Relay");
                  }}
                  code="RLY-01"
                  label={isZh ? "S 波段上行载波锁相" : "S-Band Uplink Carrier Lock"}
                  tone="olive"
                />
                <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                  <CstFlipSwitch
                    checked={relayAutoRecord}
                    onChange={(next) => {
                      setRelayAutoRecord(next);
                      appendRelayLog(
                        "02",
                        next,
                        "自动写入数据磁带继电器",
                        "Auto-Tape Record Relay"
                      );
                    }}
                    code="RLY-02"
                    label={isZh ? "指令自动刻录至当前磁带" : "Auto-Commit Commands to Tape"}
                    tone="amber"
                  />
                </div>
                <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                  <CstFlipSwitch
                    checked={relayParity}
                    onChange={(next) => {
                      setRelayParity(next);
                      appendRelayLog("03", next, "双奇偶帧校验电路", "Dual-Parity Check Circuit");
                    }}
                    code="RLY-03"
                    label={isZh ? "6250 BPI 双奇偶校验保护" : "6250 BPI Dual-Parity Guard"}
                    tone="orange"
                  />
                </div>
                <div style={{ borderColor: "var(--cst-rule)" }} className="border-t pt-3">
                  <CstFlipSwitch
                    checked={relayEcho}
                    onChange={(next) => {
                      setRelayEcho(next);
                      appendRelayLog("04", next, "地面站下行回显通道", "Ground-Link Downlink Echo");
                    }}
                    code="RLY-04"
                    label={isZh ? "地面站回执荧光屏回显" : "Echo Ground ACK on Phosphor"}
                    tone="olive"
                  />
                </div>
              </div>
            </CstChassisPanel>

            <CstChassisPanel
              bayCode="RF-DIAG"
              title={isZh ? "地空链路实时遥测表" : "GROUND-LINK DIAGNOSTIC METERS"}
              statusLed="amber"
              ventGrille="bottom"
            >
              <div className="cst-phosphor-screen grid grid-cols-2 gap-3 p-3.5">
                {[
                  {
                    icon: Radio,
                    k: isZh ? "工作频段" : "CARRIER",
                    v: relayCarrier ? "2287.5 MHZ" : "STANDBY",
                    c: relayCarrier ? "var(--cst-well-olive)" : "var(--cst-well-orange)",
                  },
                  {
                    icon: Signal,
                    k: isZh ? "链路速率" : "BAUD RATE",
                    v: "9600 BPS",
                    c: "var(--cst-well-amber)",
                  },
                  {
                    icon: Disc,
                    k: isZh ? "实时磁带里程" : "TAPE COUNTER",
                    v: formatFootage(footageFeet),
                    c: "var(--cst-well-amber)",
                  },
                  {
                    icon: Activity,
                    k: isZh ? "帧校验模式" : "PARITY MODE",
                    v: relayParity ? "DUAL EVEN" : "RAW STREAM",
                    c: relayParity ? "var(--cst-well-olive)" : "var(--cst-well-orange)",
                  },
                ].map((item) => (
                  <div
                    key={item.k}
                    style={{ borderColor: "var(--cst-well-rule)" }}
                    className="min-w-0 rounded-[2px] border bg-[var(--cst-bg-well-surface)] p-2.5"
                  >
                    <div className="cst-mono flex items-center gap-1 text-[9px] uppercase text-[var(--cst-well-muted)]">
                      <CstIcon icon={item.icon} size="xs" />
                      <span className="truncate">{item.k}</span>
                    </div>
                    <div style={{ color: item.c }} className="cst-mono mt-1 text-xs font-bold">
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>
            </CstChassisPanel>
          </aside>
        </div>
      </div>
    </div>
  );
}
