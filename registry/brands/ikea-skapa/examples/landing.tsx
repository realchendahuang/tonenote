import { Check, Home, MapPin, Package, ShoppingBag, Truck } from "lucide-react";
import * as React from "react";
import {
  IkaAlert,
  IkaBadge,
  IkaButton,
  IkaIcon,
  IkaPriceTag,
  IkaRoomTabs,
  NordkubMark,
} from "../primitives";

type RoomCategory = "all" | "living" | "bedroom" | "kitchen" | "workspace";
type FinishKey = "birch" | "white" | "charcoal";

interface ShowroomProduct {
  id: string;
  series: string;
  room: Exclude<RoomCategory, "all">;
  name: { zh: string; en: string };
  dimensions: string;
  sku: string;
  aisle: string;
  boxes: number;
  weightKg: string;
  priceUsdInt: string;
  priceUsdDec: string;
  priceCnyInt: string;
  badge?: { zh: string; en: string };
  sketch: "shelf" | "sofa" | "table" | "chair" | "bed" | "pegboard";
}

const PRODUCTS: ShowroomProduct[] = [
  {
    id: "p1",
    series: "SOLVIK",
    room: "living",
    name: { zh: "桦木四层模块开放书架", en: "4-Tier Modular Birch Shelving Unit" },
    dimensions: "120×38×148 cm",
    sku: "404.812.09",
    aisle: "Aisle 14 · Bin 08",
    boxes: 2,
    weightKg: "24.6 kg",
    priceUsdInt: "149",
    priceUsdDec: "99",
    priceCnyInt: "1,099",
    badge: { zh: "更低价格", en: "NEW LOWER PRICE" },
    sketch: "shelf",
  },
  {
    id: "p2",
    series: "FJORDEN",
    room: "living",
    name: { zh: "三人位可拆洗亚麻模块沙发", en: "3-Seat Removable-Cover Linen Sofa" },
    dimensions: "218×92×83 cm",
    sku: "802.941.15",
    aisle: "Aisle 06 · Bin 02",
    boxes: 3,
    weightKg: "58.4 kg",
    priceUsdInt: "549",
    priceUsdDec: "00",
    priceCnyInt: "3,899",
    badge: { zh: "会员专享", en: "CLUB OFFER" },
    sketch: "sofa",
  },
  {
    id: "p3",
    series: "KVARN",
    room: "kitchen",
    name: { zh: "实木橡木贴面伸缩餐桌", en: "Extendable Oak-Veneer Dining Table" },
    dimensions: "140/200×84×75 cm",
    sku: "503.224.61",
    aisle: "Aisle 11 · Bin 19",
    boxes: 2,
    weightKg: "36.2 kg",
    priceUsdInt: "279",
    priceUsdDec: "99",
    priceCnyInt: "1,999",
    sketch: "table",
  },
  {
    id: "p4",
    series: "BRISEN",
    room: "workspace",
    name: { zh: "再生毛毡人体工学升降转椅", en: "Recycled-Felt Swivel Task Chair" },
    dimensions: "62×62×86 cm",
    sku: "205.118.44",
    aisle: "Aisle 09 · Bin 12",
    boxes: 1,
    weightKg: "11.8 kg",
    priceUsdInt: "89",
    priceUsdDec: "99",
    priceCnyInt: "649",
    badge: { zh: "更低价格", en: "NEW LOWER PRICE" },
    sketch: "chair",
  },
  {
    id: "p5",
    series: "LUNDA",
    room: "bedroom",
    name: { zh: "实木排骨架可叠放双人床架", en: "Slatted Pine Modular Bed Frame" },
    dimensions: "160×200×34 cm",
    sku: "701.663.28",
    aisle: "Aisle 03 · Bin 05",
    boxes: 2,
    weightKg: "31.0 kg",
    priceUsdInt: "199",
    priceUsdDec: "00",
    priceCnyInt: "1,499",
    sketch: "bed",
  },
  {
    id: "p6",
    series: "TORP",
    room: "workspace",
    name: { zh: "喷塑钢制洞洞板墙面收纳套件", en: "Powder-Coated Steel Wall Pegboard Kit" },
    dimensions: "76×56×4 cm",
    sku: "109.442.80",
    aisle: "Aisle 18 · Bin 27",
    boxes: 1,
    weightKg: "3.4 kg",
    priceUsdInt: "29",
    priceUsdDec: "99",
    priceCnyInt: "219",
    sketch: "pegboard",
  },
];

function FurnitureSketch({ kind }: { kind: ShowroomProduct["sketch"] }) {
  return (
    <svg viewBox="0 0 220 110" className="h-[96px] w-full" aria-hidden="true">
      {kind === "shelf" ? (
        <>
          <rect
            x="48"
            y="14"
            width="124"
            height="82"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <line
            x1="48"
            y1="36"
            x2="172"
            y2="36"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.8"
          />
          <line
            x1="48"
            y1="58"
            x2="172"
            y2="58"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.8"
          />
          <line
            x1="48"
            y1="80"
            x2="172"
            y2="80"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.8"
          />
          <line
            x1="110"
            y1="14"
            x2="110"
            y2="96"
            stroke="var(--ika-diagram-muted)"
            strokeWidth="1.4"
          />
        </>
      ) : kind === "sofa" ? (
        <>
          <rect
            x="28"
            y="34"
            width="164"
            height="42"
            rx="4"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <rect
            x="42"
            y="46"
            width="136"
            height="30"
            fill="var(--ika-bg)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.6"
          />
          <line
            x1="87"
            y1="46"
            x2="87"
            y2="76"
            stroke="var(--ika-diagram-muted)"
            strokeWidth="1.4"
          />
          <line
            x1="133"
            y1="46"
            x2="133"
            y2="76"
            stroke="var(--ika-diagram-muted)"
            strokeWidth="1.4"
          />
          <line
            x1="44"
            y1="76"
            x2="44"
            y2="92"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
          <line
            x1="176"
            y1="76"
            x2="176"
            y2="92"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
        </>
      ) : kind === "table" ? (
        <>
          <rect
            x="30"
            y="34"
            width="160"
            height="10"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <line
            x1="44"
            y1="44"
            x2="40"
            y2="92"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
          <line
            x1="176"
            y1="44"
            x2="180"
            y2="92"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
          <line
            x1="110"
            y1="26"
            x2="110"
            y2="52"
            stroke="var(--ika-primary)"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
        </>
      ) : kind === "chair" ? (
        <>
          <path
            d="M 80 24 Q 110 18 140 24 L 136 58 L 84 58 Z"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <line
            x1="110"
            y1="58"
            x2="110"
            y2="86"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
          <line
            x1="82"
            y1="88"
            x2="138"
            y2="88"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.2"
          />
          <circle cx="84" cy="92" r="3" fill="var(--ika-diagram-stroke)" />
          <circle cx="136" cy="92" r="3" fill="var(--ika-diagram-stroke)" />
        </>
      ) : kind === "bed" ? (
        <>
          <rect
            x="34"
            y="26"
            width="12"
            height="64"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <rect
            x="46"
            y="54"
            width="136"
            height="20"
            fill="var(--ika-bg)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          <rect
            x="52"
            y="42"
            width="36"
            height="12"
            rx="3"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="1.6"
          />
          <line
            x1="182"
            y1="54"
            x2="182"
            y2="90"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2.4"
          />
        </>
      ) : (
        <>
          <rect
            x="52"
            y="18"
            width="116"
            height="74"
            rx="3"
            fill="var(--ika-diagram-fill)"
            stroke="var(--ika-diagram-stroke)"
            strokeWidth="2"
          />
          {[72, 96, 120, 144].map((x) =>
            [36, 54, 72].map((y) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="4"
                height="8"
                rx="2"
                fill="var(--ika-diagram-muted)"
              />
            ))
          )}
        </>
      )}
    </svg>
  );
}

export default function IkeaSkapaLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [room, setRoom] = React.useState<RoomCategory>("all");
  const [finish, setFinish] = React.useState<FinishKey>("birch");
  const [bagIds, setBagIds] = React.useState<string[]>(["p1"]);

  const visible = room === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.room === room);

  const toggleBag = (id: string) => {
    setBagIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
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
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Democratic Utility Strip */}
        <header
          style={{ borderBottomColor: "var(--ika-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <NordkubMark />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ika-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-bold"
              >
                <IkaIcon icon={MapPin} size="xs" />
                <span>
                  {isZh
                    ? "马尔默北区自提商场 · 营业至 21:00"
                    : "North Harbor Warehouse · Open until 9 PM"}
                </span>
              </div>
              <h1 className="text-[20px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[24px]">
                {isZh ? "北欧民主设计平板家居展厅" : "Democratic Flat-Pack Home Showroom"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <IkaBadge tone="cobalt">{isZh ? "当日免费门店自提" : "FREE CLICK & COLLECT"}</IkaBadge>
            <IkaButton
              variant="primary"
              size="sm"
              leftIcon={<IkaIcon icon={ShoppingBag} size="sm" />}
            >
              {isZh ? `购物袋 (${bagIds.length})` : `Bag (${bagIds.length})`}
            </IkaButton>
          </div>
        </header>

        {/* Hero Banner: Stark Architectural Split with Yellow Lower-Price Callout */}
        <section
          style={{
            backgroundColor: "var(--ika-surface)",
            borderColor: "var(--ika-border)",
            borderRadius: "var(--ika-radius-sm)",
          }}
          className="grid grid-cols-1 gap-5 border p-5 lg:grid-cols-12 lg:items-center"
        >
          <div className="min-w-0 space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <IkaBadge tone="yellow">
                {isZh ? "2026 秋冬平板包装新品" : "2026 FLAT-PACK SERIES"}
              </IkaBadge>
              <span
                style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                className="ika-tabular text-[11.5px] font-semibold"
              >
                SOLVIK · 404.812.09 · 2 BOXES
              </span>
            </div>
            <h2 className="text-[24px] leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-[32px]">
              {isZh
                ? "更小包装体积，更低日常价格，20 分钟单人可装完的模块收纳"
                : "Flatter boxes, lower everyday prices, and 20-minute modular shelving"}
            </h2>
            <p
              style={{ color: "var(--ika-ink-secondary)" }}
              className="max-w-2xl text-[14px] leading-relaxed"
            >
              {isZh
                ? "每件 NORDKUB 家具在展厅页直接标明外箱尺寸、自提仓货道位置与五金零件清单，无需猜价，也无需专业木工工具。"
                : "Every NORDKUB piece lists exact cm dimensions, self-serve warehouse Aisle/Bin coordinates, and included hex-key hardware upfront."}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <IkaButton variant="primary" leftIcon={<IkaIcon icon={Home} size="sm" />}>
                {isZh ? "按房间浏览模块" : "Browse by Room"}
              </IkaButton>
              <IkaButton variant="outline" leftIcon={<IkaIcon icon={Truck} size="sm" />}>
                {isZh ? "查询配送与自提" : "Check Delivery"}
              </IkaButton>
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-start justify-between gap-3 lg:col-span-4 lg:items-end">
            <IkaPriceTag
              currency={isZh ? "¥" : "$"}
              integer={isZh ? "1,099" : "149"}
              decimals={isZh ? undefined : "99"}
              badge={isZh ? "新低日常价" : "NEW LOWER PRICE"}
              size="lg"
            />
            <div style={{ color: "var(--ika-ink-muted)" }} className="text-[12px] lg:text-right">
              {isZh
                ? "SOLVIK 120×38×148 cm · 含防倾倒墙码"
                : "SOLVIK 120×38×148 cm · Wall anchor included"}
            </div>
          </div>
        </section>

        {/* Room Filter Pills + Finish Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <IkaRoomTabs
            ariaLabel={isZh ? "房间分类筛选" : "Room category filter"}
            value={room}
            onChange={setRoom}
            tabs={[
              { id: "all", label: isZh ? "全部房间" : "All Rooms", count: PRODUCTS.length },
              { id: "living", label: isZh ? "客厅" : "Living Room", count: 2 },
              { id: "bedroom", label: isZh ? "卧室" : "Bedroom", count: 1 },
              { id: "kitchen", label: isZh ? "餐厅厨房" : "Kitchen", count: 1 },
              { id: "workspace", label: isZh ? "书房办公" : "Workspace", count: 2 },
            ]}
          />

          <div className="flex flex-wrap items-center gap-1.5">
            <span style={{ color: "var(--ika-ink-muted)" }} className="text-[11.5px] font-bold">
              {isZh ? "饰面：" : "Finish:"}
            </span>
            {(
              [
                { id: "birch", zh: "原色桦木", en: "Birch" },
                { id: "white", zh: "哑光纯白", en: "White Stain" },
                { id: "charcoal", zh: "深炭黑", en: "Charcoal" },
              ] as const
            ).map((f) => (
              <IkaButton
                key={f.id}
                variant={finish === f.id ? "ink" : "outline"}
                size="sm"
                onClick={() => setFinish(f.id)}
              >
                {isZh ? f.zh : f.en}
              </IkaButton>
            ))}
          </div>
        </div>

        {/* Architectural Showroom Product Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const inBag = bagIds.includes(item.id);
            return (
              <article
                key={item.id}
                style={{
                  backgroundColor: "var(--ika-surface-card)",
                  borderColor: "var(--ika-border)",
                  borderRadius: "var(--ika-radius-sm)",
                }}
                className="flex min-w-0 flex-col justify-between border p-4"
              >
                <div className="space-y-3">
                  {/* Flat-Pack Line Drawing Stage */}
                  <div
                    style={{
                      backgroundColor: "var(--ika-surface)",
                      borderRadius: "var(--ika-radius-sm)",
                    }}
                    className="relative p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          color: "var(--ika-ink-muted)",
                          fontFamily: "var(--ika-font-mono)",
                        }}
                        className="ika-tabular text-[10.5px] font-semibold"
                      >
                        {item.sku}
                      </span>
                      <IkaBadge tone="stock" dot>
                        {isZh ? "现货" : "In Stock"}
                      </IkaBadge>
                    </div>
                    <FurnitureSketch kind={item.sketch} />
                    <div
                      style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                      className="ika-tabular flex items-center justify-between text-[10.5px]"
                    >
                      <span>{item.dimensions}</span>
                      <span>
                        {item.boxes} {isZh ? "箱" : "box"} · {item.weightKg}
                      </span>
                    </div>
                  </div>

                  {/* Series Name, Spec & Price Tag */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[16px] font-extrabold tracking-[0.04em] uppercase">
                        {item.series}
                      </h3>
                      <span
                        style={{ color: "var(--ika-ink-muted)" }}
                        className="text-[11px] font-semibold"
                      >
                        {finish === "birch"
                          ? isZh
                            ? "原色桦木"
                            : "Birch"
                          : finish === "white"
                            ? isZh
                              ? "哑光白"
                              : "White"
                            : isZh
                              ? "深炭黑"
                              : "Charcoal"}
                      </span>
                    </div>
                    <p style={{ color: "var(--ika-ink-secondary)" }} className="text-[13px]">
                      {isZh ? item.name.zh : item.name.en}
                    </p>
                    <div
                      style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                      className="ika-tabular text-[11px]"
                    >
                      {item.aisle}
                    </div>
                  </div>
                </div>

                {/* Price Tag & Full-Pill Add-to-Bag CTA */}
                <div className="mt-4 flex items-end justify-between gap-2 pt-2">
                  <IkaPriceTag
                    currency={isZh ? "¥" : "$"}
                    integer={isZh ? item.priceCnyInt : item.priceUsdInt}
                    decimals={isZh ? undefined : item.priceUsdDec}
                    badge={item.badge ? (isZh ? item.badge.zh : item.badge.en) : undefined}
                    size="sm"
                  />
                  <IkaButton
                    variant={inBag ? "ink" : "primary"}
                    size="sm"
                    leftIcon={<IkaIcon icon={inBag ? Check : ShoppingBag} size="xs" />}
                    onClick={() => toggleBag(item.id)}
                  >
                    {inBag ? (isZh ? "已在袋中" : "In bag") : isZh ? "加入购物袋" : "Add to bag"}
                  </IkaButton>
                </div>
              </article>
            );
          })}
        </div>

        <IkaAlert
          tone="cobalt"
          title={
            isZh
              ? `当前购物袋共 ${bagIds.length} 件平板家具，支持 2 小时门店快速自提`
              : `${bagIds.length} flat-pack item(s) in bag — ready for 2-hour Click & Collect`
          }
          action={
            <IkaButton variant="outline" size="sm" leftIcon={<IkaIcon icon={Package} size="xs" />}>
              {isZh ? "生成仓库拣货单" : "Build Pick-List"}
            </IkaButton>
          }
        >
          {isZh
            ? "所有模块均可平放装入标准掀背车后备箱，并附带 365 天无忧退换与零配件补发服务。"
            : "Every flat-pack box fits standard hatchbacks and includes 365-day returns plus complimentary spare hardware."}
        </IkaAlert>
      </div>
    </div>
  );
}
