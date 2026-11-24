import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  ShieldCheck,
  TrendingUp,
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

const FEATURED_CODES: CoinbaseAssetCode[] = ["BTC", "ETH", "SOL", "LINK", "AVAX"];

export default function CoinbaseLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedCode, setSelectedCode] = React.useState<CoinbaseAssetCode>("BTC");
  const [usdInput, setUsdInput] = React.useState("500");
  const [previewing, setPreviewing] = React.useState(false);
  const [orderDone, setOrderDone] = React.useState(false);

  const activeAsset = COINBASE_ASSETS[selectedCode];
  const usdNum = Math.max(0, Number(usdInput) || 0);
  const feeUsd = usdNum > 0 ? Math.max(0.99, usdNum * 0.0049) : 0;
  const netUsd = Math.max(0, usdNum - feeUsd);
  const receiveQty = activeAsset.price > 0 ? netUsd / activeAsset.price : 0;

  const handleQuickBuy = () => {
    if (usdNum < 10) return;
    setPreviewing(true);
    setOrderDone(false);
    window.setTimeout(() => {
      setPreviewing(false);
      setOrderDone(true);
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbs-bg-canvas)",
        color: "var(--cbs-ink)",
        fontFamily: "var(--cbs-font-sans)",
      }}
      className="min-w-0 overflow-x-hidden"
    >
      {/* Stark Minimal Financial Navbar */}
      <header
        style={{ borderColor: "var(--cbs-border)", backgroundColor: "var(--cbs-bg-canvas)" }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ClearVaultMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--cbs-font-display)" }}
              className="truncate text-base font-extrabold tracking-tight"
            >
              {isZh ? "澄库 ClearVault" : "ClearVault"}
            </span>
          </div>
          <nav
            style={{ color: "var(--cbs-ink-secondary)" }}
            className="hidden items-center gap-6 text-xs font-semibold md:flex"
          >
            <span>{isZh ? "探索行情" : "Explore"}</span>
            <span>{isZh ? "现货交易" : "Spot Trade"}</span>
            <span>{isZh ? "机构托管" : "Institutional"}</span>
            <span>{isZh ? "安全审计" : "Security"}</span>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <CoinbaseButton variant="secondary" size="sm">
              {isZh ? "登录" : "Sign in"}
            </CoinbaseButton>
            <CoinbaseButton variant="blue" size="sm">
              {isZh ? "立即开户" : "Get started"}
            </CoinbaseButton>
          </div>
        </div>
      </header>

      {/* Hero Split: Stark Statement + Embedded Live Quick-Buy Ticket */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <CoinbaseBadge tone="blue" dot pulse>
                {isZh ? "1:1 资产托管 · 实时链上审计" : "1:1 Audited Custody · Zero Hidden Spread"}
              </CoinbaseBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--cbs-font-display)" }}
              className="text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-5xl"
            >
              {isZh
                ? "明晰、克制、值得托付的数字资产交易平台。"
                : "The future of digital finance, built on stark clarity."}
            </h1>

            <p
              style={{ color: "var(--cbs-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "在澄库数字资产以等宽精准报价买卖比特币、以太坊与主流加密资产。每一笔订单费率透明拆解，资产 98% 存放在离线冷存储金库。"
                : "Buy, sell, and custody Bitcoin, Ethereum, and institutional assets with real-time tabular pricing, itemized spot fees, and 98% air-gapped cold storage."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <CoinbaseButton variant="blue" size="lg">
                {isZh ? "开启现货交易" : "Start Trading"}
                <CoinbaseIcon icon={ArrowRight} size="sm" />
              </CoinbaseButton>
              <CoinbaseButton variant="outline" size="lg">
                {isZh ? "查看储备证明" : "Verify Reserves"}
              </CoinbaseButton>
            </div>

            <div
              style={{ borderColor: "var(--cbs-border)" }}
              className="grid grid-cols-3 gap-4 border-t pt-5"
            >
              {[
                { val: "$248B", label: isZh ? "季度现货成交" : "Quarterly Volume" },
                { val: "98.0%", label: isZh ? "离线冷库比例" : "Cold Storage" },
                { val: "100+", label: isZh ? "合规支持地区" : "Supported Regions" },
              ].map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--cbs-font-display)" }}
                    className="cbs-tabular text-xl font-extrabold sm:text-2xl"
                  >
                    {stat.val}
                  </div>
                  <div style={{ color: "var(--cbs-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Live Quick-Buy Card */}
          <div className="min-w-0 lg:col-span-5">
            <CoinbaseCard radius="xl" elevated className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CoinbaseAssetEmblem code={selectedCode} size={32} />
                  <div>
                    <div className="text-sm font-bold">
                      {isZh ? `即时买入 ${activeAsset.name.zh}` : `Buy ${activeAsset.name.en}`}
                    </div>
                    <div style={{ color: "var(--cbs-ink-muted)" }} className="cbs-tabular text-xs">
                      1 {activeAsset.code} = {formatUsd(activeAsset.price)}
                    </div>
                  </div>
                </div>
                <CoinbaseBadge tone={activeAsset.change24h >= 0 ? "positive" : "negative"}>
                  {activeAsset.change24h >= 0 ? "+" : ""}
                  {activeAsset.change24h.toFixed(2)}%
                </CoinbaseBadge>
              </div>

              <div
                style={{
                  backgroundColor: "var(--cbs-bg-subtle)",
                  borderColor: "var(--cbs-border)",
                  borderRadius: "var(--cbs-radius-md)",
                }}
                className="cbs-input-ring border p-3.5"
              >
                <div
                  style={{ color: "var(--cbs-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  {isZh ? "支付金额 (USD)" : "You pay (USD)"}
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-2xl font-extrabold text-[var(--cbs-ink-muted)]">$</span>
                  <input
                    type="number"
                    min="10"
                    step="10"
                    value={usdInput}
                    onChange={(e) => {
                      setUsdInput(e.target.value);
                      setOrderDone(false);
                    }}
                    aria-label={isZh ? "输入购买美元金额" : "USD purchase amount"}
                    className="cbs-tabular w-full min-w-0 bg-transparent text-2xl font-extrabold outline-none"
                  />
                  <select
                    aria-label={isZh ? "选择币种" : "Select asset"}
                    value={selectedCode}
                    onChange={(e) => {
                      setSelectedCode(e.target.value as CoinbaseAssetCode);
                      setOrderDone(false);
                    }}
                    style={{
                      backgroundColor: "var(--cbs-bg-card)",
                      borderColor: "var(--cbs-border-strong)",
                      borderRadius: "var(--cbs-radius-pill)",
                    }}
                    className="shrink-0 cursor-pointer border px-3 py-1.5 text-xs font-bold outline-none"
                  >
                    {FEATURED_CODES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preset Amount Pills */}
              <div className="flex flex-wrap gap-1.5">
                {["100", "500", "1000", "5000"].map((amt) => {
                  const active = usdInput === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setUsdInput(amt);
                        setOrderDone(false);
                      }}
                      style={{
                        backgroundColor: active ? "var(--cbs-blue-soft)" : "var(--cbs-bg-subtle)",
                        color: active ? "var(--cbs-blue-ink)" : "var(--cbs-ink-secondary)",
                        borderRadius: "var(--cbs-radius-pill)",
                      }}
                      className="cbs-tabular cursor-pointer px-3 py-1 text-xs font-bold transition-colors"
                    >
                      ${amt}
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--cbs-bg-subtle)",
                  borderRadius: "var(--cbs-radius-md)",
                }}
                className="space-y-1.5 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--cbs-ink-secondary)" }}>
                    {isZh ? "预计可得" : "Estimated receive"}
                  </span>
                  <span className="cbs-tabular font-mono font-bold">
                    {formatCrypto(receiveQty, selectedCode)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--cbs-ink-secondary)" }}>
                    {isZh ? "澄库透明手续费 (0.49%)" : "ClearVault fee (0.49%)"}
                  </span>
                  <span className="cbs-tabular font-mono font-semibold">{formatUsd(feeUsd)}</span>
                </div>
              </div>

              <CoinbaseButton
                variant="blue"
                size="lg"
                loading={previewing}
                disabled={usdNum < 10}
                onClick={handleQuickBuy}
                className="w-full"
              >
                {orderDone ? (
                  <>
                    <CoinbaseIcon icon={Check} size="sm" />
                    {isZh ? "试算订单已锁定" : "Quote Locked"}
                  </>
                ) : isZh ? (
                  `预览买入 ${selectedCode}`
                ) : (
                  `Preview Buy ${selectedCode}`
                )}
              </CoinbaseButton>
            </CoinbaseCard>
          </div>
        </div>
      </section>

      {/* Live Tradable Assets Table */}
      <section
        style={{ backgroundColor: "var(--cbs-bg-subtle)", borderColor: "var(--cbs-border)" }}
        className="border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CoinbaseIcon icon={TrendingUp} size="md" className="text-[var(--cbs-blue)]" />
              <h2
                style={{ fontFamily: "var(--cbs-font-display)" }}
                className="text-lg font-extrabold tracking-tight"
              >
                {isZh ? "实时现货行情" : "Live Spot Markets"}
              </h2>
            </div>
            <div
              style={{ color: "var(--cbs-ink-muted)" }}
              className="inline-flex items-center gap-1.5 text-xs"
            >
              <CoinbaseIcon icon={ShieldCheck} size="xs" className="text-[var(--cbs-positive)]" />
              <span>
                {isZh ? "点击任意资产切换右侧买单" : "Click any asset to load the quick-buy ticket"}
              </span>
            </div>
          </div>

          <CoinbaseCard className="overflow-hidden">
            <div className="divide-y divide-[var(--cbs-border)]">
              {FEATURED_CODES.map((code) => {
                const asset = COINBASE_ASSETS[code];
                const up = asset.change24h >= 0;
                const isSelected = code === selectedCode;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedCode(code)}
                    style={{
                      backgroundColor: isSelected ? "var(--cbs-blue-soft)" : "transparent",
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--cbs-bg-hover)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <CoinbaseAssetEmblem code={code} size={30} />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold">
                          {isZh ? asset.name.zh : asset.name.en}
                        </div>
                        <div
                          style={{ color: "var(--cbs-ink-muted)" }}
                          className="font-mono text-xs"
                        >
                          {asset.code} · {asset.marketCap}
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:block">
                      <CoinbaseSparkline
                        data={asset.spark}
                        positive={up}
                        width={92}
                        height={26}
                        showArea
                      />
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <div className="text-right">
                        <div className="cbs-tabular text-sm font-bold">
                          {formatUsd(asset.price)}
                        </div>
                        <div
                          style={{
                            color: up ? "var(--cbs-positive-ink)" : "var(--cbs-negative-ink)",
                          }}
                          className="cbs-tabular inline-flex items-center gap-0.5 text-xs font-bold"
                        >
                          <CoinbaseIcon icon={up ? ArrowUpRight : ArrowDownRight} size="xs" />
                          {up ? "+" : ""}
                          {asset.change24h.toFixed(2)}%
                        </div>
                      </div>
                      <span
                        style={{
                          backgroundColor: "var(--cbs-blue)",
                          color: "var(--cbs-ink-on-blue)",
                          borderRadius: "var(--cbs-radius-pill)",
                        }}
                        className="hidden px-3 py-1.5 text-xs font-bold md:inline-block"
                      >
                        {isZh ? "交易" : "Trade"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </CoinbaseCard>

          <div
            style={{ color: "var(--cbs-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs"
          >
            <div className="inline-flex items-center gap-2">
              <CoinbaseIcon icon={Lock} size="xs" />
              <span>
                {isZh
                  ? "澄库数字资产 · 1:1 储备金托管 · 支持 Base L2 即时低费清算"
                  : "ClearVault Exchange · 1:1 Audited Custody · Base L2 Instant Settlement"}
              </span>
            </div>
            <span className="font-mono text-[11px]">
              {isZh ? "SOC 2 Type II · ISO 27001" : "SOC 2 Type II · ISO 27001"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
