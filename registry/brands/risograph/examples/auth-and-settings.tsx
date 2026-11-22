import * as React from "react";
import {
  Check,
  FileCheck2,
  KeyRound,
  Layers,
  Lock,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  RsoBadge,
  RsoButton,
  RsoCropFrame,
  RsoIcon,
  RsoInput,
  RsoMark,
  RsoSwitch,
  type RsoLocale,
} from "../primitives";

interface PaperStock {
  id: string;
  name: { zh: string; en: string };
  gsm: string;
  swatchHex: string;
  grain: { zh: string; en: string };
  absorbency: { zh: string; en: string };
  bestFor: { zh: string; en: string };
}

const PAPER_STOCKS: PaperStock[] = [
  {
    id: "munken",
    name: { zh: "Munken Lynx 未涂布暖白", en: "Munken Lynx Uncoated" },
    gsm: "120 GSM",
    swatchHex: "#f7f3e8",
    grain: { zh: "细腻哑光纸纹", en: "Smooth matte tooth" },
    absorbency: { zh: "快干 · 极少背透", en: "Fast dry · Low show-through" },
    bestFor: { zh: "多页艺术志、书展画册内页", en: "Multi-page art zines & monographs" },
  },
  {
    id: "kraft",
    name: { zh: "再生原浆牛皮卡", en: "Recycled Warm Kraft" },
    gsm: "150 GSM",
    swatchHex: "#e6d8b9",
    grain: { zh: "可见植物纤维颗粒", en: "Visible recycled pulp flecks" },
    absorbency: { zh: "中等吸墨 · 暖调增艳", en: "Warm undertone · Rich pink pop" },
    bestFor: { zh: "书腰、限量海报、黑胶封套", en: "Posters, obi strips & sleeves" },
  },
  {
    id: "cotton",
    name: { zh: "高克重纯棉版画纸", en: "Heavy Cotton Rag" },
    gsm: "240 GSM",
    swatchHex: "#f2ece0",
    grain: { zh: "厚实柔软凹凸肌理", en: "Plush archival cotton tooth" },
    absorbency: { zh: "深度吃墨 · 叠色浓郁", en: "Deep ink saturation · 3-drum" },
    bestFor: { zh: "签名收藏版画、明信片套装", en: "Signed art prints & postcards" },
  },
  {
    id: "newsprint",
    name: { zh: "复古轻量新闻纸", en: "Vintage Tabloid Newsprint" },
    gsm: "80 GSM",
    swatchHex: "#ebe4d1",
    grain: { zh: "轻盈脆响粗糙纤维", en: "Crisp lightweight raw fiber" },
    absorbency: { zh: "瞬干 · 经典独立刊物手感", en: "Instant set · Classic tabloid" },
    bestFor: { zh: "免费展讯报纸、大印量折页", en: "Exhibition broadsheets & flyers" },
  },
];

export default function RisographAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: RsoLocale;
}) {
  const isZh = locale === "zh";

  const [selectedStockId, setSelectedStockId] = React.useState<string>("munken");
  const [autoTrap, setAutoTrap] = React.useState(true);
  const [soyEcoMode, setSoyEcoMode] = React.useState(true);
  const [cropMarks, setCropMarks] = React.useState(true);
  const [highLpi, setHighLpi] = React.useState(false);

  // Member Sign-In State
  const [authTab, setAuthTab] = React.useState<"signin" | "register">("signin");
  const [memberEmail, setMemberEmail] = React.useState("press@koban-studio.org");
  const [passKey, setPassKey] = React.useState("MZ1070-PRESS-09");
  const [studioName, setStudioName] = React.useState(isZh ? "孔版独立画册社" : "Koban Zine Club");
  const [signedIn, setSignedIn] = React.useState(false);

  const activeStock =
    PAPER_STOCKS.find((s) => s.id === selectedStockId) ?? PAPER_STOCKS[0];

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  return (
    <div className="rso-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--rso-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <RsoMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--rso-font-display)" }}
                className="truncate text-xl font-extrabold uppercase sm:text-2xl"
              >
                {isZh ? "印前校样规格与工坊会员登录" : "PRE-PRESS SPECS & STUDIO MEMBER ACCESS"}
              </h1>
              <p
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-bold uppercase text-[var(--rso-ink-muted)]"
              >
                ⊕ PROFILE: {activeStock.gsm} · {highLpi ? "85 LPI FINE" : "70 LPI CLASSIC"} ·{" "}
                {autoTrap ? "TRAP ON" : "TRAP OFF"}
              </p>
            </div>
          </div>

          <RsoBadge tone={signedIn ? "green" : "yellow"}>
            <RsoIcon icon={signedIn ? ShieldCheck : KeyRound} size="xs" />
            {signedIn
              ? isZh
                ? "工坊会员已认证"
                : "MEMBER VERIFIED"
              : isZh
                ? "访客试算模式"
                : "GUEST PROOF MODE"}
          </RsoBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Paper Stock Selector + Pre-Press Spec Toggles */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            {/* Paper Stock Swatch Picker */}
            <RsoCropFrame
              label={isZh ? "未涂布纸张样册选择器 (Paper Stock)" : "UNCOATED PAPER STOCK SELECTOR"}
              cornerTag={activeStock.gsm}
              className="space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {PAPER_STOCKS.map((stock) => {
                  const selected = stock.id === selectedStockId;
                  return (
                    <button
                      key={stock.id}
                      type="button"
                      onClick={() => setSelectedStockId(stock.id)}
                      className="rso-focusable flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3.5 text-left transition-transform duration-100 hover:-translate-y-0.5"
                      style={{
                        boxShadow: selected ? "3px 3px 0 var(--rso-blue)" : "none",
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: stock.swatchHex }}
                          className="h-6 w-10 rounded-[2px] border border-[#1c1b29]"
                        />
                        <RsoBadge tone={selected ? "blue" : "paper"}>{stock.gsm}</RsoBadge>
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-extrabold">{stock.name[locale]}</div>
                        <div className="mt-0.5 text-[11px] font-medium text-[var(--rso-ink-muted)]">
                          {stock.grain[locale]}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Paper Proof Spec Summary */}
              <div className="grid gap-3 rounded-[2px] border border-dashed border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] p-3.5 text-xs sm:grid-cols-2">
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "吸墨与干燥特性" : "INK ABSORBENCY"}
                  </div>
                  <div className="mt-1 font-bold">{activeStock.absorbency[locale]}</div>
                </div>
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "推荐印制品类" : "RECOMMENDED FOR"}
                  </div>
                  <div className="mt-1 font-bold">{activeStock.bestFor[locale]}</div>
                </div>
              </div>
            </RsoCropFrame>

            {/* Pre-Press Proof Toggles */}
            <RsoCropFrame
              label={isZh ? "印前工艺与网线参数" : "PRE-PRESS PROOF & HALFTONE PREFERENCES"}
              cornerTag="MZ-PROFILE"
              className="space-y-3"
            >
              {[
                {
                  id: "trap",
                  title: isZh ? "自动双色陷印补漏白 (Auto-Trap 0.3mm)" : "Auto-Trap Overprint (0.3mm)",
                  desc: isZh
                    ? "防止两枚滚筒轻微错位时在色块接缝处露出白边"
                    : "Expands lighter plates 0.3mm to avoid white hairline gaps on drift",
                  checked: autoTrap,
                  onChange: setAutoTrap,
                  drum: "green" as const,
                },
                {
                  id: "soy",
                  title: isZh ? "100% 植物大豆油墨优先" : "100% Soy-Based Ink Only",
                  desc: isZh
                    ? "仅启用零溶剂大豆油墨滚筒，适合室内画册与儿童读物"
                    : "Restrict jobs to solvent-free botanical soy drums for indoor zines",
                  checked: soyEcoMode,
                  onChange: setSoyEcoMode,
                  drum: "blue" as const,
                },
                {
                  id: "crop",
                  title: isZh ? "打样保留四向裁切十字线 (⊕)" : "Include 4-Corner Crop Crosshairs (⊕)",
                  desc: isZh
                    ? "在 3mm 出血外打印套准十字靶与滚筒编码"
                    : "Print registration crosshairs and drum codes outside 3mm bleed",
                  checked: cropMarks,
                  onChange: setCropMarks,
                  drum: "pink" as const,
                },
                {
                  id: "lpi",
                  title: isZh ? "高精度 85 LPI 细腻网点（默认 70 LPI）" : "Fine 85 LPI Screen (Default 70 LPI)",
                  desc: isZh
                    ? "适合建筑线条与细节摄影；关闭则保持经典粗颗粒孔版质感"
                    : "Sharper dots for architectural photos; turn off for classic chunky grain",
                  checked: highLpi,
                  onChange: setHighLpi,
                  drum: "yellow" as const,
                },
              ].map((row, idx) => (
                <div
                  key={row.id}
                  className={`flex items-center justify-between gap-3 py-2 ${
                    idx > 0 ? "border-t border-dashed border-[var(--rso-rule-subtle)] pt-3" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold sm:text-sm">{row.title}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-[var(--rso-ink-muted)]">
                      {row.desc}
                    </div>
                  </div>
                  <RsoSwitch
                    checked={row.checked}
                    onChange={row.onChange}
                    ariaLabel={row.title}
                    drum={row.drum}
                  />
                </div>
              ))}
            </RsoCropFrame>
          </div>

          {/* RIGHT: Studio Member Sign-In & Proof Keycard */}
          <div className="min-w-0 lg:col-span-5">
            <RsoCropFrame
              label={isZh ? "工坊会员通行证登录" : "STUDIO MEMBER SIGN-IN"}
              cornerTag="PRESS BAY #02"
              className="space-y-5"
            >
              {/* Tabs */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <RsoButton
                  size="sm"
                  tone={authTab === "signin" ? "ink" : "paper"}
                  active={authTab === "signin"}
                  onClick={() => {
                    setAuthTab("signin");
                    setSignedIn(false);
                  }}
                >
                  <RsoIcon icon={Lock} size="xs" />
                  {isZh ? "会员密钥登录" : "MEMBER SIGN-IN"}
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={authTab === "register" ? "ink" : "paper"}
                  active={authTab === "register"}
                  onClick={() => {
                    setAuthTab("register");
                    setSignedIn(false);
                  }}
                >
                  <RsoIcon icon={Layers} size="xs" />
                  {isZh ? "申请印厂通行证" : "REGISTER PRESS"}
                </RsoButton>
              </div>

              {/* Member Proof Card Visual */}
              <div className="rso-isolate relative overflow-hidden rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-4">
                <div
                  aria-hidden="true"
                  style={{ color: "var(--rso-pink)" }}
                  className="rso-overprint-layer rso-halftone-45 pointer-events-none absolute top-0 right-0 h-24 w-28"
                />
                <div
                  aria-hidden="true"
                  style={{ color: "var(--rso-blue)" }}
                  className="rso-overprint-layer rso-halftone-20 pointer-events-none absolute bottom-0 left-0 h-16 w-36"
                />
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <RsoBadge tone="pink">KOBAN MEMBER PASS</RsoBadge>
                    <span
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-[10px] font-extrabold text-[var(--rso-ink-muted)]"
                    >
                      ⊕ BAY-02
                    </span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--rso-font-display)" }}
                    className="truncate text-lg font-extrabold"
                  >
                    {studioName || (isZh ? "独立创作者" : "Indie Press Member")}
                  </div>
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="truncate text-[11px] font-bold text-[var(--rso-ink-muted)]"
                  >
                    {memberEmail} · {activeStock.gsm}
                  </div>
                </div>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authTab === "register" ? (
                  <RsoInput
                    label={isZh ? "独立厂牌 / 工作室名称" : "Studio / Collective Name"}
                    value={studioName}
                    onChange={(e) => setStudioName(e.target.value)}
                    placeholder={isZh ? "输入你的出版厂牌名" : "Enter collective name"}
                  />
                ) : null}

                <RsoInput
                  type="email"
                  label={isZh ? "印厂登记邮箱" : "Registered Studio Email"}
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="press@koban-studio.org"
                />

                <RsoInput
                  type="password"
                  label={isZh ? "滚筒工位通行密钥" : "Press Bay Passcode"}
                  value={passKey}
                  onChange={(e) => setPassKey(e.target.value)}
                  helper={
                    isZh
                      ? "登录后自动同步你的常用纸张克重、陷印偏好与历史制版记录。"
                      : "Signing in syncs your saved paper stock, auto-trap rules, and master archive."
                  }
                />

                <RsoButton type="submit" tone="pink" size="lg" className="w-full">
                  <RsoIcon icon={signedIn ? Check : Printer} size="sm" />
                  {signedIn
                    ? isZh
                      ? "已进入工坊校样通道 ⊕"
                      : "PRESS ACCESS GRANTED ⊕"
                    : authTab === "signin"
                      ? isZh
                        ? "验证并进入印前工位"
                        : "SIGN IN TO PRESS BAY"
                      : isZh
                        ? "签发独立出版通行证"
                        : "ISSUE STUDIO PASS"}
                </RsoButton>
              </form>

              {signedIn ? (
                <div className="rso-stamp-in flex items-start gap-2.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-green)] p-3 text-xs font-bold text-[var(--rso-on-light-drum)]">
                  <RsoIcon icon={FileCheck2} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="font-extrabold uppercase">
                      {isZh ? "⊕ 印前配置已锁定" : "⊕ PRE-PRESS PROFILE LOCKED"}
                    </div>
                    <p className="mt-0.5 font-semibold">
                      {isZh
                        ? `纸张 ${activeStock.name.zh}（${activeStock.gsm}）已关联至 ${memberEmail}。`
                        : `${activeStock.name.en} (${activeStock.gsm}) synced to ${memberEmail}.`}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3 text-[11px] font-bold text-[var(--rso-ink-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <RsoIcon icon={Sparkles} size="xs" />
                    {isZh ? "首次会员免费赠送 2 张制版蜡纸" : "2 free master stencils on first run"}
                  </span>
                  <span style={{ fontFamily: "var(--rso-font-mono)" }}>MZ-1070</span>
                </div>
              )}
            </RsoCropFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
