import { ArrowRight, ArrowUpRight, BatteryCharging, Compass, Gauge, Leaf, Zap } from "lucide-react";
import * as React from "react";
import {
  FastbackSchematic,
  NordAxisMark,
  PlsBadge,
  PlsButton,
  PlsIcon,
  PlsPanel,
  PlsSpecCell,
} from "../primitives";

interface ExteriorFinish {
  id: string;
  name: { zh: string; en: string };
  code: string;
  hex: string;
  surcharge: string;
  note: { zh: string; en: string };
}

const FINISHES: ExteriorFinish[] = [
  {
    id: "magnesium",
    name: { zh: "镁银灰", en: "Magnesium" },
    code: "729 · MET",
    hex: "#d8dad6",
    surcharge: "€0",
    note: {
      zh: "标配哑光金属银，致敬北欧原铝建筑立面。",
      en: "Standard architectural silver metallic inspired by raw Nordic aluminum.",
    },
  },
  {
    id: "snow",
    name: { zh: "极地雪白", en: "Snow" },
    code: "707 · PRL",
    hex: "#f7f7f5",
    surcharge: "+€1,200",
    note: {
      zh: "高纯度矿物白漆面，在画廊光线下呈现零杂色雕塑轮廓。",
      en: "Mineral gallery white emphasizing pure shoulder creases without glare.",
    },
  },
  {
    id: "thunder",
    name: { zh: "雷鸣石板", en: "Thunder" },
    code: "728 · MET",
    hex: "#626a72",
    surcharge: "+€1,200",
    note: {
      zh: "哥德堡海岸冷石板灰，与 0px 黑色玻璃穹顶无缝融合。",
      en: "Gothenburg coastal slate grey blending flush into the panoramic roof.",
    },
  },
  {
    id: "space",
    name: { zh: "深空石墨", en: "Space" },
    code: "717 · MET",
    hex: "#25272b",
    surcharge: "+€1,200",
    note: {
      zh: "极简低反射深炭黑，极致突出瑞典金锻造制动卡钳。",
      en: "Low-reflectance obsidian metal framing the single Swedish Gold caliper.",
    },
  },
];

export default function PolestarLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedFinishId, setSelectedFinishId] = React.useState<string>("magnesium");
  const [goldPack, setGoldPack] = React.useState(true);
  const [reserving, setReserving] = React.useState(false);

  const finish = FINISHES.find((item) => item.id === selectedFinishId) ?? FINISHES[0];

  const handleReserve = () => {
    setReserving(true);
    window.setTimeout(() => setReserving(false), 750);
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
        {/* Minimalist Gothenburg Top Navigation Bar */}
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
              <div className="text-[14px] font-semibold tracking-[-0.02em]">
                {isZh ? "Nordstjärna 北辰电动" : "Nordstjärna Mobility"}
              </div>
              <div
                style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                className="text-[10px] tracking-[0.12em] uppercase"
              >
                GOTHENBURG · 57.7089° N
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PlsBadge tone="gold" mono>
              NS-04 FASTBACK
            </PlsBadge>
            <PlsButton variant="primary" size="sm" loading={reserving} onClick={handleReserve}>
              {isZh ? "预约展厅品鉴" : "Book Studio Viewing"}
              <PlsIcon icon={ArrowUpRight} size="xs" />
            </PlsButton>
          </div>
        </header>

        {/* Hero Gallery Split: Editorial Statement + Live Finish Stage */}
        <div className="grid gap-5 lg:grid-cols-12">
          <PlsPanel
            className="lg:col-span-7"
            eyebrow={
              isZh ? "建筑级纯电轿跑 · 零装饰主义" : "ARCHITECTURAL EV FASTBACK · ZERO ORNAMENT"
            }
            title={isZh ? "NS-04 双电机长续航版" : "NS-04 Long Range Dual Motor"}
            goldAccent={goldPack}
            action={
              <span
                style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                className="text-[11px] font-medium"
              >
                MY2027 · SE
              </span>
            }
          >
            <div className="space-y-5">
              <div className="space-y-2.5">
                <h1 className="text-[28px] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[36px]">
                  {isZh ? "纯净雕塑，数据坦诚。" : "Pure form. Honest numbers."}
                </h1>
                <p
                  style={{ color: "var(--pls-ink-secondary)" }}
                  className="max-w-xl text-[13.5px] leading-[1.62]"
                >
                  {isZh
                    ? "摒弃多余曲线与镀铬堆砌：以 0.261 Cd 低风阻无后窗溜背架构、可溯源低碳再生铝车身与克制单一的瑞典金卡钳，将哥德堡建筑极简主义带入每一公里电动旅程。"
                    : "Stripped of decorative chrome and artificial aggression: a 0.261 Cd aero fastback silhouette, audited low-carbon aluminum chassis, and a single disciplined Swedish Gold caliper signature."}
                </p>
              </div>

              {/* Clean-Room Sculptural Elevation Stage */}
              <div
                style={{
                  backgroundColor: "var(--pls-surface-inset)",
                  borderColor: "var(--pls-border)",
                }}
                className="border p-4 sm:p-5"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                    className="text-[10px] tracking-[0.12em] uppercase"
                  >
                    {isZh ? `外观漆面 · ${finish.name.zh}` : `EXTERIOR FINISH · ${finish.name.en}`}{" "}
                    ({finish.code})
                  </span>
                  <span
                    style={{
                      color: goldPack ? "var(--pls-gold-ink)" : "var(--pls-ink-muted)",
                      fontFamily: "var(--pls-font-mono)",
                    }}
                    className="text-[10px] font-semibold tracking-[0.1em] uppercase"
                  >
                    {goldPack
                      ? isZh
                        ? "瑞典金卡钳已启用"
                        : "SWEDISH GOLD CALIPERS"
                      : isZh
                        ? "标准石墨制动"
                        : "STANDARD GRAPHITE"}
                  </span>
                </div>

                <FastbackSchematic finishHex={finish.hex} goldCalipers={goldPack} />

                {/* Exterior Finish Swatch Strip */}
                <div
                  style={{ borderColor: "var(--pls-divider)" }}
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {FINISHES.map((item) => {
                      const active = item.id === finish.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedFinishId(item.id)}
                          style={{
                            borderColor: active ? "var(--pls-border-strong)" : "var(--pls-border)",
                            backgroundColor: active
                              ? "var(--pls-surface)"
                              : "var(--pls-surface-elevated)",
                            borderRadius: "var(--pls-radius-none)",
                          }}
                          className="pls-btn-motion pls-focus-ring inline-flex cursor-pointer items-center gap-2 border px-2.5 py-1.5 text-[12px] font-medium"
                        >
                          <span
                            style={{
                              backgroundColor: item.hex,
                              borderColor: "var(--pls-border-strong)",
                            }}
                            className="inline-block h-3.5 w-3.5 shrink-0 border"
                          />
                          <span style={{ color: "var(--pls-ink)" }}>
                            {isZh ? item.name.zh : item.name.en}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <PlsButton
                    variant={goldPack ? "gold" : "secondary"}
                    size="sm"
                    onClick={() => setGoldPack((prev) => !prev)}
                  >
                    <PlsIcon icon={Zap} size="xs" />
                    {goldPack
                      ? isZh
                        ? "已选瑞典金套件"
                        : "Gold Pack Active"
                      : isZh
                        ? "添加瑞典金套件"
                        : "Add Gold Pack"}
                  </PlsButton>
                </div>

                <p
                  style={{ color: "var(--pls-ink-secondary)" }}
                  className="mt-2.5 text-[12.5px] leading-[1.55]"
                >
                  {isZh ? finish.note.zh : finish.note.en}
                </p>
              </div>
            </div>
          </PlsPanel>

          {/* Right Vertical Technical Specification Plaque */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <PlsPanel
              eyebrow={isZh ? "技术规格铭牌" : "TECHNICAL SPEC PLAQUE"}
              title={isZh ? "核心实测数据（无水分标定）" : "Audited Engineering Telemetry"}
              bodyClassName="p-0"
            >
              <div
                style={{ borderColor: "var(--pls-border)" }}
                className="grid grid-cols-2 divide-x divide-y"
              >
                <PlsSpecCell
                  label={isZh ? "WLTP 续航" : "WLTP RANGE"}
                  value={goldPack ? "582" : "610"}
                  unit="km"
                  delta={goldPack ? '21" Forged' : '19" Aero'}
                  deltaTone={goldPack ? "gold" : "success"}
                />
                <PlsSpecCell
                  label={isZh ? "双电机峰值功率" : "DUAL OUTPUT"}
                  value={goldPack ? "400" : "350"}
                  unit="kW"
                  delta={goldPack ? "544 hp · Gold" : "476 hp"}
                  deltaTone={goldPack ? "gold" : "neutral"}
                />
                <PlsSpecCell
                  label={isZh ? "0–100 KM/H" : "0–100 KM/H"}
                  value={goldPack ? "3.8" : "4.2"}
                  unit="s"
                  delta="AWD Torque Split"
                />
                <PlsSpecCell
                  label={isZh ? "10–80% 直流快充" : "10–80% DC"}
                  value="28"
                  unit="min"
                  delta="200 kW Peak"
                  deltaTone="success"
                />
              </div>

              <div
                style={{ borderColor: "var(--pls-border)" }}
                className="space-y-3 border-t p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                    className="text-[11px] uppercase"
                  >
                    {isZh ? "起售透明定价" : "TRANSPARENT PRICE"}
                  </span>
                  <span
                    style={{ color: "var(--pls-ink)", fontFamily: "var(--pls-font-mono)" }}
                    className="pls-tabular text-[19px] font-semibold"
                  >
                    {goldPack ? "€69,900" : "€64,900"}
                  </span>
                </div>
                <PlsButton variant="primary" size="lg" fullWidth onClick={handleReserve}>
                  {isZh ? "进入极简车辆配置器" : "Launch Minimalist Configurator"}
                  <PlsIcon icon={ArrowRight} size="sm" />
                </PlsButton>
              </div>
            </PlsPanel>

            {/* Three Architectural Design Pillars */}
            <PlsPanel
              eyebrow={isZh ? "可持续工程透明声明" : "SUSTAINABILITY DECLARATION"}
              title={isZh ? "每一克碳排均有据可查" : "Cradle-to-Gate Carbon Honesty"}
              bodyClassName="divide-y p-0"
            >
              {[
                {
                  icon: Leaf,
                  title: isZh ? "19.4 tCO2e 出厂碳足迹" : "19.4 tCO2e Cradle-to-Gate",
                  desc: isZh
                    ? "在车身铭牌与线上配置器同步公开原料开采、电芯制造与总装全链路排放。"
                    : "Disclosed directly alongside horsepower—covering aluminum, battery cells, and logistics.",
                },
                {
                  icon: BatteryCharging,
                  title: isZh ? "100 kWh 镍锰钴低钴电芯" : "100 kWh Traceable Battery Pack",
                  desc: isZh
                    ? "每一批次钴与云母均记录于不可篡改供应链批次账本。"
                    : "Every cobalt and mica lot audited via serialized batch provenance certificates.",
                },
                {
                  icon: Compass,
                  title: isZh ? "哥德堡低眩光 HMI 座舱" : "Low-Glare Gothenburg HMI",
                  desc: isZh
                    ? "日间画廊纯白与夜间建筑石墨自动无缝衔接，减少高速巡航视觉疲劳。"
                    : "Seamless transition from gallery white configurator to matte graphite cockpit dark mode.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  style={{ borderColor: "var(--pls-divider)" }}
                  className="flex items-start gap-3 p-4"
                >
                  <span style={{ color: "var(--pls-ink)" }} className="mt-0.5 shrink-0">
                    <PlsIcon icon={pillar.icon} size="md" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold">{pillar.title}</div>
                    <p
                      style={{ color: "var(--pls-ink-secondary)" }}
                      className="mt-1 text-[12.5px] leading-[1.55]"
                    >
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </PlsPanel>
          </div>
        </div>

        {/* Bottom Hairline Editorial Telemetry Strip */}
        <footer
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-[12px] sm:px-5"
        >
          <div className="flex items-center gap-2">
            <PlsIcon icon={Gauge} size="xs" />
            <span style={{ color: "var(--pls-ink-secondary)" }}>
              {isZh
                ? "风阻系数 0.261 Cd · 50:50 前后轴配重 · 瑞典金 Öhlins 阻尼可选"
                : "0.261 Cd Aerodynamics · 50:50 Weight Distribution · Optional Swedish Gold Dampers"}
            </span>
          </div>
          <span
            style={{ color: "var(--pls-gold-ink)", fontFamily: "var(--pls-font-mono)" }}
            className="text-[11px] font-medium"
          >
            NORDSTJÄRNA · SPEC 2027.04
          </span>
        </footer>
      </div>
    </div>
  );
}
