import {
  Activity,
  CheckCircle2,
  Cpu,
  Crosshair,
  RefreshCw,
  Search,
  ShieldAlert,
  Stethoscope,
  Terminal,
  Thermometer,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberInput,
  CyberRamMeter,
  CyberTabs,
  CyberVitalsBar,
  type CyberLocale,
} from "../primitives";

type ThreatTier = "all" | "high" | "mid" | "stealth";
type ConsoleView = "gigs" | "ripperdoc";

interface NetrunnerGig {
  id: string;
  code: string;
  district: { zh: string; en: string };
  title: { zh: string; en: string };
  tier: Exclude<ThreatTier, "all">;
  ramCost: number;
  bountyNum: number;
  bounty: string;
  iceLevel: string;
  brief: { zh: string; en: string };
}

interface CyberwareModule {
  id: string;
  slot: { zh: string; en: string };
  model: string;
  tier: "TIER 4" | "TIER 5" | "TIER 5+";
  integrity: number;
  thermalC: number;
  ramBonus: string;
  notes: { zh: string; en: string };
}

const GIGS: NetrunnerGig[] = [
  {
    id: "g-01",
    code: "GIG-2077-A1",
    district: { zh: "沃森区 · 歌舞伎", en: "WATSON · KABUKI" },
    title: { zh: "提取黑市诊所加密病历分片", en: "Extract Ripperdoc Cold Shard" },
    tier: "stealth",
    ramCost: 4,
    bountyNum: 8400,
    bounty: "€$ 8,400",
    iceLevel: "ICE-02",
    brief: {
      zh: "无警报潜入地下机房，通过本地终端镜像导出生物义体校验表。",
      en: "Ghost into the basement server rack and mirror the biometric shard ledger without tripping alarms.",
    },
  },
  {
    id: "g-02",
    code: "GIG-2077-B4",
    district: { zh: "企业广场 · 09 层", en: "CORPO PLAZA · LVL 09" },
    title: { zh: "截获安保无人机巡逻密钥", en: "Hijack Orbital Drone Telemetry" },
    tier: "high",
    ramCost: 9,
    bountyNum: 19200,
    bounty: "€$ 19,200",
    iceLevel: "BLACKWALL-IV",
    brief: {
      zh: "强行突破军用级三层防火墙，在 90 秒窗口内改写无人机识别敌我列表。",
      en: "Breach triple-layer corporate ICE and rewrite drone IFF signatures within a 90-second window.",
    },
  },
  {
    id: "g-03",
    code: "GIG-2077-C2",
    district: { zh: "海伍德 · 工业船坞", en: "HEYWOOD · DOCKS" },
    title: { zh: "切断走私货柜追踪信标", en: "Scramble Cargo Yard Beacons" },
    tier: "mid",
    ramCost: 6,
    bountyNum: 11500,
    bounty: "€$ 11,500",
    iceLevel: "ICE-04",
    brief: {
      zh: "向三处港区中继塔注入伪造心跳包，掩护夜班车队通过检查站。",
      en: "Flood three harbor relay towers with spoofed heartbeats to mask the midnight convoy.",
    },
  },
  {
    id: "g-04",
    code: "GIG-2077-D7",
    district: { zh: "太平洲 · 废弃商场", en: "PACIFICA · MALL GRID" },
    title: { zh: "清理失控流氓 AI 残留节点", en: "Purge Rogue Subnet Daemon" },
    tier: "high",
    ramCost: 8,
    bountyNum: 16800,
    bounty: "€$ 16,800",
    iceLevel: "ICE-06",
    brief: {
      zh: "隔离受污染的旧网中继盒，执行熔断脚本防止其反向追踪接入仓。",
      en: "Quarantine an infected legacy net-relay and fire a thermal kill-script before trace-back completes.",
    },
  },
  {
    id: "g-05",
    code: "GIG-2077-E3",
    district: { zh: "日本街 · 霓虹步道", en: "JAPANTOWN · SKYWAY" },
    title: { zh: "篡改全息广告牌广播频段", en: "Hijack Holoboard Broadcast" },
    tier: "stealth",
    ramCost: 3,
    bountyNum: 6900,
    bounty: "€$ 6,900",
    iceLevel: "ICE-01",
    brief: {
      zh: "向高架桥 12 块巨幅全息幕墙推送匿名夜网反抗广播信号。",
      en: "Push an anonymous NightNet pirate signal across twelve skyway holographic billboards.",
    },
  },
];

const INITIAL_CYBERWARE: CyberwareModule[] = [
  {
    id: "cw-optics",
    slot: { zh: "视觉系统", en: "OCULAR SYSTEM" },
    model: "KIROSHI OPTICS MK.3",
    tier: "TIER 5",
    integrity: 97,
    thermalC: 37.2,
    ramBonus: "+2 SCAN",
    notes: {
      zh: "8× 光学变焦与弹道弱点高亮模块运行稳定，零色差偏移。",
      en: "8× optical magnification and weakpoint highlight array nominal with zero drift.",
    },
  },
  {
    id: "cw-os",
    slot: { zh: "操作系统", en: "OPERATING SYSTEM" },
    model: "TETRATRONIC RIPPLER MK.4",
    tier: "TIER 5+",
    integrity: 94,
    thermalC: 41.8,
    ramBonus: "24 BASE RAM",
    notes: {
      zh: "支持并发上传 4 组快速破解守护进程，终极破解扩散范围 +40%。",
      en: "Supports 4 simultaneous quickhack daemons with +40% ultimate upload spread.",
    },
  },
  {
    id: "cw-cortex",
    slot: { zh: "前额叶皮层", en: "FRONTAL CORTEX" },
    model: "EX-DISK NEURAL CACHE",
    tier: "TIER 4",
    integrity: 88,
    thermalC: 44.5,
    ramBonus: "+6 MAX RAM",
    notes: {
      zh: "高频入侵期间存在轻微热积累，建议在诊所升级至 TIER 5 导热片。",
      en: "Minor thermal creep under sustained breach loops; eligible for Tier 5 heatsink upgrade.",
    },
  },
  {
    id: "cw-nervous",
    slot: { zh: "神经系统", en: "NERVOUS SYSTEM" },
    model: "KERENZIKOV REFLEX",
    tier: "TIER 4",
    integrity: 92,
    thermalC: 38.4,
    ramBonus: "-12ms LAT",
    notes: {
      zh: "战术闪避时触发 60% 感知时间减速，与 Kiroshi 瞄准链路实时联动。",
      en: "Triggers 60% time dilation during tactical evasion, synced to Kiroshi targeting.",
    },
  },
  {
    id: "cw-circ",
    slot: { zh: "循环系统", en: "CIRCULATORY SYSTEM" },
    model: "BIOMONITOR V3",
    tier: "TIER 5",
    integrity: 99,
    thermalC: 36.6,
    ramBonus: "AUTO-STIM",
    notes: {
      zh: "生命体征低于 35% 自动注入神经稳定剂，防止黑墙反馈休克。",
      en: "Auto-injects neuro-stabilizer below 35% vitals to guard against Blackwall feedback.",
    },
  },
];

export default function CyberpunkWorkspace({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<ConsoleView>("gigs");
  const [tier, setTier] = React.useState<ThreatTier>("all");
  const [query, setQuery] = React.useState("");
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["g-01", "g-03"]);
  const [deployedIds, setDeployedIds] = React.useState<string[]>([]);
  const [selectedId, setSelectedId] = React.useState<string>(GIGS[0].id);
  const [deployBanner, setDeployBanner] = React.useState<string | null>(null);

  // Ripperdoc Cyberware State
  const [modules, setModules] = React.useState<CyberwareModule[]>(INITIAL_CYBERWARE);
  const [selectedCwId, setSelectedCwId] = React.useState<string>(INITIAL_CYBERWARE[1].id);
  const [coolingFlash, setCoolingFlash] = React.useState(false);

  const maxRam = 24;

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return GIGS.filter((g) => {
      if (tier !== "all" && g.tier !== tier) return false;
      if (!q) return true;
      return (
        g.code.toLowerCase().includes(q) ||
        g.title.zh.toLowerCase().includes(q) ||
        g.title.en.toLowerCase().includes(q) ||
        g.district.zh.toLowerCase().includes(q) ||
        g.district.en.toLowerCase().includes(q)
      );
    });
  }, [tier, query]);

  const usedRam = GIGS.filter((g) => queuedIds.includes(g.id)).reduce(
    (sum, g) => sum + g.ramCost,
    0
  );
  const stagedBounty = GIGS.filter((g) => queuedIds.includes(g.id)).reduce(
    (sum, g) => sum + g.bountyNum,
    0
  );

  const activeGig = filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? null;
  const activeCw = modules.find((m) => m.id === selectedCwId) ?? modules[0];

  const toggleQueue = (id: string, ram: number) => {
    setDeployBanner(null);
    setQueuedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (usedRam + ram > maxRam) return prev;
      return [...prev, id];
    });
  };

  const executeBatchUpload = () => {
    if (queuedIds.length === 0) return;
    setDeployedIds((prev) => Array.from(new Set([...prev, ...queuedIds])));
    setDeployBanner(
      isZh
        ? `已批量上传 ${queuedIds.length} 项委托守护进程，预计到账 €$ ${stagedBounty.toLocaleString()}。`
        : `BATCH UPLOADED ${queuedIds.length} DAEMONS — PROJECTED PAYOUT €$ ${stagedBounty.toLocaleString()}.`
    );
  };

  const resetFilters = () => {
    setTier("all");
    setQuery("");
    setSelectedId(GIGS[0].id);
  };

  const flushCoolant = () => {
    setCoolingFlash(true);
    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        integrity: Math.min(100, m.integrity + 3),
        thermalC: Math.max(36.2, Number((m.thermalC - 3.4).toFixed(1))),
      }))
    );
    window.setTimeout(() => setCoolingFlash(false), 600);
  };

  const upgradeSelectedModule = () => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === activeCw.id
          ? {
              ...m,
              tier: m.tier === "TIER 4" ? "TIER 5" : "TIER 5+",
              integrity: 100,
              thermalC: Math.max(36.5, Number((m.thermalC - 1.8).toFixed(1))),
            }
          : m
      )
    );
  };

  const tierTone = (t: Exclude<ThreatTier, "all">) =>
    t === "high" ? "crimson" : t === "mid" ? "yellow" : "cyan";

  return (
    <div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Console Header */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CyberBadge tone="yellow">
                <CyberIcon icon={Terminal} size="xs" />
                <span>{isZh ? "夜网委托与义体诊断" : "GIGS & RIPPERDOC CONSOLE"}</span>
              </CyberBadge>
              <CyberBadge tone={usedRam > 18 ? "crimson" : "cyan"}>
                <CyberIcon icon={Cpu} size="xs" />
                <span>
                  RAM {usedRam} / {maxRam}
                </span>
              </CyberBadge>
              <CyberBadge tone="emerald">
                <CyberIcon icon={Activity} size="xs" />
                <span>
                  {isZh ? `已完成 ${deployedIds.length} 项` : `${deployedIds.length} DEPLOYED`}
                </span>
              </CyberBadge>
            </div>
            <h1 className="cpk-display mt-2 text-2xl font-bold uppercase sm:text-3xl">
              {view === "gigs"
                ? isZh
                  ? "NIGHTNET // 实时入侵任务台账"
                  : "NIGHTNET // ACTIVE CONTRACT REGISTRY"
                : isZh
                  ? "RIPPERDOC // 维克多义体总线诊断室"
                  : "RIPPERDOC // CYBERWARE DIAGNOSTICS"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CyberTabs
              value={view}
              onChange={setView}
              options={[
                { value: "gigs", code: "01", label: isZh ? "委托台账" : "CONTRACTS" },
                { value: "ripperdoc", code: "02", label: isZh ? "义体诊断" : "RIPPERDOC" },
              ]}
            />
            <CyberBarcodeTag code="DECK // KIRA-MK4" compact />
          </div>
        </div>

        {/* RAM Allocation Bar */}
        <CyberRamMeter
          used={usedRam}
          max={maxRam}
          label={isZh ? "接入仓实时 RAM 分配槽" : "CYBERDECK LIVE RAM ALLOCATION"}
          sublabel={`${queuedIds.length} ${isZh ? "项已排队" : "QUEUED"} · €$ ${stagedBounty.toLocaleString()} · ${maxRam - usedRam} RAM FREE`}
          className="mb-6"
        />

        {view === "gigs" ? (
          <>
            {/* Filter & Search Toolbar */}
            <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <CyberTabs
                value={tier}
                onChange={setTier}
                options={[
                  { value: "all", code: "05", label: isZh ? "全部信号" : "ALL" },
                  { value: "high", code: "HI", label: isZh ? "高危黑墙" : "HIGH ICE" },
                  { value: "mid", code: "MD", label: isZh ? "中危中继" : "MEDIUM" },
                  { value: "stealth", code: "ST", label: isZh ? "潜行渗透" : "STEALTH" },
                ]}
              />

              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <div className="min-w-0 flex-1 sm:w-64">
                  <CyberInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isZh ? "按代号、城区或关键字检索..." : "Filter by code or district..."
                    }
                    aria-label={isZh ? "检索委托任务" : "Search contracts"}
                    mono
                  />
                </div>
                <CyberButton size="sm" variant="ghost" onClick={() => setQuery("BLACKWALL-NULL")}>
                  <CyberIcon icon={Search} size="xs" />
                  <span>{isZh ? "空白频段" : "NO-SIGNAL"}</span>
                </CyberButton>
                <CyberButton
                  size="sm"
                  variant="yellow"
                  tag="_TX"
                  disabled={queuedIds.length === 0}
                  onClick={executeBatchUpload}
                >
                  <CyberIcon icon={Zap} size="xs" />
                  <span>{isZh ? "执行批量上传" : "UPLOAD QUEUE"}</span>
                </CyberButton>
              </div>
            </div>

            {deployBanner ? (
              <div
                style={{
                  borderColor: "var(--cpk-emerald)",
                  backgroundColor: "var(--cpk-emerald-soft)",
                  color: "var(--cpk-emerald-text)",
                }}
                className="cpk-mono mb-5 flex items-center justify-between gap-2 border px-4 py-2.5 text-xs font-bold"
              >
                <span className="inline-flex items-center gap-2">
                  <CyberIcon icon={CheckCircle2} size="sm" />
                  <span>{deployBanner}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDeployBanner(null)}
                  className="cursor-pointer underline"
                >
                  {isZh ? "关闭" : "DISMISS"}
                </button>
              </div>
            ) : null}

            {/* Main Grid: Contract List + Selected Telemetry Inspector */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-7">
                {filtered.length === 0 ? (
                  <CyberChamferCard
                    title={isZh ? "零信号匹配 // EMPTY SCAN" : "ZERO SIGNALS MATCHED // EMPTY SCAN"}
                    serial="STATUS: 0x00"
                    tone="crimson"
                  >
                    <div className="flex flex-col items-center py-6 text-center">
                      <CyberIcon
                        icon={ShieldAlert}
                        size="lg"
                        className="mb-3 text-[var(--cpk-crimson-text)]"
                      />
                      <h2 className="cpk-display text-xl font-bold uppercase text-[var(--cpk-ink)]">
                        {isZh
                          ? "未在当前频段扫描到任何委托目标"
                          : "NO ACTIVE CONTRACTS DETECTED ON THIS BAND"}
                      </h2>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--cpk-ink-secondary)]">
                        {isZh
                          ? `查询“${query || tier}”返回零个可入侵节点。点击下方按钮净化过滤器并恢复全部 5 项夜网委托。`
                          : `Filter "${query || tier}" returned zero reachable nodes. Purge active filters to restore all 5 NightNet gigs.`}
                      </p>
                      <div className="mt-4">
                        <CyberButton variant="yellow" tag="RST" onClick={resetFilters}>
                          <CyberIcon icon={RefreshCw} size="xs" />
                          <span>{isZh ? "净化筛选并恢复全部信号" : "PURGE FILTERS & RESTORE"}</span>
                        </CyberButton>
                      </div>
                    </div>
                  </CyberChamferCard>
                ) : (
                  filtered.map((gig) => {
                    const selected = activeGig?.id === gig.id;
                    const queued = queuedIds.includes(gig.id);
                    const deployed = deployedIds.includes(gig.id);
                    return (
                      <div
                        key={gig.id}
                        style={{
                          borderColor: selected
                            ? "var(--cpk-yellow-fill)"
                            : "var(--cpk-rule-strong)",
                          backgroundColor: selected
                            ? "var(--cpk-yellow-soft)"
                            : "var(--cpk-bg-surface)",
                        }}
                        className="cpk-chamfer-sm border p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedId(gig.id)}
                            className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="cpk-mono text-[11px] font-bold text-[var(--cpk-cyan-text)]">
                                {gig.code}
                              </span>
                              <CyberBadge tone={tierTone(gig.tier)}>{gig.iceLevel}</CyberBadge>
                              {deployed ? (
                                <CyberBadge tone="emerald">
                                  {isZh ? "已上传" : "UPLOADED"}
                                </CyberBadge>
                              ) : null}
                              <span className="cpk-mono text-[11px] text-[var(--cpk-ink-muted)]">
                                {isZh ? gig.district.zh : gig.district.en}
                              </span>
                            </div>
                            <h3 className="cpk-display mt-1 text-lg font-bold uppercase text-[var(--cpk-ink)]">
                              {isZh ? gig.title.zh : gig.title.en}
                            </h3>
                          </button>

                          <div className="flex shrink-0 items-center gap-2">
                            <span className="cpk-mono text-xs font-extrabold text-[var(--cpk-yellow-text)]">
                              {gig.bounty}
                            </span>
                            <CyberButton
                              size="sm"
                              variant={queued ? "crimson" : "cyan"}
                              onClick={() => toggleQueue(gig.id, gig.ramCost)}
                              disabled={!queued && usedRam + gig.ramCost > maxRam}
                            >
                              <CyberIcon icon={Zap} size="xs" />
                              <span>
                                {queued ? (isZh ? "移出队列" : "DEQUEUE") : `${gig.ramCost} RAM`}
                              </span>
                            </CyberButton>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Right: Target Briefing Dossier */}
              <div className="min-w-0 lg:col-span-5">
                <CyberChamferCard
                  title={isZh ? "目标节点战术简报" : "TARGET NODE DOSSIER"}
                  serial={activeGig ? activeGig.code : "NO TARGET"}
                  tone="cyan"
                  hazard
                >
                  {activeGig ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <CyberBadge tone={tierTone(activeGig.tier)}>
                          {activeGig.iceLevel}
                        </CyberBadge>
                        <span className="cpk-mono text-sm font-extrabold text-[var(--cpk-yellow-text)]">
                          {activeGig.bounty}
                        </span>
                      </div>
                      <h2 className="cpk-display text-2xl font-bold uppercase text-[var(--cpk-ink)]">
                        {isZh ? activeGig.title.zh : activeGig.title.en}
                      </h2>
                      <p className="text-sm leading-relaxed text-[var(--cpk-ink-secondary)]">
                        {isZh ? activeGig.brief.zh : activeGig.brief.en}
                      </p>
                      <div
                        style={{
                          borderColor: "var(--cpk-rule)",
                          backgroundColor: "var(--cpk-bg-elevated)",
                        }}
                        className="grid grid-cols-2 gap-3 border p-3 text-xs"
                      >
                        <div>
                          <div className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
                            {isZh ? "所属扇区" : "SECTOR"}
                          </div>
                          <div className="cpk-mono mt-0.5 font-bold text-[var(--cpk-ink)]">
                            {isZh ? activeGig.district.zh : activeGig.district.en}
                          </div>
                        </div>
                        <div>
                          <div className="cpk-mono text-[10px] text-[var(--cpk-ink-muted)]">
                            {isZh ? "RAM 占用" : "RAM COST"}
                          </div>
                          <div className="cpk-mono mt-0.5 font-bold text-[var(--cpk-cyan-text)]">
                            {activeGig.ramCost} UNITS
                          </div>
                        </div>
                      </div>

                      <CyberButton
                        variant="yellow"
                        tag="_GO"
                        className="w-full"
                        onClick={() => toggleQueue(activeGig.id, activeGig.ramCost)}
                        disabled={
                          !queuedIds.includes(activeGig.id) && usedRam + activeGig.ramCost > maxRam
                        }
                      >
                        <CyberIcon icon={Crosshair} size="xs" />
                        <span>
                          {queuedIds.includes(activeGig.id)
                            ? isZh
                              ? "已在上传队列 · 点击取消"
                              : "QUEUED FOR UPLOAD · CLICK TO ABORT"
                            : isZh
                              ? "加入接入仓上传队列"
                              : "STAGE IN CYBERDECK QUEUE"}
                        </span>
                      </CyberButton>
                    </div>
                  ) : (
                    <div className="cpk-mono py-8 text-center text-xs text-[var(--cpk-ink-muted)]">
                      {isZh ? "等待扫描目标节点..." : "AWAITING TARGET NODE LOCK..."}
                    </div>
                  )}
                </CyberChamferCard>
              </div>
            </div>
          </>
        ) : (
          /* Ripperdoc Cyberware Diagnostics View */
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-7">
              {modules.map((mod) => {
                const selected = mod.id === activeCw.id;
                const hot = mod.thermalC >= 42;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedCwId(mod.id)}
                    style={{
                      borderColor: selected ? "var(--cpk-yellow-fill)" : "var(--cpk-rule-strong)",
                      backgroundColor: selected
                        ? "var(--cpk-yellow-soft)"
                        : "var(--cpk-bg-surface)",
                    }}
                    className="cpk-chamfer-sm block w-full cursor-pointer border p-4 text-left focus-visible:outline-2 focus-visible:outline-[var(--cpk-cyan)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <CyberBadge tone={hot ? "crimson" : "cyan"}>{mod.tier}</CyberBadge>
                        <span className="cpk-mono text-[11px] font-bold text-[var(--cpk-ink-muted)]">
                          {isZh ? mod.slot.zh : mod.slot.en}
                        </span>
                      </div>
                      <span
                        className={`cpk-mono text-xs font-extrabold ${hot ? "text-[var(--cpk-crimson-text)]" : "text-[var(--cpk-emerald-text)]"}`}
                      >
                        {mod.thermalC}°C · {mod.integrity}%
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="cpk-display text-lg font-bold uppercase text-[var(--cpk-ink)]">
                        {mod.model}
                      </span>
                      <span className="cpk-mono text-xs font-bold text-[var(--cpk-cyan-text)]">
                        {mod.ramBonus}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 lg:col-span-5">
              <CyberChamferCard
                title={isZh ? "义体医生诊台 // 实时诊断" : "RIPPERDOC DIAGNOSTIC BAY"}
                serial={activeCw.tier}
                tone="yellow"
                hazard
                glitchOffset={coolingFlash}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CyberBadge tone="cyan">
                      <CyberIcon icon={Stethoscope} size="xs" />
                      <span>{isZh ? activeCw.slot.zh : activeCw.slot.en}</span>
                    </CyberBadge>
                    <span className="cpk-mono text-xs font-bold text-[var(--cpk-yellow-text)]">
                      {activeCw.ramBonus}
                    </span>
                  </div>

                  <h2 className="cpk-display text-2xl font-bold uppercase text-[var(--cpk-ink)]">
                    {activeCw.model}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--cpk-ink-secondary)]">
                    {isZh ? activeCw.notes.zh : activeCw.notes.en}
                  </p>

                  <div className="space-y-3 pt-1">
                    <CyberVitalsBar
                      label={isZh ? "义体完整度" : "IMPLANT INTEGRITY"}
                      value={activeCw.integrity}
                      tone={activeCw.integrity >= 95 ? "emerald" : "cyan"}
                    />
                    <CyberVitalsBar
                      label={isZh ? "总线核心温度" : "NEURAL CORE TEMP"}
                      value={Math.min(100, Math.round((activeCw.thermalC / 50) * 100))}
                      unit={`% (${activeCw.thermalC}°C)`}
                      tone={activeCw.thermalC >= 42 ? "crimson" : "yellow"}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <CyberButton
                      variant="yellow"
                      tag="UPG"
                      className="flex-1"
                      disabled={activeCw.tier === "TIER 5+"}
                      onClick={upgradeSelectedModule}
                    >
                      <CyberIcon icon={Cpu} size="xs" />
                      <span>
                        {activeCw.tier === "TIER 5+"
                          ? isZh
                            ? "已达巅峰品级"
                            : "MAX TIER REACHED"
                          : isZh
                            ? "升级至下一品级"
                            : "UPGRADE IMPLANT"}
                      </span>
                    </CyberButton>
                    <CyberButton variant="cyan" onClick={flushCoolant}>
                      <CyberIcon icon={Thermometer} size="xs" />
                      <span>{isZh ? "液冷脉冲" : "COOL BUS"}</span>
                    </CyberButton>
                  </div>
                </div>
              </CyberChamferCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
