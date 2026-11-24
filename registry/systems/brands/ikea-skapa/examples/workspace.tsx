import { Box, Check, Filter, Package, Plus, RotateCcw, Ruler, Search, Weight } from "lucide-react";
import * as React from "react";
import {
  IkaAlert,
  IkaBadge,
  IkaButton,
  IkaIcon,
  IkaInput,
  IkaPriceTag,
  IkaRoomTabs,
  NordkubMark,
  type IkaBadgeTone,
} from "../primitives";

type PlannerRoom = "all" | "living" | "bedroom" | "kitchen" | "workspace";
type WidthLimit = "all" | "120" | "180";
type StockState = "all" | "in-stock" | "low" | "click-collect";

interface PlannerItem {
  id: string;
  series: string;
  sku: string;
  room: Exclude<PlannerRoom, "all">;
  name: { zh: string; en: string };
  widthCm: number;
  dimensions: string;
  aisle: string;
  boxes: number;
  weightKg: number;
  priceUsd: number;
  priceCny: number;
  stock: Exclude<StockState, "all">;
}

const PLANNER_ITEMS: PlannerItem[] = [
  {
    id: "pl-1",
    series: "SOLVIK",
    sku: "404.812.09",
    room: "living",
    name: { zh: "桦木四层模块书架", en: "4-Tier Birch Shelving Unit" },
    widthCm: 120,
    dimensions: "120×38×148 cm",
    aisle: "Aisle 14 · Bin 08",
    boxes: 2,
    weightKg: 24.6,
    priceUsd: 149,
    priceCny: 1099,
    stock: "in-stock",
  },
  {
    id: "pl-2",
    series: "FJORDEN",
    sku: "802.941.15",
    room: "living",
    name: { zh: "三人位可拆洗模块沙发", en: "3-Seat Modular Linen Sofa" },
    widthCm: 218,
    dimensions: "218×92×83 cm",
    aisle: "Aisle 06 · Bin 02",
    boxes: 3,
    weightKg: 58.4,
    priceUsd: 549,
    priceCny: 3899,
    stock: "click-collect",
  },
  {
    id: "pl-3",
    series: "KVARN",
    sku: "503.224.61",
    room: "kitchen",
    name: { zh: "橡木贴面伸缩餐桌", en: "Extendable Oak Dining Table" },
    widthCm: 140,
    dimensions: "140×84×75 cm",
    aisle: "Aisle 11 · Bin 19",
    boxes: 2,
    weightKg: 36.2,
    priceUsd: 279,
    priceCny: 1999,
    stock: "in-stock",
  },
  {
    id: "pl-4",
    series: "BRISEN",
    sku: "205.118.44",
    room: "workspace",
    name: { zh: "再生毛毡升降办公转椅", en: "Recycled-Felt Swivel Chair" },
    widthCm: 62,
    dimensions: "62×62×86 cm",
    aisle: "Aisle 09 · Bin 12",
    boxes: 1,
    weightKg: 11.8,
    priceUsd: 89,
    priceCny: 649,
    stock: "in-stock",
  },
  {
    id: "pl-5",
    series: "LUNDA",
    sku: "701.663.28",
    room: "bedroom",
    name: { zh: "松木排骨架双人床架", en: "Slatted Pine Bed Frame" },
    widthCm: 160,
    dimensions: "160×200×34 cm",
    aisle: "Aisle 03 · Bin 05",
    boxes: 2,
    weightKg: 31.0,
    priceUsd: 199,
    priceCny: 1499,
    stock: "low",
  },
  {
    id: "pl-6",
    series: "TORP",
    sku: "109.442.80",
    room: "workspace",
    name: { zh: "钢制墙面洞洞板套件", en: "Steel Wall Pegboard Kit" },
    widthCm: 76,
    dimensions: "76×56×4 cm",
    aisle: "Aisle 18 · Bin 27",
    boxes: 1,
    weightKg: 3.4,
    priceUsd: 29,
    priceCny: 219,
    stock: "in-stock",
  },
];

const STOCK_META: Record<
  Exclude<StockState, "all">,
  { tone: IkaBadgeTone; zh: string; en: string; dot?: boolean }
> = {
  "in-stock": { tone: "stock", zh: "自提现货", en: "In Stock", dot: true },
  low: { tone: "yellow", zh: "仅剩 3 件", en: "Low Stock" },
  "click-collect": { tone: "cobalt", zh: "次日自提", en: "Click & Collect" },
};

export default function IkeaSkapaWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [room, setRoom] = React.useState<PlannerRoom>("all");
  const [widthLimit, setWidthLimit] = React.useState<WidthLimit>("all");
  const [stockFilter, setStockFilter] = React.useState<StockState>("all");
  const [query, setQuery] = React.useState("");
  const [pickedIds, setPickedIds] = React.useState<string[]>(["pl-1", "pl-4", "pl-6"]);

  const filtered = PLANNER_ITEMS.filter((item) => {
    if (room !== "all" && item.room !== room) return false;
    if (widthLimit === "120" && item.widthCm > 120) return false;
    if (widthLimit === "180" && item.widthCm > 180) return false;
    if (stockFilter !== "all" && item.stock !== stockFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.series} ${item.sku} ${item.name.zh} ${item.name.en} ${item.aisle}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const pickedItems = PLANNER_ITEMS.filter((i) => pickedIds.includes(i.id));
  const totalBoxes = pickedItems.reduce((sum, i) => sum + i.boxes, 0);
  const totalWeight = pickedItems.reduce((sum, i) => sum + i.weightKg, 0);
  const totalAmount = pickedItems.reduce((sum, i) => sum + (isZh ? i.priceCny : i.priceUsd), 0);

  const togglePick = (id: string) => {
    setPickedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setRoom("all");
    setWidthLimit("all");
    setStockFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ika-bg)",
        color: "var(--ika-ink)",
        fontFamily: "var(--ika-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header + Live Pick-List Summary */}
        <header
          style={{ borderBottomColor: "var(--ika-border)" }}
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <NordkubMark compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ika-primary-ink)" }}
                className="text-[11px] font-extrabold tracking-[0.08em] uppercase"
              >
                {isZh ? "房间尺寸规划与仓库自提拣货台" : "ROOM PLANNER & SELF-SERVE PICK-LIST"}
              </div>
              <h1 className="text-[21px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[26px]">
                {isZh
                  ? "模块化尺寸筛选与平板包装载重核算"
                  : "Dimensional Filter Grid & Flat-Pack Load Sheet"}
              </h1>
            </div>
          </div>

          <IkaPriceTag
            currency={isZh ? "¥" : "$"}
            integer={totalAmount.toLocaleString()}
            badge={isZh ? `已选 ${pickedItems.length} 件估算` : `${pickedItems.length} ITEMS TOTAL`}
            size="sm"
          />
        </header>

        {/* Flat-Pack Trunk Logistics Summary Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: Package,
              label: isZh ? "平板外箱总数" : "FLAT-PACK BOXES",
              value: `${totalBoxes} ${isZh ? "箱" : "boxes"}`,
              sub: isZh ? "适配标准五座掀背车" : "Fits standard hatchback",
            },
            {
              icon: Weight,
              label: isZh ? "预计总毛重" : "GROSS LOAD WEIGHT",
              value: `${totalWeight.toFixed(1)} kg`,
              sub: isZh ? "建议取用 1 台平板推车" : "1 flatbed warehouse trolley",
            },
            {
              icon: Box,
              label: isZh ? "自提货道覆盖" : "WAREHOUSE AISLES",
              value: `${pickedItems.length} ${isZh ? "个货位" : "bins"}`,
              sub: isZh ? "北区仓库一层自提区" : "North Harbor Self-Serve Floor",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: "var(--ika-surface)",
                borderColor: "var(--ika-border)",
                borderRadius: "var(--ika-radius-sm)",
              }}
              className="flex items-start gap-3 border p-3.5"
            >
              <span
                style={{
                  backgroundColor: "var(--ika-primary-soft)",
                  color: "var(--ika-primary-ink)",
                  borderRadius: "var(--ika-radius-pill)",
                }}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
              >
                <IkaIcon icon={stat.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div
                  style={{ color: "var(--ika-ink-muted)" }}
                  className="text-[10.5px] font-bold uppercase"
                >
                  {stat.label}
                </div>
                <div
                  style={{ fontFamily: "var(--ika-font-mono)" }}
                  className="ika-tabular text-[17px] font-extrabold"
                >
                  {stat.value}
                </div>
                <div style={{ color: "var(--ika-ink-muted)" }} className="text-[11.5px]">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Room Tabs + Dimensional & Stock Filters */}
        <div className="space-y-3">
          <IkaRoomTabs
            ariaLabel={isZh ? "按房间筛选模块" : "Filter modules by room"}
            value={room}
            onChange={setRoom}
            tabs={[
              { id: "all", label: isZh ? "全部房间" : "All Rooms", count: PLANNER_ITEMS.length },
              { id: "living", label: isZh ? "客厅" : "Living", count: 2 },
              { id: "bedroom", label: isZh ? "卧室" : "Bedroom", count: 1 },
              { id: "kitchen", label: isZh ? "餐厨" : "Kitchen", count: 1 },
              { id: "workspace", label: isZh ? "办公" : "Workspace", count: 2 },
            ]}
          />

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-4">
              <IkaInput
                id="ika-planner-search"
                type="search"
                label={isZh ? "按系列名、8 位货号或货道搜索" : "Search Series, SKU, or Aisle"}
                value={query}
                onChange={setQuery}
                placeholder={
                  isZh ? "例如 SOLVIK、404.812、Aisle 14" : "Try SOLVIK, 404.812, Aisle 14"
                }
                leftIcon={<IkaIcon icon={Search} size="sm" />}
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
              <span
                style={{ color: "var(--ika-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px] font-bold"
              >
                <IkaIcon icon={Ruler} size="xs" />
                {isZh ? "墙宽上限：" : "Max Width:"}
              </span>
              {(
                [
                  { id: "all", zh: "不限", en: "Any" },
                  { id: "120", zh: "≤ 120 cm", en: "≤ 120 cm" },
                  { id: "180", zh: "≤ 180 cm", en: "≤ 180 cm" },
                ] as const
              ).map((w) => (
                <IkaButton
                  key={w.id}
                  variant={widthLimit === w.id ? "ink" : "outline"}
                  size="sm"
                  onClick={() => setWidthLimit(w.id)}
                >
                  {isZh ? w.zh : w.en}
                </IkaButton>
              ))}
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4 lg:justify-end">
              <span
                style={{ color: "var(--ika-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px] font-bold"
              >
                <IkaIcon icon={Filter} size="xs" />
                {isZh ? "库存：" : "Stock:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "All" },
                  { id: "in-stock", zh: "现货", en: "In Stock" },
                  { id: "low", zh: "紧张", en: "Low" },
                  { id: "click-collect", zh: "自提", en: "Collect" },
                ] as const
              ).map((s) => (
                <IkaButton
                  key={s.id}
                  variant={stockFilter === s.id ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setStockFilter(s.id)}
                >
                  {isZh ? s.zh : s.en}
                </IkaButton>
              ))}
            </div>
          </div>
        </div>

        {/* Warehouse Self-Serve Aisle/Bin Pick-List Table (overflow-x-auto) */}
        {filtered.length > 0 ? (
          <div
            style={{
              borderColor: "var(--ika-border)",
              borderRadius: "var(--ika-radius-sm)",
            }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ika-surface-elevated)",
                    borderBottomColor: "var(--ika-border)",
                    color: "var(--ika-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.05em] uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "系列与货号" : "Series & Article"}</th>
                  <th className="px-3 py-2.5">{isZh ? "尺寸 (cm)" : "Dimensions"}</th>
                  <th className="px-3 py-2.5">{isZh ? "自提货道" : "Warehouse Bin"}</th>
                  <th className="px-3 py-2.5">{isZh ? "库存" : "Stock"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "价格" : "Price"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "拣货清单" : "Pick-List"}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const picked = pickedIds.includes(item.id);
                  const st = STOCK_META[item.stock];
                  return (
                    <tr
                      key={item.id}
                      style={{
                        backgroundColor: picked ? "var(--ika-surface)" : "var(--ika-bg)",
                        borderBottomColor: "var(--ika-border)",
                      }}
                      className="border-b last:border-b-0"
                    >
                      <td className="px-3 py-3">
                        <div className="font-extrabold tracking-[0.03em]">{item.series}</div>
                        <div style={{ color: "var(--ika-ink-secondary)" }} className="text-[12px]">
                          {isZh ? item.name.zh : item.name.en}
                        </div>
                        <div
                          style={{
                            color: "var(--ika-ink-muted)",
                            fontFamily: "var(--ika-font-mono)",
                          }}
                          className="ika-tabular mt-0.5 text-[11px]"
                        >
                          {item.sku} · {item.boxes} {isZh ? "箱" : "box"} ·{" "}
                          {item.weightKg.toFixed(1)} kg
                        </div>
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ika-font-mono)",
                          color: "var(--ika-ink-secondary)",
                        }}
                        className="ika-tabular px-3 py-3 text-[12px] font-semibold whitespace-nowrap"
                      >
                        {item.dimensions}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--ika-font-mono)",
                          color: "var(--ika-primary-ink)",
                        }}
                        className="ika-tabular px-3 py-3 text-[12px] font-bold whitespace-nowrap"
                      >
                        {item.aisle}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <IkaBadge tone={st.tone} dot={st.dot}>
                          {isZh ? st.zh : st.en}
                        </IkaBadge>
                      </td>
                      <td
                        style={{ fontFamily: "var(--ika-font-mono)" }}
                        className="ika-tabular px-3 py-3 text-right text-[13px] font-extrabold whitespace-nowrap"
                      >
                        {isZh ? `¥${item.priceCny.toLocaleString()}` : `$${item.priceUsd}`}
                      </td>
                      <td className="px-3 py-3 text-right whitespace-nowrap">
                        <IkaButton
                          variant={picked ? "ink" : "primary"}
                          size="sm"
                          leftIcon={<IkaIcon icon={picked ? Check : Plus} size="xs" />}
                          onClick={() => togglePick(item.id)}
                        >
                          {picked ? (isZh ? "已加入" : "Picked") : isZh ? "加入清单" : "Add"}
                        </IkaButton>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "var(--ika-surface)",
              borderColor: "var(--ika-border)",
              borderRadius: "var(--ika-radius-sm)",
            }}
            className="space-y-3 border p-6 text-center"
          >
            <div className="text-[18px] font-extrabold">
              {isZh
                ? "没有符合当前墙宽与库存条件的模块"
                : "No Modular Pieces Match Your Room Filters"}
            </div>
            <p style={{ color: "var(--ika-ink-muted)" }} className="text-[13px]">
              {isZh
                ? "请放宽最大宽度限制或重置房间筛选，查看全部自提仓货位清单。"
                : "Broaden your width constraint or clear search terms to view all self-serve warehouse modules."}
            </p>
            <IkaButton
              variant="primary"
              size="sm"
              leftIcon={<IkaIcon icon={RotateCcw} size="xs" />}
              onClick={resetFilters}
            >
              {isZh ? "重置房间筛选" : "Reset Room Filters"}
            </IkaButton>
          </div>
        )}

        <IkaAlert
          tone="yellow"
          title={isZh ? "自提区装车与防倾倒提示" : "Self-Serve Loading & Wall-Anchor Reminder"}
        >
          {isZh
            ? "当前拣货清单最长单箱 152 cm；请按货道编号顺序由重至轻装车，并将免费墙码包保留在第一箱外侧。"
            : "Longest flat-pack box in your list measures 152 cm; load heaviest boxes first along aisle sequence and keep wall brackets handy."}
        </IkaAlert>
      </div>
    </div>
  );
}
