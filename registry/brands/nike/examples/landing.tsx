import { Bell, CheckCircle2, Flame, Gauge, Layers, ShoppingBag, Timer, Zap } from "lucide-react";
import * as React from "react";
import {
  NKE_COLORWAYS,
  NKE_SIZES,
  NkeBadge,
  NkeButton,
  NkeIcon,
  NkePlinthCard,
  NkeSneakerIllustration,
  StrideLabMark,
} from "../primitives";

export default function NikeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cwIdx, setCwIdx] = React.useState(0);
  const [unit, setUnit] = React.useState<"US" | "EU">("US");
  const [selectedSize, setSelectedSize] = React.useState<string>("10");
  const [adding, setAdding] = React.useState(false);
  const [bagCount, setBagCount] = React.useState(0);
  const [notified, setNotified] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(2 * 3600 + 14 * 60 + 38);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 2 * 3600 + 14 * 60 + 38));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const activeCw = NKE_COLORWAYS[cwIdx] ?? NKE_COLORWAYS[0];
  const activeSizeObj = NKE_SIZES.find((s) => s.us === selectedSize) ?? NKE_SIZES[6];

  const handleAddToBag = () => {
    setAdding(true);
    window.setTimeout(() => {
      setAdding(false);
      setBagCount((c) => c + 1);
    }, 320);
  };

  const specPillars = [
    {
      icon: Layers,
      metric: "39.5 MM",
      title: isZh ? "全掌弧形碳纤维推进板" : "FULL-LENGTH CARBON FLYPLATE",
      desc: isZh
        ? "经风洞与赛道双重调校的前掌翘度，每一步落地即刻转化为向前推进力。"
        : "Track-calibrated forefoot rocker snaps energy forward from heel strike to toe-off.",
    },
    {
      icon: Zap,
      metric: "88% RETURN",
      title: isZh ? "超临界氮气回弹中底" : "NITROGEN SUPERFOAM CORE",
      desc: isZh
        ? "双密度发泡中底带来极致轻盈脚感，马拉松后半程依旧保持清脆回弹。"
        : "Dual-density supercritical cushioning stays responsive deep past mile 20.",
    },
    {
      icon: Gauge,
      metric: "184 GRAMS",
      title: isZh ? "单丝微孔破风鞋面" : "MONOFILAMENT AERO UPPER",
      desc: isZh
        ? "仅重 184 克的零冗余编织结构，锁定足弓同时维持高速透气散热。"
        : "Featherweight 184g engineered mesh locks the midfoot under race-pace turns.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Stark Gallery Retail Navigation */}
        <header
          style={{ borderColor: "var(--nke-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-2.5">
            <StrideLabMark className="h-8 w-8" />
            <span
              style={{ fontFamily: "var(--nke-font-condensed)" }}
              className="text-lg font-extrabold tracking-wide uppercase"
            >
              {isZh ? "STRIDE LAB · 疾步实验室" : "STRIDE LAB"}
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-bold tracking-wider uppercase md:flex">
            {(isZh
              ? ["新品发售", "马拉松竞速", "越野系列", "会员抽签"]
              : ["New Drops", "Racing", "Trail", "Member Access"]
            ).map((label, i) => (
              <span
                key={label}
                style={{ color: i === 0 ? "var(--nke-ink)" : "var(--nke-ink-secondary)" }}
              >
                {label}
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <NkeButton variant="outline" size="sm" onClick={() => setNotified((v) => !v)}>
              <NkeIcon icon={notified ? CheckCircle2 : Bell} size="xs" />
              <span>
                {notified ? (isZh ? "已设提醒" : "Reminded") : isZh ? "发售提醒" : "Notify"}
              </span>
            </NkeButton>
            <NkeButton variant="solid" size="sm">
              <NkeIcon icon={ShoppingBag} size="xs" />
              <span className="nke-tabular">
                {isZh ? `购物袋 (${bagCount})` : `Bag (${bagCount})`}
              </span>
            </NkeButton>
          </div>
        </header>

        {/* Monumental Editorial Header + Live Member Drop Countdown */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <NkeBadge tone="volt" dot>
                {activeCw.tag[locale]}
              </NkeBadge>
              <NkeBadge tone="infrared" dot pulse>
                <NkeIcon icon={Flame} size="xs" />
                <span>{isZh ? "限量碳板首发" : "LIMITED CARBON RELEASE"}</span>
              </NkeBadge>
            </div>
            <div
              style={{
                backgroundColor: "var(--nke-bg-plinth)",
                borderRadius: "var(--nke-radius-pill)",
              }}
              className="nke-tabular inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-bold"
            >
              <NkeIcon icon={Timer} size="xs" className="text-[var(--nke-infrared)]" />
              <span style={{ color: "var(--nke-ink-secondary)" }}>
                {isZh ? "会员开售倒计时" : "MEMBER DROP IN"}
              </span>
              <span>
                {hrs}:{mins}:{secs}
              </span>
            </div>
          </div>

          <h1 className="nke-display-shout nke-sprint-in text-5xl font-black sm:text-7xl">
            {isZh ? "突破重力 · 疾步登峰" : "ENGINEERED TO BREAK PACE."}
          </h1>
        </section>

        {/* Flagship Split Stage: Gallery Plinth + Colorway & US/EU Size Grid */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: #f5f5f5 / #1d1d1f Stark Gallery Plinth */}
          <NkePlinthCard plinth className="min-w-0 space-y-5 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--nke-font-mono)", color: "var(--nke-ink-muted)" }}
                className="text-xs font-semibold uppercase"
              >
                AERO-CARBON 01 · {activeCw.sku}
              </span>
              <span
                style={{ fontFamily: "var(--nke-font-mono)" }}
                className="nke-tabular text-lg font-extrabold"
              >
                ${activeCw.priceUsd}
              </span>
            </div>

            <div className="py-4">
              <NkeSneakerIllustration colorway={activeCw} className="h-44 w-full sm:h-56" />
            </div>

            {/* Colorway Selector Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nke-border)] pt-4">
              <div className="min-w-0">
                <div
                  style={{ color: "var(--nke-ink-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "当前配色" : "ACTIVE COLORWAY"}
                </div>
                <div className="truncate text-sm font-extrabold">{activeCw.name[locale]}</div>
              </div>
              <div className="flex items-center gap-2.5">
                {NKE_COLORWAYS.map((cw, idx) => {
                  const active = idx === cwIdx;
                  return (
                    <button
                      key={cw.id}
                      type="button"
                      aria-label={cw.name[locale]}
                      onClick={() => setCwIdx(idx)}
                      style={{
                        backgroundColor: cw.swatch,
                        borderColor: active ? "var(--nke-ink)" : "var(--nke-border-strong)",
                      }}
                      className={`nke-pill-motion h-8 w-8 cursor-pointer rounded-full border-2 focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none ${
                        active ? "scale-110 ring-2 ring-[var(--nke-ink)] ring-offset-2" : ""
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </NkePlinthCard>

          {/* Right: US/EU Size Grid + Purchase CTAs */}
          <NkePlinthCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2
                  style={{ fontFamily: "var(--nke-font-condensed)" }}
                  className="text-xl font-extrabold uppercase"
                >
                  {isZh ? "选择尺码" : "SELECT SIZE"}
                </h2>
                <p style={{ color: "var(--nke-ink-muted)" }} className="text-xs">
                  {isZh
                    ? `已选 US ${activeSizeObj.us} / EU ${activeSizeObj.eu}`
                    : `Selected US ${activeSizeObj.us} / EU ${activeSizeObj.eu}`}
                </p>
              </div>
              {/* US / EU Toggle */}
              <div
                style={{
                  backgroundColor: "var(--nke-bg-plinth)",
                  borderColor: "var(--nke-border)",
                }}
                className="flex items-center gap-1 rounded-full border p-1"
              >
                {(["US", "EU"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    style={{
                      backgroundColor: unit === u ? "var(--nke-cta-bg)" : "transparent",
                      color: unit === u ? "var(--nke-cta-ink)" : "var(--nke-ink-secondary)",
                    }}
                    className="nke-pill-motion cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-bold"
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {NKE_SIZES.map((s) => {
                const isSelected = selectedSize === s.us;
                const isOut = s.stock === "out";
                return (
                  <button
                    key={s.us}
                    type="button"
                    disabled={isOut}
                    onClick={() => setSelectedSize(s.us)}
                    style={{
                      backgroundColor: isSelected
                        ? "var(--nke-cta-bg)"
                        : isOut
                          ? "var(--nke-bg-subtle)"
                          : "var(--nke-bg-plinth)",
                      color: isSelected
                        ? "var(--nke-cta-ink)"
                        : isOut
                          ? "var(--nke-ink-muted)"
                          : "var(--nke-ink)",
                      borderColor: isSelected ? "var(--nke-cta-bg)" : "var(--nke-border-strong)",
                      borderRadius: "var(--nke-radius-sm)",
                    }}
                    className={`nke-tabular nke-pill-motion relative flex cursor-pointer flex-col items-center justify-center border py-2.5 font-mono text-xs font-bold focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none disabled:cursor-not-allowed disabled:line-through disabled:opacity-45`}
                  >
                    <span>{unit === "US" ? `US ${s.us}` : `EU ${s.eu}`}</span>
                    {s.stock === "low" && !isSelected ? (
                      <span
                        style={{ color: "var(--nke-infrared-ink)" }}
                        className="mt-0.5 text-[9px] font-extrabold uppercase"
                      >
                        {isZh ? "紧张" : "LOW"}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 pt-1">
              <NkeButton
                variant="solid"
                size="lg"
                loading={adding}
                onClick={handleAddToBag}
                className="w-full"
              >
                <NkeIcon icon={ShoppingBag} size="sm" />
                <span>
                  {isZh
                    ? `加入购物袋 · $${activeCw.priceUsd}`
                    : `Add to Bag · $${activeCw.priceUsd}`}
                </span>
              </NkeButton>
              <NkeButton
                variant="volt"
                size="lg"
                onClick={() => setNotified(true)}
                className="w-full"
              >
                <NkeIcon icon={Zap} size="sm" />
                <span>
                  {notified
                    ? isZh
                      ? "已预约会员首发抽签"
                      : "Drop Reminder Active"
                    : isZh
                      ? "预约 VOLT 会员抢先购"
                      : "Lock Volt Early Access"}
                </span>
              </NkeButton>
            </div>
          </NkePlinthCard>
        </section>

        {/* Bottom 3 Biomechanical Spec Pillars */}
        <section className="grid gap-4 md:grid-cols-3">
          {specPillars.map((item) => (
            <NkePlinthCard key={item.metric} plinth className="min-w-0 space-y-2.5 p-5">
              <div className="flex items-center justify-between">
                <span
                  style={{
                    backgroundColor: "var(--nke-volt)",
                    color: "var(--nke-ink-on-volt)",
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <NkeIcon icon={item.icon} size="sm" />
                </span>
                <span
                  style={{ fontFamily: "var(--nke-font-mono)", color: "var(--nke-ink-muted)" }}
                  className="nke-tabular text-xs font-extrabold"
                >
                  {item.metric}
                </span>
              </div>
              <h3
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-base font-extrabold uppercase"
              >
                {item.title}
              </h3>
              <p style={{ color: "var(--nke-ink-secondary)" }} className="text-xs leading-relaxed">
                {item.desc}
              </p>
            </NkePlinthCard>
          ))}
        </section>
      </div>
    </div>
  );
}
