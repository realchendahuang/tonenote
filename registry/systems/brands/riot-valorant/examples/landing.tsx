import {
  Crosshair,
  Eye,
  Lock,
  MapPin,
  Play,
  Radar,
  Shield,
  ShoppingBag,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  APEX_OPERATIVES,
  ProtocolVMark,
  ValorantAgentCard,
  ValorantAlert,
  ValorantBadge,
  ValorantButton,
  ValorantChamferCard,
  ValorantOperativeArt,
  ValorantWeaponArt,
} from "../primitives";

type ClientTab = "play" | "agents" | "maps" | "market";

interface MapSpec {
  id: string;
  code: string;
  name: string;
  region: { zh: string; en: string };
  sites: string;
  atkWin: number;
  defWin: number;
  note: { zh: string; en: string };
}

const ACTIVE_MAPS: MapSpec[] = [
  {
    id: "ascent",
    code: "MAP-01",
    name: "ASCENT-ZERO",
    region: { zh: "意式浮空广场", en: "Floating Piazza" },
    sites: "A / MID / B",
    atkWin: 48,
    defWin: 52,
    note: {
      zh: "中路控图决定双点转点节奏，防守机械闸门适合哨位协同。",
      en: "Mid control dictates fast splits; mechanical site doors reward Sentinel anchors.",
    },
  },
  {
    id: "icebox",
    code: "MAP-02",
    name: "ICEBOX-V",
    region: { zh: "极地集装箱港", en: "Arctic Cargo Rig" },
    sites: "A / KITCHEN / B",
    atkWin: 51,
    defWin: 49,
    note: {
      zh: "垂直索道与多层集装箱提供高强度立体对枪窗口。",
      en: "Horizontal ziplines and stacked containers create relentless vertical duels.",
    },
  },
  {
    id: "split",
    code: "MAP-03",
    name: "SPLIT-09",
    region: { zh: "新东京立体街区", en: "Neo-Vertical Ward" },
    sites: "A / VENTS / B",
    atkWin: 45,
    defWin: 55,
    note: {
      zh: "狭长高地与绳索通道偏向强防守与烟位分割战场。",
      en: "Elevated ropes and tight chokes favor layered smokes and defender crossfires.",
    },
  },
  {
    id: "haven",
    code: "MAP-04",
    name: "HAVEN-X",
    region: { zh: "三点古刹防线", en: "Tri-Site Monastery" },
    sites: "A / B / C",
    atkWin: 53,
    defWin: 47,
    note: {
      zh: "罕见三爆破点格局，鼓励进攻方多线拉扯与快慢节奏切换。",
      en: "Three bomb sites stretch defender rotations and reward late-round fakes.",
    },
  },
];

interface NightMarketOffer {
  id: string;
  weapon: string;
  skin: { zh: string; en: string };
  kind: "rifle" | "smg" | "sidearm" | "blade" | "sniper" | "shotgun";
  tier: "crimson" | "teal" | "amber";
  discount: number;
  vpOrig: number;
  vpSale: number;
}

const NIGHT_MARKET: NightMarketOffer[] = [
  {
    id: "nm1",
    weapon: "VANDAL-X",
    skin: { zh: "赤焰协议 · 典藏", en: "Crimson Protocol" },
    kind: "rifle",
    tier: "crimson",
    discount: 42,
    vpOrig: 2175,
    vpSale: 1261,
  },
  {
    id: "nm2",
    weapon: "KARAMBIT-05",
    skin: { zh: "极夜折刃 · 爪刀", en: "Nightfall Edge" },
    kind: "blade",
    tier: "amber",
    discount: 49,
    vpOrig: 3550,
    vpSale: 1810,
  },
  {
    id: "nm3",
    weapon: "OPERATOR-9",
    skin: { zh: "寒霜矩阵 · 狙击", en: "Cryo Matrix" },
    kind: "sniper",
    tier: "teal",
    discount: 35,
    vpOrig: 1775,
    vpSale: 1153,
  },
  {
    id: "nm4",
    weapon: "SPECTRE-V",
    skin: { zh: "脉冲冲锋 · 战术", en: "Pulse Kinetic" },
    kind: "smg",
    tier: "teal",
    discount: 28,
    vpOrig: 1275,
    vpSale: 918,
  },
  {
    id: "nm5",
    weapon: "SHERIFF-01",
    skin: { zh: "鎏金左轮 · 先锋", en: "Gilded Vanguard" },
    kind: "sidearm",
    tier: "amber",
    discount: 38,
    vpOrig: 1775,
    vpSale: 1100,
  },
  {
    id: "nm6",
    weapon: "JUDGE-K",
    skin: { zh: "赤钢破阵 · 霰弹", en: "Ironclad Breach" },
    kind: "shotgun",
    tier: "crimson",
    discount: 24,
    vpOrig: 1275,
    vpSale: 969,
  },
];

export default function ValorantLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navTab, setNavTab] = React.useState<ClientTab>("play");
  const [selectedId, setSelectedId] = React.useState("kestrel");
  const [lockedId, setLockedId] = React.useState<string | null>(null);
  const [activeSlot, setActiveSlot] = React.useState(0);
  const [activeMapId, setActiveMapId] = React.useState(ACTIVE_MAPS[0].id);
  const [queuing, setQueuing] = React.useState(false);
  const [revealedIds, setRevealedIds] = React.useState<string[]>(["nm1", "nm2"]);
  const [vpBalance, setVpBalance] = React.useState(2450);
  const [ownedSkins, setOwnedSkins] = React.useState<string[]>([]);

  const operative = APEX_OPERATIVES.find((op) => op.id === selectedId) ?? APEX_OPERATIVES[0];
  const isLocked = lockedId === operative.id;
  const activeAbility = operative.abilities[activeSlot] ?? operative.abilities[0];
  const activeMap = ACTIVE_MAPS.find((m) => m.id === activeMapId) ?? ACTIVE_MAPS[0];

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const revealAll = () => {
    setRevealedIds(NIGHT_MARKET.map((n) => n.id));
  };

  const buySkin = (offer: NightMarketOffer) => {
    if (ownedSkins.includes(offer.id) || vpBalance < offer.vpSale) return;
    setVpBalance((v) => v - offer.vpSale);
    setOwnedSkins((prev) => [...prev, offer.id]);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Top VALORANT Tactical Client Navigation Bar */}
      <nav
        aria-label={isZh ? "战术客户端导航" : "Tactical Client Navigation"}
        style={{
          backgroundColor: "var(--vlr-bg-subtle)",
          borderColor: "var(--vlr-border)",
        }}
        className="border-b px-4 py-2.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <ProtocolVMark className="h-7 w-7" />
              <div>
                <div
                  style={{ fontFamily: "var(--vlr-font-display)" }}
                  className="text-[15px] leading-none font-bold tracking-[0.08em] uppercase"
                >
                  APEX-5
                </div>
                <div
                  style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                  className="text-[9.5px] font-bold tracking-[0.1em]"
                >
                  EP 09 // ACT 04
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  { id: "play", label: isZh ? "排位战备" : "PLAY" },
                  { id: "agents", label: isZh ? "特工档案" : "AGENTS" },
                  { id: "maps", label: isZh ? "地图池" : "MAPS" },
                  { id: "market", label: isZh ? "夜市商店" : "NIGHT MARKET" },
                ] as const
              ).map((tab) => {
                const active = navTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setNavTab(tab.id)}
                    style={{
                      fontFamily: "var(--vlr-font-display)",
                      color: active ? "var(--vlr-primary-ink)" : "var(--vlr-ink-secondary)",
                      borderColor: active ? "var(--vlr-brand-red)" : "transparent",
                    }}
                    className="vlr-ctrl vlr-focus cursor-pointer border-b-2 px-2.5 py-1 text-[13px] font-bold tracking-[0.06em] uppercase"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Player Rank, VP/RP & Live Queue CTA */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--vlr-bg-card)",
                borderColor: "var(--vlr-border)",
                fontFamily: "var(--vlr-font-mono)",
              }}
              className="vlr-tabular hidden items-center gap-2 border px-2.5 py-1 text-[10.5px] font-bold sm:inline-flex"
            >
              <span style={{ color: "var(--vlr-amber-ink)" }}>{vpBalance.toLocaleString()} VP</span>
              <span style={{ color: "var(--vlr-ink-muted)" }}>|</span>
              <span style={{ color: "var(--vlr-teal-ink)" }}>140 RP</span>
            </span>
            <ValorantBadge tone="crimson">IMMORTAL 2 · 84 RR</ValorantBadge>
            <ValorantButton
              variant={queuing ? "teal" : "crimson"}
              size="sm"
              onClick={() => setQueuing((q) => !q)}
            >
              <Play size={12} />
              <span>
                {queuing
                  ? isZh
                    ? "匹配中 00:18"
                    : "QUEUE 00:18"
                  : isZh
                    ? "开始排位"
                    : "FIND MATCH"}
              </span>
            </ValorantButton>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        {/* Top Row: Live Agent Select & Ability Dossier + Competitive Queue & Map Pool HUD */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Agent Select Hero + Ability Kit + 5-Operative Roster */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <ValorantChamferCard
              code={`${operative.code} // ${operative.origin}`}
              title={operative.codename}
              accent={isLocked ? "teal" : "crimson"}
              action={
                <ValorantBadge tone={isLocked ? "teal" : "crimson"}>
                  {isZh ? operative.role.zh : operative.role.en}
                </ValorantBadge>
              }
            >
              {/* Angular Operative Backdrop Banner */}
              <div className="relative h-36 w-full overflow-hidden border-b border-[var(--vlr-border)]">
                <ValorantOperativeArt operativeId={operative.id} />
                <div className="absolute inset-0 flex items-end justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div
                      style={{
                        fontFamily: "var(--vlr-font-mono)",
                        color: "#7eeae1",
                      }}
                      className="text-[10px] font-bold tracking-[0.14em] uppercase"
                    >
                      {isZh ? "选定干员档案 // 00:42" : "ACTIVE OPERATIVE // 00:42"}
                    </div>
                    <h1
                      style={{ fontFamily: "var(--vlr-font-display)", color: "#ece8e1" }}
                      className="mt-0.5 text-3xl leading-none font-bold tracking-[0.04em] uppercase sm:text-4xl"
                    >
                      {operative.codename}
                    </h1>
                  </div>
                  <ValorantButton
                    variant="tactical"
                    size="md"
                    onClick={() => setLockedId(isLocked ? null : operative.id)}
                  >
                    <Lock size={14} />
                    <span>
                      {isLocked
                        ? isZh
                          ? "已锁定 · 取消"
                          : "LOCKED · UNDO"
                        : isZh
                          ? "锁定干员"
                          : "LOCK IN"}
                    </span>
                  </ValorantButton>
                </div>
              </div>

              <div className="vlr-hud-in space-y-4 p-4 sm:p-5">
                <p
                  style={{ color: "var(--vlr-ink-secondary)" }}
                  className="text-[13.5px] leading-[1.6]"
                >
                  {isZh ? operative.summary.zh : operative.summary.en}
                </p>

                {/* 4-Slot Ability Kit Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                      className="text-[10.5px] font-bold tracking-[0.1em] uppercase"
                    >
                      {isZh ? "战术技能槽 // 点击检视" : "ABILITY LOADOUT // SELECT SLOT"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-amber-ink)" }}
                      className="vlr-tabular text-[10.5px] font-bold"
                    >
                      ULT {operative.ultPips} ORBS
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {operative.abilities.map((ab, idx) => {
                      const active = idx === activeSlot;
                      return (
                        <button
                          key={ab.key}
                          type="button"
                          onClick={() => setActiveSlot(idx)}
                          style={{
                            backgroundColor: active
                              ? "var(--vlr-primary-soft)"
                              : "var(--vlr-bg-subtle)",
                            borderColor: active ? "var(--vlr-primary)" : "var(--vlr-border)",
                          }}
                          className="vlr-ctrl vlr-focus min-w-0 cursor-pointer border p-2.5 text-left"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: active ? "var(--vlr-primary-ink)" : "var(--vlr-ink-muted)",
                              }}
                              className="text-xs font-bold"
                            >
                              [{ab.key}]
                            </span>
                            <span
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: "var(--vlr-ink-muted)",
                              }}
                              className="vlr-tabular text-[10px] font-semibold"
                            >
                              {ab.cost}
                            </span>
                          </div>
                          <div
                            style={{ color: "var(--vlr-ink)" }}
                            className="mt-1 truncate text-xs font-bold"
                          >
                            {isZh ? ab.name.zh : ab.name.en}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <ValorantAlert
                    tone={isLocked ? "teal" : "crimson"}
                    title={`${activeAbility.key} // ${isZh ? activeAbility.name.zh : activeAbility.name.en}`}
                  >
                    {isLocked
                      ? isZh
                        ? `${operative.codename} 已完成锁定，回合购买消耗 ${activeAbility.cost}，等待其余队友确认。`
                        : `${operative.codename} locked for deployment (${activeAbility.cost}). Awaiting remaining squad.`
                      : isZh
                        ? `点击 LOCK IN 确认锁定 ${operative.codename}；终极技能需 ${operative.ultPips} 格充能。`
                        : `Click LOCK IN to deploy ${operative.codename}; ultimate requires ${operative.ultPips} orbs.`}
                  </ValorantAlert>
                </div>

                {/* Inline 5-Operative Select Grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-5">
                  {APEX_OPERATIVES.map((op) => (
                    <ValorantAgentCard
                      key={op.id}
                      operative={op}
                      selected={selectedId === op.id}
                      locked={lockedId === op.id}
                      onSelect={() => {
                        setSelectedId(op.id);
                        setActiveSlot(0);
                      }}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            </ValorantChamferCard>
          </div>

          {/* Right 5 cols: Competitive Queue Party & Active Map Pool Radar HUD */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Competitive Queue & 5-Stack Party Readiness */}
            <ValorantChamferCard
              code="QUEUE-5V5"
              accent={queuing ? "teal" : "crimson"}
              title={isZh ? "竞技排位队列与小队" : "COMPETITIVE QUEUE & SQUAD"}
              action={
                <ValorantBadge tone={queuing ? "teal" : "amber"}>
                  <Users size={11} />
                  <span>{queuing ? (isZh ? "匹配中" : "SEARCHING") : "5 / 5 READY"}</span>
                </ValorantBadge>
              }
            >
              <div className="space-y-3 p-4">
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { name: "YOU", op: operative.codename, locked: isLocked },
                    { name: "SORA", op: "VEIL", locked: true },
                    { name: "RYO", op: "BASTION", locked: true },
                    { name: "MIRA", op: "PULSE", locked: true },
                    { name: "KAI", op: "RIFT", locked: false },
                  ].map((member) => (
                    <div
                      key={member.name}
                      style={{
                        backgroundColor: member.locked
                          ? "var(--vlr-teal-soft)"
                          : "var(--vlr-bg-subtle)",
                        borderColor: member.locked ? "var(--vlr-teal-border)" : "var(--vlr-border)",
                      }}
                      className="border p-2 text-center"
                    >
                      <div
                        style={{
                          fontFamily: "var(--vlr-font-mono)",
                          color: member.locked ? "var(--vlr-teal-ink)" : "var(--vlr-ink-muted)",
                        }}
                        className="truncate text-[9px] font-bold"
                      >
                        {member.name}
                      </div>
                      <div
                        style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-ink)" }}
                        className="mt-0.5 truncate text-[11px] font-bold tracking-[0.04em]"
                      >
                        {member.op}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: <Crosshair size={12} />, label: "TICK", val: "128 Hz" },
                    { icon: <Shield size={12} />, label: "ANTI-CHEAT", val: "ACTIVE" },
                    { icon: <Zap size={12} />, label: "TOKYO-01", val: "14 ms" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      style={{
                        backgroundColor: "var(--vlr-bg-muted)",
                        borderColor: "var(--vlr-border)",
                      }}
                      className="border px-2 py-1.5 text-center"
                    >
                      <div
                        style={{
                          color: "var(--vlr-ink-muted)",
                          fontFamily: "var(--vlr-font-mono)",
                        }}
                        className="flex items-center justify-center gap-1 text-[9px] font-bold"
                      >
                        {s.icon}
                        <span>{s.label}</span>
                      </div>
                      <div
                        style={{ color: "var(--vlr-ink)", fontFamily: "var(--vlr-font-mono)" }}
                        className="vlr-tabular mt-0.5 text-[11.5px] font-bold"
                      >
                        {s.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ValorantChamferCard>

            {/* Active Competitive Map Pool & Tactical Radar Schematic */}
            <ValorantChamferCard
              code={activeMap.code}
              accent="teal"
              title={isZh ? "现役竞技地图池" : "ACTIVE MAP POOL"}
              action={
                <ValorantBadge tone="teal">
                  <Radar size={11} />
                  <span>{activeMap.sites}</span>
                </ValorantBadge>
              }
            >
              <div className="space-y-3 p-4">
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {ACTIVE_MAPS.map((m) => {
                    const active = m.id === activeMap.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveMapId(m.id)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active ? "var(--vlr-primary)" : "var(--vlr-bg-subtle)",
                          color: active ? "var(--vlr-ink-on-primary)" : "var(--vlr-ink)",
                          borderColor: active ? "transparent" : "var(--vlr-border)",
                          fontFamily: "var(--vlr-font-display)",
                        }}
                        className="vlr-ctrl vlr-focus vlr-chamfer-sm cursor-pointer border px-2 py-1.5 text-center text-[11.5px] font-bold tracking-[0.04em] uppercase"
                      >
                        {m.name}
                      </button>
                    );
                  })}
                </div>

                {/* Mini Tactical Map Schematic SVG + Win-Rate Split */}
                <div
                  style={{
                    backgroundColor: "var(--vlr-bg-subtle)",
                    borderColor: "var(--vlr-border)",
                  }}
                  className="grid grid-cols-12 items-center gap-3 border p-3"
                >
                  <svg
                    viewBox="0 0 110 74"
                    className="col-span-5 h-[70px] w-full"
                    aria-hidden="true"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="106"
                      height="70"
                      fill="#0f1923"
                      stroke="var(--vlr-border-strong)"
                    />
                    <path
                      d="M14 56 L36 56 L36 18 L74 18 L74 56 L96 56"
                      stroke="#5ce1d6"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.7"
                    />
                    <rect
                      x="18"
                      y="14"
                      width="16"
                      height="16"
                      fill="#ff4655"
                      fillOpacity="0.35"
                      stroke="#ff4655"
                    />
                    <rect
                      x="76"
                      y="14"
                      width="16"
                      height="16"
                      fill="#5ce1d6"
                      fillOpacity="0.35"
                      stroke="#5ce1d6"
                    />
                    <text
                      x="26"
                      y="25"
                      textAnchor="middle"
                      fill="#ece8e1"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      A
                    </text>
                    <text
                      x="84"
                      y="25"
                      textAnchor="middle"
                      fill="#ece8e1"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      B
                    </text>
                  </svg>
                  <div className="col-span-7 min-w-0 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} style={{ color: "var(--vlr-primary-ink)" }} />
                      <span
                        style={{ fontFamily: "var(--vlr-font-display)" }}
                        className="truncate text-[14px] font-bold tracking-[0.04em] uppercase"
                      >
                        {activeMap.name} · {activeMap.region[locale]}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--vlr-ink-secondary)" }}
                      className="text-[11.5px] leading-snug"
                    >
                      {activeMap.note[locale]}
                    </p>
                    <div className="space-y-1 pt-0.5">
                      <div
                        style={{ fontFamily: "var(--vlr-font-mono)" }}
                        className="vlr-tabular flex justify-between text-[10px] font-bold"
                      >
                        <span style={{ color: "var(--vlr-primary-ink)" }}>
                          ATK {activeMap.atkWin}%
                        </span>
                        <span style={{ color: "var(--vlr-teal-ink)" }}>
                          DEF {activeMap.defWin}%
                        </span>
                      </div>
                      <div className="flex h-1.5 w-full overflow-hidden">
                        <div
                          style={{
                            width: `${activeMap.atkWin}%`,
                            backgroundColor: "var(--vlr-primary)",
                          }}
                          className="h-full"
                        />
                        <div
                          style={{
                            width: `${activeMap.defWin}%`,
                            backgroundColor: "var(--vlr-teal)",
                          }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ValorantChamferCard>
          </div>
        </div>

        {/* Full-Width Lower Showcase: Featured Bundle + Interactive Flippable Night Market */}
        <ValorantChamferCard
          code="NIGHT-MARKET // 06"
          accent="amber"
          title={
            isZh
              ? "限定夜市折扣与精选武器套装（点击卡片翻牌）"
              : "NIGHT MARKET & FEATURED BUNDLE (CLICK CARDS TO REVEAL)"
          }
          action={
            <div className="flex flex-wrap items-center gap-2">
              <ValorantBadge tone="amber">
                <ShoppingBag size={11} />
                <span>CHRONO-EDGE · 7,100 VP</span>
              </ValorantBadge>
              <ValorantButton variant="outline" size="xs" onClick={revealAll}>
                <Eye size={12} />
                <span>{isZh ? "全部揭晓" : "REVEAL ALL"}</span>
              </ValorantButton>
            </div>
          }
        >
          <div className="space-y-4 p-4">
            {/* 6 Flippable Chamfered Night Market Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {NIGHT_MARKET.map((offer) => {
                const revealed = revealedIds.includes(offer.id);
                const owned = ownedSkins.includes(offer.id);
                const tierColor =
                  offer.tier === "amber"
                    ? "var(--vlr-amber)"
                    : offer.tier === "teal"
                      ? "var(--vlr-teal)"
                      : "var(--vlr-primary)";
                const tierAccentHex =
                  offer.tier === "amber"
                    ? "#f5c04f"
                    : offer.tier === "teal"
                      ? "#5ce1d6"
                      : "#ff4655";

                if (!revealed) {
                  return (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => toggleReveal(offer.id)}
                      style={{
                        backgroundColor: "var(--vlr-bg-subtle)",
                        borderColor: "var(--vlr-border-strong)",
                      }}
                      className="vlr-ctrl vlr-focus vlr-chamfer flex min-h-[168px] cursor-pointer flex-col items-center justify-between border p-3 text-center hover:-translate-y-0.5"
                    >
                      <span style={{ backgroundColor: tierColor }} className="h-1 w-10" />
                      <div className="space-y-1.5">
                        <Sparkles size={22} className="mx-auto" style={{ color: tierColor }} />
                        <div
                          style={{
                            fontFamily: "var(--vlr-font-display)",
                            color: "var(--vlr-ink)",
                          }}
                          className="text-[13px] font-bold tracking-[0.06em] uppercase"
                        >
                          {isZh ? "点击翻牌" : "REVEAL"}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--vlr-font-mono)",
                            color: "var(--vlr-ink-muted)",
                          }}
                          className="text-[9.5px]"
                        >
                          {offer.weapon}
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--vlr-font-mono)",
                          color: "var(--vlr-ink-muted)",
                        }}
                        className="text-[9px] font-bold tracking-[0.12em]"
                      >
                        NIGHT MKT
                      </span>
                    </button>
                  );
                }

                return (
                  <div
                    key={offer.id}
                    style={{
                      backgroundColor: "var(--vlr-bg-subtle)",
                      borderColor: owned ? "var(--vlr-teal)" : tierColor,
                    }}
                    className="vlr-hud-in vlr-chamfer flex min-h-[168px] flex-col justify-between border p-3"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        style={{
                          backgroundColor: "var(--vlr-primary)",
                          color: "var(--vlr-ink-on-primary)",
                          fontFamily: "var(--vlr-font-mono)",
                        }}
                        className="px-1.5 py-0.5 text-[10px] font-extrabold"
                      >
                        -{offer.discount}%
                      </span>
                      <span
                        style={{
                          color: "var(--vlr-ink-muted)",
                          fontFamily: "var(--vlr-font-mono)",
                        }}
                        className="text-[9.5px] font-bold"
                      >
                        {offer.weapon}
                      </span>
                    </div>

                    <div className="my-1" style={{ color: "var(--vlr-ink)" }}>
                      <ValorantWeaponArt
                        kind={offer.kind}
                        accent={tierAccentHex}
                        className="h-12 w-full"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div
                        style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-ink)" }}
                        className="truncate text-[13px] font-bold tracking-[0.04em] uppercase"
                      >
                        {offer.skin[locale]}
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <span
                          style={{
                            color: "var(--vlr-amber-ink)",
                            fontFamily: "var(--vlr-font-mono)",
                          }}
                          className="vlr-tabular text-[11px] font-bold"
                        >
                          {offer.vpSale} VP
                        </span>
                        <button
                          type="button"
                          disabled={owned || vpBalance < offer.vpSale}
                          onClick={() => buySkin(offer)}
                          style={{
                            backgroundColor: owned ? "var(--vlr-teal-soft)" : "var(--vlr-bg-muted)",
                            color: owned ? "var(--vlr-teal-ink)" : "var(--vlr-ink)",
                            borderColor: "var(--vlr-border-strong)",
                            fontFamily: "var(--vlr-font-mono)",
                          }}
                          className="vlr-focus cursor-pointer border px-1.5 py-0.5 text-[9.5px] font-bold uppercase disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {owned ? (isZh ? "已拥有" : "OWNED") : isZh ? "兑换" : "BUY"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ValorantChamferCard>
      </main>
    </div>
  );
}
