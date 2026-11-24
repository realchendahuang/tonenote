import { BookOpen, Leaf, Shield } from "lucide-react";
import * as React from "react";
import { HavenCompassMark, VlvBadge, VlvIcon, VlvPanel } from "../primitives";

interface SafetyMilestone {
  year: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  impact: { zh: string; en: string };
}

const MILESTONES: SafetyMilestone[] = [
  {
    year: "1959",
    title: { zh: "三点式安全带开放共享理念", en: "Open Three-Point Safety Ethos" },
    summary: {
      zh: "将乘员保护置于商业壁垒之上，确立“安全应当属于每一位道路参与者”的北欧工程信条。",
      en: "Placed human protection above proprietary walls, grounding Nordic mobility in universal safety.",
    },
    impact: { zh: "行业基准 · 惠及百万家庭", en: "Universal standard · Millions protected" },
  },
  {
    year: "1991",
    title: { zh: "侧面碰撞保护结构 (SIPS)", en: "Side Impact Protection Architecture" },
    summary: {
      zh: "通过高强钢车身横梁将侧面撞击能量均匀分散至整个车体框架，为座舱筑起隐形庇护。",
      en: "Channels side-collision energy through reinforced structural beams away from the cabin sanctuary.",
    },
    impact: { zh: "被动结构安全里程碑", en: "Passive structural milestone" },
  },
  {
    year: "2026",
    title: { zh: "SafeSpace 激光雷达与专注理解", en: "SafeSpace LiDAR & Driver Understanding" },
    summary: {
      zh: "融合 250 m 车顶激光雷达与非侵入式座舱视线感知，在危险成型之前以从容平和的方式介入。",
      en: "Combines 250 m roof LiDAR with calm interior gaze sensing to assist gently before hazards unfold.",
    },
    impact: { zh: "迈向零严重碰撞愿景", en: "Advancing the zero-collision vision" },
  },
];

interface MaterialAuditRow {
  code: string;
  material: { zh: string; en: string };
  recycledShare: string;
  origin: { zh: string; en: string };
  grade: "safe" | "birch" | "primary";
}

const MATERIAL_LEDGER: MaterialAuditRow[] = [
  {
    code: "MAT-BIRCH-01",
    material: { zh: "FSC 认证北欧白桦木饰板", en: "FSC Certified Nordic Birch Trim" },
    recycledShare: "100% Bio",
    origin: { zh: "瑞典中部可持续林场", en: "Central Sweden Managed Forests" },
    grade: "birch",
  },
  {
    code: "MAT-WOOL-04",
    material: { zh: "责任认证再生混纺羊毛织物", en: "Responsibly Sourced Wool Blend" },
    recycledShare: "70% rPET",
    origin: { zh: "北欧可追溯纺织工坊", en: "Traceable Nordic Textile Mills" },
    grade: "safe",
  },
  {
    code: "MAT-FLAX-09",
    material: { zh: "亚麻纤维复合车门饰板", en: "Natural Flax Composite Panels" },
    recycledShare: "42% Bio",
    origin: { zh: "北欧低水耗农业合作社", en: "Low-Water Northern Flax Co-ops" },
    grade: "primary",
  },
  {
    code: "MAT-ALU-12",
    material: { zh: "水电冶炼再生低碳车身铝", en: "Hydro-Smelted Recycled Aluminum" },
    recycledShare: "38% Recycled",
    origin: { zh: "挪威可再生水电冶炼厂", en: "Norwegian Hydro Smelters" },
    grade: "safe",
  },
];

export default function VolvoNordicContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeYear, setActiveYear] = React.useState<string>("2026");
  const [materialFilter, setMaterialFilter] = React.useState<"all" | "bio" | "recycled">("all");

  const selectedMilestone =
    MILESTONES.find((item) => item.year === activeYear) ?? MILESTONES[MILESTONES.length - 1];

  const filteredMaterials = MATERIAL_LEDGER.filter((row) => {
    if (materialFilter === "all") return true;
    if (materialFilter === "bio") return row.recycledShare.includes("Bio");
    return row.recycledShare.includes("Recycled") || row.recycledShare.includes("rPET");
  });

  return (
    <div
      style={{
        backgroundColor: "var(--vlv-bg)",
        color: "var(--vlv-ink)",
        fontFamily: "var(--vlv-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Editorial Masthead */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <HavenCompassMark className="h-8 w-8" />
              <span
                style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                className="text-[11px] font-medium tracking-[0.14em] uppercase"
              >
                {isZh ? "安全传承与循环材料档案" : "SAFETY HERITAGE & MATERIALS DOSSIER"}
              </span>
            </div>
            <VlvBadge tone="birch">
              <VlvIcon icon={BookOpen} size="xs" />
              {isZh ? "北欧社论专刊" : "Nordic Editorial Journal"}
            </VlvBadge>
          </div>

          <h1
            style={{ fontFamily: "var(--vlv-font-serif)" }}
            className="max-w-[26ch] text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-[38px]"
          >
            {isZh
              ? "保护车内之人，亦守护地球气候的明天。"
              : "Protecting the people inside, and the climate we all share."}
          </h1>
          <p
            style={{ color: "var(--vlv-ink-secondary)" }}
            className="max-w-[64ch] text-[14.5px] leading-[1.72]"
          >
            {isZh
              ? "在斯堪的纳维亚设计哲学里，安全从来不只是撞击测试分值，也涵盖无害的天然材质、透明的循环供应链，以及不制造焦虑的座舱视觉秩序。"
              : "In Scandinavian mobility, safety extends beyond crash engineering to non-toxic natural interiors, transparent circular sourcing, and visual clarity that lowers cognitive fatigue."}
          </p>
        </header>

        {/* Interactive Heritage Chronicle */}
        <VlvPanel
          surface="birch"
          eyebrow={isZh ? "北欧安全编年史" : "SCANDINAVIAN SAFETY CHRONICLE"}
          title={isZh ? selectedMilestone.title.zh : selectedMilestone.title.en}
          serifTitle
          action={
            <VlvBadge tone="primary" mono>
              {selectedMilestone.year}
            </VlvBadge>
          }
        >
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {MILESTONES.map((item) => {
                const active = item.year === selectedMilestone.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveYear(item.year)}
                    style={{
                      borderRadius: "var(--vlv-radius-md)",
                      backgroundColor: active ? "var(--vlv-primary)" : "var(--vlv-surface)",
                      color: active ? "var(--vlv-ink-on-primary)" : "var(--vlv-ink-secondary)",
                      borderColor: active ? "transparent" : "var(--vlv-birch-border)",
                      fontFamily: "var(--vlv-font-mono)",
                    }}
                    className="vlv-glide vlv-focus vlv-tabular cursor-pointer border px-4 py-2 text-[12.5px] font-medium"
                  >
                    {item.year}
                  </button>
                );
              })}
            </div>

            <div className="vlv-calm-reveal space-y-3">
              <p
                style={{ color: "var(--vlv-ink-secondary)" }}
                className="max-w-[64ch] text-[14px] leading-[1.7]"
              >
                {isZh ? selectedMilestone.summary.zh : selectedMilestone.summary.en}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <VlvBadge tone="safe" dot>
                  <VlvIcon icon={Shield} size="xs" />
                  {isZh ? selectedMilestone.impact.zh : selectedMilestone.impact.en}
                </VlvBadge>
              </div>
            </div>
          </div>
        </VlvPanel>

        {/* Lifecycle Carbon & Circular Material Breakdown SVG */}
        <VlvPanel
          eyebrow={
            isZh ? "全生命周期碳足迹 · 200,000 KM" : "LIFECYCLE CARBON FOOTPRINT · 200,000 KM"
          }
          title={
            isZh
              ? "SH-90 Sanctuary 绿电充电 vs 传统燃油基准 (tCO2e)"
              : "SH-90 Sanctuary Wind-Charged vs ICE Baseline (tCO2e)"
          }
          serifTitle
          action={
            <VlvBadge tone="safe" mono>
              -58% CO2e
            </VlvBadge>
          }
        >
          <div className="space-y-3">
            <svg
              viewBox="0 0 460 116"
              className="h-32 w-full"
              role="img"
              aria-label={
                isZh ? "全生命周期碳排放对比条形图" : "Lifecycle carbon comparison bar chart"
              }
            >
              {[
                {
                  label: isZh ? "风电充电 SH-90" : "SH-90 (Wind)",
                  val: 24.5,
                  max: 58,
                  fill: "var(--vlv-safe)",
                },
                {
                  label: isZh ? "欧盟电网 SH-90" : "SH-90 (EU Grid)",
                  val: 33.2,
                  max: 58,
                  fill: "var(--vlv-primary)",
                },
                {
                  label: isZh ? "传统燃油同级车" : "ICE Equivalent",
                  val: 58.0,
                  max: 58,
                  fill: "var(--vlv-birch-ink)",
                },
              ].map((bar, idx) => {
                const y = 12 + idx * 34;
                const w = Math.round((270 * bar.val) / bar.max);
                return (
                  <g key={bar.label}>
                    <text x="0" y={y + 13} fill="var(--vlv-ink)" fontSize="11" fontWeight="500">
                      {bar.label}
                    </text>
                    <rect
                      x="118"
                      y={y + 2}
                      width="270"
                      height="16"
                      rx="4"
                      fill="var(--vlv-surface-elevated)"
                      stroke="var(--vlv-border)"
                    />
                    <rect x="118" y={y + 2} width={w} height="16" rx="4" fill={bar.fill} />
                    <text
                      x="456"
                      y={y + 14}
                      textAnchor="end"
                      fill="var(--vlv-ink-secondary)"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="var(--vlv-font-mono)"
                    >
                      {bar.val.toFixed(1)} t
                    </text>
                  </g>
                );
              })}
            </svg>
            <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12px]">
              {isZh
                ? "涵盖原料开采、电池制造、20 万公里行驶补能与退役回收全周期审计。"
                : "Audited across raw materials, battery production, 200,000 km charging, and end-of-life recovery."}
            </p>
          </div>
        </VlvPanel>

        {/* Sustainable Material Traceability Ledger */}
        <VlvPanel
          eyebrow={isZh ? "座舱循环材料溯源" : "CIRCULAR CABIN MATERIAL LEDGER"}
          title={
            isZh
              ? "天然白桦、再生羊毛与亚麻复合材料清单"
              : "Natural Birch, Wool Blend & Flax Provenance"
          }
          action={
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部", en: "All" },
                  { id: "bio", zh: "生物基", en: "Bio-Based" },
                  { id: "recycled", zh: "循环再生", en: "Recycled" },
                ] as const
              ).map((tab) => {
                const active = materialFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMaterialFilter(tab.id)}
                    style={{
                      backgroundColor: active
                        ? "var(--vlv-primary)"
                        : "var(--vlv-surface-elevated)",
                      color: active ? "var(--vlv-ink-on-primary)" : "var(--vlv-ink-secondary)",
                      borderRadius: "var(--vlv-radius-sm)",
                    }}
                    className="vlv-glide vlv-focus cursor-pointer px-2.5 py-1 text-[11px] font-medium"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
              <VlvBadge tone="safe" dot>
                <VlvIcon icon={Leaf} size="xs" />
                {isZh ? "100% 零真皮" : "100% Leather-Free"}
              </VlvBadge>
            </div>
          }
        >
          <div
            style={{ borderColor: "var(--vlv-border)", borderRadius: "var(--vlv-radius-md)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-[12.5px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--vlv-surface-elevated)",
                    borderColor: "var(--vlv-border)",
                    color: "var(--vlv-ink-muted)",
                  }}
                  className="border-b font-mono text-[10.5px] uppercase"
                >
                  <th className="px-4 py-3 font-medium">{isZh ? "批次码" : "Batch"}</th>
                  <th className="px-4 py-3 font-medium">{isZh ? "材料名称" : "Material"}</th>
                  <th className="px-4 py-3 font-medium">{isZh ? "循环占比" : "Circular Share"}</th>
                  <th className="px-4 py-3 font-medium">{isZh ? "产地溯源" : "Origin"}</th>
                </tr>
              </thead>
              <tbody>
                {filteredMaterials.map((row) => (
                  <tr
                    key={row.code}
                    style={{ borderColor: "var(--vlv-divider)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                      className="px-4 py-3 whitespace-nowrap"
                    >
                      {row.code}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {isZh ? row.material.zh : row.material.en}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <VlvBadge tone={row.grade} mono>
                        {row.recycledShare}
                      </VlvBadge>
                    </td>
                    <td style={{ color: "var(--vlv-ink-secondary)" }} className="px-4 py-3">
                      {isZh ? row.origin.zh : row.origin.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </VlvPanel>
      </div>
    </div>
  );
}
