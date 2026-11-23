import * as React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import {
  TeslaBadge,
  TeslaButton,
  TeslaCard,
  TeslaIcon,
  VoltaicMark,
  VoltaicSilhouette,
} from "../primitives";

type TrimId = "awd" | "plaid";

const PAINTS = [
  { id: "stealth", name: { zh: "星空灰 Stealth Grey", en: "Stealth Grey" }, hex: "#6b7280", price: 0 },
  { id: "white", name: { zh: "珍珠白 Pearl White", en: "Pearl White" }, hex: "#e5e7eb", price: 1000 },
  { id: "blue", name: { zh: "深海电蓝 Deep Blue", en: "Electric Blue" }, hex: "#3e6ae1", price: 1500 },
  { id: "crimson", name: { zh: "烈焰红 Ultra Crimson", en: "Ultra Crimson" }, hex: "#d92638", price: 2000 },
] as const;

const WHEELS = [
  { id: "aero", label: { zh: '19" 极简气动轮毂', en: '19" Aero Wheels' }, rangeDelta: 0, price: 0 },
  { id: "turbine", label: { zh: '21" 锻造涡轮轮毂', en: '21" Forged Turbine' }, rangeDelta: -36, price: 3500 },
] as const;

export default function TeslaLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [trim, setTrim] = React.useState<TrimId>("awd");
  const [paintId, setPaintId] = React.useState<(typeof PAINTS)[number]["id"]>("blue");
  const [wheelId, setWheelId] = React.useState<(typeof WHEELS)[number]["id"]>("aero");
  const [autopilotPlus, setAutopilotPlus] = React.useState(false);
  const [ordered, setOrdered] = React.useState(false);

  const paint = PAINTS.find((p) => p.id === paintId) ?? PAINTS[0];
  const wheel = WHEELS.find((w) => w.id === wheelId) ?? WHEELS[0];

  const baseSpec =
    trim === "plaid"
      ? {
          rangeKm: 602,
          zeroToHundred: "2.1",
          topSpeed: "322",
          basePrice: 89990,
          powerLabel: isZh ? "三电机全轮驱动 · 760 kW" : "Tri-Motor AWD · 760 kW",
        }
      : {
          rangeKm: 648,
          zeroToHundred: "3.2",
          topSpeed: "250",
          basePrice: 74990,
          powerLabel: isZh ? "双电机全轮驱动 · 500 kW" : "Dual-Motor AWD · 500 kW",
        };

  const finalRange = baseSpec.rangeKm + wheel.rangeDelta;
  const totalUsd =
    baseSpec.basePrice + paint.price + wheel.price + (autopilotPlus ? 8000 : 0);

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Bare-Minimal Top Header */}
      <header
        style={{ borderColor: "var(--tsl-border)" }}
        className="border-b px-4 py-3.5 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <VoltaicMark className="h-6 w-6" />
            <span
              style={{ fontFamily: "var(--tsl-font-display)" }}
              className="text-sm font-semibold tracking-[0.18em] uppercase text-[var(--tsl-ink)]"
            >
              VOLTAIC
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TeslaBadge tone="electric">Model S-7</TeslaBadge>
            <TeslaBadge tone="neutral">{isZh ? "预计 2–4 周交付" : "Est. Delivery 2–4 Weeks"}</TeslaBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-10">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left: Stark Full-Bleed Vehicle Stage & Performance Specs */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--tsl-ink-muted)]">
                {isZh ? "伏特电驱 · 极简纯电轿跑" : "VOLTAIC MOTORS · ALL-ELECTRIC FASTBACK"}
              </div>
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="text-3xl font-semibold tracking-[-0.03em] text-[var(--tsl-ink)] sm:text-4xl"
              >
                {isZh ? "Voltaic Model S-7" : "Voltaic Model S-7"}
              </h1>
              <p className="text-sm text-[var(--tsl-ink-secondary)]">{baseSpec.powerLabel}</p>
            </div>

            {/* Clean-Room Silhouette Stage */}
            <TeslaCard
              className="flex flex-col items-center justify-center gap-6 px-5 py-9 sm:px-8 sm:py-11"
            >
              <VoltaicSilhouette bodyColor={paint.hex} className="w-full max-w-lg" />

              {/* Three Decisive Tabular Performance Numerals */}
              <div className="grid w-full grid-cols-3 gap-3 border-t border-[var(--tsl-border)] pt-6 text-center">
                <div>
                  <div
                    style={{ fontFamily: "var(--tsl-font-display)" }}
                    className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[var(--tsl-ink)] sm:text-3xl"
                  >
                    {finalRange}
                    <span className="ml-1 text-xs font-medium text-[var(--tsl-ink-muted)]">km</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--tsl-ink-muted)]">
                    {isZh ? "CLTC 预估续航" : "Est. Range"}
                  </div>
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--tsl-font-display)" }}
                    className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[var(--tsl-ink)] sm:text-3xl"
                  >
                    {baseSpec.zeroToHundred}
                    <span className="ml-0.5 text-xs font-medium text-[var(--tsl-ink-muted)]">s</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--tsl-ink-muted)]">
                    0–100 km/h
                  </div>
                </div>
                <div>
                  <div
                    style={{ fontFamily: "var(--tsl-font-display)" }}
                    className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[var(--tsl-ink)] sm:text-3xl"
                  >
                    {baseSpec.topSpeed}
                    <span className="ml-1 text-xs font-medium text-[var(--tsl-ink-muted)]">
                      km/h
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--tsl-ink-muted)]">
                    {isZh ? "最高时速" : "Top Speed"}
                  </div>
                </div>
              </div>
            </TeslaCard>
          </div>

          {/* Right: Bare-Minimal Order Configurator */}
          <TeslaCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            {/* Drivetrain Selection */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                {isZh ? "选择电驱版本" : "Select Drivetrain"}
              </div>
              <div className="space-y-2">
                {(
                  [
                    {
                      id: "awd",
                      title: isZh ? "双电机长续航全轮驱动" : "Dual Motor All-Wheel Drive",
                      price: "$74,990",
                    },
                    {
                      id: "plaid",
                      title: isZh ? "三电机性能版 Plaid-X" : "Tri-Motor Performance Plaid-X",
                      price: "$89,990",
                    },
                  ] as const
                ).map((item) => {
                  const active = trim === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTrim(item.id);
                        setOrdered(false);
                      }}
                      style={{
                        backgroundColor: active ? "var(--tsl-electric-soft)" : "var(--tsl-bg-subtle)",
                        borderColor: active ? "var(--tsl-electric)" : "var(--tsl-border)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn flex w-full cursor-pointer items-center justify-between gap-2 border px-3.5 py-3 text-left text-xs font-semibold text-[var(--tsl-ink)]"
                    >
                      <span>{item.title}</span>
                      <span className="tsl-tabular font-mono">{item.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paint Swatches */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                  {isZh ? "车身车漆" : "Exterior Paint"}
                </span>
                <span className="font-medium text-[var(--tsl-ink)]">{paint.name[locale]}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {PAINTS.map((p) => {
                  const active = p.id === paintId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPaintId(p.id);
                        setOrdered(false);
                      }}
                      aria-label={p.name[locale]}
                      style={{
                        borderColor: active ? "var(--tsl-electric)" : "var(--tsl-border-strong)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn flex h-9 w-9 cursor-pointer items-center justify-center border-2 p-1"
                    >
                      <span
                        style={{ backgroundColor: p.hex }}
                        className="block h-full w-full rounded-[2px]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wheel Options */}
            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                {isZh ? "轮毂规格" : "Wheels"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {WHEELS.map((w) => {
                  const active = w.id === wheelId;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => {
                        setWheelId(w.id);
                        setOrdered(false);
                      }}
                      style={{
                        backgroundColor: active ? "var(--tsl-electric-soft)" : "var(--tsl-bg-subtle)",
                        borderColor: active ? "var(--tsl-electric)" : "var(--tsl-border)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="tsl-btn cursor-pointer border px-3 py-2.5 text-left text-xs font-semibold text-[var(--tsl-ink)]"
                    >
                      <div>{w.label[locale]}</div>
                      <div className="mt-0.5 text-[11px] font-normal text-[var(--tsl-ink-muted)]">
                        {w.price === 0 ? (isZh ? "标配包含" : "Included") : `+$${w.price.toLocaleString()}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Self-Driving Autonomy Add-on */}
            <button
              type="button"
              onClick={() => {
                setAutopilotPlus((v) => !v);
                setOrdered(false);
              }}
              style={{
                backgroundColor: autopilotPlus ? "var(--tsl-electric-soft)" : "var(--tsl-bg-subtle)",
                borderColor: autopilotPlus ? "var(--tsl-electric)" : "var(--tsl-border)",
                borderRadius: "var(--tsl-radius-sm)",
              }}
              className="tsl-btn flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-3 text-left"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                  {isZh ? "全场景智能辅助驾驶套件" : "Full Autonomy Drive Suite"}
                </div>
                <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                  {isZh ? "城市导航辅助、自动泊车与召唤" : "City street autosteer, autopark & summon"}
                </div>
              </div>
              <span className="tsl-tabular shrink-0 font-mono text-xs font-semibold text-[var(--tsl-electric)]">
                +$8,000
              </span>
            </button>

            {/* Total & 4px Electric Blue CTA */}
            <div className="space-y-3 border-t border-[var(--tsl-border)] pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[var(--tsl-ink-secondary)]">
                  {isZh ? "配置总价（含极速充配额）" : "Vehicle Price"}
                </span>
                <span
                  style={{ fontFamily: "var(--tsl-font-display)" }}
                  className="tsl-tabular text-2xl font-semibold text-[var(--tsl-ink)]"
                >
                  ${totalUsd.toLocaleString("en-US")}
                </span>
              </div>

              <TeslaButton
                variant="electric"
                size="lg"
                className="w-full"
                onClick={() => setOrdered(true)}
              >
                <TeslaIcon icon={Zap} size="sm" />
                <span>{isZh ? "锁定配置并立即预订" : "Order With $250 Deposit"}</span>
                <TeslaIcon icon={ArrowRight} size="xs" />
              </TeslaButton>

              {ordered ? (
                <div
                  style={{
                    backgroundColor: "var(--tsl-charge-soft)",
                    color: "var(--tsl-charge-ink)",
                    borderRadius: "var(--tsl-radius-sm)",
                  }}
                  className="tsl-reveal flex items-center gap-2 px-3 py-2.5 text-xs font-semibold"
                >
                  <TeslaIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh
                      ? `已锁定 Model S-7（${paint.name.zh} · ${finalRange} km），预订号 #VLT-9042。`
                      : `Reserved Model S-7 (${paint.name.en} · ${finalRange} km), ref #VLT-9042.`}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--tsl-ink-muted)]">
                  <TeslaIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "8 年 / 24 万公里电池与电驱质保" : "8-Year Battery & Drive Unit Warranty"}</span>
                </div>
              )}
            </div>
          </TeslaCard>
        </div>
      </main>
    </div>
  );
}
