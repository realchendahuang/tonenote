import { CheckCircle2, Cpu, FileCheck2, Leaf, Layers, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  NordAxisMark,
  PlsAlert,
  PlsBadge,
  PlsButton,
  PlsIcon,
  PlsPanel,
  PlsSegmented,
  PlsSpecCell,
} from "../primitives";

interface CarbonRow {
  batchId: string;
  stage: "materials" | "battery" | "assembly";
  component: { zh: string; en: string };
  origin: string;
  co2Tonnes: number;
  renewablePct: number;
  audited: boolean;
}

const CARBON_LEDGER: CarbonRow[] = [
  {
    batchId: "SE-ALU-2041",
    stage: "materials",
    component: { zh: "低碳水电冶炼再生铝车身", en: "Hydro-Smelted Recycled Aluminum Chassis" },
    origin: "Sundsvall, SE",
    co2Tonnes: 4.1,
    renewablePct: 96,
    audited: true,
  },
  {
    batchId: "NO-CELL-8812",
    stage: "battery",
    component: { zh: "100 kWh 链上溯源 NMC 电池模组", en: "100 kWh Traceable NMC Cell Pack" },
    origin: "Mo i Rana, NO",
    co2Tonnes: 7.4,
    renewablePct: 100,
    audited: true,
  },
  {
    batchId: "SE-KNT-5530",
    stage: "materials",
    component: {
      zh: "Tailored Knit 100% 再生针织内饰",
      en: "Tailored Knit Zero-Offcut Cabin Trim",
    },
    origin: "Borås, SE",
    co2Tonnes: 0.9,
    renewablePct: 92,
    audited: true,
  },
  {
    batchId: "SE-GBG-4418",
    stage: "assembly",
    component: { zh: "总装涂装与铁路零碳物流", en: "Final Assembly & Electrified Rail Freight" },
    origin: "Gothenburg, SE",
    co2Tonnes: 2.3,
    renewablePct: 100,
    audited: true,
  },
  {
    batchId: "FI-STL-1190",
    stage: "materials",
    component: { zh: "高强硼钢安全笼框架", en: "High-Strength Boron Safety Cage" },
    origin: "Raahe, FI",
    co2Tonnes: 4.7,
    renewablePct: 78,
    audited: true,
  },
];

interface OtaRelease {
  version: string;
  date: string;
  channel: { zh: string; en: string };
  highlights: { zh: string[]; en: string[] };
}

const OTA_RELEASES: OtaRelease[] = [
  {
    version: "NS-OS 3.4.2",
    date: "2026-10-18",
    channel: { zh: "稳定推送 · 座舱 HMI", en: "Stable · Cockpit HMI" },
    highlights: {
      zh: [
        "优化夜间建筑石墨仪表低眩光伽马曲线，隧道驶入过渡耗时缩短至 240ms。",
        "直流快充热泵预加热新增导航沿途高功率桩智能预测，低温峰值稳定于 200 kW。",
        "瑞典金性能套件新增赛道圈速与横向 G 值极简发丝线浮层。",
      ],
      en: [
        "Refined low-glare architectural graphite night gamma curve for instant tunnel adaptation (240ms).",
        "Added predictive high-power DC charger pre-conditioning for steady 200 kW winter peaks.",
        "Introduced minimalist hairline lateral-G and lap readout overlay for Swedish Gold Performance Pack.",
      ],
    },
  },
  {
    version: "NS-OS 3.3.0",
    date: "2026-07-09",
    channel: { zh: "功能更新 · 能量管理", en: "Feature · Energy Management" },
    highlights: {
      zh: [
        "单踏板制动新增“低阻尼滑行”档位，兼顾高速巡航效率与城区零刹车脚感。",
        "车辆设置内直接嵌入本车 VIN 专属产品可持续碳足迹声明（LCA 账本）。",
      ],
      en: [
        "Added Low-Creep One-Pedal Drive tuning balancing highway coasting and urban control.",
        "Embedded VIN-specific Product Sustainability Declaration LCA ledger directly inside HMI settings.",
      ],
    },
  },
];

export default function PolestarSustainabilityDossier({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stageFilter, setStageFilter] = React.useState<"all" | CarbonRow["stage"]>("all");
  const [selectedBatch, setSelectedBatch] = React.useState<string>("NO-CELL-8812");
  const [expandedOta, setExpandedOta] = React.useState<string>("NS-OS 3.4.2");

  const filteredRows =
    stageFilter === "all"
      ? CARBON_LEDGER
      : CARBON_LEDGER.filter((row) => row.stage === stageFilter);

  const activeBatch =
    CARBON_LEDGER.find((row) => row.batchId === selectedBatch) ?? CARBON_LEDGER[0];

  const filteredTotal = filteredRows.reduce((acc, row) => acc + row.co2Tonnes, 0).toFixed(1);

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
        {/* Top Sustainability Dossier Header */}
        <header
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border px-4 py-3.5 sm:px-5"
        >
          <div className="flex items-center gap-3">
            <NordAxisMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                className="text-[10px] tracking-[0.14em] uppercase"
              >
                {isZh
                  ? "PRODUCT SUSTAINABILITY DECLARATION · ISO 14040"
                  : "PRODUCT SUSTAINABILITY DECLARATION · ISO 14040"}
              </div>
              <h1 className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[20px]">
                {isZh
                  ? "NS-04 全生命周期碳足迹档案与 OTA 固件日志"
                  : "NS-04 Lifecycle Carbon Ledger & HMI OTA Log"}
              </h1>
            </div>
          </div>

          <PlsBadge tone="success" mono>
            <PlsIcon icon={ShieldCheck} size="xs" />
            19.4 tCO2e AUDITED
          </PlsBadge>
        </header>

        {/* Summary Metric Bar */}
        <div
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="grid grid-cols-2 divide-x divide-y border sm:grid-cols-4 sm:divide-y-0"
        >
          <PlsSpecCell
            label={isZh ? "筛选阶段合计" : "FILTERED CO2E"}
            value={filteredTotal}
            unit="tCO2e"
            delta={isZh ? "全车 19.4 t 基线" : "19.4 t Total Baseline"}
          />
          <PlsSpecCell
            label={isZh ? "电池制造绿电率" : "CELL RENEWABLE"}
            value="100"
            unit="%"
            delta="Mo i Rana Hydro"
            deltaTone="success"
          />
          <PlsSpecCell
            label={isZh ? "可溯源关键矿产" : "TRACEABLE MINERALS"}
            value="6 / 6"
            delta="Co · Li · Ni · Mica"
            deltaTone="gold"
          />
          <PlsSpecCell
            label={isZh ? "当前 HMI 固件" : "ACTIVE HMI OS"}
            value="3.4.2"
            delta="OTA Verified"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Carbon Ledger Table + Batch Inspector */}
          <div className="space-y-5 lg:col-span-8">
            <PlsPanel
              eyebrow={isZh ? "供应链碳排放账本" : "CRADLE-TO-GATE CARBON LEDGER"}
              title={isZh ? "点击任意批次查看溯源凭证" : "Inspect Traceable Material Lots"}
              action={
                <PlsSegmented
                  ariaLabel={isZh ? "生命周期阶段筛选" : "Filter lifecycle stage"}
                  value={stageFilter}
                  onChange={setStageFilter}
                  options={[
                    { value: "all", label: isZh ? "全部" : "All" },
                    { value: "materials", label: isZh ? "材料" : "Materials" },
                    { value: "battery", label: isZh ? "电池" : "Battery" },
                    { value: "assembly", label: isZh ? "总装" : "Assembly" },
                  ]}
                />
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
                      <th className="px-4 py-2.5 font-medium">{isZh ? "批次号" : "BATCH"}</th>
                      <th className="px-4 py-2.5 font-medium">
                        {isZh ? "材料/环节" : "COMPONENT"}
                      </th>
                      <th className="px-4 py-2.5 font-medium">{isZh ? "产地" : "ORIGIN"}</th>
                      <th className="px-4 py-2.5 text-right font-medium">tCO2e</th>
                      <th className="px-4 py-2.5 text-right font-medium">
                        {isZh ? "绿电" : "RENEW"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--pls-divider)" }}>
                    {filteredRows.map((row) => {
                      const active = row.batchId === activeBatch.batchId;
                      return (
                        <tr
                          key={row.batchId}
                          onClick={() => setSelectedBatch(row.batchId)}
                          style={{
                            backgroundColor: active ? "var(--pls-gold-soft)" : "transparent",
                            borderColor: "var(--pls-divider)",
                          }}
                          className="cursor-pointer transition-colors"
                        >
                          <td
                            style={{
                              color: active ? "var(--pls-gold-ink)" : "var(--pls-ink)",
                              fontFamily: "var(--pls-font-mono)",
                            }}
                            className="px-4 py-3 text-[11.5px] font-semibold whitespace-nowrap"
                          >
                            {row.batchId}
                          </td>
                          <td className="px-4 py-3 font-medium whitespace-nowrap">
                            {isZh ? row.component.zh : row.component.en}
                          </td>
                          <td
                            style={{ color: "var(--pls-ink-muted)" }}
                            className="px-4 py-3 whitespace-nowrap"
                          >
                            {row.origin}
                          </td>
                          <td
                            style={{ fontFamily: "var(--pls-font-mono)" }}
                            className="pls-tabular px-4 py-3 text-right font-semibold whitespace-nowrap"
                          >
                            {row.co2Tonnes.toFixed(1)}
                          </td>
                          <td
                            style={{
                              color: "var(--pls-success-ink)",
                              fontFamily: "var(--pls-font-mono)",
                            }}
                            className="pls-tabular px-4 py-3 text-right font-semibold whitespace-nowrap"
                          >
                            {row.renewablePct}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </PlsPanel>

            {/* Selected Batch Provenance Certificate */}
            <PlsPanel
              eyebrow={isZh ? "已选批次溯源详情" : "SELECTED BATCH CERTIFICATE"}
              title={`${activeBatch.batchId} · ${isZh ? activeBatch.component.zh : activeBatch.component.en}`}
              goldAccent
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <PlsBadge tone="success" mono>
                    <PlsIcon icon={CheckCircle2} size="xs" />
                    {isZh ? "第三方 LCA 核证" : "3RD-PARTY LCA VERIFIED"}
                  </PlsBadge>
                  <PlsBadge tone="neutral" mono>
                    <PlsIcon icon={Layers} size="xs" />
                    {activeBatch.origin}
                  </PlsBadge>
                  <PlsBadge tone="gold" mono>
                    {activeBatch.co2Tonnes.toFixed(1)} tCO2e
                  </PlsBadge>
                </div>

                <p
                  style={{ color: "var(--pls-ink-secondary)" }}
                  className="text-[13px] leading-[1.6]"
                >
                  {isZh
                    ? `批次 ${activeBatch.batchId} 在 ${activeBatch.origin} 使用 ${activeBatch.renewablePct}% 可再生水电完成生产，所有原材料开采与精炼环节均与车辆 VIN 一一绑定，可于交付时导出完整 ISO 14040 核证报告。`
                    : `Lot ${activeBatch.batchId} was produced in ${activeBatch.origin} using ${activeBatch.renewablePct}% certified renewable electricity and is cryptographically bound to the vehicle VIN for ISO 14040 handover disclosure.`}
                </p>
              </div>
            </PlsPanel>
          </div>

          {/* Right: Cockpit HMI OTA Release Log */}
          <div className="space-y-5 lg:col-span-4">
            <PlsPanel
              eyebrow={isZh ? "座舱系统 OTA 更新档案" : "COCKPIT HMI OTA CHANGELOG"}
              title={isZh ? "持续进化的极简车机" : "NS-OS Over-the-Air Log"}
              bodyClassName="divide-y p-0"
            >
              {OTA_RELEASES.map((rel) => {
                const open = expandedOta === rel.version;
                return (
                  <div
                    key={rel.version}
                    style={{ borderColor: "var(--pls-divider)" }}
                    className="p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <PlsIcon icon={Cpu} size="xs" />
                          <span
                            style={{ fontFamily: "var(--pls-font-mono)" }}
                            className="text-[13px] font-semibold"
                          >
                            {rel.version}
                          </span>
                        </div>
                        <div
                          style={{
                            color: "var(--pls-ink-muted)",
                            fontFamily: "var(--pls-font-mono)",
                          }}
                          className="mt-0.5 text-[11px]"
                        >
                          {rel.date} · {isZh ? rel.channel.zh : rel.channel.en}
                        </div>
                      </div>
                      <PlsButton
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedOta(open ? "" : rel.version)}
                      >
                        {open ? (isZh ? "收起" : "Hide") : isZh ? "展开" : "Read"}
                      </PlsButton>
                    </div>

                    {open && (
                      <ul className="pls-panel-in mt-3 space-y-2">
                        {(isZh ? rel.highlights.zh : rel.highlights.en).map((bullet) => (
                          <li
                            key={bullet}
                            style={{ color: "var(--pls-ink-secondary)" }}
                            className="flex items-start gap-2 text-[12.5px] leading-[1.55]"
                          >
                            <span
                              style={{ backgroundColor: "var(--pls-gold-brand)" }}
                              className="mt-2 h-1.5 w-1.5 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </PlsPanel>

            <PlsAlert
              tone="info"
              title={isZh ? "透明审计数据公开下载" : "Open Methodology Disclosure"}
            >
              <span className="flex items-center gap-1.5">
                <PlsIcon icon={FileCheck2} size="xs" />
                <span>
                  {isZh
                    ? "与行业通行的黑箱环保宣传不同，我们公开每一阶段精确计算边界。"
                    : "Full cradle-to-gate calculation boundaries are published for independent scrutiny."}
                </span>
              </span>
            </PlsAlert>

            <div
              className="flex items-center gap-2 text-[11.5px]"
              style={{ color: "var(--pls-ink-muted)" }}
            >
              <PlsIcon icon={Leaf} size="xs" />
              <span>
                {isZh
                  ? "目标：2030 气候中性零碳生产架构。"
                  : "Target: Climate-neutral production by 2030."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
