import { ArrowRight, CheckCircle2, Home, ShieldCheck, Zap } from "lucide-react";
import * as React from "react";
import {
  EnergyEcosystemFlowSvg,
  TeslaBadge,
  TeslaButton,
  TeslaCard,
  TeslaHeader,
  TeslaIcon,
  VoltaicSilhouette,
} from "../primitives";

type ModelId = "s7" | "y5" | "cyberx";
type TrimId = "awd" | "plaid";
type PaymentMode = "cash" | "lease" | "finance";

const MODELS: {
  id: ModelId;
  name: string;
  subtitle: { zh: string; en: string };
  apr: { zh: string; en: string };
  baseDelta: number;
  rangeDelta: number;
}[] = [
  {
    id: "s7",
    name: "Model S-7",
    subtitle: { zh: "旗舰纯电轿跑 · 超低风阻 0.208 Cd", en: "Flagship Fastback · 0.208 Cd Aero" },
    apr: { zh: "限时 0.99% 年化费率", en: "0.99% APR Financing Available" },
    baseDelta: 0,
    rangeDelta: 0,
  },
  {
    id: "y5",
    name: "Model Y-5",
    subtitle: {
      zh: "全场景中型纯电 SUV · 2,158 L 储物",
      en: "Midsize Electric SUV · 2,158 L Cargo",
    },
    apr: { zh: "现车 1–2 周快速交付", en: "Inventory Ready · 1–2 Week Delivery" },
    baseDelta: -26000,
    rangeDelta: -82,
  },
  {
    id: "cyberx",
    name: "Cyber-X",
    subtitle: {
      zh: "线控转向 · 48V 低压架构 · 800V 快充",
      en: "Steer-by-Wire · 48V · 800V Architecture",
    },
    apr: { zh: "Foundation 创始序列开放预订", en: "Foundation Series Ordering Open" },
    baseDelta: 5000,
    rangeDelta: -48,
  },
];

const PAINTS = [
  {
    id: "stealth",
    name: { zh: "星空灰 Stealth Grey", en: "Stealth Grey" },
    hex: "#6b7280",
    price: 0,
  },
  {
    id: "white",
    name: { zh: "珍珠白 Pearl White", en: "Pearl White" },
    hex: "#e5e7eb",
    price: 1000,
  },
  {
    id: "blue",
    name: { zh: "深海电蓝 Deep Blue", en: "Deep Blue Metallic" },
    hex: "#3e6ae1",
    price: 1500,
  },
  {
    id: "quicksilver",
    name: { zh: "快银 Quicksilver", en: "Quicksilver" },
    hex: "#94a3b8",
    price: 2000,
  },
  {
    id: "crimson",
    name: { zh: "烈焰红 Ultra Crimson", en: "Ultra Red" },
    hex: "#d92638",
    price: 2500,
  },
] as const;

const WHEELS = [
  {
    id: "aero",
    label: { zh: '19" 极简气动轮毂', en: '19" Tempest Aero' },
    rangeDelta: 0,
    price: 0,
  },
  {
    id: "turbine",
    label: { zh: '21" 锻造涡轮轮毂', en: '21" Arachnid Forged' },
    rangeDelta: -36,
    price: 4500,
  },
] as const;

const INTERIORS = [
  { id: "black", name: { zh: "纯黑炭纤维", en: "All Black" }, swatch: "#181a1f", price: 0 },
  { id: "white", name: { zh: "黑白双拼", en: "Black & White" }, swatch: "#f1f3f5", price: 2000 },
  { id: "cream", name: { zh: "浅米胡桃木", en: "Cream Walnut" }, swatch: "#dfd3c3", price: 2000 },
] as const;

export default function TeslaLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navSection, setNavSection] = React.useState("vehicles");
  const [modelId, setModelId] = React.useState<ModelId>("s7");
  const [trim, setTrim] = React.useState<TrimId>("awd");
  const [paymentMode, setPaymentMode] = React.useState<PaymentMode>("cash");
  const [paintId, setPaintId] = React.useState<(typeof PAINTS)[number]["id"]>("blue");
  const [wheelId, setWheelId] = React.useState<(typeof WHEELS)[number]["id"]>("aero");
  const [interiorId, setInteriorId] = React.useState<(typeof INTERIORS)[number]["id"]>("black");
  const [autopilotPlus, setAutopilotPlus] = React.useState(false);
  const [wallConnector, setWallConnector] = React.useState(true);
  const [ordered, setOrdered] = React.useState(false);

  const activeModel = MODELS.find((m) => m.id === modelId) ?? MODELS[0];
  const paint = PAINTS.find((p) => p.id === paintId) ?? PAINTS[0];
  const wheel = WHEELS.find((w) => w.id === wheelId) ?? WHEELS[0];
  const interior = INTERIORS.find((i) => i.id === interiorId) ?? INTERIORS[0];

  const baseSpec =
    trim === "plaid"
      ? {
          rangeKm: 602 + activeModel.rangeDelta,
          zeroToHundred: modelId === "y5" ? "3.5" : "2.1",
          topSpeed: modelId === "y5" ? "250" : "322",
          basePrice: 89990 + activeModel.baseDelta,
          powerLabel: isZh
            ? "三电机全轮驱动 · 760 kW 峰值功率"
            : "Tri-Motor AWD · 1,020 hp Peak Power",
        }
      : {
          rangeKm: 648 + activeModel.rangeDelta,
          zeroToHundred: modelId === "y5" ? "4.8" : "3.2",
          topSpeed: modelId === "y5" ? "217" : "250",
          basePrice: 74990 + activeModel.baseDelta,
          powerLabel: isZh
            ? "双电机全轮驱动 · 500 kW 峰值功率"
            : "Dual-Motor AWD · 670 hp Peak Power",
        };

  const finalRange = Math.max(410, baseSpec.rangeKm + wheel.rangeDelta);
  const totalUsd =
    baseSpec.basePrice +
    paint.price +
    wheel.price +
    interior.price +
    (autopilotPlus ? 8000 : 0) +
    (wallConnector ? 475 : 0);

  const monthlyLease = Math.round((totalUsd * 0.0115) / 10) * 10;
  const monthlyFinance = Math.round(((totalUsd - 4500) * 0.0148) / 10) * 10;

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Persistent Minimalist Global Navigation on Dark Showroom Stage */}
      <TeslaHeader activeNav={navSection} onSelectNav={setNavSection} darkStage locale={locale} />

      {/* Full-Bleed Stark Dark Studio Hero Showcase */}
      <section
        style={{
          backgroundColor: "var(--tsl-stage-bg)",
          color: "var(--tsl-stage-ink)",
          borderColor: "var(--tsl-stage-border)",
        }}
        className="border-b px-4 pt-8 pb-10 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Model Lineup Selector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {MODELS.map((m) => {
                const active = m.id === modelId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setModelId(m.id);
                      setOrdered(false);
                    }}
                    style={{
                      backgroundColor: active ? "#f4f6f9" : "rgba(255,255,255,0.08)",
                      color: active ? "#08090c" : "#b5bcc9",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn cursor-pointer px-3 py-1.5 text-xs font-semibold"
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] tracking-[0.06em] text-[#98a2b3]">
              {activeModel.apr[locale]}
            </span>
          </div>

          {/* Centered Flagship Title + Studio Silhouette + Decisive 3-Stat Bar */}
          <div className="flex flex-col items-center text-center">
            <h1
              style={{ fontFamily: "var(--tsl-font-display)", color: "var(--tsl-stage-ink)" }}
              className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
            >
              {activeModel.name}
            </h1>
            <p className="mt-2 text-sm text-[#b5bcc9]">{activeModel.subtitle[locale]}</p>
            <p className="mt-1 font-mono text-xs text-[#98a2b3]">{baseSpec.powerLabel}</p>

            <div className="my-5 w-full max-w-2xl">
              <VoltaicSilhouette
                bodyColor={paint.hex}
                wheelVariant={wheelId}
                wheelAccent="#6d92ff"
                darkStage
                className="mx-auto w-full max-w-xl"
              />
            </div>

            {/* Three Decisive Tabular Performance Numerals */}
            <div className="grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-5">
              <div>
                <div
                  style={{ fontFamily: "var(--tsl-font-display)" }}
                  className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[#f4f6f9] sm:text-3xl"
                >
                  {finalRange}
                  <span className="ml-1 text-xs font-medium text-[#98a2b3]">km</span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#98a2b3]">
                  {isZh ? "预估续航 (CLTC)" : "Range (Est.)"}
                </div>
              </div>
              <div>
                <div
                  style={{ fontFamily: "var(--tsl-font-display)" }}
                  className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[#f4f6f9] sm:text-3xl"
                >
                  {baseSpec.zeroToHundred}
                  <span className="ml-0.5 text-xs font-medium text-[#98a2b3]">s</span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#98a2b3]">0–100 km/h</div>
              </div>
              <div>
                <div
                  style={{ fontFamily: "var(--tsl-font-display)" }}
                  className="tsl-tabular text-2xl font-semibold tracking-[-0.03em] text-[#f4f6f9] sm:text-3xl"
                >
                  {baseSpec.topSpeed}
                  <span className="ml-1 text-xs font-medium text-[#98a2b3]">km/h</span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#98a2b3]">
                  {isZh ? "最高时速" : "Top Speed"}
                </div>
              </div>
            </div>

            {/* Iconic Dual 4px Flat Showroom CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#tsl-configurator"
                style={{
                  backgroundColor: "#3e6ae1",
                  color: "#ffffff",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn inline-flex h-10 min-w-[168px] items-center justify-center gap-2 px-6 text-xs font-semibold hover:opacity-90"
              >
                <span>{isZh ? "立即定制" : "Order Now"}</span>
                <TeslaIcon icon={ArrowRight} size="xs" />
              </a>
              <button
                type="button"
                onClick={() => setOrdered(false)}
                style={{
                  backgroundColor: "#f4f6f9",
                  color: "#08090c",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn inline-flex h-10 min-w-[168px] cursor-pointer items-center justify-center px-6 text-xs font-semibold hover:opacity-90"
              >
                {isZh ? "预约试驾" : "Demo Drive"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Below the Fold: Design Studio Order Configurator + Home Energy Ecosystem */}
      <main
        id="tsl-configurator"
        className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-10"
      >
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left: Engineering & Home Charging Summary + Powerwall Ecosystem */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <TeslaCard className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--tsl-ink-muted)]">
                    {isZh ? "当前定制方案" : "ACTIVE CONFIGURATION"}
                  </div>
                  <h2
                    style={{ fontFamily: "var(--tsl-font-display)" }}
                    className="mt-0.5 text-xl font-semibold tracking-[-0.02em] text-[var(--tsl-ink)]"
                  >
                    {activeModel.name} · {trim === "plaid" ? "Plaid-X" : "Dual Motor AWD"}
                  </h2>
                </div>
                <TeslaBadge tone="electric">
                  {isZh ? "预计 2–4 周交付" : "Est. Delivery 2–4 Wks"}
                </TeslaBadge>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: isZh ? "外观车漆" : "Paint", value: paint.name[locale] },
                  { label: isZh ? "轮毂规格" : "Wheels", value: wheel.label[locale] },
                  { label: isZh ? "座舱内饰" : "Interior", value: interior.name[locale] },
                  {
                    label: isZh ? "智能驾驶" : "Autonomy",
                    value: autopilotPlus
                      ? isZh
                        ? "全场景 FSD"
                        : "Full Autonomy"
                      : isZh
                        ? "基础版 AP"
                        : "Basic Autopilot",
                  },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      backgroundColor: "var(--tsl-bg-elevated)",
                      borderColor: "var(--tsl-border)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="border p-3"
                  >
                    <div className="text-[10.5px] text-[var(--tsl-ink-muted)]">{spec.label}</div>
                    <div className="mt-1 truncate text-xs font-semibold text-[var(--tsl-ink)]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </TeslaCard>

            {/* Home Energy Ecosystem Section */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                  <TeslaIcon icon={Home} size="sm" className="text-[var(--tsl-electric)]" />
                  <span>
                    {isZh ? "家庭光储充一体化补能" : "Power Everything With Solar + Powerwall"}
                  </span>
                </div>
                <span className="text-xs text-[var(--tsl-ink-muted)]">
                  {isZh ? "低谷电价自动补能 · 停电无缝备电" : "Charge on Solar · Seamless Backup"}
                </span>
              </div>
              <EnergyEcosystemFlowSvg
                solarKw={7.8}
                homeKw={2.4}
                powerwallSoc={91}
                evChargingKw={wallConnector ? 4.8 : 0}
                locale={locale}
              />
            </div>
          </div>

          {/* Right: Bare-Minimal Design Studio Configurator Panel */}
          <TeslaCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            {/* Cash / Lease / Finance Tabs */}
            <div
              style={{
                backgroundColor: "var(--tsl-bg-subtle)",
                borderRadius: "var(--tsl-radius-sm)",
              }}
              className="grid grid-cols-3 gap-1 p-1"
            >
              {(
                [
                  { id: "cash", zh: "全款", en: "Cash" },
                  { id: "lease", zh: "租赁", en: "Lease" },
                  { id: "finance", zh: "金融分期", en: "Finance" },
                ] as const
              ).map((tab) => {
                const active = paymentMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPaymentMode(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--tsl-bg-canvas)" : "transparent",
                      color: active ? "var(--tsl-ink)" : "var(--tsl-ink-muted)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn cursor-pointer py-1.5 text-xs font-semibold"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>

            {/* Drivetrain Selection */}
            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                {isZh ? "选择电驱版本" : "Select Drivetrain"}
              </div>
              <div className="space-y-2">
                {(
                  [
                    {
                      id: "awd",
                      title: isZh ? "双电机长续航全轮驱动" : "Dual Motor All-Wheel Drive",
                      price: `$${(74990 + activeModel.baseDelta).toLocaleString("en-US")}`,
                    },
                    {
                      id: "plaid",
                      title: isZh ? "三电机性能版 Plaid-X" : "Tri-Motor Performance Plaid-X",
                      price: `$${(89990 + activeModel.baseDelta).toLocaleString("en-US")}`,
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
                        backgroundColor: active
                          ? "var(--tsl-electric-soft)"
                          : "var(--tsl-bg-subtle)",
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
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                  {isZh ? "外观车漆" : "Exterior Paint"}
                </span>
                <span className="font-medium text-[var(--tsl-ink)]">
                  {paint.name[locale]}{" "}
                  {paint.price === 0 ? "" : `+$${paint.price.toLocaleString()}`}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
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

            {/* Wheels + Interior */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                  {isZh ? "轮毂" : "Wheels"}
                </div>
                <div className="space-y-1.5">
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
                          backgroundColor: active
                            ? "var(--tsl-electric-soft)"
                            : "var(--tsl-bg-subtle)",
                          borderColor: active ? "var(--tsl-electric)" : "var(--tsl-border)",
                          borderRadius: "var(--tsl-radius-sm)",
                        }}
                        className="tsl-btn block w-full cursor-pointer border px-3 py-2 text-left text-xs font-semibold text-[var(--tsl-ink)]"
                      >
                        <div>{w.label[locale]}</div>
                        <div className="text-[10.5px] font-normal text-[var(--tsl-ink-muted)]">
                          {w.price === 0
                            ? isZh
                              ? "标配"
                              : "Included"
                            : `+$${w.price.toLocaleString()}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
                  {isZh ? "内饰" : "Interior"}
                </div>
                <div className="space-y-1.5">
                  {INTERIORS.map((item) => {
                    const active = item.id === interiorId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setInteriorId(item.id);
                          setOrdered(false);
                        }}
                        style={{
                          backgroundColor: active
                            ? "var(--tsl-electric-soft)"
                            : "var(--tsl-bg-subtle)",
                          borderColor: active ? "var(--tsl-electric)" : "var(--tsl-border)",
                          borderRadius: "var(--tsl-radius-sm)",
                        }}
                        className="tsl-btn flex w-full cursor-pointer items-center justify-between border px-2.5 py-1.5 text-left text-xs font-medium text-[var(--tsl-ink)]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span
                            style={{
                              backgroundColor: item.swatch,
                              borderColor: "var(--tsl-border-strong)",
                            }}
                            className="h-3.5 w-3.5 shrink-0 rounded-full border"
                          />
                          <span>{item.name[locale]}</span>
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--tsl-ink-muted)]">
                          {item.price === 0 ? (isZh ? "标配" : "Inc.") : `+$${item.price}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Software & Home Charging Add-ons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setAutopilotPlus((v) => !v);
                  setOrdered(false);
                }}
                style={{
                  backgroundColor: autopilotPlus
                    ? "var(--tsl-electric-soft)"
                    : "var(--tsl-bg-subtle)",
                  borderColor: autopilotPlus ? "var(--tsl-electric)" : "var(--tsl-border)",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                    {isZh ? "全场景智能辅助驾驶 (Supervised)" : "Full Self-Driving (Supervised)"}
                  </div>
                  <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                    {isZh
                      ? "城市道路导航辅助、自动泊车与智能召唤"
                      : "City autosteer, autopark & smart summon"}
                  </div>
                </div>
                <span className="tsl-tabular shrink-0 font-mono text-xs font-semibold text-[var(--tsl-electric)]">
                  +$8,000
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setWallConnector((v) => !v);
                  setOrdered(false);
                }}
                style={{
                  backgroundColor: wallConnector
                    ? "var(--tsl-charge-soft)"
                    : "var(--tsl-bg-subtle)",
                  borderColor: wallConnector ? "var(--tsl-charge)" : "var(--tsl-border)",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                    {isZh ? "家用壁挂充电桩 (11.5 kW)" : "Home Wall Connector (11.5 kW)"}
                  </div>
                  <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                    {isZh
                      ? "每小时补充约 71 km 续航 · Wi-Fi 预约谷充"
                      : "Up to 71 km/hr · Wi-Fi scheduled charging"}
                  </div>
                </div>
                <span className="tsl-tabular shrink-0 font-mono text-xs font-semibold text-[var(--tsl-charge-ink)]">
                  +$475
                </span>
              </button>
            </div>

            {/* Total Price & 4px Electric Blue CTA */}
            <div className="space-y-3 border-t border-[var(--tsl-border)] pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[var(--tsl-ink-secondary)]">
                  {paymentMode === "cash"
                    ? isZh
                      ? "车辆总价"
                      : "Vehicle Price"
                    : paymentMode === "lease"
                      ? isZh
                        ? "预计月租 (36 个月)"
                        : "Est. Lease (36 mo)"
                      : isZh
                        ? "预计月供 (60 个月 · 0.99%)"
                        : "Est. Loan (60 mo · 0.99%)"}
                </span>
                <span
                  style={{ fontFamily: "var(--tsl-font-display)" }}
                  className="tsl-tabular text-2xl font-semibold text-[var(--tsl-ink)]"
                >
                  {paymentMode === "cash"
                    ? `$${totalUsd.toLocaleString("en-US")}`
                    : paymentMode === "lease"
                      ? `$${monthlyLease.toLocaleString("en-US")}/mo`
                      : `$${monthlyFinance.toLocaleString("en-US")}/mo`}
                </span>
              </div>

              <TeslaButton
                variant="electric"
                size="lg"
                className="w-full"
                onClick={() => setOrdered(true)}
              >
                <TeslaIcon icon={Zap} size="sm" />
                <span>{isZh ? "支付 $250 订金锁定配置" : "Order With $250 Deposit"}</span>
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
                      ? `已锁定 ${activeModel.name}（${paint.name.zh} · ${finalRange} km），预订号 #VLT-9042。`
                      : `Reserved ${activeModel.name} (${paint.name.en} · ${finalRange} km), ref #VLT-9042.`}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--tsl-ink-muted)]">
                  <TeslaIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? "8 年 / 24 万公里电池与电驱质保"
                      : "8-Year / 150,000 mi Battery & Drive Unit Warranty"}
                  </span>
                </div>
              )}
            </div>
          </TeslaCard>
        </div>
      </main>

      {/* Ultra-Minimalist Single-Row Footer */}
      <footer
        style={{ borderColor: "var(--tsl-border)" }}
        className="border-t px-4 py-5 text-center text-[11px] text-[var(--tsl-ink-muted)] sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <span>Voltaic Motors © 2026</span>
          <span>{isZh ? "隐私与法律" : "Privacy & Legal"}</span>
          <span>{isZh ? "车辆召回信息" : "Vehicle Recalls"}</span>
          <span>{isZh ? "超充网络" : "Supercharger Network"}</span>
          <span>{isZh ? "展厅与交付中心" : "Locations"}</span>
        </div>
      </footer>
    </div>
  );
}
