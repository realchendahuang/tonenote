import { Box, CheckCircle2, MapPin, PackageSearch, RefreshCw, Search, Truck } from "lucide-react";
import * as React from "react";
import {
  HelvetiaParcelMark,
  SWP_LOCKERS,
  SwpBadge,
  type SwpBadgeTone,
  SwpButton,
  SwpCard,
  SwpIcon,
  SwpNotice,
} from "../primitives";

type ParcelStatus = "transit" | "customs" | "locker" | "delivered" | "exception";

interface ConsignmentRow {
  code: string;
  recipient: { zh: string; en: string };
  route: string;
  weight: string;
  tariff: string;
  status: ParcelStatus;
  updatedAt: string;
}

const CONSIGNMENTS: ConsignmentRow[] = [
  {
    code: "HP-99.40.8214.03",
    recipient: { zh: "Lukas Meyer · 苏黎世设计事务所", en: "Lukas Meyer · Zürich Studio" },
    route: "Härkingen → CH-8001 Zürich HB",
    weight: "2.40 kg",
    tariff: "CHF 10.50",
    status: "locker",
    updatedAt: "09:18",
  },
  {
    code: "HP-99.40.7102.88",
    recipient: { zh: "Claire Rochat · 日内瓦钟表部件", en: "Claire Rochat · Genève Horology" },
    route: "DE-79100 → Basel SBB → CH-1201",
    weight: "4.85 kg",
    tariff: "CHF 46.20",
    status: "customs",
    updatedAt: "08:52",
  },
  {
    code: "HP-99.40.6620.15",
    recipient: { zh: "Marco Bernasconi · 伯尔尼医疗器械", en: "Marco Bernasconi · Bern MedTech" },
    route: "Daillens Hub → CH-3011 Bern",
    weight: "1.15 kg",
    tariff: "CHF 10.50",
    status: "transit",
    updatedAt: "08:14",
  },
  {
    code: "HP-99.40.5318.42",
    recipient: { zh: "Elena Keller · 巴塞尔出版集团", en: "Elena Keller · Basel Press" },
    route: "Härkingen → CH-4051 Basel",
    weight: "6.30 kg",
    tariff: "CHF 13.50",
    status: "delivered",
    updatedAt: "07:45",
  },
  {
    code: "HP-99.40.4901.77",
    recipient: { zh: "Jonas Graf · 洛桑工业实验室", en: "Jonas Graf · Lausanne Lab" },
    route: "FR-69002 → CH-1003 Lausanne",
    weight: "8.90 kg",
    tariff: "CHF 54.80",
    status: "exception",
    updatedAt: "07:09",
  },
];

const STATUS_CFG: Record<ParcelStatus, { tone: SwpBadgeTone; label: { zh: string; en: string } }> =
  {
    transit: { tone: "yellow", label: { zh: "干线运输中", en: "IN TRANSIT" } },
    customs: { tone: "warning", label: { zh: "口岸清关中", en: "CUSTOMS" } },
    locker: { tone: "success", label: { zh: "已入自提柜", en: "IN LOCKER" } },
    delivered: { tone: "neutral", label: { zh: "已签收", en: "DELIVERED" } },
    exception: { tone: "error", label: { zh: "地址待核实", en: "EXCEPTION" } },
  };

export default function SwissPostWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<"all" | ParcelStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedCode, setSelectedCode] = React.useState(CONSIGNMENTS[0].code);

  // Interactive 24/7 MyBox Post-Office Locker Pickup Selector
  const [selectedLockerId, setSelectedLockerId] = React.useState(SWP_LOCKERS[0].id);
  const [slotSize, setSlotSize] = React.useState<"S" | "M" | "L">("M");
  const [reservedLocker, setReservedLocker] = React.useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const visible = CONSIGNMENTS.filter((item) => {
    const matchStatus = filter === "all" || item.status === filter;
    const matchText =
      !normalized ||
      item.code.toLowerCase().includes(normalized) ||
      item.route.toLowerCase().includes(normalized) ||
      item.recipient.zh.toLowerCase().includes(normalized) ||
      item.recipient.en.toLowerCase().includes(normalized);
    return matchStatus && matchText;
  });

  const activeLocker = SWP_LOCKERS.find((l) => l.id === selectedLockerId) ?? SWP_LOCKERS[0];
  const slotCount = activeLocker.slots[slotSize];

  const resetFilters = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Swiss Depot Header */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-[var(--swp-border-strong)] pb-4 sm:flex-row sm:items-end">
          <div className="flex min-w-0 items-center gap-3">
            <HelvetiaParcelMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--swp-ink-muted)]">
                HELVETIA PARCEL · DISPATCH DESK
              </div>
              <h1 className="text-2xl font-black tracking-[-0.02em]">
                {isZh ? "运单调度与 24/7 自提柜分配" : "Consignment Dispatch & Locker Desk"}
              </h1>
            </div>
          </div>

          <div className="swp-tabular grid grid-cols-3 gap-2 font-mono">
            {[
              { val: "5", lbl: isZh ? "今日运单" : "ACTIVE" },
              { val: "98.9%", lbl: isZh ? "准点率" : "ON-TIME" },
              { val: "4", lbl: isZh ? "可用自提点" : "MYBOX" },
            ].map((stat) => (
              <div
                key={stat.lbl}
                style={{
                  backgroundColor: "var(--swp-bg-subtle)",
                  borderColor: "var(--swp-border)",
                  borderRadius: "var(--swp-radius-sm)",
                }}
                className="border px-3 py-2 text-center"
              >
                <div className="text-base leading-none font-black">{stat.val}</div>
                <div
                  style={{ color: "var(--swp-ink-muted)" }}
                  className="mt-1 text-[10px] font-bold"
                >
                  {stat.lbl}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Filter & Search Bar */}
        <SwpCard subtle className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Consignment status">
              {(
                [
                  { id: "all", zh: "全部", en: "ALL" },
                  { id: "transit", zh: "运输中", en: "TRANSIT" },
                  { id: "customs", zh: "清关中", en: "CUSTOMS" },
                  { id: "locker", zh: "已入自提柜", en: "LOCKER" },
                  { id: "delivered", zh: "已签收", en: "DELIVERED" },
                  { id: "exception", zh: "异常件", en: "EXCEPTION" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-card)",
                      color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                      borderColor: active ? "#050505" : "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="swp-snap min-h-[36px] cursor-pointer border-2 px-3 font-mono text-xs font-extrabold"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-0 sm:w-72">
              <Search
                size={15}
                style={{ color: "var(--swp-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={isZh ? "按运单号或城市搜索" : "Search consignment code or city"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索运单号或城市（Zürich / Bern）…" : "Search HP-99 or city…"}
                style={{
                  backgroundColor: "var(--swp-bg-card)",
                  borderColor: "var(--swp-border-strong)",
                  borderRadius: "var(--swp-radius-sm)",
                  color: "var(--swp-ink)",
                }}
                className="swp-snap min-h-[38px] w-full border-2 pr-3 pl-9 font-mono text-xs font-semibold outline-none"
              />
            </div>
          </div>
        </SwpCard>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Consignment Ledger with Empty-State Recovery */}
          <section className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.04em]">
                <SwpIcon icon={Truck} size="sm" />
                <span>{isZh ? "实时包裹调度清单" : "Live Consignment Ledger"}</span>
              </h2>
              <span
                style={{ color: "var(--swp-ink-muted)" }}
                className="swp-tabular font-mono text-xs font-bold"
              >
                {visible.length} / {CONSIGNMENTS.length}
              </span>
            </div>

            {visible.length === 0 ? (
              <SwpCard accentTop className="p-7 text-center">
                <div className="mx-auto max-w-sm space-y-3">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-[#ffcc00] text-[#050505]">
                    <SwpIcon icon={PackageSearch} size="lg" />
                  </div>
                  <h3 className="text-base font-black">
                    {isZh ? "当前筛选条件无匹配运单" : "No consignments match this filter"}
                  </h3>
                  <p
                    style={{ color: "var(--swp-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh
                      ? "请核对运单编号格式，或一键重置筛选条件以恢复查看全部瑞士境内与跨境包裹。"
                      : "Check the consignment number or reset filters to restore all active domestic and cross-border parcels."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <SwpButton variant="yellow" size="sm" onClick={resetFilters}>
                      <SwpIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "重置筛选并恢复运单" : "Reset Filters & Restore"}</span>
                    </SwpButton>
                  </div>
                </div>
              </SwpCard>
            ) : (
              <div className="space-y-2.5">
                {visible.map((row) => {
                  const selected = row.code === selectedCode;
                  const cfg = STATUS_CFG[row.status];
                  return (
                    <button
                      key={row.code}
                      type="button"
                      onClick={() => setSelectedCode(row.code)}
                      style={{
                        backgroundColor: selected ? "var(--swp-yellow-soft)" : "var(--swp-bg-card)",
                        borderColor: selected ? "var(--swp-border-strong)" : "var(--swp-border)",
                        borderRadius: "var(--swp-radius-sm)",
                      }}
                      className="swp-snap flex w-full min-w-0 cursor-pointer flex-col gap-2 border-2 p-4 text-left"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="swp-tabular font-mono text-xs font-black">{row.code}</span>
                        <SwpBadge tone={cfg.tone} dot pulse={row.status === "transit"}>
                          {cfg.label[locale]}
                        </SwpBadge>
                      </div>
                      <div className="text-sm font-extrabold">{row.recipient[locale]}</div>
                      <div
                        style={{ color: "var(--swp-ink-secondary)" }}
                        className="swp-tabular flex flex-wrap items-center justify-between gap-2 font-mono text-xs"
                      >
                        <span className="truncate">{row.route}</span>
                        <span className="font-bold text-[var(--swp-ink)]">
                          {row.weight} · {row.tariff}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right: Interactive Post-Office Locker Pickup Selector (MyBox 24/7) */}
          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <SwpCard accentTop elevated className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SwpIcon icon={Box} size="md" />
                  <h2 className="text-base font-black">
                    {isZh ? "MyBox 24/7 邮局自提柜选择器" : "MyBox 24/7 Locker Selector"}
                  </h2>
                </div>
                <SwpBadge tone="yellow">24/7</SwpBadge>
              </div>

              <p style={{ color: "var(--swp-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? `为当前选中运单 ${selectedCode} 预留瑞士车站邮局自提柜格口：`
                  : `Reserve a Swiss station locker compartment for consignment ${selectedCode}:`}
              </p>

              {/* Station Locker List */}
              <div className="space-y-2">
                {SWP_LOCKERS.map((site) => {
                  const active = site.id === selectedLockerId;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => {
                        setSelectedLockerId(site.id);
                        setReservedLocker(null);
                      }}
                      style={{
                        backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                        color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                        borderColor: active ? "#050505" : "var(--swp-border)",
                        borderRadius: "var(--swp-radius-sm)",
                      }}
                      className="swp-snap flex w-full min-w-0 cursor-pointer items-start justify-between gap-2 border-2 p-3 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-black">
                          <SwpIcon icon={MapPin} size="xs" />
                          <span className="truncate">{site.station[locale]}</span>
                        </div>
                        <div
                          style={{
                            color: active ? "var(--swp-ink-on-yellow-sub)" : "var(--swp-ink-muted)",
                          }}
                          className="mt-0.5 font-mono text-[11px] font-bold"
                        >
                          {site.postal} · {site.code} · {site.distance}
                        </div>
                      </div>
                      <span
                        style={{
                          backgroundColor: active ? "#050505" : "var(--swp-bg-card)",
                          color: active ? "#ffcc00" : "var(--swp-ink)",
                        }}
                        className="swp-tabular shrink-0 rounded-[2px] px-2 py-0.5 font-mono text-[10px] font-extrabold"
                      >
                        {site.slots.S + site.slots.M + site.slots.L} {isZh ? "空柜" : "FREE"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Compartment Size Picker */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-extrabold uppercase tracking-[0.04em]">
                  {isZh ? "选择自提格口尺寸" : "Compartment Size"}
                </div>
                <div className="swp-tabular grid grid-cols-3 gap-2 font-mono">
                  {(["S", "M", "L"] as const).map((sz) => {
                    const count = activeLocker.slots[sz];
                    const active = slotSize === sz;
                    const disabled = count === 0;
                    return (
                      <button
                        key={sz}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setSlotSize(sz);
                          setReservedLocker(null);
                        }}
                        style={{
                          backgroundColor: active ? "var(--swp-black)" : "var(--swp-bg-subtle)",
                          color: active ? "var(--swp-ink-on-black)" : "var(--swp-ink)",
                          borderColor: active ? "var(--swp-black)" : "var(--swp-border)",
                          borderRadius: "var(--swp-radius-sm)",
                        }}
                        className="swp-snap cursor-pointer border-2 p-2.5 text-center disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <div className="text-sm font-black">{sz}</div>
                        <div className="text-[10px] font-bold opacity-85">
                          {count > 0
                            ? isZh
                              ? `${count} 个空余`
                              : `${count} open`
                            : isZh
                              ? "已满"
                              : "Full"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {reservedLocker ? (
                <SwpNotice
                  tone="success"
                  title={
                    isZh ? "自提柜格口已锁定（保留 7 天）" : "Locker Compartment Reserved (7 Days)"
                  }
                >
                  {reservedLocker}
                </SwpNotice>
              ) : null}

              <SwpButton
                variant="yellow"
                disabled={slotCount === 0}
                onClick={() =>
                  setReservedLocker(
                    isZh
                      ? `${selectedCode} 已绑定至 ${activeLocker.station.zh}（${slotSize} 格口 · ${activeLocker.code}）。`
                      : `${selectedCode} assigned to ${activeLocker.station.en} (Size ${slotSize} · ${activeLocker.code}).`
                  )
                }
                className="w-full"
              >
                <SwpIcon icon={CheckCircle2} size="xs" />
                <span>
                  {isZh
                    ? `确认预订 ${activeLocker.code}（${slotSize} 格口）`
                    : `Reserve ${activeLocker.code} (Slot ${slotSize})`}
                </span>
              </SwpButton>
            </SwpCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
