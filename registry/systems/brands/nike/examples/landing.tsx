import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Heart,
  Search,
  ShoppingBag,
  Timer,
  Zap,
} from "lucide-react";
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
  const [savedIds, setSavedIds] = React.useState<string[]>(["trending-0"]);
  const [activeSport, setActiveSport] = React.useState<"running" | "trail" | "track" | "training">(
    "running"
  );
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

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const trendingDrops = [
    {
      id: "trending-0",
      kicker: isZh ? "新品上架 · Just In" : "Just In",
      name: isZh ? "Aero-Carbon 01 竞速版" : "Aero-Carbon 01 Proto",
      category: isZh ? "男女同款马拉松碳板跑鞋" : "Road Racing Shoes",
      colors: isZh ? "4 种配色" : "4 Colors",
      price: "$245",
      cwIndex: 0,
    },
    {
      id: "trending-1",
      kicker: isZh ? "会员专享 · Member Access" : "Member Access",
      name: "Infrared Sprint 400",
      category: isZh ? "场地冲刺竞速跑鞋" : "Track & Field Sprinting",
      colors: isZh ? "2 种配色" : "2 Colors",
      price: "$255",
      cwIndex: 1,
    },
    {
      id: "trending-2",
      kicker: isZh ? "畅销回归 · Bestseller" : "Bestseller",
      name: "Obsidian Ultra 50K",
      category: isZh ? "全地形超马碳板越野鞋" : "Trail Running Shoes",
      colors: isZh ? "3 种配色" : "3 Colors",
      price: "$220",
      cwIndex: 2,
    },
    {
      id: "trending-3",
      kicker: isZh ? "环保材质 · Sustainable" : "Sustainable Materials",
      name: "Tempo Glide Knit",
      category: isZh ? "日常长距离缓震训练鞋" : "Daily Tempo Trainer",
      colors: isZh ? "5 种配色" : "5 Colors",
      price: "$160",
      cwIndex: 3,
    },
  ];

  const sports = [
    {
      id: "running" as const,
      label: isZh ? "马拉松竞速" : "Running",
      stat: "184g · 39.5mm Stack",
      desc: isZh
        ? "全掌弧形碳板与超临界回弹中底"
        : "Full-length carbon Flyplate + nitrogen superfoam",
    },
    {
      id: "track" as const,
      label: isZh ? "田径场地" : "Track & Field",
      stat: "138g · Spike Plate",
      desc: isZh ? "400m 爆发力防滑钉盘结构" : "Engineered Pebax sprint plate for sub-10s starts",
    },
    {
      id: "trail" as const,
      label: isZh ? "山地越野" : "Trail",
      stat: "Vibram Lug · GTX",
      desc: isZh
        ? "湿滑岩面强抓地与防水鞋面"
        : "All-terrain traction lugs with weather-sealed upper",
    },
    {
      id: "training" as const,
      label: isZh ? "力量综训" : "Training",
      stat: "4mm Drop · Wide Heel",
      desc: isZh
        ? "深蹲稳定宽后跟与侧向锁定"
        : "Flat wide heel base for heavy lifts and lateral cuts",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Tier 1: Authentic Nike.com Utility Bar */}
      <div
        style={{
          backgroundColor: "var(--nke-bg-plinth)",
          color: "var(--nke-ink-secondary)",
        }}
        className="w-full px-4 py-1.5 text-[11px] font-medium sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-semibold tracking-wider uppercase">
            STRIDE LAB ·{" "}
            {isZh ? "会员享免运费与 30 天无忧试跑" : "Free Shipping & 30-Day Trial for Members"}
          </span>
          <div className="hidden items-center gap-3 sm:flex">
            <span>{isZh ? "查找门店" : "Find a Store"}</span>
            <span>|</span>
            <span>{isZh ? "帮助" : "Help"}</span>
            <span>|</span>
            <span>{isZh ? "加入会员" : "Join Us"}</span>
            <span>|</span>
            <span style={{ color: "var(--nke-ink)" }} className="font-semibold">
              {isZh ? "登录" : "Sign In"}
            </span>
          </div>
        </div>
      </div>

      {/* Tier 2: Stark Gallery Retail Main Navigation */}
      <header
        style={{ borderColor: "var(--nke-border)" }}
        className="border-b px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <StrideLabMark className="h-8 w-8" />
            <span
              style={{ fontFamily: "var(--nke-font-condensed)" }}
              className="text-lg font-extrabold tracking-wide uppercase"
            >
              {isZh ? "STRIDE LAB" : "STRIDE LAB"}
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {(isZh
              ? ["新品精选", "男子", "女子", "运动", "发售日历"]
              : ["New & Featured", "Men", "Women", "Sport", "Launch"]
            ).map((label, i) => (
              <span
                key={label}
                style={{ color: i === 0 ? "var(--nke-ink)" : "var(--nke-ink-secondary)" }}
                className="cursor-pointer transition-colors hover:text-[var(--nke-ink)]"
              >
                {label}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--nke-bg-plinth)",
                borderRadius: "var(--nke-radius-pill)",
              }}
              className="hidden items-center gap-2 px-3.5 py-1.5 text-xs sm:inline-flex"
            >
              <NkeIcon icon={Search} size="xs" className="text-[var(--nke-ink-muted)]" />
              <span style={{ color: "var(--nke-ink-muted)" }}>{isZh ? "搜索鞋款" : "Search"}</span>
            </div>
            <NkeButton variant="outline" size="sm" onClick={() => setNotified((v) => !v)}>
              <NkeIcon icon={notified ? CheckCircle2 : Bell} size="xs" />
              <span>
                {notified ? (isZh ? "已提醒" : "Alert On") : isZh ? "开售提醒" : "Notify"}
              </span>
            </NkeButton>
            <NkeButton variant="solid" size="sm">
              <NkeIcon icon={ShoppingBag} size="xs" />
              <span className="nke-tabular">
                {isZh ? `购物袋 (${bagCount})` : `Bag (${bagCount})`}
              </span>
            </NkeButton>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
        {/* Monumental Editorial Campaign Header + Live Member Drop Countdown */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                style={{ color: "var(--nke-orange-ink)" }}
                className="text-xs font-bold tracking-wider uppercase"
              >
                {isZh ? "新品首发 · JUST IN" : "JUST IN · MARATHON SERIES"}
              </span>
              <NkeBadge tone="volt" dot>
                {activeCw.tag[locale]}
              </NkeBadge>
            </div>
            <div
              style={{
                backgroundColor: "var(--nke-bg-plinth)",
                borderRadius: "var(--nke-radius-pill)",
              }}
              className="nke-tabular inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-bold"
            >
              <NkeIcon icon={Timer} size="xs" className="text-[var(--nke-orange)]" />
              <span style={{ color: "var(--nke-ink-secondary)" }}>
                {isZh ? "会员首发倒计时" : "LAUNCH DROP IN"}
              </span>
              <span>
                {hrs}:{mins}:{secs}
              </span>
            </div>
          </div>

          <h1 className="nke-display-shout nke-sprint-in text-5xl font-black sm:text-7xl">
            {isZh ? "突破配速极限 · 疾步登峰" : "ENGINEERED TO BREAK PACE."}
          </h1>
          <p
            style={{ color: "var(--nke-ink-secondary)" }}
            className="max-w-xl text-sm leading-relaxed"
          >
            {isZh
              ? "Aero-Carbon 01 搭载 39.5mm 双密度超临界氮气中底与全掌弧形碳纤维推进板，仅重 184 克，专为破三与 PB 赛道而生。"
              : "Meet Aero-Carbon 01: 39.5mm nitrogen superfoam, full-length carbon Flyplate, and 184g featherweight engineered mesh built for race day."}
          </p>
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
                  {isZh ? "当前配色" : "SHOWN COLORWAY"}
                </div>
                <div className="truncate text-sm font-bold">{activeCw.name[locale]}</div>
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

          {/* Right: US/EU Size Grid + Monochrome Pill Purchase CTAs */}
          <NkePlinthCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">{isZh ? "选择尺码" : "Select Size"}</h2>
                <p style={{ color: "var(--nke-ink-muted)" }} className="text-xs">
                  {isZh
                    ? `已选 US ${activeSizeObj.us} / EU ${activeSizeObj.eu}`
                    : `Selected US ${activeSizeObj.us} / EU ${activeSizeObj.eu}`}
                </p>
              </div>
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
                    className="nke-tabular nke-pill-motion relative flex cursor-pointer flex-col items-center justify-center border py-2.5 font-mono text-xs font-bold focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none disabled:cursor-not-allowed disabled:line-through disabled:opacity-45"
                  >
                    <span>{unit === "US" ? `US ${s.us}` : `EU ${s.eu}`}</span>
                    {s.stock === "low" && !isSelected ? (
                      <span
                        style={{ color: "var(--nke-orange-ink)" }}
                        className="mt-0.5 text-[9px] font-bold uppercase"
                      >
                        {isZh ? "仅剩少量" : "FEW LEFT"}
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
                variant="outline"
                size="lg"
                onClick={() => setNotified(true)}
                className="w-full"
              >
                <NkeIcon icon={Zap} size="sm" />
                <span>
                  {notified
                    ? isZh
                      ? "已预约会员首发提醒"
                      : "Launch Reminder Active"
                    : isZh
                      ? "收藏并订阅首发"
                      : "Favorite & Notify Me"}
                </span>
              </NkeButton>
            </div>
          </NkePlinthCard>
        </section>

        {/* Authentic Nike.com "Trending Now / Just In" 4-Card Gallery Plinth Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-bold tracking-tight">
              {isZh ? "本周热门发售" : "Trending Now"}
            </h2>
            <span
              style={{ color: "var(--nke-ink-secondary)" }}
              className="inline-flex items-center gap-1 text-xs font-semibold"
            >
              <span>{isZh ? "查看全部新品" : "Shop All New"}</span>
              <NkeIcon icon={ArrowRight} size="xs" />
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trendingDrops.map((item) => {
              const saved = savedIds.includes(item.id);
              const cw = NKE_COLORWAYS[item.cwIndex] ?? NKE_COLORWAYS[0];
              return (
                <div key={item.id} className="group min-w-0 space-y-2.5">
                  <div
                    style={{
                      backgroundColor: "var(--nke-bg-plinth)",
                      borderRadius: "var(--nke-radius-md)",
                    }}
                    className="relative flex aspect-square items-center justify-center p-4"
                  >
                    <button
                      type="button"
                      aria-label={isZh ? "收藏鞋款" : "Save shoe"}
                      onClick={() => toggleSave(item.id)}
                      style={{
                        backgroundColor: "var(--nke-bg-card)",
                        color: saved ? "var(--nke-orange)" : "var(--nke-ink)",
                      }}
                      className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full shadow-2xs"
                    >
                      <NkeIcon icon={Heart} size="xs" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCwIdx(item.cwIndex)}
                      className="w-full cursor-pointer"
                      aria-label={item.name}
                    >
                      <NkeSneakerIllustration colorway={cw} className="h-28 w-full" />
                    </button>
                  </div>
                  <div className="space-y-0.5 px-0.5 text-xs">
                    <div style={{ color: "var(--nke-orange-ink)" }} className="font-semibold">
                      {item.kicker}
                    </div>
                    <div className="truncate text-sm font-semibold">{item.name}</div>
                    <div style={{ color: "var(--nke-ink-muted)" }} className="truncate">
                      {item.category} · {item.colors}
                    </div>
                    <div className="nke-tabular pt-1 font-mono text-sm font-bold">{item.price}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Authentic Nike.com "Shop by Sport" Interactive Strip */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">
            {isZh ? "按运动场景探索" : "Shop by Sport"}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sports.map((sp) => {
              const active = activeSport === sp.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setActiveSport(sp.id)}
                  style={{
                    backgroundColor: active ? "var(--nke-cta-bg)" : "var(--nke-bg-plinth)",
                    color: active ? "var(--nke-cta-ink)" : "var(--nke-ink)",
                    borderRadius: "var(--nke-radius-md)",
                  }}
                  className="nke-pill-motion flex min-w-0 cursor-pointer flex-col justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "var(--nke-font-condensed)" }}
                      className="text-xl font-extrabold tracking-wide uppercase"
                    >
                      {sp.label}
                    </span>
                    <NkeIcon icon={ArrowRight} size="sm" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono text-[10px] font-bold opacity-75">{sp.stat}</div>
                    <div className="text-xs leading-relaxed opacity-85">{sp.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Minimalist Retail Footer */}
      <footer
        style={{ borderColor: "var(--nke-border)" }}
        className="mt-8 border-t px-4 py-8 text-xs sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold">
            <StrideLabMark className="h-5 w-5" />
            <span>STRIDE LAB ATHLETICS</span>
          </div>
          <div style={{ color: "var(--nke-ink-muted)" }} className="flex flex-wrap gap-5">
            <span>{isZh ? "门店指南" : "Guides"}</span>
            <span>{isZh ? "销售条款" : "Terms of Sale"}</span>
            <span>{isZh ? "隐私政策" : "Privacy Policy"}</span>
            <span>© 2026 Stride Lab Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
