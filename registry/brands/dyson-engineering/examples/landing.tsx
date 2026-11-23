import { ArrowRight, Gauge, ShieldCheck, Sparkles, Volume2, Wind } from "lucide-react";
import * as React from "react";
import {
  AeroVortexMark,
  DysonAirflowDiagram,
  DysonBadge,
  DysonButton,
  DysonCard,
  DysonSegmented,
  DysonSpecMatrix,
  type AirflowStageId,
} from "../primitives";

type PowerMode = "eco" | "auto" | "boost";
type CmfFinish = "nickel-fuchsia" | "carbon-copper";

const MODE_TELEMETRY: Record<
  PowerMode,
  { rpm: string; airwatts: string; noise: string; runtime: string; airflow: string }
> = {
  eco: {
    rpm: "68,200",
    airwatts: "92 AW",
    noise: "43.8 dBA",
    runtime: "68 min",
    airflow: "14.2 L/s",
  },
  auto: {
    rpm: "96,400",
    airwatts: "178 AW",
    noise: "52.0 dBA",
    runtime: "42 min",
    airflow: "21.6 L/s",
  },
  boost: {
    rpm: "125,000",
    airwatts: "280 AW",
    noise: "61.4 dBA",
    runtime: "14 min",
    airflow: "31.4 L/s",
  },
};

export default function DysonLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [powerMode, setPowerMode] = React.useState<PowerMode>("boost");
  const [stage, setStage] = React.useState<AirflowStageId>("cyclone");
  const [cmf, setCmf] = React.useState<CmfFinish>("nickel-fuchsia");
  const [dossierRequested, setDossierRequested] = React.useState(false);

  const metrics = MODE_TELEMETRY[powerMode];

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Clean-room top header */}
      <header
        style={{
          backgroundColor: "var(--dys-bg-card)",
          borderColor: "var(--dys-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <AeroVortexMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-sm font-bold tracking-[-0.02em]"
              >
                {isZh ? "AeroVortex 气旋实验室" : "AeroVortex Labs"}
              </div>
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                className="truncate text-[10.5px]"
              >
                MALMESBURY WIND TUNNEL · MK-XV
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DysonBadge tone={cmf === "nickel-fuchsia" ? "fuchsia" : "copper"}>
              {cmf === "nickel-fuchsia"
                ? isZh
                  ? "拉丝镍 / 工程品红"
                  : "NICKEL / FUCHSIA"
                : isZh
                  ? "哑光碳 / 拉丝古铜"
                  : "CARBON / COPPER"}
            </DysonBadge>
            <DysonButton
              variant={cmf === "nickel-fuchsia" ? "primary" : "copper"}
              size="sm"
              onClick={() => setDossierRequested((prev) => !prev)}
            >
              <span>
                {dossierRequested
                  ? isZh
                    ? "已加入检定队列"
                    : "Spec Sheet Queued"
                  : isZh
                    ? "获取风洞参数"
                    : "Request Lab Spec"}
              </span>
              <ArrowRight size={14} />
            </DysonButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        {/* Hero Split: Engineering Thesis + Live Telemetry Controls */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <DysonBadge tone="hepa">ISO 29463 · HEPA H13</DysonBadge>
              <DysonBadge tone="neutral">0.1 µm OPTICAL</DysonBadge>
            </div>
            <h1
              style={{ fontFamily: "var(--dys-font-display)" }}
              className="text-2xl leading-[1.12] font-bold tracking-[-0.03em] sm:text-3xl"
            >
              {isZh
                ? "为 125,000 转气动效率而生的无尘工程界面"
                : "Engineered for 125,000 RPM Laminar Precision"}
            </h1>
            <p
              style={{ color: "var(--dys-ink-secondary)" }}
              className="text-[13.5px] leading-[1.65]"
            >
              {isZh
                ? "剔除一切冗余装饰外壳，直接呈现 14 锥径向气旋、古铜定子叶轮与整机密闭 HEPA H13 压差曲线。切换工况档位与 CMF 材质配置，即时观察真实气动与声学读数。"
                : "Strip away ornamental shrouds to expose 14 radial cyclones, a copper-wound digital impeller, and whole-machine HEPA H13 acoustics. Switch power modes and CMF finishes to inspect live aerodynamic readouts."}
            </p>

            {/* Power Mode Selector */}
            <div className="space-y-2">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                className="text-[11px] font-semibold uppercase"
              >
                {isZh ? "实时马达工况档位" : "LIVE MOTOR POWER MODE"}
              </div>
              <DysonSegmented
                ariaLabel={isZh ? "选择马达工况" : "Select motor power mode"}
                value={powerMode}
                onChange={setPowerMode}
                options={[
                  { value: "eco", label: isZh ? "节能 Eco" : "Eco", meta: "92 AW" },
                  { value: "auto", label: isZh ? "自动 Auto" : "Auto", meta: "178 AW" },
                  { value: "boost", label: isZh ? "强效 Boost" : "Boost", meta: "280 AW" },
                ]}
              />
            </div>

            {/* CMF Hardware Edition Switcher */}
            <div className="space-y-2">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                className="text-[11px] font-semibold uppercase"
              >
                {isZh ? "硬件 CMF 表面工艺" : "HARDWARE CMF EDITION"}
              </div>
              <div className="flex flex-wrap gap-2">
                <DysonButton
                  variant={cmf === "nickel-fuchsia" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setCmf("nickel-fuchsia")}
                >
                  <Sparkles size={13} />
                  <span>{isZh ? "镍灰 / 工程品红" : "Nickel / Fuchsia"}</span>
                </DysonButton>
                <DysonButton
                  variant={cmf === "carbon-copper" ? "copper" : "outline"}
                  size="sm"
                  onClick={() => setCmf("carbon-copper")}
                >
                  <ShieldCheck size={13} />
                  <span>{isZh ? "碳黑 / 拉丝古铜" : "Carbon / Copper"}</span>
                </DysonButton>
              </div>
            </div>

            {/* KPI Telemetry Strip */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  icon: <Gauge size={14} />,
                  label: isZh ? "数字马达转速" : "DIGITAL MOTOR",
                  val: `${metrics.rpm} RPM`,
                },
                {
                  icon: <Wind size={14} />,
                  label: isZh ? "气动吸入功率" : "SUCTION POWER",
                  val: metrics.airwatts,
                },
                {
                  icon: <Volume2 size={14} />,
                  label: isZh ? "消声室声压级" : "ACOUSTIC FLOOR",
                  val: metrics.noise,
                },
                {
                  icon: <ShieldCheck size={14} />,
                  label: isZh ? "持续续航 / 流量" : "RUNTIME / FLOW",
                  val: `${metrics.runtime} · ${metrics.airflow}`,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  style={{
                    backgroundColor: "var(--dys-bg-card)",
                    borderColor: "var(--dys-border)",
                    borderRadius: "var(--dys-radius-md)",
                  }}
                  className="min-w-0 border p-3"
                >
                  <div
                    style={{ color: "var(--dys-ink-muted)", fontFamily: "var(--dys-font-mono)" }}
                    className="flex items-center gap-1.5 text-[10px] font-semibold uppercase"
                  >
                    {kpi.icon}
                    <span className="truncate">{kpi.label}</span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--dys-font-display)", color: "var(--dys-ink)" }}
                    className="dys-tabular mt-1 text-base font-bold sm:text-lg"
                  >
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 7-column Cutaway Aerodynamics Diagram */}
          <div className="min-w-0 lg:col-span-7">
            <DysonCard
              indexCode="CUTAWAY-01"
              title={
                isZh
                  ? "AV-X15 气旋与密闭 HEPA H13 剖面遥测"
                  : "AV-X15 Cyclone & Sealed HEPA H13 Cutaway"
              }
            >
              <div className="p-3.5 sm:p-4">
                <DysonAirflowDiagram
                  activeStage={stage}
                  onSelectStage={setStage}
                  powerMode={powerMode}
                  locale={locale}
                />
              </div>
            </DysonCard>
          </div>
        </div>

        {/* Bottom Engineered Spec Matrix */}
        <DysonCard
          indexCode="MATRIX-02"
          title={
            isZh
              ? "整机空气动力学与材料工程参数矩阵"
              : "Whole-Machine Aerodynamics & CMF Specification Matrix"
          }
          action={<DysonBadge tone="neutral">REV 4.2 · UK LAB</DysonBadge>}
        >
          <div className="p-4">
            <DysonSpecMatrix
              locale={locale}
              rows={[
                {
                  parameter: isZh ? "当前激活工况吸力" : "Active Mode Suction Output",
                  value: metrics.airwatts,
                  tolerance: "IEC 62885-4",
                  status: isZh ? "风洞实测" : "VERIFIED",
                },
                {
                  parameter: isZh ? "径向多级气旋离心加速度" : "Radial Cyclone Centrifugal Force",
                  value: "100,000 G",
                  tolerance: "14 Cones · Dual Tier",
                  status: isZh ? "无衰减" : "ZERO LOSS",
                },
                {
                  parameter: isZh ? "机壳与定子 CMF 表面处理" : "Chassis & Stator CMF Treatment",
                  value:
                    cmf === "nickel-fuchsia"
                      ? isZh
                        ? "喷砂镍灰 + 工程品红阳极环"
                        : "Bead-Blasted Nickel + Fuchsia Ring"
                      : isZh
                        ? "哑光碳纤维 + 拉丝古铜定子"
                        : "Matte Carbon + Brushed Copper Stator",
                  tolerance: "Anodized 18 µm",
                  status: isZh ? "耐磨达标" : "PASSED",
                },
                {
                  parameter: isZh ? "光学散射粒子探测下限" : "Optical Diffraction Particle Floor",
                  value: "0.1 µm (99.97%)",
                  tolerance: "15,000 samples/s",
                  status: isZh ? "H13 级" : "H13 CLASS",
                },
              ]}
            />
          </div>
        </DysonCard>
      </main>
    </div>
  );
}
