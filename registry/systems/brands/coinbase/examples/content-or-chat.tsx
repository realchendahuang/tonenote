import { ArrowDownRight, ArrowUpRight, Clock } from "lucide-react";
import * as React from "react";
import {
  COINBASE_ASSETS,
  type CoinbaseAssetCode,
  CoinbaseAssetEmblem,
  CoinbaseBadge,
  CoinbaseCard,
  CoinbaseIcon,
  formatUsd,
} from "../primitives";

type Timeframe = "1H" | "1D" | "1W" | "1M" | "1Y";

const TIMEFRAME_CURVES: Record<
  CoinbaseAssetCode,
  Record<Timeframe, { delta: number; pts: number[] }>
> = {
  BTC: {
    "1H": { delta: 0.42, pts: [93880, 93940, 93910, 94050, 94110, 94090, 94195, 94280.5] },
    "1D": { delta: 4.28, pts: [90410, 91120, 90880, 92040, 92680, 92310, 93620, 94280.5] },
    "1W": { delta: 8.91, pts: [86550, 87400, 88920, 88210, 90500, 91880, 93140, 94280.5] },
    "1M": { delta: 14.6, pts: [82240, 84100, 83600, 86900, 89200, 90400, 92900, 94280.5] },
    "1Y": { delta: 62.4, pts: [58050, 64200, 61800, 71400, 76900, 83500, 89800, 94280.5] },
  },
  ETH: {
    "1H": { delta: -0.26, pts: [3422, 3425, 3419, 3421, 3416, 3418, 3414, 3412.8] },
    "1D": { delta: -1.14, pts: [3452, 3468, 3459, 3440, 3448, 3431, 3420, 3412.8] },
    "1W": { delta: 3.44, pts: [3299, 3325, 3340, 3318, 3375, 3392, 3425, 3412.8] },
    "1M": { delta: 9.18, pts: [3125, 3190, 3240, 3210, 3310, 3365, 3440, 3412.8] },
    "1Y": { delta: 28.5, pts: [2655, 2810, 2740, 2980, 3120, 3260, 3380, 3412.8] },
  },
  SOL: {
    "1H": { delta: 0.94, pts: [216.4, 216.8, 216.6, 217.2, 217.5, 217.9, 218.1, 218.45] },
    "1D": { delta: 6.72, pts: [204.7, 206.1, 205.8, 209.4, 211.8, 214.2, 216.0, 218.45] },
    "1W": { delta: 12.8, pts: [193.6, 196.2, 198.4, 201.1, 205.9, 210.4, 214.8, 218.45] },
    "1M": { delta: 21.3, pts: [180.1, 185.5, 188.2, 194.6, 202.0, 208.8, 213.5, 218.45] },
    "1Y": { delta: 84.2, pts: [118.6, 134.0, 146.5, 162.4, 179.2, 194.0, 209.1, 218.45] },
  },
  USDC: {
    "1H": { delta: 0.0, pts: [1, 1, 1, 1, 1, 1, 1, 1] },
    "1D": { delta: 0.01, pts: [0.9999, 1, 1, 1.0001, 1, 1, 1, 1] },
    "1W": { delta: 0.0, pts: [1, 1, 0.9999, 1, 1.0001, 1, 1, 1] },
    "1M": { delta: 0.0, pts: [1, 1, 1, 1, 1, 1, 1, 1] },
    "1Y": { delta: 0.0, pts: [1, 1, 1, 1, 1, 1, 1, 1] },
  },
  AVAX: {
    "1H": { delta: -0.52, pts: [41.84, 41.82, 41.79, 41.75, 41.76, 41.7, 41.66, 41.62] },
    "1D": { delta: -2.45, pts: [42.66, 42.5, 42.38, 42.19, 42.24, 41.95, 41.8, 41.62] },
    "1W": { delta: -4.1, pts: [43.4, 43.2, 42.9, 42.6, 42.8, 42.2, 41.9, 41.62] },
    "1M": { delta: 5.2, pts: [39.56, 40.1, 40.8, 41.4, 42.6, 42.1, 41.9, 41.62] },
    "1Y": { delta: 18.4, pts: [35.15, 36.8, 37.9, 39.2, 41.0, 42.4, 42.0, 41.62] },
  },
  LINK: {
    "1H": { delta: 0.64, pts: [18.82, 18.84, 18.83, 18.86, 18.89, 18.9, 18.92, 18.94] },
    "1D": { delta: 3.16, pts: [18.36, 18.42, 18.48, 18.55, 18.62, 18.71, 18.85, 18.94] },
    "1W": { delta: 7.4, pts: [17.63, 17.8, 17.95, 18.12, 18.34, 18.51, 18.74, 18.94] },
    "1M": { delta: 11.8, pts: [16.94, 17.2, 17.5, 17.85, 18.1, 18.45, 18.7, 18.94] },
    "1Y": { delta: 41.2, pts: [13.41, 14.2, 15.1, 16.0, 16.8, 17.6, 18.3, 18.94] },
  },
};

const RECENT_FILLS = [
  {
    id: "ord-1",
    side: "buy" as const,
    asset: "BTC" as const,
    qty: "0.0420 BTC",
    usd: "$3,959.78",
    time: "14:28:11",
  },
  {
    id: "ord-2",
    side: "sell" as const,
    asset: "ETH" as const,
    qty: "1.2500 ETH",
    usd: "$4,266.00",
    time: "14:27:49",
  },
  {
    id: "ord-3",
    side: "buy" as const,
    asset: "SOL" as const,
    qty: "18.500 SOL",
    usd: "$4,041.33",
    time: "14:27:02",
  },
  {
    id: "ord-4",
    side: "buy" as const,
    asset: "LINK" as const,
    qty: "95.000 LINK",
    usd: "$1,799.30",
    time: "14:26:18",
  },
];

export default function CoinbaseContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [assetCode, setAssetCode] = React.useState<CoinbaseAssetCode>("BTC");
  const [tf, setTf] = React.useState<Timeframe>("1D");
  const [activeIdx, setActiveIdx] = React.useState<number>(7);

  const asset = COINBASE_ASSETS[assetCode];
  const series = TIMEFRAME_CURVES[assetCode][tf];
  const up = series.delta >= 0;
  const pts = series.pts;
  const safeIdx = Math.min(activeIdx, pts.length - 1);
  const inspectedPrice = pts[safeIdx] ?? asset.price;

  const width = 560;
  const height = 172;
  const padX = 12;
  const padY = 16;
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const span = max - min || 1;
  const chartPoints = pts.map((val, idx) => {
    const x = padX + (idx / (pts.length - 1)) * (width - padX * 2);
    const y = height - padY - ((val - min) / span) * (height - padY * 2);
    return { x, y, val, idx };
  });
  const polyline = chartPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${padX},${height - 2} ${polyline} ${width - padX},${height - 2}`;
  const activePt = chartPoints[safeIdx] ?? chartPoints[chartPoints.length - 1]!;
  const stroke = up ? "var(--cbs-positive)" : "var(--cbs-negative)";

  return (
    <div
      style={{
        backgroundColor: "var(--cbs-bg-canvas)",
        color: "var(--cbs-ink)",
        fontFamily: "var(--cbs-font-sans)",
      }}
      className="min-w-0 space-y-5 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Asset Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(["BTC", "ETH", "SOL", "LINK", "AVAX"] as const).map((code) => {
          const active = code === assetCode;
          return (
            <button
              key={code}
              type="button"
              onClick={() => {
                setAssetCode(code);
                setActiveIdx(7);
              }}
              style={{
                backgroundColor: active ? "var(--cbs-blue)" : "var(--cbs-bg-subtle)",
                color: active ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink)",
                borderRadius: "var(--cbs-radius-pill)",
              }}
              className="inline-flex cursor-pointer items-center gap-2 px-3.5 py-1.5 text-xs font-bold transition-colors"
            >
              <CoinbaseAssetEmblem code={code} size={18} />
              <span>{code}</span>
            </button>
          );
        })}
      </div>

      {/* Main Price Chart Card */}
      <CoinbaseCard radius="xl" className="space-y-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2.5">
              <CoinbaseAssetEmblem code={assetCode} size={32} />
              <h1
                style={{ fontFamily: "var(--cbs-font-display)" }}
                className="text-lg font-extrabold tracking-tight"
              >
                {isZh ? asset.name.zh : asset.name.en}
              </h1>
              <span
                style={{ color: "var(--cbs-ink-muted)" }}
                className="font-mono text-sm font-bold"
              >
                {asset.code}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <div
                style={{ fontFamily: "var(--cbs-font-display)" }}
                className="cbs-tabular text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {formatUsd(inspectedPrice)}
              </div>
              <span
                style={{ color: up ? "var(--cbs-positive-ink)" : "var(--cbs-negative-ink)" }}
                className="cbs-tabular inline-flex items-center gap-0.5 text-sm font-bold"
              >
                <CoinbaseIcon icon={up ? ArrowUpRight : ArrowDownRight} size="sm" />
                {up ? "+" : ""}
                {series.delta.toFixed(2)}% ({tf})
              </span>
            </div>
          </div>

          {/* Timeframe Pill Group */}
          <div
            style={{
              backgroundColor: "var(--cbs-bg-subtle)",
              borderRadius: "var(--cbs-radius-pill)",
            }}
            className="inline-flex items-center gap-1 p-1"
          >
            {(["1H", "1D", "1W", "1M", "1Y"] as const).map((item) => {
              const active = tf === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setTf(item);
                    setActiveIdx(7);
                  }}
                  style={{
                    backgroundColor: active ? "var(--cbs-bg-card)" : "transparent",
                    color: active ? "var(--cbs-blue-ink)" : "var(--cbs-ink-muted)",
                    borderRadius: "var(--cbs-radius-pill)",
                  }}
                  className="cursor-pointer px-3 py-1 font-mono text-xs font-bold transition-colors"
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive SVG Price Curve with Clickable Scrubber Nodes */}
        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-44 w-full"
            role="img"
            aria-label={`${asset.code} ${tf} price chart`}
          >
            <defs>
              <linearGradient id="cbs-chart-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={stroke} stopOpacity="0.2" />
                <stop offset="100%" stopColor={stroke} stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points={area} fill="url(#cbs-chart-grad)" />
            <line
              x1={activePt.x}
              y1={padY}
              x2={activePt.x}
              y2={height - padY}
              stroke="var(--cbs-border-strong)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <polyline
              points={polyline}
              fill="none"
              stroke={stroke}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {chartPoints.map((pt) => {
              const selected = pt.idx === safeIdx;
              return (
                <g key={pt.idx} onClick={() => setActiveIdx(pt.idx)} className="cursor-pointer">
                  <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={selected ? "5" : "2.6"}
                    fill={selected ? stroke : "var(--cbs-bg-card)"}
                    stroke={stroke}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
          <div
            style={{ color: "var(--cbs-ink-muted)" }}
            className="mt-1 flex items-center justify-between text-[11px]"
          >
            <span>
              {isZh
                ? "点击曲线上任意采样点检视历史价格"
                : "Click any node along the curve to scrub quote"}
            </span>
            <span className="cbs-tabular font-mono">
              {isZh ? `采样点 #${safeIdx + 1}` : `Sample #${safeIdx + 1}`}
            </span>
          </div>
        </div>

        {/* Market Fundamentals Strip */}
        <div
          style={{ borderColor: "var(--cbs-border)" }}
          className="grid grid-cols-2 gap-4 border-t pt-4 sm:grid-cols-4"
        >
          {[
            { label: isZh ? "流通市值" : "Market Cap", value: asset.marketCap },
            { label: isZh ? "24h 成交额" : "24h Volume", value: asset.volume24h },
            { label: isZh ? "周期区间低点" : "Period Low", value: formatUsd(min) },
            { label: isZh ? "周期区间高点" : "Period High", value: formatUsd(max) },
          ].map((stat) => (
            <div key={stat.label} className="min-w-0">
              <div style={{ color: "var(--cbs-ink-muted)" }} className="text-[11px] font-medium">
                {stat.label}
              </div>
              <div className="cbs-tabular mt-0.5 text-sm font-bold">{stat.value}</div>
            </div>
          ))}
        </div>
      </CoinbaseCard>

      {/* Recent Spot Fills Feed */}
      <CoinbaseCard className="overflow-hidden">
        <div
          style={{ borderColor: "var(--cbs-border)", backgroundColor: "var(--cbs-bg-subtle)" }}
          className="flex items-center justify-between border-b px-4 py-3"
        >
          <h2 style={{ fontFamily: "var(--cbs-font-display)" }} className="text-sm font-bold">
            {isZh ? "实时现货成交流水" : "Live Spot Order Fills"}
          </h2>
          <CoinbaseBadge tone="blue" dot pulse>
            {isZh ? "撮合正常" : "ENGINE LIVE"}
          </CoinbaseBadge>
        </div>
        <div className="divide-y divide-[var(--cbs-border)]">
          {RECENT_FILLS.map((fill) => (
            <div
              key={fill.id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <CoinbaseBadge tone={fill.side === "buy" ? "positive" : "negative"}>
                  {fill.side === "buy" ? (isZh ? "买入" : "BUY") : isZh ? "卖出" : "SELL"}
                </CoinbaseBadge>
                <span className="cbs-tabular font-mono font-bold">{fill.qty}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="cbs-tabular font-bold">{fill.usd}</span>
                <span
                  style={{ color: "var(--cbs-ink-muted)" }}
                  className="cbs-tabular inline-flex items-center gap-1 font-mono text-[11px]"
                >
                  <CoinbaseIcon icon={Clock} size="xs" />
                  {fill.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CoinbaseCard>
    </div>
  );
}
