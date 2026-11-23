import { Crosshair, Lock, Shield, Sparkles, Trophy, Zap } from "lucide-react";
import * as React from "react";
import {
  APEX_OPERATIVES,
  ProtocolVMark,
  ValorantAgentCard,
  ValorantAlert,
  ValorantBadge,
  ValorantButton,
  ValorantChamferCard,
} from "../primitives";

export default function ValorantLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState("kestrel");
  const [lockedId, setLockedId] = React.useState<string | null>(null);
  const [activeSlot, setActiveSlot] = React.useState(0);

  const operative = APEX_OPERATIVES.find((op) => op.id === selectedId) ?? APEX_OPERATIVES[0];
  const isLocked = lockedId === operative.id;
  const activeAbility = operative.abilities[activeSlot] ?? operative.abilities[0];

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Broadcast Strip */}
      <header
        style={{
          backgroundColor: "var(--vlr-bg-subtle)",
          borderColor: "var(--vlr-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ProtocolVMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vlr-font-display)" }}
                className="truncate text-base font-bold tracking-[0.06em] uppercase"
              >
                APEX-5 PROTOCOL
              </div>
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                className="truncate text-[10.5px]"
              >
                ACT 04 // COMPETITIVE AGENT SELECT
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ValorantBadge tone="crimson">MAP // ASCENT-ZERO</ValorantBadge>
            <ValorantBadge tone="teal">00:42 REMAINING</ValorantBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        {/* Selected Operative Hero Dossier */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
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
              <div className="vlr-hud-in space-y-4 p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="min-w-0">
                    <div
                      style={{
                        fontFamily: "var(--vlr-font-mono)",
                        color: "var(--vlr-primary-ink)",
                      }}
                      className="text-[11px] font-bold tracking-[0.12em] uppercase"
                    >
                      {isZh ? "当前选定战术干员" : "ACTIVE OPERATIVE DOSSIER"}
                    </div>
                    <h1
                      style={{ fontFamily: "var(--vlr-font-display)" }}
                      className="mt-1 text-3xl leading-[1.08] font-bold tracking-[0.03em] uppercase sm:text-4xl"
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

                <p
                  style={{ color: "var(--vlr-ink-secondary)" }}
                  className="text-[14px] leading-[1.6]"
                >
                  {isZh ? operative.summary.zh : operative.summary.en}
                </p>

                {/* 4-Slot Ability Selector */}
                <div className="space-y-2.5">
                  <div
                    style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink-muted)" }}
                    className="text-[10.5px] font-bold tracking-[0.1em] uppercase"
                  >
                    {isZh ? "战术技能组 // 点击检视消耗" : "ABILITY LOADOUT // SELECT SLOT"}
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
                        ? `干员 ${operative.codename} 已完成锁定，回合购买消耗 ${activeAbility.cost}，等待其余队友就绪。`
                        : `${operative.codename} locked for deployment (${activeAbility.cost}). Awaiting remaining squad members.`
                      : isZh
                        ? `点击右上角 LOCK IN 确认锁定 ${operative.codename}；终极技能需 ${operative.ultPips} 点能量。`
                        : `Click LOCK IN to deploy ${operative.codename}; ultimate requires ${operative.ultPips} charge orbs.`}
                  </ValorantAlert>
                </div>
              </div>
            </ValorantChamferCard>
          </div>

          {/* Right 5-col Tactical Tournament Briefing */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <ValorantChamferCard
              code="MASTERS-04"
              accent="amber"
              title={isZh ? "大师赛实时赛程简报" : "MASTERS CIRCUIT BRIEFING"}
              action={
                <ValorantBadge tone="amber">
                  <Trophy size={11} />
                  <span>BO3 LIVE</span>
                </ValorantBadge>
              }
            >
              <div className="space-y-3 p-4">
                {[
                  {
                    match: "VANGUARD vs KINETIX",
                    score: "13 : 09",
                    map: "SECTOR-B",
                    state: isZh ? "赛点完结" : "FINAL",
                    tone: "teal" as const,
                  },
                  {
                    match: "SOLARIS vs RADIAN",
                    score: "11 : 10",
                    map: "ICEBOX-V",
                    state: isZh ? "下半场攻防" : "2ND HALF",
                    tone: "crimson" as const,
                  },
                  {
                    match: "NOVA-5 vs AEGIS",
                    score: "00 : 00",
                    map: "SPLIT-09",
                    state: isZh ? "选人阶段" : "DRAFT",
                    tone: "amber" as const,
                  },
                ].map((m) => (
                  <div
                    key={m.match}
                    style={{
                      backgroundColor: "var(--vlr-bg-subtle)",
                      borderColor: "var(--vlr-border)",
                    }}
                    className="flex items-center justify-between gap-2 border p-3"
                  >
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--vlr-font-display)", color: "var(--vlr-ink)" }}
                        className="truncate text-sm font-bold tracking-[0.04em]"
                      >
                        {m.match}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--vlr-font-mono)",
                          color: "var(--vlr-ink-muted)",
                        }}
                        className="text-[10.5px]"
                      >
                        {m.map}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-ink)" }}
                        className="vlr-tabular text-sm font-bold"
                      >
                        {m.score}
                      </span>
                      <ValorantBadge tone={m.tone}>{m.state}</ValorantBadge>
                    </div>
                  </div>
                ))}

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { icon: <Crosshair size={13} />, label: "TICK", val: "128 Hz" },
                    { icon: <Shield size={13} />, label: "SHIELD", val: "ACTIVE" },
                    { icon: <Zap size={13} />, label: "PING", val: "14 ms" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      style={{
                        backgroundColor: "var(--vlr-bg-muted)",
                        borderColor: "var(--vlr-border)",
                      }}
                      className="border p-2 text-center"
                    >
                      <div
                        style={{
                          color: "var(--vlr-ink-muted)",
                          fontFamily: "var(--vlr-font-mono)",
                        }}
                        className="flex items-center justify-center gap-1 text-[9.5px] font-bold"
                      >
                        {s.icon}
                        <span>{s.label}</span>
                      </div>
                      <div
                        style={{ color: "var(--vlr-ink)", fontFamily: "var(--vlr-font-mono)" }}
                        className="vlr-tabular mt-0.5 text-xs font-bold"
                      >
                        {s.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ValorantChamferCard>
          </div>
        </div>

        {/* Bottom 5-Column Interactive Agent Roster */}
        <ValorantChamferCard
          code="SELECT-05"
          title={isZh ? "选择出战干员（5 位战术位置）" : "SELECT OPERATIVE ROSTER"}
          action={
            <ValorantBadge tone="neutral">
              <Sparkles size={11} />
              <span>5 / 5 READY</span>
            </ValorantBadge>
          }
        >
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-5">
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
        </ValorantChamferCard>
      </main>
    </div>
  );
}
