import {
  Compass,
  FileText,
  Lock,
  LockOpen,
  Radio,
  Send,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwFrame,
  ArwGauge,
  ArwIcon,
  ArwInput,
  ArwTabs,
  type ArwLocale,
} from "../primitives";

type DossierChapter = "transfer" | "corona" | "relay";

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
      zh: "拉格朗日 L1 扇区已完成霍曼转移点火核对，请求确认遥测载波相位锁定。",
      en: "Lagrange L1 sector completed transfer burn check. Confirm telemetry carrier lock.",
    },
  },
  {
    id: "m2",
    channel: "bridge",
    sender: "HELIOS-AI // CORE",
    time: "08:14:49",
    tone: "nominal",
    body: {
      zh: "主载波信号稳定在 99.84%，电光青与太阳琥珀双通道零相位漂移。",
      en: "Primary carrier steady at 99.84%. Dual cyan/amber channels report zero phase drift.",
    },
  },
  {
    id: "m3",
    channel: "science",
    sender: "SPECTRO LAB-07",
    time: "08:16:05",
    tone: "amber",
    body: {
      zh: "日冕监测阵捕获 X 级微耀斑脉冲，已切入太阳琥珀冗余信道保存高频波形。",
      en: "Corona array captured an X-class micro-flare burst; recording rerouted to solar amber channel.",
    },
  },
  {
    id: "m4",
    channel: "science",
    sender: "ORBITAL DYNAMICS",
    time: "08:17:12",
    tone: "cyan",
    body: {
      zh: "远地点中继窗口将在 T+04:12 打开，Δv 修正量 4.82 m/s。",
      en: "Apogee relay window opens at T+04:12; trim maneuver delta-v computed at 4.82 m/s.",
    },
  },
];

const QUICK_DISPATCHES = ["CONFIRM L1 VECTOR LOCK", "ENGAGE AMBER SHIELD", "SYNC SUBSPACE EPOCH"];

function OrbitalTrajectorySvg({
  chapter,
  classified,
}: {
  chapter: DossierChapter;
  classified: boolean;
}) {
  const accent = classified ? "var(--arw-amber)" : "var(--arw-cyan)";
  return (
    <div
      style={{
        borderColor: "var(--arw-border-subtle)",
        backgroundColor: "var(--arw-bg-sunken)",
      }}
      className="border p-3"
    >
      <div className="arw-mono mb-1.5 flex items-center justify-between text-[10px] text-[var(--arw-ink-muted)]">
        <span>
          {chapter === "transfer"
            ? "FIG 01 // EARTH-L1 HALO TRANSFER ARC"
            : chapter === "corona"
              ? "FIG 02 // CORONA FLUX DEFLECTION ENVELOPE"
              : "FIG 03 // TRI-NODE SUBSPACE RELAY MESH"}
        </span>
        <span style={{ color: accent }}>{classified ? "EYES ONLY" : "TELEMETRY"}</span>
      </div>

      <svg
        viewBox="0 0 360 124"
        fill="none"
        className="h-32 w-full sm:h-36"
        role="img"
        aria-label="Orbital trajectory schematic"
      >
        {/* Background Telemetry Coordinates */}
        {[60, 120, 180, 240, 300].map((x) => (
          <line
            key={`tx-${x}`}
            x1={x}
            y1="8"
            x2={x}
            y2="116"
            stroke="var(--arw-border-subtle)"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        ))}
        {[34, 62, 90].map((y) => (
          <line
            key={`ty-${y}`}
            x1="10"
            y1={y}
            x2="350"
            y2={y}
            stroke="var(--arw-border-subtle)"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        ))}

        {chapter === "transfer" ? (
          <>
            {/* Earth Orbit & Halo Orbit */}
            <circle cx="62" cy="62" r="24" stroke="var(--arw-cyan)" strokeWidth="1.2" />
            <circle
              cx="62"
              cy="62"
              r="8"
              fill="var(--arw-cyan)"
              fillOpacity="0.22"
              stroke="var(--arw-cyan)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="286"
              cy="62"
              rx="32"
              ry="20"
              stroke="var(--arw-nominal)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Transfer Arc */}
            <path d="M 86 58 Q 186 14 256 54" stroke={accent} strokeWidth="1.7" />
            <path
              d="M 86 68 Q 186 108 256 70"
              stroke="var(--arw-border-subtle)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {/* Burn Point */}
            <polygon
              points="184,29 191,36 184,43 177,36"
              stroke="var(--arw-amber)"
              strokeWidth="1.4"
            />
            <circle cx="286" cy="62" r="4" fill="var(--arw-nominal)" />
            <text x="44" y="102" fill="var(--arw-ink-muted)" fontSize="8.5" fontFamily="monospace">
              LEO-01
            </text>
            <text x="160" y="22" fill="var(--arw-amber-text)" fontSize="8.5" fontFamily="monospace">
              Δv +4.82m/s
            </text>
            <text
              x="268"
              y="102"
              fill="var(--arw-nominal-text)"
              fontSize="8.5"
              fontFamily="monospace"
            >
              L1 HALO
            </text>
          </>
        ) : null}

        {chapter === "corona" ? (
          <>
            {/* Solar Rim & Magnetic Flux Lines */}
            <circle cx="48" cy="62" r="38" stroke="var(--arw-amber)" strokeWidth="1.5" />
            <path d="M 86 44 Q 160 18 228 48" stroke="var(--arw-amber)" strokeWidth="1.3" />
            <path
              d="M 86 62 L 228 62"
              stroke="var(--arw-amber)"
              strokeWidth="1.1"
              strokeDasharray="4 3"
            />
            <path d="M 86 80 Q 160 106 228 76" stroke="var(--arw-amber)" strokeWidth="1.3" />
            {/* Deflector Shield Arc */}
            <path d="M 244 26 Q 214 62 244 98" stroke={accent} strokeWidth="2.2" />
            <polygon points="274,50 296,62 274,74" stroke="var(--arw-cyan)" strokeWidth="1.3" />
            <text x="24" y="65" fill="var(--arw-amber-text)" fontSize="8.5" fontFamily="monospace">
              SOL
            </text>
            <text x="252" y="22" fill="var(--arw-cyan-text)" fontSize="8.5" fontFamily="monospace">
              SHIELD 94%
            </text>
          </>
        ) : null}

        {chapter === "relay" ? (
          <>
            {/* 3-Node Subspace Mesh */}
            <polygon points="72,62 180,22 292,62 180,102" stroke={accent} strokeWidth="1.4" />
            <line
              x1="72"
              y1="62"
              x2="292"
              y2="62"
              stroke="var(--arw-nominal)"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <line
              x1="180"
              y1="22"
              x2="180"
              y2="102"
              stroke="var(--arw-border-subtle)"
              strokeWidth="1"
            />
            {[
              { x: 72, y: 62, label: "L1-ALPHA" },
              { x: 180, y: 22, label: "ZENITH-09" },
              { x: 292, y: 62, label: "POLARIS-03" },
              { x: 180, y: 102, label: "VANGUARD-07" },
            ].map((n) => (
              <g key={n.label}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="4.5"
                  fill="var(--arw-bg-elevated)"
                  stroke={accent}
                  strokeWidth="1.4"
                />
                <text
                  x={n.x - 22}
                  y={n.y > 70 ? n.y + 15 : n.y - 8}
                  fill="var(--arw-ink)"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {n.label}
                </text>
              </g>
            ))}
          </>
        ) : null}
      </svg>
    </div>
  );
}

export default function ArwesSciFiFrameTransmission({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [classified, setClassified] = React.useState(false);
  const [chapter, setChapter] = React.useState<DossierChapter>("transfer");
  const [channel, setChannel] = React.useState<"bridge" | "science">("bridge");
  const [logs, setLogs] = React.useState<TransmissionEntry[]>(INITIAL_LOGS);
  const [draft, setDraft] = React.useState("");
  const [decryptPct, setDecryptPct] = React.useState(88);

  const tone: "cyan" | "amber" = classified ? "amber" : "cyan";
  const visibleLogs = logs.filter((l) => l.channel === channel);

  function appendTransmission(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setLogs((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        channel,
        sender: classified ? "CMDR // OVERRIDE" : "OPERATOR // DECK-04",
        time: stamp,
        tone: classified ? "amber" : "cyan",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
    setDecryptPct(100);
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    appendTransmission(draft);
  }

  const chapterCopy: Record<
    DossierChapter,
    {
      titleZh: string;
      titleEn: string;
      summaryZh: string;
      summaryEn: string;
      secretZh: string;
      secretEn: string;
    }
  > = {
    transfer: {
      titleZh: "01 · 拉格朗日 L1 晕轨道转移简报",
      titleEn: "01 · Lagrange L1 Halo Transfer Briefing",
      summaryZh:
        "赫利俄斯舰队将于 UTC 09:00 执行低能耗转移轨道修正。推进器维持 84% 出力，通过 45° 矢量校正窗进入日地 L1 稳定泊位，保障深空中继全天候对地视距。",
      summaryEn:
        "Helios Fleet executes a low-energy transfer trim at UTC 09:00. Core thrusters hold 84% vector output through the 45-degree insertion corridor into Earth-Sun L1 station-keeping.",
      secretZh:
        "【司令部附加指令】若太阳风突增超过 620 km/s，立即启用备选极轨切入点，跳过常规光学握手直接锁定量子信标。",
      secretEn:
        "[COMMAND OVERRIDE] If solar wind surges above 620 km/s, bypass optical handshake and lock directly onto the polar quantum beacon.",
    },
    corona: {
      titleZh: "02 · 日冕高能粒子偏导防护方案",
      titleEn: "02 · Corona Flux Deflector Protocol",
      summaryZh:
        "日冕监测阵当前录得太阳风密度抬升，系统已将高敏光谱下行链路自动切入太阳琥珀冗余信道，同时抬升磁偏导护盾功率至 94%。",
      summaryEn:
        "Corona arrays report elevated solar flux. Sensitive spectrometer downlinks automatically shifted onto the Solar Amber redundant carrier while deflector shields hold at 94%.",
      secretZh:
        "【司令部附加指令】授权工程部在日冕峰值期间启用双路超频散热阀，优先保障拉格朗日主节点零中断。",
      secretEn:
        "[COMMAND OVERRIDE] Engineering is authorized to engage dual-loop thermal vents during peak CME passage to keep L1 Alpha uninterrupted.",
    },
    relay: {
      titleZh: "03 · 三节点子空间中继加密阵列",
      titleEn: "03 · Tri-Node Subspace Relay Array",
      summaryZh:
        "L1-ALPHA、ZENITH-09 与 POLARIS-03 组成三角光学冗余网，采用 AES-Q256 量子密钥轮换协议，任意单节点进入轨道食区时自动在 12ms 内完成路由切换。",
      summaryEn:
        "L1-ALPHA, ZENITH-09, and POLARIS-03 form a redundant optical triangle running AES-Q256 rotating keys, rerouting within 12 ms whenever a node enters eclipse.",
      secretZh:
        "【司令部附加指令】第 7 频道启用静默频跳模式，所有舰桥回执需附带 ARW-9402 帧尾签名。",
      secretEn:
        "[COMMAND OVERRIDE] Channel 07 operates under silent frequency-hopping; bridge acknowledgements require ARW-9402 trailer signatures.",
    },
  };

  const activeDoc = chapterCopy[chapter];

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Classification & Mission Header Rail */}
        <ArwFrame variant="lines" tone={tone} elevated>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <ArwIcon
                icon={FileText}
                size="md"
                className={
                  classified ? "text-[var(--arw-amber-text)]" : "text-[var(--arw-cyan-text)]"
                }
              />
              <div className="min-w-0">
                <div className="arw-mono truncate text-xs font-bold tracking-[0.1em] text-[var(--arw-ink)]">
                  MISSION DOSSIER // OP-HELIOS-09
                </div>
                <div className="arw-mono text-[10.5px] text-[var(--arw-ink-muted)]">
                  {classified
                    ? isZh
                      ? "密级：司令部绝密覆盖 (AMBER)"
                      : "CLASSIFICATION: COMMAND EYES ONLY (AMBER)"
                    : isZh
                      ? "密级：舰桥标准简报 (CYAN)"
                      : "CLASSIFICATION: BRIDGE STANDARD (CYAN)"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ArwBadge tone={classified ? "amber" : "nominal"}>
                {classified ? (isZh ? "绝密覆盖" : "EYES ONLY") : isZh ? "标准解密" : "CLEARED"}
              </ArwBadge>
              <ArwButton
                size="sm"
                variant={classified ? "cyan" : "amber"}
                onClick={() => setClassified((c) => !c)}
              >
                <ArwIcon icon={classified ? LockOpen : Lock} size="xs" />
                <span>
                  {classified
                    ? isZh
                      ? "切回标准简报"
                      : "STANDARD VIEW"
                    : isZh
                      ? "切换绝密密级"
                      : "TOGGLE CLASSIFIED"}
                </span>
              </ArwButton>
            </div>
          </div>
        </ArwFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Multi-Chapter Deep-Space Mission Briefing + SVG Trajectory */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <ArwFrame
              variant="octa"
              tone={tone}
              pulse={classified}
              title={isZh ? "深空轨道任务简报" : "DEEP-SPACE ORBITAL BRIEFING"}
              tag={`CHAPTER // ${chapter.toUpperCase()}`}
            >
              <div className="space-y-4">
                <ArwTabs
                  value={chapter}
                  onChange={setChapter}
                  options={[
                    {
                      value: "transfer",
                      label: isZh ? "01 · L1 转移轨道" : "01 · L1 TRANSFER",
                      icon: Compass,
                    },
                    {
                      value: "corona",
                      label: isZh ? "02 · 日冕护盾" : "02 · CORONA SHIELD",
                      icon: ShieldAlert,
                    },
                    {
                      value: "relay",
                      label: isZh ? "03 · 中继阵列" : "03 · RELAY ARRAY",
                      icon: Radio,
                    },
                  ]}
                />

                <h1 className="arw-display text-lg font-bold text-[var(--arw-ink)] sm:text-xl">
                  {isZh ? activeDoc.titleZh : activeDoc.titleEn}
                </h1>

                {/* Orbital Trajectory SVG Schematic */}
                <OrbitalTrajectorySvg chapter={chapter} classified={classified} />

                <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)] sm:text-sm">
                  {isZh ? activeDoc.summaryZh : activeDoc.summaryEn}
                </p>

                {classified ? (
                  <div
                    style={{
                      borderColor: "var(--arw-amber)",
                      backgroundColor: "var(--arw-amber-soft)",
                      color: "var(--arw-amber-text)",
                    }}
                    className="border border-l-[3px] px-3.5 py-2.5 text-xs font-semibold leading-relaxed"
                  >
                    {isZh ? activeDoc.secretZh : activeDoc.secretEn}
                  </div>
                ) : null}

                {/* Quantum Cipher Integrity Gauge */}
                <div
                  style={{ borderColor: "var(--arw-border-subtle)" }}
                  className="flex flex-col gap-3 border-t pt-3.5 sm:flex-row sm:items-end"
                >
                  <div className="min-w-0 flex-1">
                    <ArwGauge
                      value={decryptPct}
                      tone={decryptPct >= 100 ? "nominal" : "amber"}
                      label={isZh ? "量子报文解密完整度" : "QUANTUM PACKET DECRYPTION"}
                    />
                  </div>
                  <ArwButton
                    size="sm"
                    variant="amber"
                    onClick={() => setDecryptPct((v) => (v >= 100 ? 52 : Math.min(100, v + 16)))}
                  >
                    <ArwIcon icon={LockOpen} size="xs" />
                    <span>{isZh ? "推进解密 (+16%)" : "STEP DECRYPT (+16%)"}</span>
                  </ArwButton>
                </div>
              </div>
            </ArwFrame>
          </div>

          {/* Right Live Appendable Subspace Bridge Dispatches */}
          <div className="min-w-0 lg:col-span-5">
            <ArwFrame
              variant="kranox"
              tone={tone}
              title={
                channel === "bridge"
                  ? isZh
                    ? "CH-01 舰桥子空间通讯流"
                    : "CH-01 SUBSPACE BRIDGE STREAM"
                  : isZh
                    ? "CH-07 日冕光谱通讯流"
                    : "CH-07 CORONA SPECTRUM STREAM"
              }
              tag="AES-Q256"
            >
              <div className="space-y-4">
                {/* Channel Switcher */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "bridge" as const, label: "CH-01 // BRIDGE" },
                    { id: "science" as const, label: "CH-07 // SCIENCE" },
                  ].map((ch) => (
                    <ArwButton
                      key={ch.id}
                      size="sm"
                      variant={channel === ch.id ? "cyan" : "ghost"}
                      onClick={() => setChannel(ch.id)}
                    >
                      {ch.label}
                    </ArwButton>
                  ))}
                </div>

                {/* Live Transmission Feed */}
                <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                  {visibleLogs.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        borderColor:
                          entry.tone === "amber" ? "var(--arw-amber)" : "var(--arw-border-subtle)",
                        backgroundColor: "var(--arw-bg-elevated)",
                      }}
                      className="border p-3"
                    >
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <ArwIcon icon={Radio} size="xs" className="text-[var(--arw-cyan-text)]" />
                          <span className="arw-mono text-[11px] font-bold text-[var(--arw-ink)]">
                            {entry.sender}
                          </span>
                        </div>
                        <span className="arw-mono text-[10px] text-[var(--arw-ink-muted)]">
                          UTC {entry.time}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                        {isZh ? entry.body.zh : entry.body.en}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Tactical Directives */}
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_DISPATCHES.map((directive) => (
                    <button
                      key={directive}
                      type="button"
                      onClick={() => appendTransmission(directive)}
                      style={{
                        borderColor: "var(--arw-border-subtle)",
                        backgroundColor: "var(--arw-bg-sunken)",
                      }}
                      className="arw-mono cursor-pointer border px-2 py-1 text-[10px] font-semibold text-[var(--arw-cyan-text)] hover:border-[var(--arw-border)]"
                    >
                      {directive}
                    </button>
                  ))}
                </div>

                {/* Outgoing Subspace Composer */}
                <form
                  onSubmit={handleSend}
                  style={{ borderColor: "var(--arw-border-subtle)" }}
                  className="space-y-2.5 border-t pt-3.5"
                >
                  <ArwInput
                    label={isZh ? "发射子空间舰桥报文" : "DISPATCH SUBSPACE TRANSMISSION"}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "输入战术指令或回执并按发射..."
                        : "Enter tactical directive or acknowledgement..."
                    }
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="arw-mono inline-flex items-center gap-1.5 text-[10.5px] text-[var(--arw-nominal-text)]">
                      <ArwIcon icon={ShieldCheck} size="xs" />
                      <span>{isZh ? "量子签名在线" : "QUANTUM SIGN ONLINE"}</span>
                    </span>
                    <ArwButton type="submit" size="sm" variant={tone}>
                      <ArwIcon icon={Send} size="xs" />
                      <span>{isZh ? "发射报文" : "TRANSMIT"}</span>
                    </ArwButton>
                  </div>
                </form>
              </div>
            </ArwFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
