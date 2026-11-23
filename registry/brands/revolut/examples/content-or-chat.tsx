import {
  ArrowLeftRight,
  CheckCircle2,
  Coffee,
  CreditCard,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import * as React from "react";
import { RvlBadge, RvlButton, RvlCard, RvlIcon, VeloBankMark } from "../primitives";

type Timeframe = "1D" | "1W" | "1M" | "1Y";

const RATE_SERIES: Record<
  Timeframe,
  { points: number[]; delta: string; high: string; low: string }
> = {
  "1D": {
    points: [0.919, 0.9204, 0.9198, 0.9212, 0.922, 0.9215, 0.9224],
    delta: "+0.37%",
    high: "0.9231",
    low: "0.9188",
  },
  "1W": {
    points: [0.914, 0.9165, 0.9152, 0.9188, 0.9201, 0.9195, 0.9224],
    delta: "+0.92%",
    high: "0.9234",
    low: "0.9136",
  },
  "1M": {
    points: [0.908, 0.912, 0.9105, 0.916, 0.9142, 0.9198, 0.9224],
    delta: "+1.58%",
    high: "0.9240",
    low: "0.9072",
  },
  "1Y": {
    points: [0.895, 0.904, 0.918, 0.911, 0.925, 0.919, 0.9224],
    delta: "+3.06%",
    high: "0.9295",
    low: "0.8914",
  },
};

interface TapAlert {
  id: string;
  merchant: { zh: string; en: string };
  localPrice: string;
  usdSettled: string;
  roundUp: string;
  finish: string;
}

const INITIAL_ALERTS: TapAlert[] = [
  {
    id: "TAP-1",
    merchant: { zh: "巴黎玛黑区烘焙坊", en: "Boulangerie Le Marais" },
    localPrice: "€14.20",
    usdSettled: "$15.39",
    roundUp: "+$0.61",
    finish: "Metal ••8419",
  },
  {
    id: "TAP-2",
    merchant: { zh: "东京地铁 Suica 充值", en: "Tokyo Metro Suica Top-Up" },
    localPrice: "¥2,000",
    usdSettled: "$13.04",
    roundUp: "+$0.96",
    finish: "Chroma ••3920",
  },
];

const SIMULATED_TAPS: TapAlert[] = [
  {
    id: "TAP-3",
    merchant: { zh: "苏黎世中央车站咖啡", en: "Zurich HB Espresso Bar" },
    localPrice: "CHF 6.40",
    usdSettled: "$7.28",
    roundUp: "+$0.72",
    finish: "Metal ••8419",
  },
  {
    id: "TAP-4",
    merchant: { zh: "一次性虚拟卡 · 云端软件", en: "Disposable · SaaS Checkout" },
    localPrice: "£19.00",
    usdSettled: "$24.16",
    roundUp: "+$0.84",
    finish: "Disposable (Regenerated)",
  },
];

export default function RevolutContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tf, setTf] = React.useState<Timeframe>("1W");
  const [targetRate, setTargetRate] = React.useState(0.926);
  const [orderArmed, setOrderArmed] = React.useState(false);
  const [arming, setArming] = React.useState(false);
  const [alerts, setAlerts] = React.useState<TapAlert[]>(INITIAL_ALERTS);
  const [simIdx, setSimIdx] = React.useState(0);

  const series = RATE_SERIES[tf];
  const minV = Math.min(...series.points);
  const maxV = Math.max(...series.points);
  const range = Math.max(0.001, maxV - minV);

  const polylinePoints = series.points
    .map((pt, idx) => {
      const x = (idx / (series.points.length - 1)) * 280 + 10;
      const y = 96 - ((pt - minV) / range) * 76;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const handleArmOrder = () => {
    setArming(true);
    window.setTimeout(() => {
      setArming(false);
      setOrderArmed(true);
    }, 320);
  };

  const handleSimulateTap = () => {
    const nextItem = SIMULATED_TAPS[simIdx % SIMULATED_TAPS.length];
    const cloned: TapAlert = { ...nextItem, id: `${nextItem.id}-${Date.now()}` };
    setAlerts((prev) => [cloned, ...prev].slice(0, 5));
    setSimIdx((n) => n + 1);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rvl-bg-canvas)",
        color: "var(--rvl-ink)",
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Live FX Sparkline + Auto-Convert Target Order */}
        <RvlCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <VeloBankMark className="h-6 w-6" />
                <span
                  style={{ color: "var(--rvl-ink-muted)" }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  USD → EUR · {isZh ? "银行间实时汇率" : "INTERBANK LIVE FX"}
                </span>
              </div>
              <div className="rvl-balance-display text-4xl font-extrabold">0.9224 EUR</div>
            </div>
            <RvlBadge tone="positive" dot pulse>
              <RvlIcon icon={TrendingUp} size="xs" />
              <span>{series.delta}</span>
            </RvlBadge>
          </div>

          {/* Timeframe Switcher */}
          <div className="flex flex-wrap gap-1.5">
            {(["1D", "1W", "1M", "1Y"] as Timeframe[]).map((item) => {
              const active = tf === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTf(item)}
                  style={{
                    backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                    color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                  }}
                  className="rvl-pill-motion cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Clean-Room Vector FX Sparkline */}
          <div
            style={{
              backgroundColor: "var(--rvl-bg-subtle)",
              borderRadius: "var(--rvl-radius-md)",
            }}
            className="p-4"
          >
            <svg viewBox="0 0 300 110" className="h-32 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="rvlFxGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0075eb" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#0075eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`10,104 ${polylinePoints} 290,104`} fill="url(#rvlFxGrad)" />
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="#0075eb"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="290" cy="20" r="4.5" fill="#0075eb" />
            </svg>
            <div
              style={{ fontFamily: "var(--rvl-font-mono)", color: "var(--rvl-ink-muted)" }}
              className="rvl-tabular mt-2 flex items-center justify-between text-[11px]"
            >
              <span>
                {isZh ? "区间最低" : "LOW"} {series.low}
              </span>
              <span>
                {isZh ? "区间最高" : "HIGH"} {series.high}
              </span>
            </div>
          </div>

          {/* Auto-Convert Target Order */}
          <div
            style={{
              borderColor: "var(--rvl-border)",
              borderRadius: "var(--rvl-radius-md)",
            }}
            className="space-y-3 border p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold">
                {isZh ? "自动目标汇率换汇单 ($1,000)" : "Auto-Convert Target Order ($1,000)"}
              </span>
              <span
                style={{ fontFamily: "var(--rvl-font-mono)", color: "var(--rvl-cobalt-ink)" }}
                className="rvl-tabular font-bold"
              >
                1 USD = {targetRate.toFixed(4)} EUR
              </span>
            </div>
            <input
              type="range"
              min={0.915}
              max={0.94}
              step={0.0005}
              value={targetRate}
              onChange={(e) => {
                setTargetRate(Number(e.target.value));
                setOrderArmed(false);
              }}
              aria-label={isZh ? "目标汇率滑块" : "Target FX rate slider"}
              className="w-full accent-[#0075eb]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span style={{ color: "var(--rvl-ink-secondary)" }} className="rvl-tabular text-xs">
                {isZh ? "触发后预计到账：" : "Estimated arrival: "}
                <strong style={{ color: "var(--rvl-ink)" }}>
                  €{(1000 * targetRate).toFixed(2)}
                </strong>
              </span>
              <RvlButton variant="primary" size="sm" loading={arming} onClick={handleArmOrder}>
                <RvlIcon icon={orderArmed ? CheckCircle2 : ArrowLeftRight} size="xs" />
                <span>
                  {orderArmed
                    ? isZh
                      ? "目标单已生效"
                      : "Order armed"
                    : isZh
                      ? "设置自动换汇"
                      : "Arm auto-convert"}
                </span>
              </RvlButton>
            </div>
          </div>
        </RvlCard>

        {/* Right: Real-Time Tap-to-Pay Spend Notification Stream */}
        <RvlCard className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold tracking-tight">
                {isZh ? "实时刷卡入账流" : "Live Tap-to-Pay Stream"}
              </h2>
              <p style={{ color: "var(--rvl-ink-muted)" }} className="text-xs">
                {isZh ? "自动实时换汇并存入零钱口袋" : "Auto-FX conversion + spare-change round-up"}
              </p>
            </div>
            <RvlButton variant="cobalt" size="sm" onClick={handleSimulateTap}>
              <RvlIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "模拟刷卡" : "Simulate tap"}</span>
            </RvlButton>
          </div>

          <div className="space-y-2.5">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderRadius: "var(--rvl-radius-md)",
                  borderColor: "var(--rvl-border)",
                }}
                className="rvl-feed-in min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{ backgroundColor: "var(--rvl-bg-card)" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    >
                      <RvlIcon
                        icon={alert.finish.includes("Disposable") ? Zap : Coffee}
                        size="xs"
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{alert.merchant[locale]}</div>
                      <div
                        style={{ color: "var(--rvl-ink-muted)" }}
                        className="truncate font-mono text-[10px]"
                      >
                        {alert.finish}
                      </div>
                    </div>
                  </div>
                  <div className="rvl-tabular shrink-0 text-right">
                    <div className="text-xs font-bold">{alert.localPrice}</div>
                    <div style={{ color: "var(--rvl-ink-secondary)" }} className="text-[11px]">
                      {alert.usdSettled}
                    </div>
                  </div>
                </div>
                <div
                  style={{ borderColor: "var(--rvl-border)" }}
                  className="flex items-center justify-between border-t pt-2 text-[11px]"
                >
                  <span
                    style={{ color: "var(--rvl-positive-ink)" }}
                    className="inline-flex items-center gap-1 font-semibold"
                  >
                    <RvlIcon icon={Sparkles} size="xs" />
                    <span>
                      {isZh
                        ? `零钱宝已自动存入 ${alert.roundUp}`
                        : `Spare change saved ${alert.roundUp}`}
                    </span>
                  </span>
                  <span style={{ color: "var(--rvl-ink-muted)" }}>
                    <RvlIcon icon={CreditCard} size="xs" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RvlCard>
      </div>
    </div>
  );
}
