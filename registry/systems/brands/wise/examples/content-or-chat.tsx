import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  FastRailMark,
  formatWiseMoney,
  WISE_CURRENCIES,
  WiseBadge,
  WiseButton,
  WiseCard,
  type WiseCurrencyCode,
  WiseCurrencyEmblem,
  WiseIcon,
} from "../primitives";

interface TransferCase {
  id: string;
  reference: string;
  recipient: string;
  memo: { zh: string; en: string };
  from: WiseCurrencyCode;
  to: WiseCurrencyCode;
  sendAmount: number;
  fee: number;
  rate: number;
  recipientGets: number;
  bankHiddenCost: number;
  wireBrokerCost: number;
  eta: { zh: string; en: string };
}

const TRANSFERS: TransferCase[] = [
  {
    id: "berlin",
    reference: "FR-2026-88412",
    recipient: "Studio Kestrel Berlin GmbH",
    memo: { zh: "欧洲工业设计 Q2 里程碑付款", en: "Q2 Industrial Design Milestone" },
    from: "USD",
    to: "EUR",
    sendAmount: 5000,
    fee: 20.12,
    rate: 0.9214,
    recipientGets: 4588.46,
    bankHiddenCost: 192.4,
    wireBrokerCost: 118.5,
    eta: { zh: "预计 18 秒通过 SEPA Instant 到账", en: "Est. 18s via SEPA Instant" },
  },
  {
    id: "tokyo",
    reference: "FR-2026-91045",
    recipient: "Aoyama Optics Co., Ltd.",
    memo: { zh: "精密镜片样品采购款", en: "Precision Lens Prototype Order" },
    from: "GBP",
    to: "JPY",
    sendAmount: 3200,
    fee: 17.85,
    rate: 195.12,
    recipientGets: 620901,
    bankHiddenCost: 146.2,
    wireBrokerCost: 89.0,
    eta: { zh: "预计 4 分钟通过 Zengin 清算入账", en: "Est. 4 mins via Zengin Rail" },
  },
  {
    id: "shenzhen",
    reference: "FR-2026-93702",
    recipient: "Nanshan Robotics Hardware Ltd.",
    memo: { zh: "CNC 铝壳小批量生产定金", en: "CNC Enclosure Batch Deposit" },
    from: "USD",
    to: "CNY",
    sendAmount: 8000,
    fee: 48.3,
    rate: 7.238,
    recipientGets: 57554.41,
    bankHiddenCost: 312.0,
    wireBrokerCost: 184.6,
    eta: { zh: "预计 12 分钟通过本地快付到账", en: "Est. 12 mins via Local Fast Rail" },
  },
];

export default function WiseContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<string>("berlin");
  const [stepIndex, setStepIndex] = React.useState<number>(3);

  const activeTx = TRANSFERS.find((t) => t.id === selectedId) ?? TRANSFERS[0];

  const milestones = [
    {
      title: isZh
        ? "汇款已创建并锁定中间价 (48h)"
        : "Transfer created & mid-market rate locked (48h)",
      detail: isZh
        ? `锁定汇率 1 ${activeTx.from} = ${activeTx.rate} ${activeTx.to}，无任何后续滑点。`
        : `Locked at 1 ${activeTx.from} = ${activeTx.rate} ${activeTx.to} with zero hidden spread.`,
      time: "09:14:02 UTC",
    },
    {
      title: isZh ? "本地轨道已全额收到您的资金" : "We received your money via local rail",
      detail: isZh
        ? `实收 ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.sendAmount, activeTx.from)} ${activeTx.from}，扣除透明手续费 ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.fee, activeTx.from)}。`
        : `Received ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.sendAmount, activeTx.from)} ${activeTx.from}; deducted ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.fee, activeTx.from)} upfront fee.`,
      time: "09:14:09 UTC",
    },
    {
      title: isZh ? "已按真实中间价完成货币兑换" : "Converted at the real mid-market exchange rate",
      detail: isZh
        ? `净兑换结果 ${WISE_CURRENCIES[activeTx.to].symbol}${formatWiseMoney(activeTx.recipientGets, activeTx.to)} ${activeTx.to}，全程零代理行中转扣费。`
        : `Converted into ${WISE_CURRENCIES[activeTx.to].symbol}${formatWiseMoney(activeTx.recipientGets, activeTx.to)} ${activeTx.to} with zero correspondent deductions.`,
      time: "09:14:13 UTC",
    },
    {
      title: isZh ? "已派发至收款地本地清算网络" : "Sent out through recipient domestic rail",
      detail: isZh
        ? `资金正经由 ${WISE_CURRENCIES[activeTx.to].rail.zh} 直达 ${activeTx.recipient}。`
        : `Dispatched directly via ${WISE_CURRENCIES[activeTx.to].rail.en} to ${activeTx.recipient}.`,
      time: "09:14:17 UTC",
    },
    {
      title: isZh ? "已安全抵达收款人银行账户" : "Arrived in recipient bank account",
      detail: isZh
        ? "电子回单与税务可抵扣费用清单已自动生成，随时可导出 PDF。"
        : "Settlement receipt and itemized transparent fee PDF are ready for accounting.",
      time: "09:14:20 UTC",
    },
  ];

  const isCompleted = stepIndex >= milestones.length - 1;

  const advanceStep = () => {
    setStepIndex((prev) => (prev < milestones.length - 1 ? prev + 1 : prev));
  };

  const resetSteps = () => {
    setStepIndex(1);
  };

  const providers = [
    {
      name: isZh ? "FastRail（真实中间价）" : "FastRail (Real mid-market)",
      cost: activeTx.fee,
      highlight: true,
      note: isZh ? "透明单笔费率 · 0 汇差加价" : "Transparent upfront fee · 0% FX markup",
    },
    {
      name: isZh ? "在线外汇经纪商" : "Online Wire Broker",
      cost: activeTx.wireBrokerCost,
      highlight: false,
      note: isZh ? "表面低手续费 + 1.8% 隐性汇差" : "Low headline fee + 1.8% hidden FX spread",
    },
    {
      name: isZh ? "传统商业银行电汇" : "High-Street Bank SWIFT",
      cost: activeTx.bankHiddenCost,
      highlight: false,
      note: isZh
        ? "电报费 + 中转行扣费 + 3.6% 汇差"
        : "Wire fee + intermediary cut + 3.6% rate markup",
    },
  ];

  const maxCost = Math.max(...providers.map((p) => p.cost));

  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg-canvas)",
        color: "var(--wis-ink)",
        fontFamily: "var(--wis-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header & Corridor Switcher */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="min-w-0 space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <FastRailMark className="h-6 w-6" />
              <WiseBadge tone="lime" dot pulse={!isCompleted}>
                {isCompleted
                  ? isZh
                    ? "汇款已完成"
                    : "Transfer Complete"
                  : isZh
                    ? "实时追踪中"
                    : "Live Tracking"}
              </WiseBadge>
            </div>
            <h1
              style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
              className="wis-display-upper text-2xl font-extrabold uppercase sm:text-3xl"
            >
              {isZh ? "跨境汇款实时追踪时间轴" : "LIVE TRANSFER TRACKER TIMELINE"}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRANSFERS.map((tx) => {
              const active = tx.id === activeTx.id;
              return (
                <button
                  key={tx.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(tx.id);
                    setStepIndex(2);
                  }}
                  style={{
                    backgroundColor: active ? "var(--wis-forest)" : "var(--wis-bg-card)",
                    color: active ? "var(--wis-ink-on-forest)" : "var(--wis-ink)",
                    borderColor: active ? "var(--wis-forest)" : "var(--wis-border-strong)",
                  }}
                  className="wis-pill-motion inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold"
                >
                  <WiseCurrencyEmblem code={tx.from} size={16} />
                  <span>
                    {tx.from} → {tx.to}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout: Live Tracker + Fee Transparency Audit */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Step-by-Step Transfer Timeline */}
          <WiseCard radius="lg" elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
            {/* Corridor Summary Banner */}
            <div
              style={{ borderRadius: "var(--wis-radius-md)" }}
              className="wis-surface-forest flex flex-wrap items-center justify-between gap-4 p-4"
            >
              <div className="min-w-0 space-y-1">
                <div
                  style={{ color: "var(--wis-ink-on-forest-muted)" }}
                  className="flex flex-wrap items-center gap-2 text-xs"
                >
                  <span style={{ fontFamily: "var(--wis-font-mono)" }}>{activeTx.reference}</span>
                  <span>·</span>
                  <span>{activeTx.recipient}</span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--wis-font-display)",
                    color: "var(--wis-ink-on-forest-strong)",
                  }}
                  className="wis-tabular flex flex-wrap items-center gap-2 text-xl font-extrabold"
                >
                  <span>
                    {WISE_CURRENCIES[activeTx.from].symbol}
                    {formatWiseMoney(activeTx.sendAmount, activeTx.from)} {activeTx.from}
                  </span>
                  <WiseIcon
                    icon={ArrowRight}
                    size="sm"
                    className="text-[var(--wis-ink-on-forest)]"
                  />
                  <span style={{ color: "var(--wis-ink-on-forest)" }}>
                    {WISE_CURRENCIES[activeTx.to].symbol}
                    {formatWiseMoney(activeTx.recipientGets, activeTx.to)} {activeTx.to}
                  </span>
                </div>
                <div style={{ color: "var(--wis-ink-on-forest-body)" }} className="text-xs">
                  {activeTx.memo[locale]}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <WiseButton variant="lime" size="sm" onClick={advanceStep} disabled={isCompleted}>
                  <WiseIcon icon={CheckCircle2} size="xs" />
                  <span>
                    {isCompleted
                      ? isZh
                        ? "已全额到账"
                        : "Delivered"
                      : isZh
                        ? "推进下一节点"
                        : "Simulate Next Step"}
                  </span>
                </WiseButton>
                <button
                  type="button"
                  onClick={resetSteps}
                  style={{
                    backgroundColor: "var(--wis-forest-elevated)",
                    color: "var(--wis-ink-on-forest)",
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wis-lime)]"
                >
                  <WiseIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置" : "Reset"}</span>
                </button>
              </div>
            </div>

            {/* Vertical Timeline Nodes */}
            <ol className="relative space-y-4 pl-2">
              {milestones.map((m, idx) => {
                const done = idx <= stepIndex;
                const current = idx === stepIndex;
                return (
                  <li key={m.title} className="relative flex items-start gap-3.5 pl-6">
                    {idx < milestones.length - 1 ? (
                      <span
                        style={{
                          backgroundColor:
                            idx < stepIndex ? "var(--wis-lime)" : "var(--wis-border)",
                        }}
                        className="absolute top-6 bottom-[-20px] left-[9px] w-0.5 transition-colors duration-200"
                      />
                    ) : null}

                    <span
                      style={{
                        backgroundColor: done ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                        color: done ? "var(--wis-ink-on-lime)" : "var(--wis-ink-muted)",
                        borderColor: current ? "var(--wis-forest)" : "var(--wis-border)",
                      }}
                      className="absolute top-0.5 left-0 flex h-5 w-5 items-center justify-center rounded-full border"
                    >
                      {done ? (
                        <WiseIcon icon={Check} size="xs" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      )}
                    </span>

                    <div
                      style={{
                        backgroundColor: current ? "var(--wis-bg-lime-soft)" : "transparent",
                        borderRadius: "var(--wis-radius-sm)",
                      }}
                      className={`min-w-0 flex-1 ${current ? "p-3" : "py-0.5"}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            done ? "text-[var(--wis-ink)]" : "text-[var(--wis-ink-muted)]"
                          }`}
                        >
                          {m.title}
                        </span>
                        <span
                          style={{ fontFamily: "var(--wis-font-mono)" }}
                          className="wis-tabular text-[11px] font-semibold text-[var(--wis-ink-muted)]"
                        >
                          {done ? m.time : isZh ? "等待中" : "Pending"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--wis-ink-secondary)]">
                        {m.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--wis-border)] pt-4 text-xs text-[var(--wis-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <WiseIcon icon={Clock} size="xs" />
                <span>{activeTx.eta[locale]}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--wis-ink-forest)]">
                <WiseIcon icon={FileText} size="xs" />
                <span>{isZh ? "PDF 付款证明已就绪" : "Settlement PDF Ready"}</span>
              </span>
            </div>
          </WiseCard>

          {/* Right: Bank Hidden-Markup Transparency Comparison */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <WiseCard radius="lg" className="min-w-0 space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                  className="inline-flex items-center gap-1.5 text-base font-extrabold"
                >
                  <WiseIcon icon={Building2} size="sm" className="text-[var(--wis-ink-forest)]" />
                  <span>{isZh ? "隐藏汇率加价透明审计" : "Hidden Markup Audit"}</span>
                </h2>
                <WiseBadge tone="positive">{isZh ? "实测对比" : "Side-by-Side"}</WiseBadge>
              </div>

              <p className="text-xs leading-relaxed text-[var(--wis-ink-secondary)]">
                {isZh
                  ? `以本笔 ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.sendAmount, activeTx.from)} ${activeTx.from} 汇款为例，拆解不同渠道的总成本（手续费 + 隐藏汇差）：`
                  : `Total real cost (upfront fee + hidden exchange rate spread) for sending ${WISE_CURRENCIES[activeTx.from].symbol}${formatWiseMoney(activeTx.sendAmount, activeTx.from)} ${activeTx.from}:`}
              </p>

              <div className="space-y-3.5">
                {providers.map((p) => {
                  const pct = Math.max(12, Math.round((p.cost / maxCost) * 100));
                  return (
                    <div
                      key={p.name}
                      style={{
                        backgroundColor: p.highlight
                          ? "var(--wis-bg-lime-soft)"
                          : "var(--wis-bg-subtle)",
                        borderRadius: "var(--wis-radius-md)",
                      }}
                      className="min-w-0 space-y-2 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-[var(--wis-ink)]">{p.name}</span>
                        <span
                          style={{
                            color: p.highlight
                              ? "var(--wis-positive-ink)"
                              : "var(--wis-negative-ink)",
                          }}
                          className="wis-tabular font-extrabold"
                        >
                          {WISE_CURRENCIES[activeTx.from].symbol}
                          {formatWiseMoney(p.cost, activeTx.from)} {activeTx.from}
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--wis-bg-card)" }}
                        className="h-2.5 w-full overflow-hidden rounded-full"
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            backgroundColor: p.highlight
                              ? "var(--wis-ink-forest)"
                              : "var(--wis-negative)",
                          }}
                          className="h-full rounded-full transition-all duration-300"
                        />
                      </div>
                      <div className="text-[11px] text-[var(--wis-ink-muted)]">{p.note}</div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--wis-lime)",
                  color: "var(--wis-ink-on-lime)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="flex items-center justify-between gap-3 p-3.5 text-xs font-extrabold"
              >
                <span className="inline-flex items-center gap-1.5">
                  <WiseIcon icon={Sparkles} size="sm" />
                  <span>{isZh ? "本笔为您省下" : "Total saved on this transfer"}</span>
                </span>
                <span className="wis-tabular text-base">
                  {WISE_CURRENCIES[activeTx.from].symbol}
                  {formatWiseMoney(activeTx.bankHiddenCost - activeTx.fee, activeTx.from)}{" "}
                  {activeTx.from}
                </span>
              </div>
            </WiseCard>

            <WiseCard radius="lg" className="min-w-0 space-y-2.5 p-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--wis-ink-forest)]">
                <WiseIcon icon={ShieldCheck} size="sm" />
                <span>{isZh ? "客户资金独立托管保障" : "Safeguarded Client Funds"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--wis-ink-secondary)]">
                {isZh
                  ? "所有在途及资金罐余额均独立存放于一级托管银行及高流动性国债账户，不参与对外放贷。"
                  : "Every dollar in transit and in your Balance Jars is ring-fenced in tier-1 safeguarding institutions — never loaned out."}
              </p>
            </WiseCard>
          </div>
        </div>
      </div>
    </div>
  );
}
