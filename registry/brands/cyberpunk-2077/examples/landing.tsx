import {
  Activity,
  ArrowRight,
  Cpu,
  Crosshair,
  Radio,
  Scan,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberMark,
  type CyberLocale,
} from "../primitives";

interface QuickhackCard {
  id: string;
  ram: number;
  code: string;
  tier: "LEGENDARY" | "EPIC" | "RARE";
  name: { zh: string; en: string };
  desc: { zh: string; en: string };
}

const QUICKHACKS: QuickhackCard[] = [
  {
    id: "ping",
    ram: 2,
    code: "QH-01",
    tier: "RARE",
    name: { zh: "区域扫描 // PING", en: "NETWORK PING" },
    desc: {
      zh: "点亮本地子网内所有连线摄像头、炮塔与安保接入点，持续 18 秒。",
      en: "Reveals all linked cameras, turrets, and access points across the subnet for 18s.",
    },
  },
  {
    id: "short-circuit",
    ram: 4,
    code: "QH-04",
    tier: "EPIC",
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
    name: { zh: "光学义眼重启 // BLIND", en: "OPTICS REBOOT" },
    desc: {
      zh: "向敌方视觉芯片注入空白帧序列，在 9 秒潜行窗口内完全屏蔽目标视野。",
      en: "Uploads a blank-frame interrupt into visual implants, masking movement for 9 seconds.",
    },
  },
];

export default function CyberpunkLanding({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [selectedHack, setSelectedHack] = React.useState<string>(QUICKHACKS[1].id);
  const [overclocked, setOverclocked] = React.useState(false);

  const activeHack = QUICKHACKS.find((q) => q.id === selectedHack) ?? QUICKHACKS[0];

  const DISTRICTS = [
    {
      node: "WAT-04",
      name: isZh ? "沃森北区 · 歌舞伎市场" : "WATSON // KABUKI GRID",
      ice: "LOW ICE",
      latency: "11ms",
      tone: "cyan" as const,
    },
    {
      node: "CTY-01",
      name: isZh ? "市中心 · 企业广场骨干" : "CORPO PLAZA BACKBONE",
      ice: "BLACKWALL",
      latency: "42ms",
      tone: "crimson" as const,
    },
    {
      node: "PAC-09",
      name: isZh ? "太平洲 · 废弃光纤中继" : "PACIFICA RELAY",
      ice: "UNREGULATED",
      latency: "19ms",
      tone: "yellow" as const,
    },
  ];

  return (
    <div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Netrunner Telemetry Bar */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2">
              <CyberMark className="h-7 w-7" />
              <span className="cpk-display text-lg font-bold tracking-[0.12em] uppercase text-[var(--cpk-ink)]">
                NIGHTNET // KIRA
              </span>
            </div>
            <CyberBadge tone={overclocked ? "crimson" : "cyan"}>
              <CyberIcon icon={Activity} size="xs" />
              <span>
                {overclocked
                  ? isZh
                    ? "超频模式：32 RAM"
                    : "OVERCLOCK: 32 RAM"
                  : isZh
                    ? "接入仓在线：24 RAM"
                    : "CYBERDECK: 24 RAM"}
              </span>
            </CyberBadge>
          </div>
          <CyberBarcodeTag code="V-2077 // BREACH" />
        </header>

        {/* Hero Dual-Column Chamfer Stage */}
        <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CyberChamferCard
            title={isZh ? "夜网接入协议 // 2077.4" : "NETRUNNER OS // BUILD 2077.4"}
            serial="PORT: 0xBD55"
            tone="yellow"
            hazard
            glitchOffset
            className="lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <CyberBadge tone="yellow">
                  <CyberIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "45° 机械切角美学" : "45° CHAMFER ARCHITECTURE"}</span>
                </CyberBadge>
                <CyberBadge tone="crimson">
                  <CyberIcon icon={ShieldAlert} size="xs" />
                  <span>{isZh ? "ICE 防火墙突破就绪" : "ICE BREACH ARMED"}</span>
                </CyberBadge>
              </div>

              <h1 className="cpk-display text-[clamp(2rem,4.8vw,3.5rem)] leading-[0.98] font-bold uppercase text-[var(--cpk-ink)]">
                {isZh
                  ? "切开暗夜霓虹，用高电压黄与 45° 切角接管终端视野。"
                  : "SLICE THE NIGHT GRID WITH 45° CHAMFERS AND HIGH-VOLTAGE ACID SIGNAL."}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--cpk-ink-secondary)]">
                {isZh
                  ? "NIGHTNET // KIRA（夜网接入终端）将纯 CSS 45° 切角边框、电光黄/霓虹绯红/黑客青三原色与十六进制入侵协议融为一体；切换浅色模式即刻呈现高电压警示海报风格。"
                  : "NIGHTNET // KIRA fuses pure-CSS 45-degree chamfer polygons, Cyber Yellow / Neon Crimson / Netrunner Cyan telemetry, and playable hex breach grids — flipping to a high-voltage hazard poster in light mode."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <CyberButton variant="yellow" tag="_01" onClick={() => setOverclocked((o) => !o)}>
                  <CyberIcon icon={Zap} size="xs" />
                  <span>
                    {overclocked
                      ? isZh
                        ? "关闭义体超频"
                        : "DISABLE OVERCLOCK"
                      : isZh
                        ? "激活接入仓超频"
                        : "ENGAGE OVERCLOCK"}
                  </span>
                  <CyberIcon icon={ArrowRight} size="xs" />
                </CyberButton>
                <CyberButton
                  variant="cyan"
                  tag="PING"
                  onClick={() => {
                    const idx = QUICKHACKS.findIndex((q) => q.id === selectedHack);
                    setSelectedHack(QUICKHACKS[(idx + 1) % QUICKHACKS.length].id);
                  }}
                >
                  <CyberIcon icon={Scan} size="xs" />
                  <span>{isZh ? "切换快速破解芯片" : "CYCLE QUICKHACK"}</span>
                </CyberButton>
              </div>
            </div>
          </CyberChamferCard>

          {/* Right: Interactive Quickhack Deck Preview */}
          <CyberChamferCard
            title={isZh ? "当前挂载快速破解芯片" : "LOADED QUICKHACK SHARDS"}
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
                    className="cpk-chamfer-sm block w-full cursor-pointer border p-3.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="cpk-display text-sm font-bold uppercase text-[var(--cpk-ink)]">
                        {isZh ? qh.name.zh : qh.name.en}
                      </span>
                      <span className="cpk-mono text-xs font-extrabold text-[var(--cpk-cyan-text)]">
                        {qh.ram} RAM
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--cpk-ink-secondary)]">
                      {isZh ? qh.desc.zh : qh.desc.en}
                    </p>
                  </button>
                );
              })}

              <div
                style={{
                  borderColor: "var(--cpk-rule)",
                  backgroundColor: "var(--cpk-bg-recessed)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
              >
                <span className="cpk-mono text-[var(--cpk-ink-muted)]">
                  {isZh ? "剩余可用内存槽" : "AVAILABLE RAM"}
                </span>
                <span className="cpk-mono font-bold text-[var(--cpk-yellow-text)]">
                  {(overclocked ? 32 : 24) - activeHack.ram} / {overclocked ? 32 : 24} UNITS
                </span>
              </div>
            </div>
          </CyberChamferCard>
        </section>

        {/* District Node Telemetry Row */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DISTRICTS.map((d) => (
            <CyberChamferCard key={d.node} title={d.node} serial={d.latency} tone={d.tone}>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="cpk-display text-base font-bold uppercase text-[var(--cpk-ink)]">
                    {d.name}
                  </span>
                  <CyberIcon
                    icon={d.tone === "crimson" ? Crosshair : d.tone === "cyan" ? Radio : Cpu}
                    size="sm"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <CyberBadge tone={d.tone}>{d.ice}</CyberBadge>
                  <span className="cpk-mono text-[11px] text-[var(--cpk-ink-muted)]">SYNC OK</span>
                </div>
              </div>
            </CyberChamferCard>
          ))}
        </section>
      </div>
    </div>
  );
}
