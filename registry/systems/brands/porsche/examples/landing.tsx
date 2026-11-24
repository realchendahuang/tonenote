import { ArrowRight, Compass, Gauge, Layers, Wind } from "lucide-react";
import * as React from "react";
import {
  CoupeSilhouetteSvg,
  PorscheAccordion,
  PorscheButton,
  PorscheCard,
  PorscheChronoDial,
  PorscheHeader,
  PorscheSegmentedControl,
  PorscheTag,
} from "../primitives";

interface ModelTrim {
  id: "carrera" | "touring" | "track";
  name: string;
  code: string;
  subtitle: { zh: string; en: string };
  sprint: string;
  power: string;
  topSpeed: string;
  weight: string;
  downforceKg: number;
  redlineRpm: number;
  paint: string;
  caliper: string;
  wing: boolean;
  price: string;
}

const TRIMS: ModelTrim[] = [
  {
    id: "carrera",
    name: "SD-91 Carrera",
    code: "992.2 · BASE",
    subtitle: { zh: "纯正后置水平对置双涡轮", en: "Pure Rear-Engine Twin-Turbo" },
    sprint: "3.9 s",
    power: "290 kW / 394 PS",
    topSpeed: "294 km/h",
    weight: "1,520 kg",
    downforceKg: 145,
    redlineRpm: 7500,
    paint: "#f2f3f6",
    caliper: "#3b3d44",
    wing: false,
    price: "€128,700",
  },
  {
    id: "touring",
    name: "SD-91 GT Touring",
    code: "992.2 · GT",
    subtitle: { zh: "9,000 RPM 自然吸气精密机械", en: "9,000 RPM Naturally Aspirated Precision" },
    sprint: "3.4 s",
    power: "375 kW / 510 PS",
    topSpeed: "313 km/h",
    weight: "1,418 kg",
    downforceKg: 385,
    redlineRpm: 9000,
    paint: "#cfd3da",
    caliper: "#d5001c",
    wing: false,
    price: "€193,400",
  },
  {
    id: "track",
    name: "SD-91 GT Track RS",
    code: "992.2 · WEISSACH",
    subtitle: { zh: "主动空气动力学与碳陶制动旗舰", en: "Active Aero & Carbon-Ceramic Flagship" },
    sprint: "2.8 s",
    power: "478 kW / 650 PS",
    topSpeed: "330 km/h",
    weight: "1,450 kg",
    downforceKg: 860,
    redlineRpm: 9000,
    paint: "#d2d5dc",
    caliper: "#d5001c",
    wing: true,
    price: "€246,800",
  },
];

const PTS_SWATCHES = [
  { id: "chalk", zh: "冰川蜡灰", en: "Chalk Gray", hex: "#d2d5dc" },
  { id: "oak-green", zh: "橡木金属绿", en: "Oak Green Metallic", hex: "#284034" },
  { id: "gentian", zh: "龙胆深蓝", en: "Gentian Blue", hex: "#1c335e" },
  { id: "guards", zh: "卫士竞速红", en: "Guards Red", hex: "#c81022" },
  { id: "obsidian", zh: "曜石金属黑", en: "Agate Obsidian", hex: "#22242a" },
];

export default function PorscheLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<ModelTrim["id"]>("track");
  const [paintHex, setPaintHex] = React.useState("#d2d5dc");
  const [chronoMode, setChronoMode] = React.useState<"normal" | "sport" | "track">("track");
  const [brochureRequested, setBrochureRequested] = React.useState(false);

  const trim = TRIMS.find((t) => t.id === selectedId) ?? TRIMS[2];
  const chronoRpm =
    chronoMode === "track" ? trim.redlineRpm - 250 : chronoMode === "sport" ? 6200 : 2900;

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Architectural Top Navigation */}
      <PorscheHeader locale={locale} activeNav="models" />

      {/* Full-Bleed Dark Studio Showroom Hero */}
      <section
        style={{
          backgroundColor: "var(--prs-stage-bg)",
          color: "var(--prs-stage-ink)",
        }}
        className="w-full border-b border-[var(--prs-stage-border)] px-4 py-10 sm:px-8 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#a3a6b2] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d5001c]" />
                <span>
                  {trim.code} · {trim.price} {isZh ? "起" : "incl. VAT"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-4xl leading-[1.0] font-bold tracking-[-0.035em] text-[#fbfcff] sm:text-6xl"
              >
                {trim.name}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#c6c8d2] sm:text-base">
                {isZh ? trim.subtitle.zh : trim.subtitle.en} —{" "}
                {isZh
                  ? "每一毫米车身折线皆经斯图加特风洞标定，以极简纯粹的机械比例释放赛道级下压力。"
                  : "Sculpted in the Stuttgart wind tunnel where every crease and intake serves balance, cooling, and track downforce."}
              </p>
            </div>

            {/* Derivative Switcher on Dark Stage */}
            <div className="flex flex-wrap gap-1.5 rounded-[4px] border border-[#2c2e36] bg-[#16171c] p-1">
              {TRIMS.map((t) => {
                const active = t.id === trim.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(t.id);
                      setPaintHex(t.paint);
                      setBrochureRequested(false);
                    }}
                    style={{
                      backgroundColor: active ? "#fbfcff" : "transparent",
                      color: active ? "#010205" : "#a3a6b2",
                      borderRadius: "3px",
                    }}
                    className="prs-motion cursor-pointer px-3 py-1.5 text-xs font-semibold"
                  >
                    {t.name.replace("SD-91 ", "")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Full-Width Sculpted Vehicle Stage */}
          <div
            style={{
              background:
                "radial-gradient(ellipse at 50% 18%, rgba(255,255,255,0.09) 0%, rgba(14,14,18,0) 68%)",
              borderColor: "var(--prs-stage-border)",
              borderRadius: "var(--prs-radius-sm)",
            }}
            className="border px-4 py-6 sm:px-10 sm:py-8"
          >
            <CoupeSilhouetteSvg
              bodyColor={paintHex}
              caliperColor={trim.caliper}
              wheelDesign={trim.id === "track" ? "centerlock" : "twinspoke"}
              lowered={trim.id === "track"}
              swanNeckWing={trim.wing}
              studioDark
            />
          </div>

          {/* Bottom Stage Bar: Paint-to-Sample Live Swatches + Primary CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#2c2e36] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#a3a6b2] uppercase">
                PAINT TO SAMPLE
              </span>
              <div className="flex items-center gap-2">
                {PTS_SWATCHES.map((sw) => {
                  const selected = paintHex === sw.hex;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setPaintHex(sw.hex)}
                      aria-label={isZh ? sw.zh : sw.en}
                      style={{
                        backgroundColor: sw.hex,
                        boxShadow: selected ? "0 0 0 2px #0e0e12, 0 0 0 4px #fbfcff" : "none",
                      }}
                      className="prs-motion h-7 w-7 cursor-pointer rounded-[4px] border border-white/25"
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PorscheButton variant="stage-light" onClick={() => setBrochureRequested(true)}>
                <span>{isZh ? "锁定配置并下载规格书" : "Configure Your 91"}</span>
                <ArrowRight size={15} />
              </PorscheButton>
              <button
                type="button"
                onClick={() => setSelectedId(selectedId === "track" ? "touring" : "track")}
                className="prs-motion cursor-pointer rounded-[4px] border border-white/35 px-4 py-2.5 text-sm font-semibold text-[#fbfcff] hover:bg-white/10"
              >
                {isZh ? "对比衍生型号" : "Compare Derivatives"}
              </button>
            </div>
          </div>

          {brochureRequested ? (
            <div
              role="status"
              className="prs-reveal rounded-[4px] border border-[#34363d] bg-[#1a1b20] px-4 py-3 text-xs text-[#fbfcff]"
            >
              {isZh
                ? `已生成 ${trim.name} 工厂配置摘要（编号 SD91-2026），可前往选装配置器定制轮毂与碳纤套件。`
                : `Specification summary prepared for ${trim.name} (Ref SD91-2026). Continue in the Car Configurator for wheels and Weissach options.`}
            </div>
          ) : null}
        </div>
      </section>

      {/* Main Editorial Gallery Grid */}
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-8 sm:py-14">
        {/* Asymmetric 12-Col Kinetic Performance + Live Sport Chrono Tachometer */}
        <section className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <PorscheTag tone="neutral">
                {isZh ? "性能与空气动力学" : "KINETIC PERFORMANCE"}
              </PorscheTag>
              <h2
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl"
              >
                {isZh ? "数字背后的赛道工程精度" : "Track-Calibrated Figures Without Compromise"}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-6 border-y border-[var(--prs-border)] py-6">
              {[
                {
                  label: isZh ? "0–100 km/h 加速" : "0–100 km/h",
                  val: trim.sprint,
                  sub: "Launch Control",
                },
                { label: isZh ? "峰值输出功率" : "Max Power", val: trim.power, sub: "Flat-Six" },
                {
                  label: isZh ? "赛道最高车速" : "Top Track Speed",
                  val: trim.topSpeed,
                  sub: "Summer Tires",
                },
                {
                  label: isZh ? "285 km/h 下压力" : "Downforce @ 285 km/h",
                  val: `${trim.downforceKg} kg`,
                  sub: "Active DRS",
                },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="text-xs font-medium text-[var(--prs-ink-muted)]">{m.label}</div>
                  <div
                    style={{ fontFamily: "var(--prs-font-display)" }}
                    className="prs-tabular text-2xl font-bold tracking-[-0.03em] text-[var(--prs-ink)] sm:text-3xl"
                  >
                    {m.val}
                  </div>
                  <div className="font-mono text-[11px] text-[var(--prs-ink-secondary)]">
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--prs-ink-secondary)]">
                {isZh
                  ? "切换 Sport Chrono 驾驶模式预演转速"
                  : "Preview Sport Chrono Tachometer Mode"}
              </span>
              <PorscheSegmentedControl
                ariaLabel="Chrono mode"
                value={chronoMode}
                onChange={setChronoMode}
                options={[
                  { value: "normal", label: "Normal" },
                  { value: "sport", label: "Sport" },
                  { value: "track", label: "Track" },
                ]}
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <PorscheChronoDial
              rpm={chronoRpm}
              modeLabel={chronoMode.toUpperCase()}
              shiftMs={chronoMode === "track" ? 48 : chronoMode === "sport" ? 72 : 140}
              exhaustDb={chronoMode === "track" ? 103 : chronoMode === "sport" ? 91 : 74}
              redline={chronoMode === "track"}
            />
          </div>
        </section>

        {/* Three Precision Engineering Pillars */}
        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Wind,
              code: "AERO-01",
              title: isZh ? "天鹅颈主动空气动力学尾翼" : "Swan-Neck Active Aerodynamics",
              desc: isZh
                ? "借鉴勒芒耐力赛车悬吊式支架结构，高速弯道提供高达 860 kg 平衡下压力，直道一键开启 DRS 减阻。"
                : "Top-mounted swan-neck uprights deliver uninterrupted airflow underneath the wing for 860 kg of cornering downforce with DRS.",
            },
            {
              icon: Gauge,
              code: "CHASSIS-02",
              title: isZh ? "双叉臂前桥与后轮主动转向" : "Double-Wishbone & Rear-Axle Steering",
              desc: isZh
                ? "赛车级双叉臂前悬挂确保重刹时零俯仰偏移，后轮在低速反向、高速同向偏转提升切弯响应。"
                : "Motorsport double-wishbone front kinematics paired with speed-sensitive rear-axle steering sharpen turn-in stability.",
            },
            {
              icon: Layers,
              code: "PCCB-03",
              title: isZh ? "碳陶瓷复合制动与中央锁止轮毂" : "Ceramic Brakes & Center-Lock Wheels",
              desc: isZh
                ? "420 mm 钻孔陶瓷制动盘搭配六活塞单体卡钳，连续赛道高负荷制动保持线性脚感与零热衰退。"
                : "420 mm cross-drilled ceramic rotors with six-piston monobloc calipers maintain firm pedal response lap after lap.",
            },
          ].map((pillar) => (
            <PorscheCard key={pillar.title} surface="surface" className="space-y-3 p-6">
              <div className="flex items-center justify-between">
                <pillar.icon size={20} strokeWidth={1.65} className="text-[var(--prs-ink)]" />
                <span className="font-mono text-[10px] font-semibold text-[var(--prs-ink-muted)]">
                  {pillar.code}
                </span>
              </div>
              <h3
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-base font-bold tracking-[-0.02em]"
              >
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--prs-ink-secondary)]">
                {pillar.desc}
              </p>
            </PorscheCard>
          ))}
        </section>

        {/* Technical Specifications Hairline Accordion */}
        <section className="space-y-3">
          <h2
            style={{ fontFamily: "var(--prs-font-display)" }}
            className="text-xl font-bold tracking-[-0.025em]"
          >
            {isZh ? "完整技术规格参数" : "Technical Specifications"}
          </h2>
          <div className="border-t border-[var(--prs-border)]">
            <PorscheAccordion
              title={isZh ? "动力单元与排量" : "Power Unit & Displacement"}
              meta={trim.power}
              defaultOpen
            >
              <div className="prs-tabular grid gap-3 font-mono sm:grid-cols-3">
                <div>{isZh ? "气缸布局：后置水平对置 6 缸" : "Layout: Rear Flat-Six"}</div>
                <div>
                  {isZh ? "最高转速：" : "Max RPM: "}
                  {trim.redlineRpm.toLocaleString("en-US")} rpm
                </div>
                <div>{isZh ? "变速箱：7 速双离合 (PDK)" : "Transmission: 7-Speed PDK"}</div>
              </div>
            </PorscheAccordion>
            <PorscheAccordion
              title={isZh ? "整备质量与车身尺寸" : "Dimensions & Curb Weight"}
              meta={trim.weight}
            >
              <div className="prs-tabular grid gap-3 font-mono sm:grid-cols-3">
                <div>
                  {isZh ? "车长 / 轴距：4,572 / 2,457 mm" : "Length / Wheelbase: 4,572 / 2,457 mm"}
                </div>
                <div>{isZh ? "车宽：1,900 mm" : "Width: 1,900 mm"}</div>
                <div>
                  {isZh ? "DIN 整备质量：" : "Curb Weight (DIN): "}
                  {trim.weight}
                </div>
              </div>
            </PorscheAccordion>
            <PorscheAccordion
              title={isZh ? "WLTP 综合能耗与排放声明" : "WLTP Fuel Consumption & Emissions"}
              meta="13.4 l/100 km · 305 g/km"
            >
              {isZh
                ? "WLTP 综合油耗 13.4 l/100 km，综合 CO₂ 排放 305 g/km（实测数值随选装轮毂与空气动力学套件略有差异）。"
                : "Fuel consumption combined: 13.4 l/100 km; CO₂ emissions combined: 305 g/km (WLTP cycle, dependent on wheel and aero selection)."}
            </PorscheAccordion>
          </div>
        </section>

        {/* Automotive Showroom Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--prs-border)] pt-6 text-xs text-[var(--prs-ink-muted)]">
          <span className="inline-flex items-center gap-2">
            <Compass size={14} />
            <span>
              {isZh
                ? "Stuttgart Dynamics 91 · 祖文豪森工程工作室与魏斯阿赫研发中心"
                : "Stuttgart Dynamics 91 · Zuffenhausen Studio & Weissach Motorsport Centre"}
            </span>
          </span>
          <span className="font-mono text-[11px]">WLTP · EUR / DE · MY2026</span>
        </footer>
      </main>
    </div>
  );
}
