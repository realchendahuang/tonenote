import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Filter,
  RotateCcw,
  Search,
  Star,
  Wallet,
} from "lucide-react";
import * as React from "react";
import {
  ClearVaultMark,
  COINBASE_ASSETS,
  type CoinbaseAssetCode,
  CoinbaseAssetEmblem,
  CoinbaseBadge,
  CoinbaseButton,
  CoinbaseCard,
  CoinbaseIcon,
  CoinbaseSparkline,
  formatCrypto,
  formatUsd,
} from "../primitives";

const ALL_CODES: CoinbaseAssetCode[] = ["BTC", "ETH", "SOL", "USDC", "AVAX", "LINK"];

export default function CoinbaseWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | "gainers" | "layer1" | "stable">("all");
  const [starred, setStarred] = React.useState<CoinbaseAssetCode[]>(["BTC", "ETH", "SOL"]);
  const [activeCode, setActiveCode] = React.useState<CoinbaseAssetCode>("BTC");

  const [side, setSide] = React.useState<"buy" | "sell">("buy");
  const [amountStr, setAmountStr] = React.useState("1000");
  const [submitting, setSubmitting] = React.useState(false);
  const [lastReceipt, setLastReceipt] = React.useState<string | null>(null);

  const totalPortfolioUsd = ALL_CODES.reduce(
    (sum, code) => sum + COINBASE_ASSETS[code].holdings * COINBASE_ASSETS[code].price,
    0
  );

  const filteredAssets = ALL_CODES.map((c) => COINBASE_ASSETS[c]).filter((asset) => {
    if (category === "gainers" && asset.change24h <= 0) return false;
    if (category === "layer1" && asset.category !== "layer1") return false;
    if (category === "stable" && asset.category !== "stable") return false;
    if (query.trim().length > 0) {
      const q = query.trim().toLowerCase();
      return (
        asset.code.toLowerCase().includes(q) ||
        asset.name.en.toLowerCase().includes(q) ||
        asset.name.zh.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeAsset = COINBASE_ASSETS[activeCode];
  const amountUsd = Math.max(0, Number(amountStr) || 0);
  const maxSellUsd = activeAsset.holdings * activeAsset.price;
  const effectiveUsd = side === "sell" ? Math.min(amountUsd, maxSellUsd) : amountUsd;
  const feeUsd = effectiveUsd > 0 ? Math.max(0.99, effectiveUsd * 0.0045) : 0;
  const estUnits =
    activeAsset.price > 0 ? Math.max(0, effectiveUsd - feeUsd) / activeAsset.price : 0;

  const toggleStar = (code: CoinbaseAssetCode) => {
    setStarred((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  const handleSubmitOrder = () => {
    if (effectiveUsd < 10) return;
    setSubmitting(true);
    setLastReceipt(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setLastReceipt(
        isZh
          ? `${side === "buy" ? "买入" : "卖出"} ${formatCrypto(estUnits, activeCode)} 已提交（净额 ${formatUsd(effectiveUsd)}）`
          : `${side === "buy" ? "Bought" : "Sold"} ${formatCrypto(estUnits, activeCode)} for ${formatUsd(effectiveUsd)}`
      );
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbs-bg-canvas)",
        color: "var(--cbs-ink)",
        fontFamily: "var(--cbs-font-sans)",
      }}
      className="min-w-0 space-y-5 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Top Portfolio Valuation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <ClearVaultMark className="h-8 w-8" />
          <div className="min-w-0">
            <div style={{ color: "var(--cbs-ink-muted)" }} className="text-xs font-semibold">
              {isZh ? "总资产净值 (USD)" : "Total Portfolio Balance"}
            </div>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
              <h1
                style={{ fontFamily: "var(--cbs-font-display)" }}
                className="cbs-tabular text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                {formatUsd(totalPortfolioUsd)}
              </h1>
              <CoinbaseBadge tone="positive" dot>
                +$2,418.90 (+2.94%)
              </CoinbaseBadge>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CoinbaseButton variant="secondary" size="sm">
            <CoinbaseIcon icon={Wallet} size="xs" />
            {isZh ? "充提划转" : "Send & Receive"}
          </CoinbaseButton>
          <CoinbaseButton
            variant="blue"
            size="sm"
            onClick={() => {
              setSide("buy");
              setAmountStr("500");
            }}
          >
            {isZh ? "快捷买币" : "Quick Buy"}
          </CoinbaseButton>
        </div>
      </div>

      {/* Main Split: Market Watchlist (left) + Live Spot Ticket Calculator (right) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Watchlist & Markets */}
        <div className="min-w-0 space-y-3 lg:col-span-7">
          <CoinbaseCard className="space-y-3 p-3.5">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div
                style={{
                  backgroundColor: "var(--cbs-bg-subtle)",
                  borderColor: "var(--cbs-border)",
                  borderRadius: "var(--cbs-radius-pill)",
                }}
                className="cbs-input-ring flex min-w-0 flex-1 items-center gap-2 border px-3.5 py-2"
              >
                <CoinbaseIcon icon={Search} size="sm" className="text-[var(--cbs-ink-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={isZh ? "搜索资产代码或名称" : "Search asset ticker or name"}
                  placeholder={
                    isZh ? "搜索 BTC、ETH、索拉纳..." : "Search BTC, Ethereum, Solana..."
                  }
                  className="w-full min-w-0 bg-transparent text-xs font-medium outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    style={{ color: "var(--cbs-blue-ink)" }}
                    className="cursor-pointer text-[11px] font-bold"
                  >
                    {isZh ? "清除" : "Clear"}
                  </button>
                ) : null}
              </div>
              <CoinbaseButton
                variant="secondary"
                size="sm"
                onClick={() => setQuery("NO-MATCH-TOKEN")}
              >
                <CoinbaseIcon icon={Filter} size="xs" />
                {isZh ? "测试空状态" : "Test Empty"}
              </CoinbaseButton>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部资产", en: "All Assets" },
                  { id: "gainers", zh: "24h 领涨", en: "Top Gainers" },
                  { id: "layer1", zh: "公链 Layer 1", en: "Layer 1" },
                  { id: "stable", zh: "稳定币", en: "Stablecoins" },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--cbs-blue)" : "var(--cbs-bg-subtle)",
                      color: active ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink-secondary)",
                      borderRadius: "var(--cbs-radius-pill)",
                    }}
                    className="cursor-pointer px-3 py-1 text-xs font-bold transition-colors"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>
          </CoinbaseCard>

          <CoinbaseCard className="overflow-hidden">
            {filteredAssets.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <div
                  style={{
                    backgroundColor: "var(--cbs-blue-soft)",
                    color: "var(--cbs-blue-ink)",
                    borderRadius: "var(--cbs-radius-pill)",
                  }}
                  className="flex h-12 w-12 items-center justify-center"
                >
                  <CoinbaseIcon icon={Search} size="lg" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-bold">
                    {isZh ? "未找到匹配的交易对资产" : "No matching assets found"}
                  </div>
                  <p style={{ color: "var(--cbs-ink-muted)" }} className="max-w-xs text-xs">
                    {isZh
                      ? "请清空搜索关键词或切回全部资产分类，恢复实时行情观察表。"
                      : "Clear your search query or return to All Assets to restore the live spot watchlist."}
                  </p>
                </div>
                <CoinbaseButton variant="blue" size="sm" onClick={resetFilters}>
                  <CoinbaseIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置筛选与搜索" : "Reset Watchlist Filters"}
                </CoinbaseButton>
              </div>
            ) : (
              <div className="divide-y divide-[var(--cbs-border)]">
                {filteredAssets.map((asset) => {
                  const up = asset.change24h >= 0;
                  const isSelected = asset.code === activeCode;
                  const isStarred = starred.includes(asset.code);
                  return (
                    <div
                      key={asset.code}
                      style={{
                        backgroundColor: isSelected ? "var(--cbs-blue-soft)" : "transparent",
                      }}
                      className="flex items-center justify-between gap-2 px-3.5 py-3 transition-colors hover:bg-[var(--cbs-bg-hover)]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleStar(asset.code)}
                          aria-label={`Favorite ${asset.code}`}
                          className="shrink-0 cursor-pointer p-1"
                        >
                          <Star
                            size={15}
                            strokeWidth={1.85}
                            fill={isStarred ? "var(--cbs-blue)" : "none"}
                            color={isStarred ? "var(--cbs-blue)" : "var(--cbs-ink-muted)"}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCode(asset.code);
                            setLastReceipt(null);
                          }}
                          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
                        >
                          <CoinbaseAssetEmblem code={asset.code} size={28} />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold sm:text-sm">
                              {isZh ? asset.name.zh : asset.name.en}
                            </div>
                            <div
                              style={{ color: "var(--cbs-ink-muted)" }}
                              className="cbs-tabular font-mono text-[11px]"
                            >
                              {asset.code} · {isZh ? "持仓" : "Bal"} {asset.holdings}
                            </div>
                          </div>
                        </button>
                      </div>

                      <div className="hidden sm:block">
                        <CoinbaseSparkline
                          data={asset.spark}
                          positive={up}
                          width={74}
                          height={22}
                        />
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="cbs-tabular text-xs font-bold sm:text-sm">
                          {formatUsd(asset.price)}
                        </div>
                        <div
                          style={{
                            color: up ? "var(--cbs-positive-ink)" : "var(--cbs-negative-ink)",
                          }}
                          className="cbs-tabular inline-flex items-center gap-0.5 text-[11px] font-bold"
                        >
                          <CoinbaseIcon icon={up ? ArrowUpRight : ArrowDownRight} size="xs" />
                          {up ? "+" : ""}
                          {asset.change24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CoinbaseCard>
        </div>

        {/* Live Spot Buy / Sell Ticket Calculator */}
        <CoinbaseCard radius="xl" elevated className="space-y-4 p-4 sm:p-5 lg:col-span-5">
          {/* Segmented Buy/Sell Pill */}
          <div
            style={{
              backgroundColor: "var(--cbs-bg-subtle)",
              borderRadius: "var(--cbs-radius-pill)",
            }}
            className="grid grid-cols-2 p-1"
          >
            {(["buy", "sell"] as const).map((tab) => {
              const active = side === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setSide(tab);
                    setLastReceipt(null);
                  }}
                  style={{
                    backgroundColor: active ? "var(--cbs-blue)" : "transparent",
                    color: active ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink-secondary)",
                    borderRadius: "var(--cbs-radius-pill)",
                  }}
                  className="cursor-pointer py-2 text-xs font-bold transition-colors"
                >
                  {tab === "buy" ? (isZh ? "买入" : "Buy") : isZh ? "卖出" : "Sell"}
                </button>
              );
            })}
          </div>

          {/* Selected Asset Summary */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <CoinbaseAssetEmblem code={activeCode} size={32} />
              <div className="min-w-0">
                <div className="truncate text-sm font-bold">
                  {isZh ? activeAsset.name.zh : activeAsset.name.en} ({activeCode})
                </div>
                <div style={{ color: "var(--cbs-ink-muted)" }} className="cbs-tabular text-xs">
                  {isZh ? "当前持仓" : "Available"}:{" "}
                  {formatCrypto(activeAsset.holdings, activeCode)}
                </div>
              </div>
            </div>
            <div className="cbs-tabular text-right text-sm font-bold">
              {formatUsd(activeAsset.price)}
            </div>
          </div>

          {/* Dollar Amount Input */}
          <div
            style={{
              backgroundColor: "var(--cbs-bg-subtle)",
              borderColor: "var(--cbs-border)",
              borderRadius: "var(--cbs-radius-md)",
            }}
            className="cbs-input-ring border p-3.5"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--cbs-ink-muted)]">
              <span>
                {side === "buy"
                  ? isZh
                    ? "投入金额 (USD)"
                    : "Buy amount (USD)"
                  : isZh
                    ? "卖出金额 (USD)"
                    : "Sell amount (USD)"}
              </span>
              <span className="cbs-tabular">
                {side === "sell"
                  ? `${isZh ? "可用上限" : "Max"} ${formatUsd(maxSellUsd)}`
                  : isZh
                    ? "USD 余额 $24,800.00"
                    : "USD Cash $24,800.00"}
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold text-[var(--cbs-ink-muted)]">$</span>
              <input
                type="number"
                min="10"
                step="50"
                value={amountStr}
                onChange={(e) => {
                  setAmountStr(e.target.value);
                  setLastReceipt(null);
                }}
                aria-label={isZh ? "现货交易金额" : "Spot ticket USD amount"}
                className="cbs-tabular w-full min-w-0 bg-transparent text-3xl font-extrabold outline-none"
              />
            </div>
          </div>

          {/* Quick Preset Chips */}
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { label: "$100", val: "100" },
              { label: "$500", val: "500" },
              { label: "$1,000", val: "1000" },
              {
                label: isZh ? "全部" : "Max",
                val: String(Math.floor(side === "sell" ? maxSellUsd : 5000)),
              },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setAmountStr(chip.val);
                  setLastReceipt(null);
                }}
                style={{
                  backgroundColor: "var(--cbs-bg-subtle)",
                  color: "var(--cbs-ink)",
                  borderRadius: "var(--cbs-radius-pill)",
                }}
                className="cbs-tabular cursor-pointer py-1.5 text-xs font-bold transition-colors hover:bg-[var(--cbs-bg-hover)]"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Itemized Spot Breakdown */}
          <div
            style={{ borderColor: "var(--cbs-border)" }}
            className="space-y-2 border-t pt-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <span style={{ color: "var(--cbs-ink-secondary)" }}>
                {side === "buy"
                  ? isZh
                    ? "预计买入数量"
                    : "Estimated receive"
                  : isZh
                    ? "预计卖出数量"
                    : "Asset sold"}
              </span>
              <span className="cbs-tabular font-mono font-bold">
                {formatCrypto(estUnits, activeCode)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span style={{ color: "var(--cbs-ink-secondary)" }}>
                {isZh ? "澄库撮合费 (0.45%)" : "ClearVault spot fee (0.45%)"}
              </span>
              <span className="cbs-tabular font-mono font-semibold">{formatUsd(feeUsd)}</span>
            </div>
            <div className="flex items-center justify-between font-bold">
              <span>{isZh ? "结算总额" : "Total settlement"}</span>
              <span className="cbs-tabular font-mono">{formatUsd(effectiveUsd)}</span>
            </div>
          </div>

          {lastReceipt ? (
            <div
              role="status"
              style={{
                backgroundColor: "var(--cbs-positive-soft)",
                color: "var(--cbs-positive-ink)",
                borderRadius: "var(--cbs-radius-md)",
              }}
              className="cbs-slide-up flex items-center gap-2 px-3 py-2 text-xs font-bold"
            >
              <CoinbaseIcon icon={Check} size="sm" />
              <span>{lastReceipt}</span>
            </div>
          ) : null}

          <CoinbaseButton
            variant="blue"
            size="lg"
            loading={submitting}
            disabled={effectiveUsd < 10}
            onClick={handleSubmitOrder}
            className="w-full"
          >
            {side === "buy"
              ? isZh
                ? `确认买入 ${activeCode}`
                : `Buy ${activeCode} now`
              : isZh
                ? `确认卖出 ${activeCode}`
                : `Sell ${activeCode} now`}
          </CoinbaseButton>
        </CoinbaseCard>
      </div>
    </div>
  );
}
