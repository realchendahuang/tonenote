import { Compass, Filter, Radio, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  ASTRO_STATUS_META,
  ASTRO_STATUS_ORDER,
  type AstroStatus,
  AstroBadge,
  AstroButton,
  AstroClock,
  AstroPanel,
  AstroStatusSymbol,
  OtnMark,
} from "../primitives";

interface OrbitalPass {
  id: string;
  vehicle: string;
  orbit: string;
  station: string;
  status: AstroStatus;
  aosUtc: string;
  losUtc: string;
  maxEl: string;
  azDeg: string;
  carrier: string;
  note: { zh: string; en: string };
}

const PASS_SCHEDULE: OrbitalPass[] = [
  {
    id: "PASS-8812",
    vehicle: "OTN-402",
    orbit: "LEO · 540 km",
    station: "Borealis-01",
    status: "normal",
    aosUtc: "14:15:00Z",
    losUtc: "14:26:40Z",
    maxEl: "68.5°",
    azDeg: "142.4°",
    carrier: "8210.40 MHz",
    note: {
      zh: "主遥测与星载载荷高速回放正常锁定",
      en: "Primary telemetry and payload playback locked nominally",
    },
  },
  {
    id: "PASS-8813",
    vehicle: "OTN-701",
    orbit: "LEO · 610 km",
    station: "Pelagic-04",
    status: "serious",
    aosUtc: "14:19:12Z",
    losUtc: "14:29:05Z",
    maxEl: "31.2°",
    azDeg: "208.7°",
    carrier: "2280.00 MHz",
    note: {
      zh: "热带降雨导致 S 波段信噪比跌破 7 dB，建议切备站",
      en: "Tropical rain fade pushing S-band SNR below 7 dB; failover advised",
    },
  },
  {
    id: "PASS-8814",
    vehicle: "OTN-518",
    orbit: "MEO · 8020 km",
    station: "Meridian-02",
    status: "caution",
    aosUtc: "14:21:00Z",
    losUtc: "15:04:00Z",
    maxEl: "44.0°",
    azDeg: "094.1°",
    carrier: "2247.50 MHz",
    note: {
      zh: "电池仓温度 +38.4°C 接近上限，继续观测散热百叶",
      en: "Battery bay at +38.4°C near upper bound; monitoring louvers",
    },
  },
  {
    id: "PASS-8815",
    vehicle: "OTN-309",
    orbit: "LEO · 515 km",
    station: "Australis-03",
    status: "critical",
    aosUtc: "14:23:45Z",
    losUtc: "14:33:10Z",
    maxEl: "52.9°",
    azDeg: "316.0°",
    carrier: "2215.25 MHz",
    note: {
      zh: "星敏感器失锁触发安全模式，需立即重发姿态基准",
      en: "Star-tracker loss triggered safe mode; immediate attitude upload required",
    },
  },
  {
    id: "PASS-8816",
    vehicle: "OTN-614",
    orbit: "LEO · 585 km",
    station: "Borealis-01",
    status: "standby",
    aosUtc: "14:38:20Z",
    losUtc: "14:49:55Z",
    maxEl: "74.1°",
    azDeg: "018.5°",
    carrier: "8240.00 MHz",
    note: {
      zh: "天线已预置指向方位，等待捕获信号窗口",
      en: "Dish pre-positioned on azimuth; awaiting AOS carrier window",
    },
  },
  {
    id: "PASS-8817",
    vehicle: "OTN-205",
    orbit: "LEO · 490 km",
    station: "Australis-03",
    status: "off",
    aosUtc: "15:02:10Z",
    losUtc: "15:11:30Z",
    maxEl: "22.6°",
    azDeg: "275.3°",
    carrier: "Maintenance",
    note: {
      zh: "本弧段列入地面站馈源例行校准，不安排下行",
      en: "Pass reserved for scheduled dish feed calibration; downlink off",
    },
  },
];

export default function AstroWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [statusFilter, setStatusFilter] = React.useState<AstroStatus | "all">("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("PASS-8815");
  const [locking, setLocking] = React.useState(false);
  const [lockedIds, setLockedIds] = React.useState<Record<string, boolean>>({
    "PASS-8812": true,
  });

  const filtered = PASS_SCHEDULE.filter((p) => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.vehicle.toLowerCase().includes(q) ||
      p.station.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.carrier.toLowerCase().includes(q)
    );
  });

  const selectedPass = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PASS_SCHEDULE[0];

  const handleResetFilters = () => {
    setStatusFilter("all");
    setQuery("");
  };

  const handleToggleLock = (passId: string) => {
    setLocking(true);
    window.setTimeout(() => {
      setLockedIds((prev) => ({ ...prev, [passId]: !prev[passId] }));
      setLocking(false);
    }, 500);
  };

  const isLocked = Boolean(lockedIds[selectedPass.id]);

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        color: "var(--ast-ink)",
        fontFamily: "var(--ast-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Mission Strip */}
        <div
          style={{
            backgroundColor: "var(--ast-bg-header)",
            borderColor: "var(--ast-border)",
            borderRadius: "var(--ast-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <OtnMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold tracking-[0.04em] text-[var(--ast-ink)] uppercase">
                {isZh ? "卫星过境与地面接触调度工作台" : "ORBITAL PASS & CONTACT SCHEDULE"}
              </h1>
              <p className="text-[11px] text-[var(--ast-ink-muted)]">
                {isZh
                  ? `显示 ${filtered.length} / ${PASS_SCHEDULE.length} 条接触弧段`
                  : `Showing ${filtered.length} of ${PASS_SCHEDULE.length} scheduled contacts`}
              </p>
            </div>
          </div>
          <AstroClock compact />
        </div>

        {/* Filter Bar */}
        <div
          style={{
            backgroundColor: "var(--ast-bg-surface)",
            borderColor: "var(--ast-border)",
            borderRadius: "var(--ast-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-3"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ast-ink-muted)]">
              <Filter size={12} />
              <span>{isZh ? "六级状态:" : "Severity:"}</span>
            </span>
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              style={{
                backgroundColor:
                  statusFilter === "all" ? "var(--ast-accent)" : "var(--ast-bg-canvas)",
                color:
                  statusFilter === "all" ? "var(--ast-ink-on-accent)" : "var(--ast-ink-secondary)",
                borderColor: statusFilter === "all" ? "var(--ast-accent)" : "var(--ast-border)",
                borderRadius: "var(--ast-radius-sm)",
              }}
              className="ast-tactical-transition cursor-pointer border px-2.5 py-1 text-[11px] font-semibold"
            >
              {isZh ? "全部" : "All"}
            </button>
            {ASTRO_STATUS_ORDER.map((tier) => {
              const active = statusFilter === tier;
              const meta = ASTRO_STATUS_META[tier];
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setStatusFilter(tier)}
                  style={{
                    backgroundColor: active ? meta.softVar : "var(--ast-bg-canvas)",
                    color: active ? meta.inkVar : "var(--ast-ink-secondary)",
                    borderColor: active ? meta.fillVar : "var(--ast-border)",
                    borderRadius: "var(--ast-radius-sm)",
                  }}
                  className="ast-tactical-transition inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold"
                >
                  <AstroStatusSymbol status={tier} size={11} />
                  <span>{isZh ? meta.label.zh : meta.short}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-0 flex-1 sm:max-w-[230px]">
            <Search
              size={13}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--ast-ink-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "搜索卫星 / 站名 / 频点…" : "Search vehicle, dish, MHz…"}
              aria-label={isZh ? "搜索过境计划" : "Search orbital contacts"}
              style={{
                backgroundColor: "var(--ast-bg-canvas)",
                borderColor: "var(--ast-border-strong)",
                borderRadius: "var(--ast-radius-md)",
                color: "var(--ast-ink)",
              }}
              className="ast-input-ring w-full border py-1.5 pr-3 pl-8 text-xs outline-none"
            />
          </div>
        </div>

        {/* Main Split Layout: Pass Table + Antenna Lock Inspector */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <AstroPanel
              title={isZh ? "实时轨道接触计划表" : "ACTIVE ORBITAL CONTACT TABLE"}
              action={
                <span
                  style={{ fontFamily: "var(--ast-font-mono)" }}
                  className="text-[11px] text-[var(--ast-ink-muted)]"
                >
                  UTC · TABULAR
                </span>
              }
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--ast-bg-canvas)",
                    borderColor: "var(--ast-border)",
                    borderRadius: "var(--ast-radius-md)",
                  }}
                  className="flex flex-col items-center justify-center gap-3 border border-dashed px-4 py-10 text-center"
                >
                  <SlidersHorizontal size={22} className="text-[var(--ast-ink-muted)]" />
                  <div>
                    <div className="text-sm font-bold text-[var(--ast-ink)]">
                      {isZh ? "无匹配的卫星过境接触记录" : "No Matching Orbital Passes"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--ast-ink-muted)]">
                      {isZh
                        ? "当前状态筛选或关键词未命中任何地面站弧段，可一键重置恢复全量调度表。"
                        : "Your current severity filter or search string matched zero contacts. Reset to restore all passes."}
                    </p>
                  </div>
                  <AstroButton variant="primary" size="sm" onClick={handleResetFilters}>
                    <RotateCcw size={13} />
                    <span>{isZh ? "重置全部筛选条件" : "Reset All Filters"}</span>
                  </AstroButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          borderColor: "var(--ast-border)",
                          color: "var(--ast-ink-muted)",
                        }}
                        className="border-b text-[10px] tracking-[0.06em] uppercase"
                      >
                        <th className="py-2 pr-3 font-semibold">{isZh ? "状态" : "State"}</th>
                        <th className="py-2 pr-3 font-semibold">{isZh ? "卫星" : "Vehicle"}</th>
                        <th className="py-2 pr-3 font-semibold">{isZh ? "地面站" : "Station"}</th>
                        <th className="py-2 pr-3 font-semibold">AOS / LOS</th>
                        <th className="py-2 pr-3 font-semibold">{isZh ? "最高仰角" : "Max EL"}</th>
                        <th className="py-2 font-semibold">{isZh ? "载波" : "Carrier"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--ast-border)]">
                      {filtered.map((pass) => {
                        const isSelected = selectedPass.id === pass.id;
                        return (
                          <tr
                            key={pass.id}
                            onClick={() => setSelectedId(pass.id)}
                            style={{
                              backgroundColor: isSelected
                                ? "var(--ast-accent-soft)"
                                : "transparent",
                            }}
                            className="ast-tactical-transition cursor-pointer hover:bg-[var(--ast-bg-hover)]"
                          >
                            <td className="py-2.5 pr-3">
                              <AstroBadge status={pass.status}>
                                {isZh
                                  ? ASTRO_STATUS_META[pass.status].label.zh
                                  : ASTRO_STATUS_META[pass.status].short}
                              </AstroBadge>
                            </td>
                            <td className="py-2.5 pr-3">
                              <div
                                style={{ fontFamily: "var(--ast-font-mono)" }}
                                className="font-bold text-[var(--ast-ink)]"
                              >
                                {pass.vehicle}
                              </div>
                              <div className="text-[10px] text-[var(--ast-ink-muted)]">
                                {pass.orbit}
                              </div>
                            </td>
                            <td className="py-2.5 pr-3 text-[var(--ast-ink-secondary)]">
                              {pass.station}
                            </td>
                            <td
                              style={{ fontFamily: "var(--ast-font-mono)" }}
                              className="ast-tabular py-2.5 pr-3 text-[11px] text-[var(--ast-ink-secondary)]"
                            >
                              {pass.aosUtc} → {pass.losUtc}
                            </td>
                            <td
                              style={{ fontFamily: "var(--ast-font-mono)" }}
                              className="ast-tabular py-2.5 pr-3 font-semibold text-[var(--ast-accent)]"
                            >
                              {pass.maxEl}
                            </td>
                            <td
                              style={{ fontFamily: "var(--ast-font-mono)" }}
                              className="ast-tabular py-2.5 text-[11px] text-[var(--ast-ink-muted)]"
                            >
                              {pass.carrier}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </AstroPanel>
          </div>

          {/* Right Inspector: Selected Pass & Dish Lock */}
          <div className="min-w-0 lg:col-span-4">
            <AstroPanel
              elevated
              title={isZh ? "过境天线锁定检视" : "ANTENNA LOCK INSPECTOR"}
              subtitle={selectedPass.id}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div
                      style={{ fontFamily: "var(--ast-font-mono)" }}
                      className="text-lg font-bold text-[var(--ast-ink)]"
                    >
                      {selectedPass.vehicle}
                    </div>
                    <div className="text-xs text-[var(--ast-ink-muted)]">
                      {selectedPass.station} · {selectedPass.orbit}
                    </div>
                  </div>
                  <AstroBadge status={selectedPass.status}>
                    {isZh
                      ? ASTRO_STATUS_META[selectedPass.status].label.zh
                      : ASTRO_STATUS_META[selectedPass.status].label.en}
                  </AstroBadge>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--ast-bg-canvas)",
                    borderColor: "var(--ast-border)",
                    borderRadius: "var(--ast-radius-sm)",
                    fontFamily: "var(--ast-font-mono)",
                  }}
                  className="ast-tabular grid grid-cols-2 gap-3 border p-3 text-xs"
                >
                  <div>
                    <div className="text-[10px] text-[var(--ast-ink-muted)]">AZIMUTH</div>
                    <div className="mt-0.5 flex items-center gap-1 font-bold text-[var(--ast-ink)]">
                      <Compass size={13} className="text-[var(--ast-accent)]" />
                      {selectedPass.azDeg}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--ast-ink-muted)]">MAX ELEVATION</div>
                    <div className="mt-0.5 font-bold text-[var(--ast-accent)]">
                      {selectedPass.maxEl}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--ast-ink-muted)]">AOS UTC</div>
                    <div className="mt-0.5 text-[var(--ast-ink-secondary)]">
                      {selectedPass.aosUtc}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--ast-ink-muted)]">CARRIER</div>
                    <div className="mt-0.5 text-[var(--ast-ink-secondary)]">
                      {selectedPass.carrier}
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--ast-ink-secondary)]">
                  {isZh ? selectedPass.note.zh : selectedPass.note.en}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <AstroButton
                    variant={isLocked ? "secondary" : "primary"}
                    loading={locking}
                    onClick={() => handleToggleLock(selectedPass.id)}
                    className="flex-1"
                  >
                    <Radio size={14} />
                    <span>
                      {isLocked
                        ? isZh
                          ? "释放天线锁定"
                          : "Release Dish Lock"
                        : isZh
                          ? "捕获并锁定波束"
                          : "Acquire Dish Lock"}
                    </span>
                  </AstroButton>
                </div>
              </div>
            </AstroPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
