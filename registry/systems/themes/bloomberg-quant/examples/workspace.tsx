import {
  Activity,
  ArrowUpDown,
  Check,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  BbgBadge,
  BbgButton,
  BbgIcon,
  BbgInput,
  BbgOrderbookDepth,
  BbgPanel,
  BbgTabs,
  QuantWireMark,
  type BbgLocale,
  type BbgOrderbookLevel,
} from "../primitives";

type AssetClass = "ALL" | "EQUITY" | "RATES" | "FX" | "COMMOD";
type SortField = "symbol" | "last" | "pct" | "vol";

interface BlotterInstrument {
  symbol: string;
  name: { zh: string; en: string };
  asset: Exclude<AssetClass, "ALL">;
  last: number;
  bid: number;
  ask: number;
  pct: number;
  volNum: number;
  volLabel: string;
  decimals: number;
  spreadBps: string;
}

const INITIAL_INSTRUMENTS: BlotterInstrument[] = [
  {
    symbol: "NVQ",
    name: { zh: "算脉微电子", en: "NeuroVec Silicon" },
    asset: "EQUITY",
    last: 142.86,
    bid: 142.84,
    ask: 142.88,
    pct: 2.84,
    volNum: 58400,
    volLabel: "58.4M",
    decimals: 2,
    spreadBps: "2.8 BP",
  },
  {
    symbol: "SPX",
    name: { zh: "标普 500 指数期货", en: "S&P 500 E-Mini" },
    asset: "EQUITY",
    last: 5984.25,
    bid: 5984.0,
    ask: 5984.5,
    pct: 0.48,
    volNum: 124000,
    volLabel: "124.0M",
    decimals: 2,
    spreadBps: "0.8 BP",
  },
  {
    symbol: "US10Y",
    name: { zh: "美国 10 年期国债", en: "US 10Y Treasury" },
    asset: "RATES",
    last: 4.286,
    bid: 4.285,
    ask: 4.288,
    pct: -0.56,
    volNum: 89200,
    volLabel: "$89.2B",
    decimals: 3,
    spreadBps: "0.3 BP",
  },
  {
    symbol: "US2Y",
    name: { zh: "美国 2 年期国债", en: "US 2Y Treasury" },
    asset: "RATES",
    last: 4.102,
    bid: 4.1,
    ask: 4.104,
    pct: -0.34,
    volNum: 64500,
    volLabel: "$64.5B",
    decimals: 3,
    spreadBps: "0.4 BP",
  },
  {
    symbol: "EURUSD",
    name: { zh: "欧元 / 美元即期", en: "Euro / US Dollar Spot" },
    asset: "FX",
    last: 1.0618,
    bid: 1.0617,
    ask: 1.0619,
    pct: 0.4,
    volNum: 210000,
    volLabel: "$210B",
    decimals: 4,
    spreadBps: "0.2 BP",
  },
  {
    symbol: "USDJPY",
    name: { zh: "美元 / 日元即期", en: "US Dollar / Yen Spot" },
    asset: "FX",
    last: 153.42,
    bid: 153.4,
    ask: 153.44,
    pct: -0.62,
    volNum: 145000,
    volLabel: "$145B",
    decimals: 2,
    spreadBps: "0.3 BP",
  },
  {
    symbol: "XAUUSD",
    name: { zh: "伦敦现货黄金", en: "Spot Gold Bullion" },
    asset: "COMMOD",
    last: 2678.5,
    bid: 2678.2,
    ask: 2678.8,
    pct: 0.74,
    volNum: 41200,
    volLabel: "$41.2B",
    decimals: 2,
    spreadBps: "2.2 BP",
  },
  {
    symbol: "CL1",
    name: { zh: "WTI 原油主力合约", en: "WTI Crude Front Month" },
    asset: "COMMOD",
    last: 69.44,
    bid: 69.42,
    ask: 69.46,
    pct: -1.25,
    volNum: 36800,
    volLabel: "36.8M",
    decimals: 2,
    spreadBps: "5.7 BP",
  },
];

function buildLadder(base: number, decimals: number, side: "BID" | "ASK"): BbgOrderbookLevel[] {
  const step = decimals >= 4 ? 0.0002 : decimals === 3 ? 0.002 : base > 1000 ? 0.4 : 0.03;
  const sizes = [9.2, 14.5, 19.8, 16.4, 24.6];
  let cum = 0;
  return sizes.map((sz, i) => {
    cum += sz;
    const px = side === "BID" ? base - i * step : base + i * step;
    return {
      price: px.toFixed(decimals),
      size: `${sz.toFixed(1)}M`,
      total: `${cum.toFixed(1)}M`,
      depthPct: Math.min(100, Math.round((cum / 84.5) * 100)),
    };
  });
}

export default function BloombergQuantWorkspace({ locale = "zh" }: { locale?: BbgLocale }) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<BlotterInstrument[]>(INITIAL_INSTRUMENTS);
  const [assetFilter, setAssetFilter] = React.useState<AssetClass>("ALL");
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortField>("pct");
  const [sortDesc, setSortDesc] = React.useState(true);
  const [selectedSymbol, setSelectedSymbol] = React.useState("NVQ");
  const [orderSide, setOrderSide] = React.useState<"BUY" | "SELL">("BUY");
  const [orderQty, setOrderQty] = React.useState("25000");
  const [orderLimit, setOrderLimit] = React.useState("142.84");
  const [orderError, setOrderError] = React.useState<string | undefined>(undefined);
  const [routing, setRouting] = React.useState(false);
  const [fills, setFills] = React.useState<string[]>([
    isZh
      ? "16:40:12 · BUY 15,000 NVQ @ 142.40 [FILLED · NY4]"
      : "16:40:12 · BUY 15,000 NVQ @ 142.40 [FILLED · NY4]",
  ]);
  const [flashTick, setFlashTick] = React.useState<Record<string, "up" | "down">>({});

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => (assetFilter === "ALL" ? true : r.asset === assetFilter))
      .filter(
        (r) =>
          !q ||
          r.symbol.toLowerCase().includes(q) ||
          r.name.zh.toLowerCase().includes(q) ||
          r.name.en.toLowerCase().includes(q) ||
          r.asset.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        const dir = sortDesc ? -1 : 1;
        if (sortBy === "symbol") return a.symbol.localeCompare(b.symbol) * dir;
        if (sortBy === "last") return (a.last - b.last) * dir;
        if (sortBy === "vol") return (a.volNum - b.volNum) * dir;
        return (a.pct - b.pct) * dir;
      });
  }, [rows, assetFilter, query, sortBy, sortDesc]);

  const activeInst = rows.find((r) => r.symbol === selectedSymbol) ?? rows[0];

  const handleSelectRow = (inst: BlotterInstrument) => {
    setSelectedSymbol(inst.symbol);
    setOrderLimit(inst.bid.toFixed(inst.decimals));
    setOrderError(undefined);
  };

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortDesc((d) => !d);
    } else {
      setSortBy(field);
      setSortDesc(true);
    }
  };

  const simulateMarketTick = () => {
    const nextFlashes: Record<string, "up" | "down"> = {};
    setRows((prev) =>
      prev.map((item, idx) => {
        const up = (idx + fills.length) % 2 === 0;
        const deltaStep =
          item.decimals >= 4 ? 0.0004 : item.decimals === 3 ? 0.003 : item.last > 1000 ? 1.2 : 0.18;
        const delta = up ? deltaStep : -deltaStep;
        nextFlashes[item.symbol] = up ? "up" : "down";
        return {
          ...item,
          last: Number((item.last + delta).toFixed(item.decimals)),
          bid: Number((item.bid + delta).toFixed(item.decimals)),
          ask: Number((item.ask + delta).toFixed(item.decimals)),
          pct: Number((item.pct + (up ? 0.12 : -0.11)).toFixed(2)),
        };
      })
    );
    setFlashTick(nextFlashes);
  };

  const submitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyNum = Number(orderQty);
    const pxNum = Number(orderLimit);
    if (!Number.isFinite(qtyNum) || qtyNum <= 0) {
      setOrderError(isZh ? "委托数量必须为正整数。" : "ORDER QUANTITY MUST BE A POSITIVE INTEGER.");
      return;
    }
    if (!Number.isFinite(pxNum) || pxNum <= 0) {
      setOrderError(isZh ? "请输入有效限价数值。" : "ENTER A VALID LIMIT PRICE.");
      return;
    }
    setOrderError(undefined);
    setRouting(true);
    window.setTimeout(() => {
      setRouting(false);
      const stamp = `16:42:${String(10 + fills.length).padStart(2, "0")}`;
      setFills((prev) => [
        `${stamp} · ${orderSide} ${qtyNum.toLocaleString()} ${activeInst.symbol} @ ${pxNum.toFixed(activeInst.decimals)} [ACK · DMA]`,
        ...prev.slice(0, 4),
      ]);
    }, 240);
  };

  const resetFilters = () => {
    setAssetFilter("ALL");
    setQuery("");
  };

  const counts = {
    ALL: rows.length,
    EQUITY: rows.filter((r) => r.asset === "EQUITY").length,
    RATES: rows.filter((r) => r.asset === "RATES").length,
    FX: rows.filter((r) => r.asset === "FX").length,
    COMMOD: rows.filter((r) => r.asset === "COMMOD").length,
  };

  return (
    <div className="bbg-root min-h-full w-full overflow-x-hidden p-3 sm:p-5">
      <div className="mx-auto max-w-7xl space-y-3">
        {/* Top Blotter Ribbon */}
        <header
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-3 py-2"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <QuantWireMark className="h-6 w-6 shrink-0" />
            <div className="min-w-0">
              <div className="bbg-mono flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase">
                <span>{isZh ? "多资产监控与下单终端" : "MULTI-ASSET BLOTTER & DMA TICKET"}</span>
                <BbgBadge tone="amber">PORT / BLOT &lt;GO&gt;</BbgBadge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BbgButton variant="panel" size="sm" onClick={simulateMarketTick}>
              <BbgIcon icon={Zap} size="xs" />
              <span>{isZh ? "模拟实时跳价" : "PULSE LIVE TICKS"}</span>
            </BbgButton>
            <BbgBadge tone="bid">
              <BbgIcon icon={Activity} size="xs" />
              <span>{isZh ? "撮合延迟 0.9ms" : "DMA 0.9MS"}</span>
            </BbgBadge>
          </div>
        </header>

        {/* Filter & Asset Class Bar */}
        <div
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule)",
          }}
          className="border"
        >
          <div className="flex flex-col justify-between gap-2 p-2.5 sm:flex-row sm:items-center">
            <BbgTabs
              value={assetFilter}
              onChange={setAssetFilter}
              items={[
                { id: "ALL", label: isZh ? "全部" : "ALL", count: counts.ALL },
                { id: "EQUITY", label: isZh ? "股票" : "EQUITY", count: counts.EQUITY },
                { id: "RATES", label: isZh ? "利率债" : "RATES", count: counts.RATES },
                { id: "FX", label: isZh ? "外汇" : "FX", count: counts.FX },
                { id: "COMMOD", label: isZh ? "大宗" : "COMMOD", count: counts.COMMOD },
              ]}
              className="border-b-0"
            />
            <div className="w-full min-w-0 sm:w-64">
              <BbgInput
                prefixCode="FLT"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "按代码/资产名过滤 (如 NVQ)..." : "Filter ticker or asset..."}
              />
            </div>
          </div>
        </div>

        {/* Main Split Workspace: Left Table + Right L2 Depth & Order Ticket */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Left: High-Density Sortable Market Blotter */}
          <BbgPanel
            code="QW 210"
            title={isZh ? "实时资产行情表" : "LIVE MULTI-ASSET WATCHLIST"}
            rightSlot={
              <span className="bbg-mono text-[10px] text-[var(--bbg-ink-muted)]">
                {filtered.length} / {rows.length} {isZh ? "标的" : "ROWS"}
              </span>
            }
            className="lg:col-span-7"
            bodyClassName="p-0"
          >
            {filtered.length === 0 ? (
              /* Mandatory Empty State Recovery */
              <div className="p-6 text-center">
                <div
                  style={{
                    backgroundColor: "var(--bbg-bg-cmd)",
                    borderColor: "var(--bbg-rule-strong)",
                  }}
                  className="mx-auto max-w-md border border-dashed p-5"
                >
                  <div className="bbg-mono flex items-center justify-center gap-2 text-xs font-bold uppercase text-[var(--bbg-amber-text)]">
                    <BbgIcon icon={Search} size="sm" />
                    <span>
                      {isZh ? "盘面检索无匹配标的 (0 ROWS)" : "NO MATCHING INSTRUMENTS (0 ROWS)"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[var(--bbg-ink-muted)]">
                    {isZh
                      ? `未找到与 "${query}" 及分类 [${assetFilter}] 匹配的证券代码，请清除过滤条件恢复实时行情。`
                      : `No securities matched "${query}" under [${assetFilter}]. Reset filters to restore the full desk blotter.`}
                  </p>
                  <div className="mt-4 flex justify-center">
                    <BbgButton variant="go" size="sm" onClick={resetFilters}>
                      <BbgIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "恢复全部行情 <GO>" : "RESET BLOTTER <GO>"}</span>
                    </BbgButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="bbg-mono w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--bbg-bg-surface)",
                        borderColor: "var(--bbg-rule)",
                      }}
                      className="border-b text-[10px] font-bold tracking-[0.06em] uppercase text-[var(--bbg-ink-muted)]"
                    >
                      <th className="px-2.5 py-2">
                        <button
                          type="button"
                          onClick={() => toggleSort("symbol")}
                          className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--bbg-amber-text)]"
                        >
                          <span>{isZh ? "代码" : "TICKER"}</span>
                          <BbgIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                      <th className="px-2 py-2">{isZh ? "资产" : "CLASS"}</th>
                      <th className="px-2 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort("last")}
                          className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--bbg-amber-text)]"
                        >
                          <span>{isZh ? "最新价" : "LAST"}</span>
                          <BbgIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                      <th className="px-2 py-2 text-right">{isZh ? "买 / 卖" : "BID / ASK"}</th>
                      <th className="px-2 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort("pct")}
                          className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--bbg-amber-text)]"
                        >
                          <span>{isZh ? "涨跌幅" : "CHG%"}</span>
                          <BbgIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                      <th className="px-2.5 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggleSort("vol")}
                          className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--bbg-amber-text)]"
                        >
                          <span>{isZh ? "成交量" : "VOL"}</span>
                          <BbgIcon icon={ArrowUpDown} size="xs" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--bbg-rule-faint)]">
                    {filtered.map((item) => {
                      const isSel = item.symbol === activeInst.symbol;
                      const flash = flashTick[item.symbol];
                      return (
                        <tr
                          key={item.symbol}
                          onClick={() => handleSelectRow(item)}
                          style={{
                            backgroundColor: isSel ? "var(--bbg-amber-soft)" : undefined,
                          }}
                          className={[
                            "cursor-pointer hover:bg-[var(--bbg-bg-hover)]",
                            flash === "up"
                              ? "bbg-flash-bid"
                              : flash === "down"
                                ? "bbg-flash-ask"
                                : "",
                          ].join(" ")}
                        >
                          <td className="px-2.5 py-2">
                            <div className="font-bold text-[var(--bbg-amber-text)]">
                              {item.symbol}
                            </div>
                            <div className="font-sans text-[10px] text-[var(--bbg-ink-muted)]">
                              {isZh ? item.name.zh : item.name.en}
                            </div>
                          </td>
                          <td className="px-2 py-2">
                            <BbgBadge tone="muted">{item.asset}</BbgBadge>
                          </td>
                          <td className="px-2 py-2 text-right font-bold text-[var(--bbg-ink)]">
                            {item.last.toFixed(item.decimals)}
                          </td>
                          <td className="px-2 py-2 text-right text-[11px]">
                            <span className="text-[var(--bbg-bid-text)]">
                              {item.bid.toFixed(item.decimals)}
                            </span>
                            <span className="px-1 text-[var(--bbg-ink-muted)]">/</span>
                            <span className="text-[var(--bbg-ask-text)]">
                              {item.ask.toFixed(item.decimals)}
                            </span>
                          </td>
                          <td
                            className={`px-2 py-2 text-right font-bold ${
                              item.pct >= 0
                                ? "text-[var(--bbg-bid-text)]"
                                : "text-[var(--bbg-ask-text)]"
                            }`}
                          >
                            {item.pct >= 0 ? `+${item.pct.toFixed(2)}%` : `${item.pct.toFixed(2)}%`}
                          </td>
                          <td className="px-2.5 py-2 text-right text-[var(--bbg-ink-secondary)]">
                            {item.volLabel}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </BbgPanel>

          {/* Right: Linked L2 Orderbook + Quick Execution Ticket */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <BbgPanel
              code="QW 211"
              title={`${activeInst.symbol} · ${isZh ? "实时五档盘口" : "L2 BOOK DEPTH"}`}
              accentHeader
            >
              <BbgOrderbookDepth
                symbol={`${activeInst.symbol} ${activeInst.asset}`}
                midPrice={activeInst.last.toFixed(activeInst.decimals)}
                spreadBps={activeInst.spreadBps}
                bids={buildLadder(activeInst.bid, activeInst.decimals, "BID")}
                asks={buildLadder(activeInst.ask, activeInst.decimals, "ASK")}
                onSelectLevel={(side, lvl) => {
                  setOrderSide(side === "BID" ? "BUY" : "SELL");
                  setOrderLimit(lvl.price);
                  setOrderError(undefined);
                }}
                locale={locale}
              />
            </BbgPanel>

            <BbgPanel
              code="QW 212"
              title={isZh ? "快速指令票据 (DMA)" : "DIRECT MARKET ORDER TICKET"}
              rightSlot={
                <span className="bbg-mono inline-flex items-center gap-1 text-[10px] text-[var(--bbg-ink-muted)]">
                  <BbgIcon icon={SlidersHorizontal} size="xs" />
                  <span>ALGO: VWAP</span>
                </span>
              }
            >
              <form onSubmit={submitOrder} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <BbgButton
                    variant={orderSide === "BUY" ? "bid" : "outline"}
                    size="sm"
                    onClick={() => setOrderSide("BUY")}
                  >
                    {isZh ? `买入 ${activeInst.symbol}` : `BUY ${activeInst.symbol}`}
                  </BbgButton>
                  <BbgButton
                    variant={orderSide === "SELL" ? "ask" : "outline"}
                    size="sm"
                    onClick={() => setOrderSide("SELL")}
                  >
                    {isZh ? `卖出 ${activeInst.symbol}` : `SELL ${activeInst.symbol}`}
                  </BbgButton>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <BbgInput
                    label={isZh ? "数量 QTY" : "QUANTITY"}
                    prefixCode="SH"
                    value={orderQty}
                    onChange={(e) => setOrderQty(e.target.value)}
                  />
                  <BbgInput
                    label={isZh ? "限价 LIMIT" : "LIMIT PX"}
                    prefixCode="PX"
                    value={orderLimit}
                    onChange={(e) => setOrderLimit(e.target.value)}
                    error={orderError}
                  />
                </div>

                <BbgButton
                  type="submit"
                  variant={orderSide === "BUY" ? "bid" : "ask"}
                  loading={routing}
                  className="w-full"
                >
                  <BbgIcon icon={Send} size="xs" />
                  <span>
                    {isZh
                      ? `路由 ${orderSide === "BUY" ? "买单" : "卖单"} <GO>`
                      : `ROUTE ${orderSide} ORDER <GO>`}
                  </span>
                </BbgButton>
              </form>

              <div
                style={{ borderColor: "var(--bbg-rule)" }}
                className="mt-3 space-y-1 border-t pt-2.5"
              >
                <div className="bbg-mono text-[10px] font-bold uppercase text-[var(--bbg-ink-muted)]">
                  {isZh ? "最近成交回报 FILLS" : "RECENT EXECUTION FILLS"}
                </div>
                {fills.map((entry, idx) => (
                  <div
                    key={`${entry}-${idx}`}
                    className="bbg-mono flex items-center gap-1.5 text-[10px] text-[var(--bbg-bid-text)]"
                  >
                    <BbgIcon icon={Check} size="xs" />
                    <span className="truncate">{entry}</span>
                  </div>
                ))}
              </div>
            </BbgPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
