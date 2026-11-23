import { Check, Gauge, Leaf, RotateCcw, SlidersHorizontal, Zap } from "lucide-react";
import * as React from "react";
import {
  FastbackSchematic,
  NordAxisMark,
  PlsAlert,
  PlsBadge,
  PlsButton,
  PlsIcon,
  PlsPanel,
  PlsSegmented,
  PlsSpecCell,
  PlsSwitch,
} from "../primitives";

type PowertrainId = "sm-lr" | "dm-lr" | "dm-perf";
type WheelId = "19-aero" | "20-pro" | "21-forged";
type InteriorId = "weavetech" | "microtech" | "knit";

interface ConfigOption<T extends string> {
  id: T;
  label: { zh: string; en: string };
  spec: { zh: string; en: string };
  priceEur: number;
  rangeDeltaKm: number;
  co2DeltaT: number;
}

const POWERTRAINS: Array<
  ConfigOption<PowertrainId> & { powerKw: number; zeroToHundred: string; baseRangeKm: number }
> = [
  {
    id: "sm-lr",
    label: { zh: "单电机长续航", en: "Long Range Single Motor" },
    spec: { zh: "220 kW 后驱 · 100 kWh", en: "220 kW RWD · 100 kWh" },
    priceEur: 58900,
    rangeDeltaKm: 0,
    co2DeltaT: 0,
    powerKw: 220,
    zeroToHundred: "6.2",
    baseRangeKm: 650,
  },
  {
    id: "dm-lr",
    label: { zh: "双电机全轮驱动", en: "Long Range Dual Motor" },
    spec: { zh: "350 kW 四驱 · 主动扭矩分配", en: "350 kW AWD · Active Torque" },
    priceEur: 64900,
    rangeDeltaKm: 0,
    co2DeltaT: 1.1,
    powerKw: 350,
    zeroToHundred: "4.2",
    baseRangeKm: 610,
  },
  {
    id: "dm-perf",
    label: { zh: "双电机 · 瑞典金性能版", en: "Dual Motor · Swedish Gold Pack" },
    spec: { zh: "400 kW 四驱 · Öhlins + 4 活塞金卡钳", en: "400 kW AWD · Öhlins + Gold Calipers" },
    priceEur: 69900,
    rangeDeltaKm: -16,
    co2DeltaT: 1.6,
    powerKw: 400,
    zeroToHundred: "3.8",
    baseRangeKm: 610,
  },
];

const WHEELS: Array<ConfigOption<WheelId>> = [
  {
    id: "19-aero",
    label: { zh: '19" 空气动力学轮毂', en: '19" Aero Alloy' },
    spec: { zh: "低滚阻四季胎 · 续航最优", en: "Low-rolling tire · Max WLTP" },
    priceEur: 0,
    rangeDeltaKm: 0,
    co2DeltaT: 0,
  },
  {
    id: "20-pro",
    label: { zh: '20" 建筑精密切削轮毂', en: '20" Pro Machined' },
    spec: { zh: "激光蚀刻幅条 · 均衡操控", en: "Laser-etched spokes · Balanced" },
    priceEur: 1400,
    rangeDeltaKm: -14,
    co2DeltaT: 0.2,
  },
  {
    id: "21-forged",
    label: { zh: '21" 锻造轮毂（瑞典金气门帽）', en: '21" Forged (Gold Valve Caps)' },
    spec: { zh: "轻量化锻造 · 性能湿地胎", en: "Forged alloy · Performance tire" },
    priceEur: 2800,
    rangeDeltaKm: -28,
    co2DeltaT: 0.4,
  },
];

const INTERIORS: Array<ConfigOption<InteriorId>> = [
  {
    id: "weavetech",
    label: { zh: "WeaveTech 石墨无动物织物", en: "WeaveTech Charcoal" },
    spec: { zh: "防水耐磨潜水服材质 · 零真皮", en: "Water-repellent vegan weave" },
    priceEur: 0,
    rangeDeltaKm: 0,
    co2DeltaT: 0,
  },
  {
    id: "microtech",
    label: { zh: "Bio-Attributed 生物基浅灰", en: "Bio-Attributed Mist" },
    spec: { zh: "松脂提取生物基 · 减碳 0.4 t", en: "Pine-oil bio-vinyl · -0.4 tCO2e" },
    priceEur: 1100,
    rangeDeltaKm: 0,
    co2DeltaT: -0.4,
  },
  {
    id: "knit",
    label: { zh: "Tailored Knit 100% 再生针织", en: "Tailored Knit Recycled" },
    spec: { zh: "3D 一体编织零边角废料 · 减碳 0.6 t", en: "Zero-offcut 3D PET knit · -0.6 tCO2e" },
    priceEur: 1600,
    rangeDeltaKm: 0,
    co2DeltaT: -0.6,
  },
];

export default function PolestarConfiguratorWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [powertrainId, setPowertrainId] = React.useState<PowertrainId>("dm-perf");
  const [wheelId, setWheelId] = React.useState<WheelId>("21-forged");
  const [interiorId, setInteriorId] = React.useState<InteriorId>("knit");
  const [heatPump, setHeatPump] = React.useState(true);
  const [ambientTemp, setAmbientTemp] = React.useState<"mild" | "winter">("mild");
  const [locked, setLocked] = React.useState(false);

  const pt = POWERTRAINS.find((p) => p.id === powertrainId) ?? POWERTRAINS[0];
  const wheel = WHEELS.find((w) => w.id === wheelId) ?? WHEELS[0];
  const interior = INTERIORS.find((i) => i.id === interiorId) ?? INTERIORS[0];

  const isGoldActive = powertrainId === "dm-perf";
  const winterPenalty = ambientTemp === "winter" ? (heatPump ? -44 : -92) : 0;
  const effectiveRange = pt.baseRangeKm + pt.rangeDeltaKm + wheel.rangeDeltaKm + winterPenalty;
  const consumption = ((94 / effectiveRange) * 100).toFixed(1);
  const totalCo2 = (18.2 + pt.co2DeltaT + wheel.co2DeltaT + interior.co2DeltaT).toFixed(1);
  const totalPrice = pt.priceEur + wheel.priceEur + interior.priceEur + (heatPump ? 900 : 0);

  const resetDefaults = () => {
    setPowertrainId("dm-lr");
    setWheelId("19-aero");
    setInteriorId("weavetech");
    setHeatPump(true);
    setAmbientTemp("mild");
    setLocked(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pls-bg)",
        color: "var(--pls-ink)",
        fontFamily: "var(--pls-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Configurator Bar */}
        <header
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3 sm:px-5"
        >
          <div className="flex items-center gap-3">
            <NordAxisMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                  className="text-[10px] tracking-[0.14em] uppercase"
                >
                  {isZh ? "NS-04 极简选配工作台" : "NS-04 MINIMALIST CONFIGURATOR"}
                </span>
                {isGoldActive && (
                  <PlsBadge tone="gold" mono>
                    SWEDISH GOLD
                  </PlsBadge>
                )}
              </div>
              <h1 className="text-[17px] font-semibold tracking-[-0.02em] sm:text-[19px]">
                {isZh ? pt.label.zh : pt.label.en}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PlsButton variant="ghost" size="sm" onClick={resetDefaults}>
              <PlsIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复基准" : "Reset"}
            </PlsButton>
            <PlsButton
              variant={isGoldActive ? "gold" : "primary"}
              size="sm"
              onClick={() => setLocked((v) => !v)}
            >
              <PlsIcon icon={Check} size="xs" />
              {locked
                ? isZh
                  ? "配置单已锁定"
                  : "Build Locked"
                : isZh
                  ? `锁定配置 · €${totalPrice.toLocaleString("en-US")}`
                  : `Lock Build · €${totalPrice.toLocaleString("en-US")}`}
            </PlsButton>
          </div>
        </header>

        {/* Live Telemetry Plaque Strip */}
        <div
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="grid grid-cols-2 divide-x divide-y border lg:grid-cols-4 lg:divide-y-0"
        >
          <PlsSpecCell
            label={isZh ? "实算 WLTP 续航" : "LIVE WLTP RANGE"}
            value={String(effectiveRange)}
            unit="km"
            delta={
              ambientTemp === "winter"
                ? isZh
                  ? `冬季 -5°C (${heatPump ? "热泵介入" : "无热泵"})`
                  : `Winter -5°C (${heatPump ? "Heat Pump" : "No Pump"})`
                : isZh
                  ? "20°C 基准工况"
                  : "20°C Standard"
            }
            deltaTone={ambientTemp === "winter" && !heatPump ? "gold" : "success"}
          />
          <PlsSpecCell
            label={isZh ? "百公里电耗" : "EFFICIENCY"}
            value={consumption}
            unit="kWh/100km"
            delta={`${pt.powerKw} kW · 0–100 ${pt.zeroToHundred}s`}
            deltaTone={isGoldActive ? "gold" : "neutral"}
          />
          <PlsSpecCell
            label={isZh ? "出厂碳足迹" : "CRADLE-TO-GATE"}
            value={totalCo2}
            unit="tCO2e"
            delta={
              interior.co2DeltaT < 0
                ? isZh
                  ? `环保内饰减碳 ${interior.co2DeltaT} t`
                  : `Interior saves ${Math.abs(interior.co2DeltaT)} t`
                : isZh
                  ? "标准材料基线"
                  : "Baseline material LCA"
            }
            deltaTone={interior.co2DeltaT < 0 ? "success" : "neutral"}
          />
          <PlsSpecCell
            label={isZh ? "透明含税总价" : "TOTAL CONFIGURED"}
            value={`€${totalPrice.toLocaleString("en-US")}`}
            delta={isZh ? "预计 6 周哥德堡发运" : "Est. 6 wks ex-Gothenburg"}
            deltaTone={isGoldActive ? "gold" : "neutral"}
          />
        </div>

        {locked && (
          <PlsAlert
            tone={isGoldActive ? "gold" : "success"}
            title={
              isZh
                ? "配置清单已生成工程校验码 · NS4-CFG-8820"
                : "Configuration Locked · Reference NS4-CFG-8820"
            }
          >
            {isZh
              ? `已锁定 ${pt.label.zh} + ${wheel.label.zh} + ${interior.label.zh}，续航 ${effectiveRange} km，生命周期碳排放 ${totalCo2} tCO2e。`
              : `Locked ${pt.label.en} + ${wheel.label.en} + ${interior.label.en} (${effectiveRange} km WLTP, ${totalCo2} tCO2e).`}
          </PlsAlert>
        )}

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Visual Telemetry Stage + Transparent Spec Ledger */}
          <div className="space-y-5 lg:col-span-7">
            <PlsPanel
              eyebrow={isZh ? "实时构型透视图" : "LIVE CHASSIS ELEVATION"}
              title={isZh ? "几何轮廓与热工况模拟" : "Silhouette & Thermal Range Simulator"}
              goldAccent={isGoldActive}
              action={
                <PlsSegmented
                  ariaLabel={isZh ? "环境温度工况" : "Ambient temperature"}
                  value={ambientTemp}
                  onChange={setAmbientTemp}
                  options={[
                    { value: "mild", label: isZh ? "20°C 标准" : "20°C Mild" },
                    { value: "winter", label: isZh ? "-5°C 北欧冬测" : "-5°C Nordic Winter" },
                  ]}
                />
              }
            >
              <div className="space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--pls-surface-inset)",
                    borderColor: "var(--pls-border)",
                  }}
                  className="border p-4"
                >
                  <FastbackSchematic
                    finishHex={isGoldActive ? "#d8dad6" : "#eaeae6"}
                    goldCalipers={isGoldActive}
                  />
                </div>

                {/* Hairline Range Bar Visualization */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                      className="uppercase"
                    >
                      {isZh
                        ? "当前配置续航占比 (基准 650 km)"
                        : "EFFECTIVE RANGE RATIO (650 KM MAX)"}
                    </span>
                    <span
                      style={{ color: "var(--pls-ink)", fontFamily: "var(--pls-font-mono)" }}
                      className="pls-tabular font-semibold"
                    >
                      {effectiveRange} / 650 km
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--pls-surface-elevated)",
                      borderColor: "var(--pls-border)",
                    }}
                    className="h-2.5 w-full border"
                  >
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(20, Math.round((effectiveRange / 650) * 100)))}%`,
                        backgroundColor: isGoldActive
                          ? "var(--pls-gold-brand)"
                          : "var(--pls-primary)",
                        transition: "width var(--pls-dur-panel) var(--pls-ease-nordic)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            </PlsPanel>

            {/* Transparent Hairline Configuration Ledger Table */}
            <PlsPanel
              eyebrow={isZh ? "发丝线配置核算明细" : "HAIRLINE SPECIFICATION LEDGER"}
              title={
                isZh
                  ? "选装项对续航、碳排与价格的精确影响"
                  : "Itemized Range, Carbon & Price Impact"
              }
              bodyClassName="p-0"
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pls-surface-elevated)",
                        borderColor: "var(--pls-border)",
                        color: "var(--pls-ink-muted)",
                        fontFamily: "var(--pls-font-mono)",
                      }}
                      className="border-b text-[10px] uppercase"
                    >
                      <th className="px-4 py-2.5 font-medium">{isZh ? "模块" : "MODULE"}</th>
                      <th className="px-4 py-2.5 font-medium">{isZh ? "已选规格" : "SELECTION"}</th>
                      <th className="px-4 py-2.5 text-right font-medium">WLTP</th>
                      <th className="px-4 py-2.5 text-right font-medium">tCO2e</th>
                      <th className="px-4 py-2.5 text-right font-medium">
                        {isZh ? "价格" : "PRICE"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--pls-divider)" }}>
                    {[
                      {
                        mod: isZh ? "动力总成" : "Powertrain",
                        sel: isZh ? pt.label.zh : pt.label.en,
                        wltp: `${pt.baseRangeKm + pt.rangeDeltaKm} km`,
                        co2: `+${pt.co2DeltaT.toFixed(1)} t`,
                        price: `€${pt.priceEur.toLocaleString("en-US")}`,
                      },
                      {
                        mod: isZh ? "轮毂规格" : "Wheels",
                        sel: isZh ? wheel.label.zh : wheel.label.en,
                        wltp: `${wheel.rangeDeltaKm} km`,
                        co2: `+${wheel.co2DeltaT.toFixed(1)} t`,
                        price:
                          wheel.priceEur === 0
                            ? "€0"
                            : `+€${wheel.priceEur.toLocaleString("en-US")}`,
                      },
                      {
                        mod: isZh ? "座舱织物" : "Interior",
                        sel: isZh ? interior.label.zh : interior.label.en,
                        wltp: "0 km",
                        co2: `${interior.co2DeltaT >= 0 ? "+" : ""}${interior.co2DeltaT.toFixed(1)} t`,
                        price:
                          interior.priceEur === 0
                            ? "€0"
                            : `+€${interior.priceEur.toLocaleString("en-US")}`,
                      },
                      {
                        mod: isZh ? "低温热泵" : "Heat Pump",
                        sel: heatPump
                          ? isZh
                            ? "机械余热回收热泵"
                            : "Waste-Heat Thermal Pump"
                          : isZh
                            ? "未选装"
                            : "Not Selected",
                        wltp: ambientTemp === "winter" ? (heatPump ? "+48 km" : "0 km") : "0 km",
                        co2: "+0.0 t",
                        price: heatPump ? "+€900" : "€0",
                      },
                    ].map((row) => (
                      <tr key={row.mod} style={{ borderColor: "var(--pls-divider)" }}>
                        <td
                          style={{
                            color: "var(--pls-ink-muted)",
                            fontFamily: "var(--pls-font-mono)",
                          }}
                          className="px-4 py-2.5 text-[11px] whitespace-nowrap uppercase"
                        >
                          {row.mod}
                        </td>
                        <td className="px-4 py-2.5 font-medium whitespace-nowrap">{row.sel}</td>
                        <td
                          style={{ fontFamily: "var(--pls-font-mono)" }}
                          className="pls-tabular px-4 py-2.5 text-right whitespace-nowrap"
                        >
                          {row.wltp}
                        </td>
                        <td
                          style={{ fontFamily: "var(--pls-font-mono)" }}
                          className="pls-tabular px-4 py-2.5 text-right whitespace-nowrap"
                        >
                          {row.co2}
                        </td>
                        <td
                          style={{ fontFamily: "var(--pls-font-mono)" }}
                          className="pls-tabular px-4 py-2.5 text-right font-semibold whitespace-nowrap"
                        >
                          {row.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PlsPanel>
          </div>

          {/* Right: 0px Option Selector Column */}
          <div className="space-y-5 lg:col-span-5">
            {/* Powertrain Selector */}
            <PlsPanel
              eyebrow={isZh ? "STEP 01 · 动力与瑞典金性能包" : "STEP 01 · POWERTRAIN & GOLD PACK"}
              title={isZh ? "选择驱动架构" : "Select Drivetrain"}
              goldAccent={isGoldActive}
              bodyClassName="divide-y p-0"
            >
              {POWERTRAINS.map((option) => {
                const active = option.id === powertrainId;
                const isGoldOpt = option.id === "dm-perf";
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPowertrainId(option.id)}
                    style={{
                      backgroundColor: active
                        ? isGoldOpt
                          ? "var(--pls-gold-soft)"
                          : "var(--pls-primary-soft)"
                        : "transparent",
                      borderColor: "var(--pls-divider)",
                      borderLeft: active
                        ? `3px solid ${isGoldOpt ? "var(--pls-gold-brand)" : "var(--pls-primary)"}`
                        : "3px solid transparent",
                    }}
                    className="pls-btn-motion pls-focus-ring flex w-full cursor-pointer items-start justify-between gap-3 p-4 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                        <span>{isZh ? option.label.zh : option.label.en}</span>
                        {isGoldOpt && (
                          <span style={{ color: "var(--pls-gold-ink)" }}>
                            <PlsIcon icon={Zap} size="xs" />
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          color: "var(--pls-ink-muted)",
                          fontFamily: "var(--pls-font-mono)",
                        }}
                        className="mt-1 text-[11px]"
                      >
                        {isZh ? option.spec.zh : option.spec.en}
                      </div>
                    </div>
                    <span
                      style={{ color: "var(--pls-ink)", fontFamily: "var(--pls-font-mono)" }}
                      className="pls-tabular shrink-0 text-[12.5px] font-semibold"
                    >
                      €{option.priceEur.toLocaleString("en-US")}
                    </span>
                  </button>
                );
              })}
            </PlsPanel>

            {/* Wheels & Interior Selectors */}
            <PlsPanel
              eyebrow={isZh ? "STEP 02 · 轮毂与环保织物" : "STEP 02 · WHEELS & BIO-INTERIOR"}
              title={isZh ? "空气动力学与可持续内饰" : "Aero Wheels & Low-Carbon Cabin"}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[12px] font-medium">
                    <PlsIcon icon={Gauge} size="xs" />
                    <span>{isZh ? "轮毂规格" : "Wheel Specification"}</span>
                  </div>
                  <div className="space-y-1.5">
                    {WHEELS.map((w) => {
                      const active = w.id === wheelId;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWheelId(w.id)}
                          style={{
                            borderColor: active ? "var(--pls-border-strong)" : "var(--pls-border)",
                            backgroundColor: active
                              ? "var(--pls-surface-elevated)"
                              : "var(--pls-surface)",
                            borderRadius: "var(--pls-radius-none)",
                          }}
                          className="pls-btn-motion pls-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                        >
                          <div className="min-w-0">
                            <div className="text-[13px] font-medium">
                              {isZh ? w.label.zh : w.label.en}
                            </div>
                            <div
                              style={{ color: "var(--pls-ink-muted)" }}
                              className="text-[11.5px]"
                            >
                              {isZh ? w.spec.zh : w.spec.en}
                            </div>
                          </div>
                          <span
                            style={{ fontFamily: "var(--pls-font-mono)" }}
                            className="pls-tabular shrink-0 text-[11.5px] font-semibold"
                          >
                            {w.priceEur === 0 ? "€0" : `+€${w.priceEur.toLocaleString("en-US")}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--pls-divider)" }}
                  className="space-y-2 border-t pt-4"
                >
                  <div className="flex items-center gap-1.5 text-[12px] font-medium">
                    <PlsIcon icon={Leaf} size="xs" />
                    <span>{isZh ? "无动物可持续织物" : "Traceable Cabin Weave"}</span>
                  </div>
                  <div className="space-y-1.5">
                    {INTERIORS.map((item) => {
                      const active = item.id === interiorId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setInteriorId(item.id)}
                          style={{
                            borderColor: active ? "var(--pls-border-strong)" : "var(--pls-border)",
                            backgroundColor: active
                              ? "var(--pls-surface-elevated)"
                              : "var(--pls-surface)",
                            borderRadius: "var(--pls-radius-none)",
                          }}
                          className="pls-btn-motion pls-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                        >
                          <div className="min-w-0">
                            <div className="text-[13px] font-medium">
                              {isZh ? item.label.zh : item.label.en}
                            </div>
                            <div
                              style={{ color: "var(--pls-ink-muted)" }}
                              className="text-[11.5px]"
                            >
                              {isZh ? item.spec.zh : item.spec.en}
                            </div>
                          </div>
                          <span
                            style={{ fontFamily: "var(--pls-font-mono)" }}
                            className="pls-tabular shrink-0 text-[11.5px] font-semibold"
                          >
                            {item.priceEur === 0
                              ? "€0"
                              : `+€${item.priceEur.toLocaleString("en-US")}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ borderColor: "var(--pls-divider)" }} className="border-t pt-4">
                  <PlsSwitch
                    checked={heatPump}
                    onChange={setHeatPump}
                    label={isZh ? "选装余热回收热泵 (+€900)" : "Waste-Heat Thermal Pump (+€900)"}
                    statusText={heatPump ? "+48 km" : "OFF"}
                    description={
                      isZh
                        ? "回收电机与电池包废热供暖座舱，北欧冬季续航提升约 48 km。"
                        : "Captures drivetrain thermal energy to recover ~48 km range in -5°C winters."
                    }
                  />
                </div>
              </div>
            </PlsPanel>

            <div
              className="flex items-center gap-2 text-[11.5px]"
              style={{ color: "var(--pls-ink-muted)" }}
            >
              <PlsIcon icon={SlidersHorizontal} size="xs" />
              <span>
                {isZh
                  ? "所有价格与续航均依据 WLTP 实验室认证数据实时重算。"
                  : "All prices and range adjustments recalculate live from certified WLTP deltas."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
