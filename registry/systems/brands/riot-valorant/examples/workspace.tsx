import { ArrowUpDown, Crosshair, DollarSign, Shield, Swords } from "lucide-react";
import * as React from "react";
import {
  ProtocolVMark,
  ValorantBadge,
  ValorantButton,
  ValorantChamferCard,
  ValorantTabs,
} from "../primitives";

type SideFilter = "all" | "attack" | "defend";
type SortMetric = "acs" | "kills" | "credits";

interface MatchPlayer {
  id: string;
  tag: string;
  operative: string;
  side: "attack" | "defend";
  acs: number;
  kills: number;
  deaths: number;
  assists: number;
  hsPct: number;
  credits: number;
  loadout: string;
}

const MATCH_PLAYERS: MatchPlayer[] = [
  {
    id: "p1",
    tag: "VANGUARD#8842",
    operative: "KESTREL",
    side: "attack",
    acs: 294,
    kills: 24,
    deaths: 12,
    assists: 5,
    hsPct: 38,
    credits: 4900,
    loadout: "Vandal MK-IV + Heavy Shield",
  },
  {
    id: "p2",
    tag: "ZERO_PULSE#104",
    operative: "PULSE",
    side: "attack",
    acs: 241,
    kills: 18,
    deaths: 13,
    assists: 11,
    hsPct: 31,
    credits: 3650,
    loadout: "Phantom S2 + Heavy Shield",
  },
  {
    id: "p3",
    tag: "OBSIDIAN#992",
    operative: "VEIL",
    side: "attack",
    acs: 212,
    kills: 15,
    deaths: 14,
    assists: 9,
    hsPct: 27,
    credits: 4100,
    loadout: "Phantom S2 + Light Shield",
  },
  {
    id: "p4",
    tag: "IRONWALL#771",
    operative: "BASTION",
    side: "defend",
    acs: 268,
    kills: 21,
    deaths: 14,
    assists: 6,
    hsPct: 35,
    credits: 5200,
    loadout: "Operator XR + Heavy Shield",
  },
  {
    id: "p5",
    tag: "PRISM_ARC#330",
    operative: "RIFT",
    side: "defend",
    acs: 229,
    kills: 17,
    deaths: 15,
    assists: 8,
    hsPct: 29,
    credits: 2450,
    loadout: "Spectre + Full Utility",
  },
  {
    id: "p6",
    tag: "KINETIX_K#505",
    operative: "KESTREL",
    side: "defend",
    acs: 198,
    kills: 14,
    deaths: 16,
    assists: 4,
    hsPct: 24,
    credits: 1800,
    loadout: "Sheriff + Half Shield",
  },
];

const ROUND_TIMELINE: Array<{ round: number; winner: "attack" | "defend"; type: string }> = [
  { round: 1, winner: "attack", type: "PISTOL" },
  { round: 2, winner: "attack", type: "BONUS" },
  { round: 3, winner: "defend", type: "DEFUSE" },
  { round: 4, winner: "attack", type: "ELIM" },
  { round: 5, winner: "defend", type: "CLUTCH" },
  { round: 6, winner: "attack", type: "SPIKE" },
  { round: 7, winner: "attack", type: "ELIM" },
  { round: 8, winner: "defend", type: "DEFUSE" },
  { round: 9, winner: "attack", type: "ELIM" },
  { round: 10, winner: "defend", type: "TIME" },
  { round: 11, winner: "attack", type: "SPIKE" },
  { round: 12, winner: "attack", type: "MATCH PT" },
];

export default function ValorantWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [side, setSide] = React.useState<SideFilter>("all");
  const [sortBy, setSortBy] = React.useState<SortMetric>("acs");
  const [selectedPlayerId, setSelectedPlayerId] = React.useState("p1");

  const visiblePlayers = React.useMemo(() => {
    const filtered = side === "all" ? MATCH_PLAYERS : MATCH_PLAYERS.filter((p) => p.side === side);
    return [...filtered].sort((a, b) => b[sortBy] - a[sortBy]);
  }, [side, sortBy]);

  const activePlayer =
    visiblePlayers.find((p) => p.id === selectedPlayerId) ?? visiblePlayers[0] ?? MATCH_PLAYERS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Broadcast Match Scoreline Banner */}
        <div
          style={{
            backgroundColor: "var(--vlr-bg-card)",
            borderColor: "var(--vlr-border)",
          }}
          className="vlr-chamfer flex flex-wrap items-center justify-between gap-4 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ProtocolVMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                className="text-[10.5px] font-bold uppercase"
              >
                MATCH #4812 // ASCENT-ZERO // ROUND 13 BUY PHASE
              </div>
              <h1
                style={{ fontFamily: "var(--vlr-font-display)" }}
                className="truncate text-xl font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "5v5 竞技记分板与经济遥测 HUD" : "5v5 Match Scoreboard & Economy HUD"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-primary-ink)" }}
                className="text-[10px] font-bold uppercase"
              >
                {isZh ? "攻方 ATK" : "ATTACK"}
              </div>
              <div
                style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-primary-ink)" }}
                className="vlr-tabular text-2xl font-bold"
              >
                08
              </div>
            </div>
            <span
              style={{ color: "var(--vlr-ink-muted)", fontFamily: "var(--vlr-font-mono)" }}
              className="text-lg font-bold"
            >
              :
            </span>
            <div className="text-left">
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-teal-ink)" }}
                className="text-[10px] font-bold uppercase"
              >
                {isZh ? "守方 DEF" : "DEFEND"}
              </div>
              <div
                style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-teal-ink)" }}
                className="vlr-tabular text-2xl font-bold"
              >
                04
              </div>
            </div>
          </div>
        </div>

        {/* 12-Round Timeline Strip */}
        <ValorantChamferCard
          code="TIMELINE"
          accent="teal"
          title={isZh ? "上半场 12 回合胜负轨" : "FIRST-HALF ROUND TIMELINE"}
        >
          <div className="overflow-x-auto p-3.5">
            <div className="grid min-w-[540px] grid-cols-12 gap-1.5">
              {ROUND_TIMELINE.map((r) => (
                <div
                  key={r.round}
                  style={{
                    backgroundColor:
                      r.winner === "attack" ? "var(--vlr-primary-soft)" : "var(--vlr-teal-soft)",
                    borderColor:
                      r.winner === "attack"
                        ? "var(--vlr-primary-border)"
                        : "var(--vlr-teal-border)",
                    color: r.winner === "attack" ? "var(--vlr-primary-ink)" : "var(--vlr-teal-ink)",
                  }}
                  className="border px-1 py-1.5 text-center font-mono"
                >
                  <div className="vlr-tabular text-[10px] font-bold">R{r.round}</div>
                  <div className="mt-0.5 text-[9px] font-bold">{r.type}</div>
                </div>
              ))}
            </div>
          </div>
        </ValorantChamferCard>

        {/* Scoreboard Table + Selected Player Loadout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <ValorantChamferCard
              code="SCOREBOARD"
              title={isZh ? "实时战绩与经济矩阵" : "LIVE COMBAT SCOREBOARD"}
              action={
                <ValorantTabs
                  ariaLabel={isZh ? "阵营筛选" : "Side filter"}
                  value={side}
                  onChange={setSide}
                  options={[
                    { value: "all", label: isZh ? "全场" : "ALL" },
                    { value: "attack", label: isZh ? "攻方" : "ATTACK" },
                    { value: "defend", label: isZh ? "守方" : "DEFEND" },
                  ]}
                />
              }
            >
              <div className="space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span style={{ color: "var(--vlr-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "点击选手行查看当前回合武器与护甲配置"
                      : "Select any player row to inspect active buy-phase loadout"}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "acs", label: "ACS" },
                        { id: "kills", label: isZh ? "击杀" : "KILLS" },
                        { id: "credits", label: isZh ? "经济" : "CREDITS" },
                      ] as const
                    ).map((s) => (
                      <ValorantButton
                        key={s.id}
                        variant={sortBy === s.id ? "crimson" : "outline"}
                        size="xs"
                        onClick={() => setSortBy(s.id)}
                      >
                        <ArrowUpDown size={11} />
                        <span>{s.label}</span>
                      </ValorantButton>
                    ))}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--vlr-border)" }}
                  className="overflow-x-auto border"
                >
                  <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--vlr-bg-muted)",
                          borderColor: "var(--vlr-border)",
                          color: "var(--vlr-ink-muted)",
                          fontFamily: "var(--vlr-font-mono)",
                        }}
                        className="border-b text-[10.5px] uppercase"
                      >
                        <th className="px-3 py-2 font-bold">
                          {isZh ? "选手 / 干员" : "PLAYER / OP"}
                        </th>
                        <th className="px-3 py-2 font-bold">{isZh ? "阵营" : "SIDE"}</th>
                        <th className="px-3 py-2 font-bold">ACS</th>
                        <th className="px-3 py-2 font-bold">K / D / A</th>
                        <th className="px-3 py-2 font-bold">HS%</th>
                        <th className="px-3 py-2 font-bold">{isZh ? "经济" : "CREDITS"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visiblePlayers.map((p) => {
                        const active = p.id === activePlayer.id;
                        return (
                          <tr
                            key={p.id}
                            onClick={() => setSelectedPlayerId(p.id)}
                            style={{
                              backgroundColor: active ? "var(--vlr-bg-hover)" : "transparent",
                              borderColor: "var(--vlr-border)",
                            }}
                            className="vlr-ctrl cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-3 py-2.5 whitespace-nowrap">
                              <div
                                style={{ color: "var(--vlr-ink)" }}
                                className="font-mono font-bold"
                              >
                                {p.tag}
                              </div>
                              <div
                                style={{
                                  color: "var(--vlr-ink-muted)",
                                  fontFamily: "var(--vlr-font-display)",
                                }}
                                className="text-[11px] tracking-wider uppercase"
                              >
                                {p.operative}
                              </div>
                            </td>
                            <td className="px-3 py-2.5 whitespace-nowrap">
                              <ValorantBadge tone={p.side === "attack" ? "crimson" : "teal"}>
                                {p.side === "attack" ? "ATK" : "DEF"}
                              </ValorantBadge>
                            </td>
                            <td
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: "var(--vlr-ink)",
                              }}
                              className="vlr-tabular px-3 py-2.5 font-bold whitespace-nowrap"
                            >
                              {p.acs}
                            </td>
                            <td
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: "var(--vlr-ink-secondary)",
                              }}
                              className="vlr-tabular px-3 py-2.5 whitespace-nowrap"
                            >
                              {p.kills} / {p.deaths} / {p.assists}
                            </td>
                            <td
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: "var(--vlr-amber-ink)",
                              }}
                              className="vlr-tabular px-3 py-2.5 font-bold whitespace-nowrap"
                            >
                              {p.hsPct}%
                            </td>
                            <td
                              style={{
                                fontFamily: "var(--vlr-font-mono)",
                                color: "var(--vlr-teal-ink)",
                              }}
                              className="vlr-tabular px-3 py-2.5 font-bold whitespace-nowrap"
                            >
                              {p.credits.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </ValorantChamferCard>
          </div>

          {/* Right 4-col Active Player Economy Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <ValorantChamferCard
              code="LOADOUT"
              accent={activePlayer.side === "attack" ? "crimson" : "teal"}
              title={activePlayer.operative}
            >
              <div className="vlr-hud-in space-y-4 p-4">
                <div>
                  <div
                    style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                    className="text-[10.5px] uppercase"
                  >
                    {isZh ? "选手标识" : "COMPETITOR TAG"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink)" }}
                    className="mt-0.5 text-sm font-bold"
                  >
                    {activePlayer.tag}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    style={{
                      backgroundColor: "var(--vlr-bg-subtle)",
                      borderColor: "var(--vlr-border)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{ color: "var(--vlr-ink-muted)", fontFamily: "var(--vlr-font-mono)" }}
                      className="flex items-center gap-1 text-[10px]"
                    >
                      <Swords size={11} />
                      <span>ACS</span>
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--vlr-font-display)",
                        color: "var(--vlr-primary-ink)",
                      }}
                      className="vlr-tabular mt-1 text-xl font-bold"
                    >
                      {activePlayer.acs}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--vlr-bg-subtle)",
                      borderColor: "var(--vlr-border)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{ color: "var(--vlr-ink-muted)", fontFamily: "var(--vlr-font-mono)" }}
                      className="flex items-center gap-1 text-[10px]"
                    >
                      <DollarSign size={11} />
                      <span>CREDITS</span>
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--vlr-font-display)",
                        color: "var(--vlr-teal-ink)",
                      }}
                      className="vlr-tabular mt-1 text-xl font-bold"
                    >
                      {activePlayer.credits.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--vlr-bg-muted)",
                    borderColor: "var(--vlr-border)",
                  }}
                  className="space-y-1 border p-3"
                >
                  <div
                    style={{ color: "var(--vlr-ink-muted)", fontFamily: "var(--vlr-font-mono)" }}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase"
                  >
                    <Crosshair size={12} />
                    <span>{isZh ? "当前回合起枪方案" : "ACTIVE BUY-PHASE KIT"}</span>
                  </div>
                  <div style={{ color: "var(--vlr-ink)" }} className="text-xs font-bold">
                    {activePlayer.loadout}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <ValorantButton variant="crimson" size="sm" className="flex-1">
                    <Shield size={13} />
                    <span>{isZh ? "请求发枪" : "REQUEST BUY"}</span>
                  </ValorantButton>
                  <ValorantButton variant="teal" size="sm">
                    <span>{isZh ? "全买" : "FULL BUY"}</span>
                  </ValorantButton>
                </div>
              </div>
            </ValorantChamferCard>
          </div>
        </div>
      </div>
    </div>
  );
}
