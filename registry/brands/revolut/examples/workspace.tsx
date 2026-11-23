import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Coffee,
  CreditCard,
  Plane,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Wallet,
} from "lucide-react";
import * as React from "react";
import {
  formatRvlAmount,
  RVL_POCKETS,
  RvlBadge,
  RvlButton,
  RvlCard,
  type RvlCurrency,
  RvlIcon,
  VeloBankMark,
} from "../primitives";

type SpendCategory = "all" | "travel" | "dining" | "subscriptions" | "fx";

interface SpendRow {
  id: string;
  merchant: { zh: string; en: string };
  category: Exclude<SpendCategory, "all">;
  currency: RvlCurrency;
  amount: number;
  time: { zh: string; en: string };
  cardTag: string;
  incoming?: boolean;
}

const SPEND_ROWS: SpendRow[] = [
  {
    id: "TX-901",
    merchant: { zh: "ANA 全日空航空", en: "ANA All Nippon Airways" },
    category: "travel",
    currency: "USD",
    amount: -642.0,
    time: { zh: "今天 14:18", en: "Today 14:18" },
    cardTag: "Metal ••8419",
  },
  {
    id: "TX-902",
    merchant: { zh: "欧元口袋实时换入", en: "USD → EUR Instant Exchange" },
    category: "fx",
    currency: "EUR",
    amount: 1200.0,
    time: { zh: "今天 11:05", en: "Today 11:05" },
    cardTag: "0% FX",
    incoming: true,
  },
  {
    id: "TX-903",
    merchant: { zh: "Figma Pro 团队订阅", en: "Figma Pro Subscription" },
    category: "subscriptions",
    currency: "USD",
    amount: -45.0,
    time: { zh: "昨天 21:40", en: "Yesterday 21:40" },
    cardTag: "Chroma ••3920",
  },
  {
    id: "TX-904",
    merchant: { zh: "东京蓝瓶咖啡涩谷店", en: "Blue Bottle Shibuya" },
    category: "dining",
    currency: "JPY",
    amount: -1480,
    time: { zh: "昨天 09:22", en: "Yesterday 09:22" },
    cardTag: "Metal ••8419",
  },
  {
    id: "TX-905",
    merchant: { zh: "伦敦希思罗机场快线", en: "Heathrow Express Rail" },
    category: "travel",
    currency: "GBP",
    amount: -25.0,
    time: { zh: "11月21日", en: "Nov 21" },
    cardTag: "Chroma ••3920",
  },
  {
    id: "TX-906",
    merchant: { zh: "一次性虚拟卡安全消费", en: "Cloud Compute One-Time" },
    category: "subscriptions",
    currency: "USD",
    amount: -18.5,
    time: { zh: "11月20日", en: "Nov 20" },
    cardTag: "Disposable ••0741",
  },
];

function getRowIcon(cat: SpendRow["category"], incoming?: boolean) {
  if (incoming) return ArrowDownLeft;
  if (cat === "travel") return Plane;
  if (cat === "dining") return Coffee;
  if (cat === "fx") return ArrowLeftRight;
  return CreditCard;
}

export default function RevolutWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedPocket, setSelectedPocket] = React.useState<RvlCurrency | "ALL">("ALL");
  const [category, setCategory] = React.useState<SpendCategory>("all");
  const [query, setQuery] = React.useState("");
  const [pocketBoost, setPocketBoost] = React.useState<Record<string, number>>({});

  const totalUsd = RVL_POCKETS.reduce(
    (sum, p) => sum + (p.balance + (pocketBoost[p.code] ?? 0)) * p.usdRate,
    0
  );

  const q = query.trim().toLowerCase();
  const visibleRows = SPEND_ROWS.filter((row) => {
    if (selectedPocket !== "ALL" && row.currency !== selectedPocket) return false;
    if (category !== "all" && row.category !== category) return false;
    if (!q) return true;
    return `${row.merchant.zh} ${row.merchant.en} ${row.cardTag} ${row.currency} ${row.id}`
      .toLowerCase()
      .includes(q);
  });

  const resetFilters = () => {
    setSelectedPocket("ALL");
    setCategory("all");
    setQuery("");
  };

  const handlePocketTopUp = (code: RvlCurrency) => {
    const delta = code === "JPY" ? 15000 : 100;
    setPocketBoost((prev) => ({ ...prev, [code]: (prev[code] ?? 0) + delta }));
  };

  const categories: { id: SpendCategory; label: { zh: string; en: string } }[] = [
    { id: "all", label: { zh: "全部流水", en: "All" } },
    { id: "travel", label: { zh: "差旅出行", en: "Travel" } },
    { id: "dining", label: { zh: "餐饮消费", en: "Dining" } },
    { id: "subscriptions", label: { zh: "数字订阅", en: "Subscriptions" } },
    { id: "fx", label: { zh: "零费换汇", en: "FX" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--rvl-bg-canvas)",
        color: "var(--rvl-ink)",
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Consolidated Portfolio Header */}
        <RvlCard elevated className="p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 space-y-1.5">
              <div className="flex items-center gap-2">
                <VeloBankMark className="h-6 w-6" />
                <span
                  style={{ color: "var(--rvl-ink-muted)" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  {isZh ? "总净值 · 4 个多币种口袋" : "TOTAL BALANCE · 4 POCKETS"}
                </span>
              </div>
              <div className="rvl-balance-display text-4xl font-extrabold sm:text-5xl">
                ${formatRvlAmount(totalUsd, "USD")}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <RvlButton
                variant="primary"
                size="sm"
                onClick={() => handlePocketTopUp(selectedPocket === "ALL" ? "USD" : selectedPocket)}
              >
                <RvlIcon icon={Plus} size="xs" />
                <span>{isZh ? "快速入金" : "Add money"}</span>
              </RvlButton>
              <RvlButton variant="secondary" size="sm">
                <RvlIcon icon={ArrowUpRight} size="xs" />
                <span>{isZh ? "全球转账" : "Send"}</span>
              </RvlButton>
              <RvlButton variant="cobalt" size="sm">
                <RvlIcon icon={ArrowLeftRight} size="xs" />
                <span>{isZh ? "口袋互转" : "Convert"}</span>
              </RvlButton>
            </div>
          </div>
        </RvlCard>

        {/* Multi-Currency Pockets Grid */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold tracking-tight">
              {isZh
                ? "多币种资金口袋（点击筛选对应币种流水）"
                : "Multi-Currency Pockets (click to filter ledger)"}
            </h2>
            {selectedPocket !== "ALL" ? (
              <button
                type="button"
                onClick={() => setSelectedPocket("ALL")}
                style={{ color: "var(--rvl-cobalt-ink)" }}
                className="cursor-pointer text-xs font-semibold hover:underline"
              >
                {isZh ? "查看全部币种" : "Show all pockets"}
              </button>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RVL_POCKETS.map((pocket) => {
              const active = selectedPocket === pocket.code;
              const bal = pocket.balance + (pocketBoost[pocket.code] ?? 0);
              return (
                <button
                  key={pocket.code}
                  type="button"
                  onClick={() => setSelectedPocket(active ? "ALL" : pocket.code)}
                  style={{
                    backgroundColor: active ? "var(--rvl-bg-elevated)" : "var(--rvl-bg-card)",
                    borderColor: active ? "var(--rvl-cobalt)" : "var(--rvl-border)",
                    borderRadius: "var(--rvl-radius-md)",
                  }}
                  className="rvl-pill-motion flex min-w-0 cursor-pointer flex-col justify-between border p-4 text-left focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                      <RvlIcon icon={Wallet} size="xs" className="text-[var(--rvl-cobalt-ink)]" />
                      <span>{pocket.code}</span>
                    </span>
                    <RvlBadge tone={pocket.deltaPct.startsWith("+") ? "positive" : "neutral"}>
                      {pocket.deltaPct}
                    </RvlBadge>
                  </div>
                  <div className="mt-4">
                    <div className="rvl-balance-display text-2xl font-extrabold">
                      {pocket.symbol}
                      {formatRvlAmount(bal, pocket.code)}
                    </div>
                    <div
                      style={{ color: "var(--rvl-ink-muted)" }}
                      className="mt-0.5 truncate text-[11px]"
                    >
                      {pocket.name[locale]} · {pocket.ibanSuffix}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Filterable Real-Time Spend Feed with Empty-State Recovery */}
        <RvlCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold tracking-tight">
                {isZh ? "实时消费与换汇流水" : "Real-Time Spend Feed"}
              </h2>
              <RvlBadge tone="neutral">
                {visibleRows.length} {isZh ? "条记录" : "items"}
              </RvlBadge>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <span
                style={{ color: "var(--rvl-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >
                <RvlIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索商户、卡号或币种" : "Search merchant, card, or currency"}
                placeholder={isZh ? "搜索商户、卡号、币种…" : "Search merchant, card, FX…"}
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderColor: "var(--rvl-border)",
                  color: "var(--rvl-ink)",
                }}
                className="rvl-input-ring w-full rounded-full border py-2 pr-3.5 pl-9 text-xs font-medium outline-none"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  style={{
                    backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                    color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                  }}
                  className="rvl-pill-motion cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                >
                  {cat.label[locale]}
                </button>
              );
            })}
          </div>

          {/* Ledger Rows OR Empty-State Recovery */}
          {visibleRows.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--rvl-bg-subtle)",
                borderRadius: "var(--rvl-radius-md)",
                borderColor: "var(--rvl-border)",
              }}
              className="flex flex-col items-center justify-center space-y-3 border border-dashed px-4 py-10 text-center"
            >
              <span
                style={{
                  backgroundColor: "var(--rvl-bg-card)",
                  color: "var(--rvl-cobalt-ink)",
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full"
              >
                <RvlIcon icon={Sparkles} size="lg" />
              </span>
              <div className="space-y-1">
                <div className="text-sm font-bold">
                  {isZh ? "没有匹配的交易记录" : "No matching transactions"}
                </div>
                <p style={{ color: "var(--rvl-ink-secondary)" }} className="max-w-sm text-xs">
                  {isZh
                    ? "当前搜索词或币种口袋筛选下暂无消费流水，请重置筛选条件以恢复全部账单。"
                    : "Your current search or currency pocket filters returned zero entries. Reset filters to view your full ledger."}
                </p>
              </div>
              <RvlButton variant="primary" size="sm" onClick={resetFilters}>
                <RvlIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置全部筛选" : "Reset filters"}</span>
              </RvlButton>
            </div>
          ) : (
            <div className="divide-y divide-[var(--rvl-border)]">
              {visibleRows.map((row) => {
                const RowIcon = getRowIcon(row.category, row.incoming);
                const sym =
                  row.currency === "EUR"
                    ? "€"
                    : row.currency === "GBP"
                      ? "£"
                      : row.currency === "JPY"
                        ? "¥"
                        : "$";
                return (
                  <div
                    key={row.id}
                    className="rvl-feed-in flex min-w-0 items-center justify-between gap-3 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        style={{
                          backgroundColor: row.incoming
                            ? "var(--rvl-positive-soft)"
                            : "var(--rvl-bg-subtle)",
                          color: row.incoming ? "var(--rvl-positive-ink)" : "var(--rvl-ink)",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      >
                        <RvlIcon icon={RowIcon} size="sm" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{row.merchant[locale]}</div>
                        <div
                          style={{ color: "var(--rvl-ink-muted)" }}
                          className="flex flex-wrap items-center gap-1.5 text-[11px]"
                        >
                          <span>{row.time[locale]}</span>
                          <span>·</span>
                          <span style={{ fontFamily: "var(--rvl-font-mono)" }}>{row.cardTag}</span>
                        </div>
                      </div>
                    </div>
                    <div className="rvl-tabular shrink-0 text-right">
                      <div
                        style={{
                          color: row.incoming ? "var(--rvl-positive-ink)" : "var(--rvl-ink)",
                        }}
                        className="text-sm font-bold"
                      >
                        {row.amount > 0 ? "+" : "-"}
                        {sym}
                        {formatRvlAmount(Math.abs(row.amount), row.currency)}
                      </div>
                      <div
                        style={{ color: "var(--rvl-ink-muted)" }}
                        className="font-mono text-[10px]"
                      >
                        {row.currency}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </RvlCard>
      </div>
    </div>
  );
}
