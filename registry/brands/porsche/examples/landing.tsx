import * as React from "react";
import { ArrowRight, Compass, Gauge, Layers, ShieldCheck, Wind } from "lucide-react";
import {
  CoupeSilhouetteSvg,
  PorscheButton,
  PorscheCard,
  PorscheTag,
  StuttgartMark,
} from "../primitives";

interface ModelTrim {
  id: string;
  name: string;
  subtitle: { zh: string; en: string };
  sprint: string;
  power: string;
  topSpeed: string;
  weight: string;
  paint: string;
  caliper: string;
  price: string;
}

const TRIMS: ModelTrim[] = [
  {
    id: "carrera-91",
    name: "SD-91 Carrera",
    subtitle: { zh: "纯正后置水平对置双涡轮", en: "Pure Rear-Engine Twin-Turbo" },
    sprint: "3.9 s",
    power: "290 kW / 394 PS",
    topSpeed: "294 km/h",
    weight: "1,520 kg",
    paint: "#eeeff2",
    caliper: "#3b3d44",
    price: "€128,700",
  },
  {
    id: "gt-91",
    name: "SD-91 GT Touring",
    subtitle: { zh: "9,000 RPM 自然吸气精密机械", en: "9,000 RPM Naturally Aspirated Precision" },
    sprint: "3.4 s",
    power: "375 kW / 510 PS",
    topSpeed: "313 km/h",
    weight: "1,418 kg",
    paint: "#d2d5dc",
    caliper: "#d5001c",
    price: "€193,400",
  },
  {
    id: "gt-91-rs",
    name: "SD-91 Turbo S Track",
    subtitle: { zh: "主动空气动力学与碳陶制动旗舰", en: "Active Aero & Carbon-Ceramic Flagship" },
    sprint: "2.8 s",
    power: "478 kW / 650 PS",
    topSpeed: "330 km/h",
    weight: "1,485 kg",
    paint: "#2d3038",
    caliper: "#d5001c",
    price: "€246,800",
  },
];

export default function PorscheLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState("gt-91-rs");
  const [brochureRequested, setBrochureRequested] = React.useState(false);

  const trim = TRIMS.find((t) => t.id === selectedId) ?? TRIMS[2];

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Minimalist Top Bar */}
      <header className="border-b border-[var(--prs-border)] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <StuttgartMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--prs-font-display)" }}
              className="text-sm font-bold tracking-[0.14em] uppercase"
            >
              {isZh ? "斯图加特动力 91" : "STUTTGART DYNAMICS 91"}
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            {TRIMS.map((t) => {
              const active = t.id === trim.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(t.id);
                    setBrochureRequested(false);
                  }}
                  style={{
                    backgroundColor: active ? "var(--prs-cta-bg)" : "transparent",
                    color: active ? "var(--prs-cta-fg)" : "var(--prs-ink-secondary)",
                    borderColor: active ? "var(--prs-cta-bg)" : "var(--prs-border)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="prs-motion cursor-pointer border px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
                >
                  {t.name}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        {/* Editorial Hero with Generous Whitespace */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <PorscheTag tone="neutral">{isZh ? "2026 工厂新款" : "2026 MODEL YEAR"}</PorscheTag>
              <span className="font-mono text-xs font-semibold text-[var(--prs-ink-muted)]">
                {trim.price} {isZh ? "起" : "incl. VAT"}
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--prs-font-display)" }}
              className="text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-[var(--prs-ink)] sm:text-5xl"
            >
              {trim.name}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--prs-ink-secondary)]">
              {isZh ? trim.subtitle.zh : trim.subtitle.en}
              {" — "}
              {isZh
                ? "零冗余的德系机械美学。纯白与曜石黑构筑画廊级对比，每一毫米车身折线皆为风洞下压力服务。"
                : "Stripped to essential German engineering. Pure monochrome contrast lets sculpted aero surfaces and raw acceleration numbers speak."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <PorscheButton variant="primary" onClick={() => setBrochureRequested(true)}>
                <span>{isZh ? "锁定配置方案" : "Build Your 91"}</span>
                <ArrowRight size={15} />
              </PorscheButton>
              <PorscheButton
                variant="secondary"
                onClick={() => setSelectedId(selectedId === "gt-91-rs" ? "gt-91" : "gt-91-rs")}
              >
                <span>{isZh ? "对比衍生型号" : "Compare Derivative"}</span>
              </PorscheButton>
            </div>

            {brochureRequested ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--prs-bg-surface)",
                  borderColor: "var(--prs-border-strong)",
                  borderRadius: "var(--prs-radius-sm)",
                }}
                className="prs-reveal border px-4 py-2.5 text-xs font-medium text-[var(--prs-ink)]"
              >
                {isZh
                  ? `已为 ${trim.name} 生成标准规格书（参考代码 SD91-SPEC），可直接前往选装配置器定制车漆与声浪。`
                  : `Technical specification prepared for ${trim.name} (Ref SD91-SPEC). Continue in the Car Configurator for paint and wheel options.`}
              </div>
            ) : null}
          </div>

          <div className="min-w-0 lg:col-span-6">
            <PorscheCard surface="surface" className="p-6 sm:p-8">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--prs-ink-muted)]">
                <span>STUTTGART WIND TUNNEL · CD 0.29</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--prs-racing-red)]" />
                  PCCB
                </span>
              </div>
              <CoupeSilhouetteSvg
                bodyColor={trim.paint}
                caliperColor={trim.caliper}
                wheelDesign={trim.id === "gt-91-rs" ? "centerlock" : "twinspoke"}
                lowered={trim.id === "gt-91-rs"}
              />
            </PorscheCard>
          </div>
        </section>

        {/* Kinetic Telemetry Specification Grid */}
        <section className="grid gap-4 border-y border-[var(--prs-border)] py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: isZh ? "0–100 km/h 加速" : "0–100 km/h",
              value: trim.sprint,
              sub: isZh ? "含弹射起步控制" : "with Launch Control",
            },
            {
              label: isZh ? "峰值输出功率" : "Max Power",
              value: trim.power,
              sub: isZh ? "双涡轮 / 精密进气" : "Precision Powertrain",
            },
            {
              label: isZh ? "赛道最高车速" : "Top Track Speed",
              value: trim.topSpeed,
              sub: isZh ? "夏季高性能胎标定" : "Summer Performance Tires",
            },
            {
              label: isZh ? "DIN 整备质量" : "Curb Weight (DIN)",
              value: trim.weight,
              sub: isZh ? "铝钢复合轻量化车身" : "Aluminum-Steel Hybrid",
            },
          ].map((metric) => (
            <div key={metric.label} className="min-w-0 space-y-1.5">
              <div className="text-xs font-medium text-[var(--prs-ink-muted)]">{metric.label}</div>
              <div
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="prs-tabular text-2xl font-bold tracking-[-0.03em] text-[var(--prs-ink)] sm:text-3xl"
              >
                {metric.value}
              </div>
              <div className="text-xs text-[var(--prs-ink-secondary)]">{metric.sub}</div>
            </div>
          ))}
        </section>

        {/* Three Precision Engineering Pillars */}
        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Wind,
              title: isZh ? "主动空气动力学套件" : "Active Aerodynamics",
              desc: isZh
                ? "时速超过 120 km/h 时尾翼自动切入性能倾角，在高速弯道提供 285 kg 额外下压力。"
                : "Adaptive rear wing deploys above 120 km/h, delivering 285 kg of balanced cornering downforce.",
            },
            {
              icon: Gauge,
              title: isZh ? "后桥主动转向系统" : "Rear-Axle Steering",
              desc: isZh
                ? "低速反向转动缩小转弯直径 0.6 米，高速同向偏转大幅提升变线稳定度。"
                : "Counter-steers at low speed for urban agility and tracks parallel at Autobahn velocity.",
            },
            {
              icon: Layers,
              title: isZh ? "碳陶瓷复合制动系统" : "Ceramic Composite Brakes",
              desc: isZh
                ? "420 mm 钻孔制动盘搭配标志性竞速红卡钳，连续赛道重刹保持零热衰退。"
                : "420 mm cross-drilled ceramic discs with signature high-contrast calipers resist track fade.",
            },
          ].map((pillar) => (
            <PorscheCard key={pillar.title} surface="surface" className="space-y-3 p-6">
              <pillar.icon size={20} strokeWidth={1.65} className="text-[var(--prs-ink)]" />
              <h2
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-base font-bold tracking-[-0.02em]"
              >
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--prs-ink-secondary)]">
                {pillar.desc}
              </p>
            </PorscheCard>
          ))}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--prs-border)] pt-6 text-xs text-[var(--prs-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Compass size={14} />
            <span>
              {isZh
                ? "WLTP 综合工况数据仅供参考（虚构洁净室车型）"
                : "WLTP figures illustrative for clean-room entity Stuttgart Dynamics 91"}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} />
            <span>4PX PRECISION · MONOCHROME SYSTEM</span>
          </span>
        </footer>
      </main>
    </div>
  );
}
