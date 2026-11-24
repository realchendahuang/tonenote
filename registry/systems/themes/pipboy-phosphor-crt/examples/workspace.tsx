import { Package, RotateCcw, Search, ShieldAlert } from "lucide-react";
import * as React from "react";
import {
  PpbBadge,
  PpbButton,
  PpbCrtFrame,
  PpbIcon,
  PpbInput,
  PpbRotaryTabs,
  PpbSegmentedBar,
  PpbTubeSwitcher,
  ppbTubeClass,
  type PpbBadgeTone,
  type PpbLocale,
  type PpbTubeId,
} from "../primitives";

type SupplyCategory = "all" | "medical" | "sensor" | "power";

interface SupplyRecord {
  id: string;
  sku: string;
  name: { zh: string; en: string };
  category: Exclude<SupplyCategory, "all">;
  qty: number;
  weightKg: number;
  radShield: number;
  condition: number;
  tone: PpbBadgeTone;
  status: { zh: string; en: string };
  spec: { zh: string; en: string };
}

const SUPPLIES: SupplyRecord[] = [
  {
    id: "sup-1",
    sku: "MED-104",
    name: { zh: "便携式净辐螯合剂", en: "Chelation Rad-Purge Ampoule" },
    category: "medical",
    qty: 6,
    weightKg: 0.4,
    radShield: 85,
    condition: 98,
    tone: "tube",
    status: { zh: "封存完好", en: "SEALED" },
    spec: {
      zh: "静注后 120 秒内清除体内 35% 累积电离辐射剂量，适配 VFM-04 自动注射口。",
      en: "Purges 35% accumulated ionizing rad burden within 120s via VFM-04 wrist port.",
    },
  },
  {
    id: "sup-2",
    sku: "MED-209",
    name: { zh: "野战外伤凝血喷剂", en: "Trauma Hemostatic Injector" },
    category: "medical",
    qty: 4,
    weightKg: 0.6,
    radShield: 20,
    condition: 92,
    tone: "phosphor",
    status: { zh: "常备就绪", en: "READY" },
    spec: {
      zh: "针对四肢裂伤与骨折即时止血稳压，单支恢复 40 点肢体完整度。",
      en: "Rapid field coagulant and analgesic restoring +40% limb integrity per cartridge.",
    },
  },
  {
    id: "sup-3",
    sku: "SNS-312",
    name: { zh: "盖革-米勒备件探管", en: "GM-Tube Dosimeter Probe" },
    category: "sensor",
    qty: 2,
    weightKg: 1.8,
    radShield: 65,
    condition: 76,
    tone: "rad",
    status: { zh: "需季度标定", en: "CALIBRATE" },
    spec: {
      zh: "高灵敏度卤素淬灭计数管，支持 0.05–12.00 mSv/h 宽量程瞬态脉冲捕捉。",
      en: "Halogen-quenched probe capturing 0.05–12.00 mSv/h transient gamma pulses.",
    },
  },
  {
    id: "sup-4",
    sku: "PWR-401",
    name: { zh: "微型核素续航电池", en: "Micro-Isotope Power Cell" },
    category: "power",
    qty: 5,
    weightKg: 2.2,
    radShield: 90,
    condition: 88,
    tone: "amber",
    status: { zh: "高能输出", en: "CHARGED" },
    spec: {
      zh: "铅铋屏蔽微型同位素供电单元，可为腕机 CRT 提供连续 72 小时高亮度续航。",
      en: "Lead-bismuth shielded power cell driving continuous 72h CRT illumination.",
    },
  },
  {
    id: "sup-5",
    sku: "SNS-518",
    name: { zh: "活性炭防尘呼吸滤罐", en: "Particulate Rad-Filter Canister" },
    category: "sensor",
    qty: 3,
    weightKg: 1.1,
    radShield: 94,
    condition: 48,
    tone: "danger",
    status: { zh: "滤芯将满", en: "REPLACE SOON" },
    spec: {
      zh: "HEPA + 浸渍活性炭复合滤芯，当前饱和度已过半，进入强沉降区前建议更换。",
      en: "HEPA + impregnated charcoal canister nearing 52% saturation; swap before fallout entry.",
    },
  },
];

export default function PipboyPhosphorCrtWorkspace({ locale = "zh" }: { locale?: PpbLocale }) {
  const isZh = locale === "zh";
  const [tube, setTube] = React.useState<PpbTubeId>("p31");
  const [category, setCategory] = React.useState<SupplyCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sup-1");

  const filtered = SUPPLIES.filter((item) => {
    const matchCat = category === "all" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      q.length === 0 ||
      item.sku.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const activeItem = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? SUPPLIES[0];

  const totalWeight = SUPPLIES.reduce((sum, s) => sum + s.qty * s.weightKg, 0);

  const handleReset = () => {
    setCategory("all");
    setQuery("");
    setSelectedId("sup-1");
  };

  return (
    <div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <PpbCrtFrame active>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ppb-tube-text)] uppercase">
                VFM-04 // FIELD INVENTORY & SUPPLY LEDGER
              </div>
              <h1 className="ppb-display mt-1 text-[22px] font-bold text-[var(--ppb-ink)] sm:text-[26px]">
                {isZh ? "野外物资与抗辐装备台账" : "Field Inventory & Supply Ledger"}
              </h1>
            </div>
            <PpbTubeSwitcher tube={tube} onChange={setTube} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--ppb-border-faint)] pt-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-7">
              <PpbSegmentedBar
                label={isZh ? "背囊负重配额 CARRY WEIGHT" : "CARRY WEIGHT LOAD"}
                value={totalWeight}
                max={40}
                segments={16}
                unit="KG"
                tone={totalWeight > 32 ? "rad" : "tube"}
              />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-2 md:col-span-5 md:justify-end">
              <PpbBadge tone="tube">
                {isZh ? `在库 ${SUPPLIES.length} 类物资` : `${SUPPLIES.length} STOCK CLASSES`}
              </PpbBadge>
              <PpbBadge tone="rad">{totalWeight.toFixed(1)} / 40.0 KG</PpbBadge>
            </div>
          </div>
        </PpbCrtFrame>

        {/* Filter Controls */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <PpbRotaryTabs
            value={category}
            onChange={setCategory}
            items={[
              { id: "all", code: "ALL", label: isZh ? "全部" : "" },
              { id: "medical", code: "MED", label: isZh ? "医疗" : "" },
              { id: "sensor", code: "SNS", label: isZh ? "传感" : "" },
              { id: "power", code: "PWR", label: isZh ? "能源" : "" },
            ]}
          />
          <div className="flex min-w-0 flex-1 items-end gap-2 md:max-w-[360px]">
            <div className="min-w-0 flex-1">
              <PpbInput
                id="ppb-inv-search"
                label={isZh ? "检索编号或品名" : "FILTER SKU OR ITEM"}
                placeholder={isZh ? "例如 MED-104 / 滤罐" : "e.g. MED-104 / probe"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <PpbButton variant="outline" onClick={handleReset} className="shrink-0">
              <PpbIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位" : "RESET"}</span>
            </PpbButton>
          </div>
        </div>

        {/* Main Split: Overflow-Safe Table + Item Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <PpbCrtFrame>
              {filtered.length === 0 ? (
                <div className="ppb-chamber flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <PpbIcon icon={Search} size="lg" className="text-[var(--ppb-ink-muted)]" />
                  <div className="ppb-display text-[16px] font-bold text-[var(--ppb-ink)]">
                    {isZh ? "未检出匹配物资条目" : "NO MATCHING FIELD SUPPLIES"}
                  </div>
                  <p className="max-w-[40ch] text-[13px] text-[var(--ppb-ink-muted)]">
                    {isZh
                      ? "当前筛选条件或关键词无对应库存记录，点击复位恢复全部背囊清单。"
                      : "No inventory entries match the active category or search term. Reset filters to restore the full manifest."}
                  </p>
                  <PpbButton variant="primary" onClick={handleReset}>
                    {isZh ? "复位筛选条件" : "RESET FILTERS"}
                  </PpbButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--ppb-border)]">
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          SKU
                        </th>
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          {isZh ? "装备名称" : "ITEM"}
                        </th>
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          {isZh ? "数量" : "QTY"}
                        </th>
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          {isZh ? "单重" : "WT"}
                        </th>
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          {isZh ? "完好度" : "CND"}
                        </th>
                        <th className="ppb-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                          {isZh ? "状态" : "STATUS"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const selected = item.id === activeItem.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`ppb-transition cursor-pointer border-b border-[var(--ppb-border-faint)] ${
                              selected
                                ? "bg-[var(--ppb-bg-active)]"
                                : "hover:bg-[var(--ppb-bg-surface)]"
                            }`}
                          >
                            <td className="ppb-mono px-3 py-2.5 text-[12px] font-bold text-[var(--ppb-tube-text)]">
                              {item.sku}
                            </td>
                            <td className="px-3 py-2.5 text-[13px] font-semibold text-[var(--ppb-ink)]">
                              {item.name[isZh ? "zh" : "en"]}
                            </td>
                            <td className="ppb-mono px-3 py-2.5 text-[12.5px] text-[var(--ppb-ink-sub)]">
                              x{item.qty}
                            </td>
                            <td className="ppb-mono px-3 py-2.5 text-[12.5px] text-[var(--ppb-ink-sub)]">
                              {item.weightKg.toFixed(1)} KG
                            </td>
                            <td className="ppb-mono px-3 py-2.5 text-[12.5px] font-semibold text-[var(--ppb-ink)]">
                              {item.condition}%
                            </td>
                            <td className="px-3 py-2.5">
                              <PpbBadge tone={item.tone}>
                                {item.status[isZh ? "zh" : "en"]}
                              </PpbBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </PpbCrtFrame>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <PpbCrtFrame active>
              <div className="flex items-center justify-between gap-2">
                <span className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-tube-text)] uppercase">
                  {activeItem.sku}
                </span>
                <PpbBadge tone={activeItem.tone}>{activeItem.status[isZh ? "zh" : "en"]}</PpbBadge>
              </div>
              <h2 className="ppb-display mt-2 text-[18px] font-bold text-[var(--ppb-ink)]">
                {activeItem.name[isZh ? "zh" : "en"]}
              </h2>
              <p className="mt-2 text-[13px] leading-[1.6] text-[var(--ppb-ink-sub)]">
                {activeItem.spec[isZh ? "zh" : "en"]}
              </p>

              <div className="mt-4 space-y-3 border-t border-[var(--ppb-border-faint)] pt-4">
                <PpbSegmentedBar
                  label={isZh ? "结构完好度 CND" : "CONDITION CND"}
                  value={activeItem.condition}
                  max={100}
                  segments={10}
                  tone={activeItem.condition < 55 ? "danger" : "tube"}
                />
                <PpbSegmentedBar
                  label={isZh ? "抗辐屏蔽指数" : "RAD SHIELD INDEX"}
                  value={activeItem.radShield}
                  max={100}
                  segments={10}
                  tone="rad"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="ppb-deck p-2.5">
                  <div className="ppb-mono text-[10px] text-[var(--ppb-ink-muted)] uppercase">
                    {isZh ? "库存合计" : "TOTAL MASS"}
                  </div>
                  <div className="ppb-mono mt-0.5 text-[14px] font-bold text-[var(--ppb-ink)]">
                    {(activeItem.qty * activeItem.weightKg).toFixed(1)} KG
                  </div>
                </div>
                <div className="ppb-deck p-2.5">
                  <div className="ppb-mono text-[10px] text-[var(--ppb-ink-muted)] uppercase">
                    {isZh ? "类别" : "CLASS"}
                  </div>
                  <div className="ppb-mono mt-0.5 flex items-center gap-1 text-[13px] font-bold text-[var(--ppb-tube-text)] uppercase">
                    <PpbIcon icon={activeItem.condition < 55 ? ShieldAlert : Package} size="xs" />
                    <span>{activeItem.category}</span>
                  </div>
                </div>
              </div>
            </PpbCrtFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
