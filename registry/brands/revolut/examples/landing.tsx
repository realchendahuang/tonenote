import {
  ArrowLeftRight,
  ArrowUpRight,
  Coffee,
  Eye,
  EyeOff,
  Globe,
  Plane,
  Plus,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  formatRvlAmount,
  RVL_CARD_FINISHES,
  RVL_POCKETS,
  RvlBadge,
  RvlButton,
  RvlCard,
  type RvlCardFinish,
  RvlIcon,
  RvlVirtualCard,
  VeloBankMark,
} from "../primitives";

export default function RevolutLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [finish, setFinish] = React.useState<RvlCardFinish>("metal");
  const [revealed, setRevealed] = React.useState(false);
  const [frozen, setFrozen] = React.useState(false);
  const [pocketIdx, setPocketIdx] = React.useState(0);
  const [addingFunds, setAddingFunds] = React.useState(false);
  const [addedBonus, setAddedBonus] = React.useState(0);

  const activePocket = RVL_POCKETS[pocketIdx] ?? RVL_POCKETS[0];
  const displayBalance =
    activePocket.balance + (activePocket.code === "JPY" ? addedBonus * 150 : addedBonus);

  const handleQuickAdd = () => {
    setAddingFunds(true);
    window.setTimeout(() => {
      setAddedBonus((v) => v + 250);
      setAddingFunds(false);
    }, 340);
  };

  const liveFeed = [
    {
      merchant: isZh ? "羽田机场特快票务" : "Haneda Express Rail",
      meta: isZh ? "刚消费 · JPY 自动换算" : "Just now · Auto JPY FX",
      amount: "-$19.40",
      icon: Plane,
    },
    {
      merchant: "Blue Bottle Roasters",
      meta: isZh ? "2 分钟前 · 零钱宝 +$0.60" : "2m ago · Spare change +$0.60",
      amount: "-$5.40",
      icon: Coffee,
    },
  ];

  const pillars = [
    {
      icon: Globe,
      title: isZh ? "30+ 币种工作日零加价换汇" : "Zero-fee weekday FX in 30+ currencies",
      desc: isZh
        ? "直连银行间实时汇率，多币种口袋一键划转，跨境消费自动择优扣款。"
        : "Interbank exchange rates with instant multi-currency pocket routing on every tap.",
    },
    {
      icon: Zap,
      title: isZh ? "一次性虚拟卡用后自动换号" : "Single-use disposable virtual cards",
      desc: isZh
        ? "每次线上支付完成即刻销毁卡号并生成全新 CVV，彻底隔绝盗刷风险。"
        : "Card numbers regenerate immediately after every online checkout for airtight security.",
    },
    {
      icon: ShieldCheck,
      title: isZh ? "毫秒级风控推送与一键冻结" : "Instant tap alerts & 1-tap freeze",
      desc: isZh
        ? "黑曜石级清晰账单流实时同步，随时冻结、解冻或独立关闭刷卡通道。"
        : "Real-time merchant telemetry with instant card freeze and per-channel controls.",
    },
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
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Neobank Nav */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <VeloBankMark className="h-8 w-8" />
            <span className="text-base font-extrabold tracking-tight">
              {isZh ? "VeloBank Neo · 极速新银行" : "VeloBank Neo"}
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {(isZh
              ? ["个人账户", "虚拟卡面", "全球换汇", "财富口袋"]
              : ["Personal", "Cards", "FX Exchange", "Pockets"]
            ).map((item, idx) => (
              <span
                key={item}
                style={{
                  color: idx === 1 ? "var(--rvl-ink)" : "var(--rvl-ink-secondary)",
                }}
                className="cursor-default"
              >
                {item}
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <RvlButton variant="ghost" size="sm">
              {isZh ? "登录" : "Log in"}
            </RvlButton>
            <RvlButton variant="primary" size="sm">
              {isZh ? "免费开户" : "Open account"}
            </RvlButton>
          </div>
        </header>

        {/* Main Split Hero */}
        <section className="grid items-center gap-6 lg:grid-cols-12">
          {/* Left Copy & Live Balance */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <RvlBadge tone="cobalt" dot pulse>
              {isZh ? "2026 新一代多币种数字银行" : "NEXT-GEN GLOBAL NEOBANK"}
            </RvlBadge>
            <h1 className="rvl-balance-display text-4xl font-extrabold uppercase sm:text-6xl">
              {isZh ? "一张极简卡面，掌控全球资金流动" : "ONE SLEEK CARD FOR EVERY CURRENCY"}
            </h1>
            <p
              style={{ color: "var(--rvl-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "在纯粹黑曜石界面中无缝切换拉丝金属、全息幻彩与一次性虚拟卡面，实时追踪全球多币种余额与零加价刷卡消费。"
                : "Switch seamlessly between brushed Metal, iridescent Chroma, and single-use Disposable cards inside a sharp obsidian interface built for instant global spending."}
            </p>

            {/* Condensed Tabular Balance Strip */}
            <RvlCard className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {RVL_POCKETS.map((p, i) => {
                    const active = i === pocketIdx;
                    return (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => setPocketIdx(i)}
                        style={{
                          backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                          color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                        }}
                        className="rvl-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                      >
                        {p.code}
                      </button>
                    );
                  })}
                </div>
                <RvlBadge tone="positive">{activePocket.deltaPct}</RvlBadge>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <div style={{ color: "var(--rvl-ink-muted)" }} className="text-xs font-medium">
                    {activePocket.name[locale]} · {activePocket.ibanSuffix}
                  </div>
                  <div className="rvl-balance-display mt-1 text-4xl font-extrabold sm:text-5xl">
                    {activePocket.symbol}
                    {formatRvlAmount(displayBalance, activePocket.code)}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <RvlButton
                    variant="primary"
                    size="sm"
                    loading={addingFunds}
                    onClick={handleQuickAdd}
                  >
                    <RvlIcon icon={Plus} size="xs" />
                    <span>{isZh ? "+ 存入 250" : "+ Add 250"}</span>
                  </RvlButton>
                  <RvlButton variant="secondary" size="sm">
                    <RvlIcon icon={ArrowLeftRight} size="xs" />
                    <span>{isZh ? "换汇" : "Exchange"}</span>
                  </RvlButton>
                </div>
              </div>
            </RvlCard>
          </div>

          {/* Right Interactive Virtual Card Studio */}
          <RvlCard elevated className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <RvlIcon icon={Sparkles} size="xs" className="text-[var(--rvl-cobalt-ink)]" />
                <span>{isZh ? "实时虚拟卡面材质工作室" : "Interactive Card Finish Studio"}</span>
              </div>
              <span style={{ color: "var(--rvl-cobalt-ink)" }} className="text-xs font-semibold">
                {RVL_CARD_FINISHES[finish].tier[locale]}
              </span>
            </div>

            <RvlVirtualCard
              finish={finish}
              frozen={frozen}
              revealed={revealed}
              holder={isZh ? "CHEN MING" : "ALEX MERCER"}
              locale={locale}
            />

            {/* Finish Switcher Pills */}
            <div className="grid grid-cols-3 gap-2">
              {(["metal", "chroma", "disposable"] as RvlCardFinish[]).map((f) => {
                const active = finish === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    style={{
                      backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                      color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink)",
                      borderColor: active ? "transparent" : "var(--rvl-border)",
                    }}
                    className="rvl-pill-motion cursor-pointer truncate rounded-full border px-3 py-2 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                  >
                    {f === "metal"
                      ? "Metal"
                      : f === "chroma"
                        ? "Chroma"
                        : isZh
                          ? "Disposable"
                          : "Disposable"}
                  </button>
                );
              })}
            </div>

            {/* Quick Card Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <RvlButton variant="secondary" size="sm" onClick={() => setRevealed((v) => !v)}>
                  <RvlIcon icon={revealed ? EyeOff : Eye} size="xs" />
                  <span>
                    {revealed
                      ? isZh
                        ? "隐藏详情"
                        : "Hide PAN"
                      : isZh
                        ? "查看卡号"
                        : "Show details"}
                  </span>
                </RvlButton>
                <RvlButton
                  variant={frozen ? "cobalt" : "secondary"}
                  size="sm"
                  onClick={() => setFrozen((v) => !v)}
                >
                  <RvlIcon icon={Snowflake} size="xs" />
                  <span>
                    {frozen ? (isZh ? "立即解冻" : "Unfreeze") : isZh ? "一键冻结" : "Freeze card"}
                  </span>
                </RvlButton>
              </div>
              <span
                style={{ color: "var(--rvl-cobalt-ink)" }}
                className="inline-flex items-center gap-1 text-xs font-semibold"
              >
                <span>{isZh ? "Apple Pay 已就绪" : "Wallet Ready"}</span>
                <RvlIcon icon={ArrowUpRight} size="xs" />
              </span>
            </div>

            {/* Mini Live Spend Feed */}
            <div style={{ borderColor: "var(--rvl-border)" }} className="space-y-2 border-t pt-3.5">
              <div
                style={{ color: "var(--rvl-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "实时刷卡动态" : "LIVE SPEND FEED"}
              </div>
              {liveFeed.map((item) => (
                <div
                  key={item.merchant}
                  style={{
                    backgroundColor: "var(--rvl-bg-subtle)",
                    borderRadius: "var(--rvl-radius-sm)",
                  }}
                  className="flex min-w-0 items-center justify-between gap-3 px-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{ backgroundColor: "var(--rvl-bg-card)" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    >
                      <RvlIcon icon={item.icon} size="xs" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{item.merchant}</div>
                      <div
                        style={{ color: "var(--rvl-ink-muted)" }}
                        className="truncate text-[11px]"
                      >
                        {item.meta}
                      </div>
                    </div>
                  </div>
                  <span className="rvl-tabular shrink-0 text-xs font-bold">{item.amount}</span>
                </div>
              ))}
            </div>
          </RvlCard>
        </section>

        {/* Bottom 3 Neobank Pillars */}
        <section className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <RvlCard key={pillar.title} className="min-w-0 space-y-2.5 p-5">
              <span
                style={{
                  backgroundColor: "var(--rvl-cobalt-soft)",
                  color: "var(--rvl-cobalt-ink)",
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
              >
                <RvlIcon icon={pillar.icon} size="md" />
              </span>
              <h3 className="text-sm font-bold">{pillar.title}</h3>
              <p style={{ color: "var(--rvl-ink-secondary)" }} className="text-xs leading-relaxed">
                {pillar.desc}
              </p>
            </RvlCard>
          ))}
        </section>
      </div>
    </div>
  );
}
