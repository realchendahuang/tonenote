import { Cpu, Crosshair, RefreshCw, Search, ShieldAlert, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  CyberBadge,
  CyberBarcodeTag,
  CyberButton,
  CyberChamferCard,
  CyberIcon,
  CyberInput,
  CyberTabs,
  type CyberLocale,
} from "../primitives";

type ThreatTier = "all" | "high" | "mid" | "stealth";

interface NetrunnerGig {
  id: string;
  code: string;
  district: { zh: string; en: string };
  title: { zh: string; en: string };
  tier: Exclude<ThreatTier, "all">;
  ramCost: number;
  bounty: string;
  iceLevel: string;
  brief: { zh: string; en: string };
}

const GIGS: NetrunnerGig[] = [
  {
    id: "g-01",
    code: "GIG-2077-A1",
    district: { zh: "沃森区 · 歌舞伎", en: "WATSON · KABUKI" },
    title: { zh: "提取黑市诊所加密病历分片", en: "Extract Ripperdoc Cold Shard" },
    tier: "stealth",
    ramCost: 4,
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
    bounty: "€$ 6,900",
    iceLevel: "ICE-01",
    brief: {
      zh: "向高架桥 12 块巨幅全息幕墙推送匿名夜网反抗广播信号。",
      en: "Push an anonymous NightNet pirate signal across twelve skyway holographic billboards.",
    },
  },
];

export default function CyberpunkWorkspace({ locale = "zh" }: { locale?: CyberLocale }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<ThreatTier>("all");
  const [query, setQuery] = React.useState("");
  const [queuedIds, setQueuedIds] = React.useState<string[]>(["g-01", "g-03"]);
  const [selectedId, setSelectedId] = React.useState<string>(GIGS[0].id);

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

  const activeGig = filtered.find((g) => g.id === selectedId) ?? filtered[0] ?? null;

  const toggleQueue = (id: string, ram: number) => {
    setQueuedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (usedRam + ram > maxRam) return prev;
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setTier("all");
    setQuery("");
    setSelectedId(GIGS[0].id);
  };

  const tierTone = (t: Exclude<ThreatTier, "all">) =>
    t === "high" ? "crimson" : t === "mid" ? "yellow" : "cyan";

  return (
    <div className="cpk-root cpk-scanlines min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Console Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CyberBadge tone="yellow">
                <CyberIcon icon={Terminal} size="xs" />
                <span>{isZh ? "守护进程与委托控制台" : "DAEMON & GIG DISPATCH"}</span>
              </CyberBadge>
              <CyberBadge tone={usedRam > 18 ? "crimson" : "cyan"}>
                <CyberIcon icon={Cpu} size="xs" />
                <span>
                  RAM {usedRam} / {maxRam}
                </span>
              </CyberBadge>
            </div>
            <h1 className="cpk-display mt-2 text-2xl font-bold uppercase sm:text-3xl">
              {isZh ? "NIGHTNET // 实时入侵任务台账" : "NIGHTNET // ACTIVE CONTRACT REGISTRY"}
            </h1>
          </div>
          <CyberBarcodeTag code="DECK // KIRA-MK4" />
        </div>

        {/* RAM Allocation Bar */}
        <div
          style={{
            borderColor: "var(--cpk-rule-strong)",
            backgroundColor: "var(--cpk-bg-surface)",
          }}
          className="mb-6 border p-4"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="cpk-mono font-bold uppercase text-[var(--cpk-ink)]">
              {isZh ? "接入仓实时 RAM 分配槽" : "CYBERDECK LIVE RAM ALLOCATION"}
            </span>
            <span className="cpk-mono font-bold text-[var(--cpk-cyan-text)]">
              {queuedIds.length} {isZh ? "项守护进程已排队" : "DAEMONS QUEUED"} · {maxRam - usedRam}{" "}
              RAM FREE
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 sm:grid-cols-24">
            {Array.from({ length: maxRam }).map((_, idx) => {
              const filled = idx < usedRam;
              return (
                <span
                  key={idx}
                  style={{
                    backgroundColor: filled
                      ? idx >= 18
                        ? "var(--cpk-crimson)"
                        : "var(--cpk-cyan)"
                      : "var(--cpk-bg-recessed)",
                    borderColor: filled ? "transparent" : "var(--cpk-rule)",
                  }}
                  className="h-3 border"
                />
              );
            })}
          </div>
        </div>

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
                placeholder={isZh ? "按代号、城区或关键字检索..." : "Filter by code or district..."}
                aria-label={isZh ? "检索委托任务" : "Search contracts"}
                mono
              />
            </div>
            <CyberButton size="sm" variant="ghost" onClick={() => setQuery("BLACKWALL-NULL")}>
              <CyberIcon icon={Search} size="xs" />
              <span>{isZh ? "演示空信号" : "TEST EMPTY"}</span>
            </CyberButton>
          </div>
        </div>

        {/* Main Grid: Contract List + Selected Telemetry Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-7">
            {filtered.length === 0 ? (
              /* Empty-State Recovery Panel */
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
                return (
                  <div
                    key={gig.id}
                    style={{
                      borderColor: selected ? "var(--cpk-yellow-fill)" : "var(--cpk-rule-strong)",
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
                    <CyberBadge tone={tierTone(activeGig.tier)}>{activeGig.iceLevel}</CyberBadge>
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
      </div>
    </div>
  );
}
