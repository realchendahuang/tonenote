import {
  Activity,
  ArrowRight,
  Cpu,
  Crosshair,
  Eye,
  Radio,
  Scan,
  ShieldAlert,
  Terminal,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberKiroshiReticle,
  CyberMark,
  CyberRamMeter,
  CyberTabs,
  type CyberLocale,
} from "../primitives";

interface QuickhackCard {
  id: string;
  ram: number;
  code: string;
  tier: "LEGENDARY" | "EPIC" | "RARE";
  uploadSec: string;
  name: { zh: string; en: string };
  desc: { zh: string; en: string };
}

interface OpticsTarget {
  id: "turret" | "runner" | "access";
  code: string;
  label: { zh: string; en: string };
  classification: { zh: string; en: string };
  distance: string;
  threat: "crimson" | "cyan" | "yellow";
  bounty: string;
  ice: string;
  weakpoint: { zh: string; en: string };
}

interface DistrictNode {
  node: string;
  name: { zh: string; en: string };
  ice: string;
  latency: string;
  agents: number;
  freq: string;
  tone: "cyan" | "crimson" | "yellow" | "emerald";
}

const QUICKHACKS: QuickhackCard[] = [
  {
    id: "ping",
    ram: 2,
    code: "QH-01",
    tier: "RARE",
    uploadSec: "0.8s",
    name: { zh: "区域扫描 // PING", en: "NETWORK PING" },
    desc: {
      zh: "点亮本地子网内所有连线摄像头、自动炮塔与安保接入点，持续 18 秒。",
      en: "Reveals all linked cameras, turrets, and access points across the subnet for 18s.",
    },
  },
  {
    id: "short-circuit",
    ram: 4,
    code: "QH-04",
    tier: "EPIC",
    uploadSec: "1.4s",
    name: { zh: "义体短路 // OVERVOLT", en: "CYBERWARE SHORT" },
    desc: {
      zh: "向目标义体总线灌入高电压脉冲，瞬间瘫痪机械模块并触发电弧过载。",
      en: "Injects a high-voltage surge into target optics and actuators, stunning mechanical nodes.",
    },
  },
  {
    id: "optic-reboot",
    ram: 6,
    code: "QH-09",
    tier: "LEGENDARY",
    uploadSec: "2.1s",
    name: { zh: "光学义眼重启 // BLIND", en: "OPTICS REBOOT" },
    desc: {
      zh: "向敌方视觉芯片注入空白帧序列，在 9 秒潜行窗口内完全屏蔽目标视野。",
      en: "Uploads a blank-frame interrupt into visual implants, masking movement for 9 seconds.",
    },
  },
  {
    id: "sys-reset",
    ram: 9,
    code: "QH-12",
    tier: "LEGENDARY",
    uploadSec: "3.0s",
    name: { zh: "神经系统重启 // NULL", en: "SYSTEM COLLAPSE" },
    desc: {
      zh: "静默切断目标中枢总线供电并同步清空告警队列，零噪音清除高威胁单位。",
      en: "Silently drops central neural power while wiping telemetry alerts for a zero-noise takedown.",
    },
  },
];

const OPTICS_TARGETS: OpticsTarget[] = [
  {
    id: "turret",
    code: "TGT-01",
    label: { zh: "军用自动机枪塔 MK.IV", en: "MILITECH TURRET MK.IV" },
    classification: { zh: "高危安保炮台 · ICE-04", en: "HOSTILE SECURITY · ICE-04" },
    distance: "14.6m",
    threat: "crimson",
    bounty: "€$ 2,400",
    ice: "ICE-04",
    weakpoint: {
      zh: "弱点：右侧散热耦合器 · 义体短路伤害 +180%",
      en: "WEAKPOINT: RIGHT THERMAL COUPLER · +180% SHORT CIRCUIT",
    },
  },
  {
    id: "runner",
    code: "TGT-02",
    label: { zh: "企业反入侵黑客 // ICE-7", en: "CORPO NETRUNNER // ICE-7" },
    classification: { zh: "追踪预警 · 正在反制扫描", en: "TRACE ACTIVE · COUNTER-SCAN" },
    distance: "26.2m",
    threat: "yellow",
    bounty: "€$ 5,800",
    ice: "BLACKWALL-II",
    weakpoint: {
      zh: "弱点：神经插槽未加密 · 可经由光学重启打断追踪",
      en: "WEAKPOINT: OPEN NEURAL PORT · OPTICS REBOOT HALTS TRACE",
    },
  },
  {
    id: "access",
    code: "TGT-03",
    label: { zh: "歌舞伎地下接入点 0xBD", en: "KABUKI ACCESS NODE 0xBD" },
    classification: { zh: "可入侵数据终端 · 开放端口", en: "BREACHABLE DATATERM · OPEN" },
    distance: "6.1m",
    threat: "cyan",
    bounty: "€$ 4,200",
    ice: "ICE-02",
    weakpoint: {
      zh: "弱点：固件停留在 v2.1 · 支持直接挂载 DATAMINE_V1",
      en: "WEAKPOINT: LEGACY FIRMWARE v2.1 · DATAMINE_V1 READY",
    },
  },
];

const DISTRICTS: DistrictNode[] = [
  {
    node: "WAT-04",
    name: { zh: "沃森北区 · 歌舞伎市场", en: "WATSON // KABUKI GRID" },
    ice: "LOW ICE",
    latency: "11ms",
    agents: 14,
    freq: "74.2 MHz",
    tone: "cyan",
  },
  {
    node: "CTY-01",
    name: { zh: "市中心 · 企业广场骨干", en: "CORPO PLAZA BACKBONE" },
    ice: "BLACKWALL",
    latency: "42ms",
    agents: 3,
    freq: "118.6 MHz",
    tone: "crimson",
  },
  {
    node: "PAC-09",
    name: { zh: "太平洲 · 废弃光纤中继", en: "PACIFICA RELAY" },
    ice: "UNREGULATED",
    latency: "19ms",
    agents: 9,
    freq: "61.8 MHz",
    tone: "yellow",
  },
  {
    node: "HYW-02",
    name: { zh: "海伍德 · 工业港区链路", en: "HEYWOOD // HARBOR LINK" },
    ice: "NOMINAL",
    latency: "15ms",
    agents: 11,
    freq: "88.4 MHz",
    tone: "emerald",
  },
];

export default function CyberpunkLanding({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [selectedHack, setSelectedHack] = React.useState<string>(QUICKHACKS[1].id);
  const [targetId, setTargetId] = React.useState<OpticsTarget["id"]>("turret");
  const [zoomLevel, setZoomLevel] = React.useState<"1.0×" | "3.2×" | "8.0×">("3.2×");
  const [overclocked, setOverclocked] = React.useState(false);
  const [activeDistrict, setActiveDistrict] = React.useState<string>(DISTRICTS[0].node);
  const [usedRam, setUsedRam] = React.useState(8);
  const [uploading, setUploading] = React.useState(false);
  const [logs, setLogs] = React.useState<{ id: string; time: string; msg: string }[]>([
    {
      id: "l-init-1",
      time: "23:47:02",
      msg: isZh
        ? "Kiroshi 义眼 Mk.3 光学链路校准完成，已接入沃森区中继。"
        : "Kiroshi Optics Mk.3 calibrated and synced to Watson subnet.",
    },
    {
      id: "l-init-2",
      time: "23:47:14",
      msg: isZh
        ? "检测到前方 14.6m 处自动机枪塔 MK.IV 开放电源总线。"
        : "Detected Militech Auto-Turret MK.IV power bus at 14.6m.",
    },
  ]);

  const maxRam = overclocked ? 32 : 24;
  const activeHack = QUICKHACKS.find((q) => q.id === selectedHack) ?? QUICKHACKS[0];
  const activeTarget = OPTICS_TARGETS.find((t) => t.id === targetId) ?? OPTICS_TARGETS[0];
  const focusedDistrict = DISTRICTS.find((d) => d.node === activeDistrict) ?? DISTRICTS[0];

  const executeQuickhack = () => {
    if (uploading) return;
    if (usedRam + activeHack.ram > maxRam) {
      setLogs((prev) => [
        {
          id: `l-${Date.now()}`,
          time: "23:47:59",
          msg: isZh
            ? `RAM 不足（需要 ${activeHack.ram} 单位），请启用超频或释放缓存。`
            : `INSUFFICIENT RAM (${activeHack.ram} REQ) — ENGAGE OVERCLOCK OR FLUSH BUS.`,
        },
        ...prev.slice(0, 4),
      ]);
      return;
    }

    setUploading(true);
    window.setTimeout(() => {
      setUploading(false);
      setUsedRam((r) => Math.min(maxRam, r + activeHack.ram));
      setLogs((prev) => [
        {
          id: `l-${Date.now()}`,
          time: "23:48:04",
          msg: isZh
            ? `已对 [${activeTarget.label.zh}] 上传 ${activeHack.name.zh}（-${activeHack.ram} RAM · ${activeHack.uploadSec}）。`
            : `UPLOADED ${activeHack.name.en} → [${activeTarget.label.en}] (-${activeHack.ram} RAM · ${activeHack.uploadSec}).`,
        },
        ...prev.slice(0, 4),
      ]);
    }, 260);
  };

  return (
    <div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">
      {/* Top Night City Kiroshi HUD Navigation Bar */}
      <nav
        aria-label={isZh ? "夜网主导航" : "NightNet primary navigation"}
        style={{
          borderColor: "var(--cpk-rule-strong)",
          backgroundColor: "var(--cpk-bg-surface)",
        }}
        className="border-b-2"
      >
        <div className="cpk-hazard-bar h-1.5 w-full opacity-90" aria-hidden="true" />
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2">
              <CyberMark className="h-7 w-7" />
              <div className="leading-none">
                <span className="cpk-display block text-lg font-bold tracking-[0.14em] uppercase text-[var(--cpk-ink)]">
                  NIGHTNET // KIRA
                </span>
                <span className="cpk-mono text-[9px] font-bold tracking-[0.16em] text-[var(--cpk-cyan-text)]">
                  KIROSHI OPTICS OS v4.8
                </span>
              </div>
            </div>

            <div className="hidden items-center gap-1.5 md:flex">
              {DISTRICTS.slice(0, 3).map((d) => {
                const active = d.node === activeDistrict;
                return (
                  <button
                    key={d.node}
                    type="button"
                    onClick={() => setActiveDistrict(d.node)}
                    style={{
                      borderColor: active ? "var(--cpk-yellow-fill)" : "var(--cpk-rule)",
                      backgroundColor: active ? "var(--cpk-yellow-soft)" : "transparent",
                      color: active ? "var(--cpk-yellow-text)" : "var(--cpk-ink-muted)",
                    }}
                    className="cpk-chamfer-sm cpk-mono cursor-pointer border px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase hover:text-[var(--cpk-ink)] focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                  >
                    {d.node}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CyberBadge tone={overclocked ? "crimson" : "cyan"}>
              <CyberIcon icon={Activity} size="xs" />
              <span>
                {overclocked
                  ? isZh
                    ? "神经超频：32 RAM"
                    : "OVERCLOCK: 32 RAM"
                  : isZh
                    ? "接入仓在线：24 RAM"
                    : "CYBERDECK: 24 RAM"}
              </span>
            </CyberBadge>
            <span className="cpk-mono hidden text-[10px] font-bold text-[var(--cpk-ink-muted)] sm:inline">
              NC // 23:47 · 19°C
            </span>
            <CyberBarcodeTag code="V-2077 // BREACH" compact />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-8 sm:py-10">
        {/* Hero: Kiroshi Optics Live Scanner + Quickhack Execution Deck */}
        <section className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CyberChamferCard
            title={
              isZh
                ? `夜之城战术视野 // ${focusedDistrict.node}`
                : `NIGHT CITY OPTICS HUD // ${focusedDistrict.node}`
            }
            serial={`FREQ ${focusedDistrict.freq}`}
            tone="yellow"
            hazard
            glitchOffset
            className="lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CyberBadge tone="yellow">
                    <CyberIcon icon={Terminal} size="xs" />
                    <span>{isZh ? "TETRATRONIC MK.4" : "TETRATRONIC MK.4"}</span>
                  </CyberBadge>
                  <CyberBadge tone="crimson">
                    <CyberIcon icon={ShieldAlert} size="xs" />
                    <span>{activeTarget.ice}</span>
                  </CyberBadge>
                </div>

                {/* Optical Zoom Switcher */}
                <div className="flex items-center gap-1">
                  {(["1.0×", "3.2×", "8.0×"] as const).map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoomLevel(z)}
                      style={{
                        borderColor: zoomLevel === z ? "var(--cpk-cyan)" : "var(--cpk-rule-strong)",
                        backgroundColor:
                          zoomLevel === z ? "var(--cpk-cyan-fill)" : "var(--cpk-bg-elevated)",
                        color: zoomLevel === z ? "var(--cpk-on-cyan)" : "var(--cpk-ink-secondary)",
                      }}
                      className="cpk-mono cursor-pointer border px-2 py-0.5 text-[10px] font-bold focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                    >
                      {z}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="cpk-display text-[clamp(1.9rem,4.2vw,3.15rem)] leading-[0.98] font-bold uppercase text-[var(--cpk-ink)]">
                  {isZh
                    ? "锁定目标神经总线，零延迟接管夜之城子网。"
                    : "LOCK TARGET NEURAL BUS. SEIZE THE NIGHT CITY SUBNET."}
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--cpk-ink-secondary)]">
                  {isZh
                    ? "通过 Kiroshi 义眼 Mk.3 实时扫描安保弱点与赏金档案，在黑墙反制追踪闭合前完成快速破解注入与子网跃迁。"
                    : "Scan security weakpoints and bounty dossiers live through Kiroshi Optics Mk.3, executing quickhack payloads before Blackwall traceback closes."}
                </p>
              </div>

              {/* Target Preset Switcher */}
              <CyberTabs
                value={targetId}
                onChange={setTargetId}
                options={OPTICS_TARGETS.map((t) => ({
                  value: t.id,
                  code: t.code,
                  label: isZh ? t.label.zh.split(" ")[0] : t.label.en.split(" ")[0],
                }))}
              />

              {/* Live Kiroshi Optics Reticle */}
              <CyberKiroshiReticle
                targetLabel={isZh ? activeTarget.label.zh : activeTarget.label.en}
                classification={`${isZh ? activeTarget.classification.zh : activeTarget.classification.en} · ${activeTarget.bounty}`}
                zoom={zoomLevel}
                distance={activeTarget.distance}
                threat={activeTarget.threat}
                weakpoint={isZh ? activeTarget.weakpoint.zh : activeTarget.weakpoint.en}
              />

              {/* Primary Deck Triggers */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <CyberButton
                  variant="yellow"
                  tag="_01"
                  loading={uploading}
                  onClick={executeQuickhack}
                >
                  <CyberIcon icon={Zap} size="xs" />
                  <span>
                    {isZh
                      ? `上传：${activeHack.name.zh.split(" // ")[0]}`
                      : `UPLOAD: ${activeHack.name.en}`}
                  </span>
                  <CyberIcon icon={ArrowRight} size="xs" />
                </CyberButton>
                <CyberButton
                  variant={overclocked ? "crimson" : "cyan"}
                  tag={overclocked ? "32R" : "24R"}
                  onClick={() => setOverclocked((o) => !o)}
                >
                  <CyberIcon icon={Cpu} size="xs" />
                  <span>
                    {overclocked
                      ? isZh
                        ? "关闭神经超频"
                        : "DISABLE OVERCLOCK"
                      : isZh
                        ? "启用超频 (+8 RAM)"
                        : "ENGAGE OVERCLOCK"}
                  </span>
                </CyberButton>
                <CyberButton variant="ghost" onClick={() => setUsedRam(4)}>
                  <CyberIcon icon={Scan} size="xs" />
                  <span>{isZh ? "冷却释放 RAM" : "FLUSH RAM"}</span>
                </CyberButton>
              </div>
            </div>
          </CyberChamferCard>

          {/* Right: Loaded Quickhack Shards + Live RAM Meter + Combat Feed */}
          <CyberChamferCard
            title={isZh ? "接入仓快速破解卡组" : "LOADED QUICKHACK SHARDS"}
            serial={`SLOT: ${activeHack.code}`}
            tone="cyan"
            className="lg:col-span-5"
          >
            <div className="space-y-3">
              {QUICKHACKS.map((qh) => {
                const active = qh.id === activeHack.id;
                return (
                  <button
                    key={qh.id}
                    type="button"
                    onClick={() => setSelectedHack(qh.id)}
                    style={{
                      borderColor: active ? "var(--cpk-yellow-fill)" : "var(--cpk-rule)",
                      backgroundColor: active ? "var(--cpk-yellow-soft)" : "var(--cpk-bg-elevated)",
                    }}
                    className="cpk-chamfer-sm block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="cpk-display text-sm font-bold uppercase text-[var(--cpk-ink)]">
                        {isZh ? qh.name.zh : qh.name.en}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
                          {qh.uploadSec}
                        </span>
                        <span className="cpk-mono text-xs font-extrabold text-[var(--cpk-cyan-text)]">
                          {qh.ram} RAM
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--cpk-ink-secondary)]">
                      {isZh ? qh.desc.zh : qh.desc.en}
                    </p>
                  </button>
                );
              })}

              <CyberRamMeter
                used={usedRam}
                max={maxRam}
                label={isZh ? "接入仓实时内存槽" : "LIVE DECK MEMORY"}
                sublabel={`${maxRam - usedRam} / ${maxRam} FREE`}
              />

              {/* Live Combat & Upload Telemetry Log */}
              <div
                style={{
                  borderColor: "var(--cpk-rule)",
                  backgroundColor: "var(--cpk-bg-recessed)",
                }}
                className="space-y-1.5 border p-3"
              >
                <div className="cpk-mono flex items-center justify-between text-[10px] font-bold uppercase text-[var(--cpk-cyan-text)]">
                  <span className="inline-flex items-center gap-1.5">
                    <CyberIcon icon={Eye} size="xs" />
                    <span>{isZh ? "实时战术回传日志" : "LIVE OPTICS TELEMETRY"}</span>
                  </span>
                  <span>AES-2077</span>
                </div>
                {logs.slice(0, 3).map((entry) => (
                  <div
                    key={entry.id}
                    className="cpk-mono flex items-start gap-2 text-[11px] leading-snug text-[var(--cpk-ink-secondary)]"
                  >
                    <span className="shrink-0 text-[var(--cpk-yellow-text)]">{entry.time}</span>
                    <span className="min-w-0">{entry.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          </CyberChamferCard>
        </section>

        {/* District Node Telemetry Matrix */}
        <section className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="cpk-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cpk-cyan-text)]">
              {isZh
                ? "夜之城城区中继子网 · 点击切换锁定"
                : "NIGHT CITY DISTRICT SUBNETS · SELECT TO LOCK"}
            </span>
            <span className="cpk-mono text-[11px] text-[var(--cpk-ink-muted)]">
              {isZh
                ? `当前中继：${focusedDistrict.name.zh} (${focusedDistrict.latency})`
                : `ACTIVE RELAY: ${focusedDistrict.name.en} (${focusedDistrict.latency})`}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISTRICTS.map((d) => {
              const selected = d.node === activeDistrict;
              const cardTone = d.tone === "emerald" ? "cyan" : d.tone;
              return (
                <button
                  key={d.node}
                  type="button"
                  onClick={() => setActiveDistrict(d.node)}
                  className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                >
                  <CyberChamferCard
                    title={d.node}
                    serial={d.latency}
                    tone={selected ? "yellow" : cardTone}
                    glitchOffset={selected}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="cpk-display text-base font-bold uppercase text-[var(--cpk-ink)]">
                          {isZh ? d.name.zh : d.name.en}
                        </span>
                        <CyberIcon
                          icon={
                            d.tone === "crimson"
                              ? Crosshair
                              : d.tone === "cyan"
                                ? Radio
                                : d.tone === "emerald"
                                  ? Wifi
                                  : Cpu
                          }
                          size="sm"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <CyberBadge tone={d.tone}>{d.ice}</CyberBadge>
                        <span className="cpk-mono text-[10px] font-bold text-[var(--cpk-ink-muted)]">
                          {d.agents} {isZh ? "在线节点" : "NODES"}
                        </span>
                      </div>
                    </div>
                  </CyberChamferCard>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Netrunner OS Footer Telemetry Strip */}
        <footer
          style={{
            borderColor: "var(--cpk-rule-strong)",
            backgroundColor: "var(--cpk-bg-surface)",
          }}
          className="cpk-chamfer-sm flex flex-wrap items-center justify-between gap-3 border px-4 py-3 font-mono text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-3 text-[var(--cpk-ink-secondary)]">
            <span className="font-bold text-[var(--cpk-yellow-text)]">NIGHTNET // KIRA</span>
            <span>·</span>
            <span>{isZh ? "黑墙隔离状态：安全" : "BLACKWALL PERIMETER: SECURE"}</span>
            <span>·</span>
            <span className="text-[var(--cpk-cyan-text)]">
              {isZh ? `光学倍率 ${zoomLevel}` : `OPTICS ${zoomLevel}`}
            </span>
          </div>
          <span className="text-[var(--cpk-ink-muted)]">BUILD 2077.4 // SECTOR WAT-04</span>
        </footer>
      </div>
    </div>
  );
}
