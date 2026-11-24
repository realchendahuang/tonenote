import {
  AlertTriangle,
  Check,
  FileCheck2,
  Layers,
  Lock,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  RSO_DRUMS,
  RsoBadge,
  RsoButton,
  RsoCropFrame,
  RsoDrumPill,
  RsoIcon,
  RsoInput,
  RsoLoadingBar,
  RsoMark,
  RsoSwitch,
  describeRsoOverprint,
  type RsoDrumId,
  type RsoLocale,
} from "../primitives";

interface PaperStock {
  id: string;
  name: { zh: string; en: string };
  gsm: string;
  swatchVar: string;
  grain: { zh: string; en: string };
  absorbency: { zh: string; en: string };
  bestFor: { zh: string; en: string };
  unitPrice: number;
}

const PAPER_STOCKS: PaperStock[] = [
  {
    id: "munken",
    name: { zh: "Munken Lynx 未涂布暖白", en: "Munken Lynx Uncoated" },
    gsm: "120 GSM",
    swatchVar: "var(--rso-paper)",
    grain: { zh: "细腻哑光纸纹", en: "Smooth matte tooth" },
    absorbency: { zh: "快干 · 极少背透", en: "Fast dry · Low show-through" },
    bestFor: { zh: "多页艺术志、书展画册内页", en: "Multi-page art zines & monographs" },
    unitPrice: 1.4,
  },
  {
    id: "kraft",
    name: { zh: "再生原浆卡纸", en: "Recycled Pulp Board" },
    gsm: "150 GSM",
    swatchVar: "var(--rso-surface-alt)",
    grain: { zh: "可见植物纤维颗粒", en: "Visible recycled pulp flecks" },
    absorbency: { zh: "暖调吸墨 · 荧光粉显色饱满", en: "Warm undertone · Rich pink pop" },
    bestFor: { zh: "书腰、限量海报、黑胶封套", en: "Posters, obi strips & sleeves" },
    unitPrice: 1.8,
  },
  {
    id: "cotton",
    name: { zh: "高克重纯棉版画纸", en: "Heavy Cotton Rag" },
    gsm: "240 GSM",
    swatchVar: "var(--rso-surface)",
    grain: { zh: "厚实柔软凹凸肌理", en: "Plush archival cotton tooth" },
    absorbency: { zh: "深度吃墨 · 宜双色满版叠印", en: "Deep ink saturation · 2-drum solid" },
    bestFor: { zh: "签名收藏版画、明信片套装", en: "Signed art prints & postcards" },
    unitPrice: 2.6,
  },
  {
    id: "newsprint",
    name: { zh: "复古轻量新闻纸", en: "Vintage Tabloid Newsprint" },
    gsm: "80 GSM",
    swatchVar: "var(--rso-surface-alt)",
    grain: { zh: "轻盈脆响粗糙纤维", en: "Crisp lightweight raw fiber" },
    absorbency: { zh: "瞬干 · 经典独立刊物手感", en: "Instant set · Classic tabloid" },
    bestFor: { zh: "免费展讯报纸、大印量折页", en: "Exhibition broadsheets & flyers" },
    unitPrice: 0.9,
  },
];

const SEPARATION_PRESETS: {
  id: string;
  plateA: RsoDrumId;
  plateB: RsoDrumId;
  name: { zh: string; en: string };
}[] = [
  {
    id: "zine-violet",
    plateA: "pink",
    plateB: "blue",
    name: { zh: "书展紫焰（粉+钴蓝）", en: "Zine Violet (Pink + Cobalt)" },
  },
  {
    id: "poster-coral",
    plateA: "pink",
    plateB: "yellow",
    name: { zh: "日光珊瑚（粉+黄）", en: "Solar Coral (Pink + Yellow)" },
  },
  {
    id: "botanical",
    plateA: "blue",
    plateB: "yellow",
    name: { zh: "松林植物（钴蓝+黄）", en: "Botanical (Cobalt + Yellow)" },
  },
  {
    id: "editorial-umber",
    plateA: "green",
    plateB: "red",
    name: { zh: "木刻棕墨（绿+朱红）", en: "Woodcut (Green + Red)" },
  },
];

export default function RisographAuthAndSettingsExample({ locale = "zh" }: { locale?: RsoLocale }) {
  const isZh = locale === "zh";

  const [selectedStockId, setSelectedStockId] = React.useState<string>("munken");
  const [plateA, setPlateA] = React.useState<RsoDrumId>("pink");
  const [plateB, setPlateB] = React.useState<RsoDrumId>("blue");
  const [autoTrap, setAutoTrap] = React.useState(true);
  const [soyEcoMode, setSoyEcoMode] = React.useState(true);
  const [cropMarks, setCropMarks] = React.useState(true);
  const [highLpi, setHighLpi] = React.useState(false);

  // Right Panel: Proof Order Submission vs Creator Press Account
  const [panelTab, setPanelTab] = React.useState<"proof-order" | "account">("proof-order");
  const [creatorEmail, setCreatorEmail] = React.useState("lin@koban-zine.org");
  const [jobTitle, setJobTitle] = React.useState(
    isZh ? "城市植物志 · 秋季号" : "Urban Flora · Autumn Issue"
  );
  const [editionCount, setEditionCount] = React.useState("120");
  const [accountPin, setAccountPin] = React.useState("KOBAN-2026");

  const [errors, setErrors] = React.useState<{
    email?: string;
    title?: string;
    copies?: string;
    pin?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const activeStock = PAPER_STOCKS.find((s) => s.id === selectedStockId) ?? PAPER_STOCKS[0];

  const parsedCopies = Math.max(0, Number.parseInt(editionCount, 10) || 0);
  const estimatedCost = Math.round(parsedCopies * activeStock.unitPrice + 48);
  const overlapName = describeRsoOverprint(plateA, plateB, locale);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    const emailTrim = creatorEmail.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = isZh
        ? "请输入有效的印务联系邮箱（如 studio@press.org）"
        : "Enter a valid studio email address (e.g. studio@press.org)";
    }

    if (panelTab === "proof-order") {
      if (jobTitle.trim().length < 2) {
        nextErrors.title = isZh
          ? "请填写至少 2 个字符的刊物/海报印件名称"
          : "Enter a print job title (at least 2 characters)";
      }
      const num = Number.parseInt(editionCount, 10);
      if (Number.isNaN(num) || num < 20 || num > 2000) {
        nextErrors.copies = isZh
          ? "单次孔版起印量为 20–2,000 份"
          : "Edition run must be between 20 and 2,000 copies";
      }
    } else if (accountPin.trim().length < 8) {
      nextErrors.pin = isZh
        ? "创作者账户口令不少于 8 位字符"
        : "Creator account passcode must be at least 8 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedRef(null);
      return;
    }

    setSubmitting(true);
    setSubmittedRef(null);
    window.setTimeout(() => {
      setSubmitting(false);
      const code = `JOB-${plateA.slice(0, 1).toUpperCase()}${plateB.slice(0, 1).toUpperCase()}-${String(
        104 + (parsedCopies % 89)
      )}`;
      setSubmittedRef(code);
    }, 520);
  };

  const triggerSampleError = () => {
    setSubmittedRef(null);
    setCreatorEmail("invalid-email");
    if (panelTab === "proof-order") {
      setJobTitle("");
      setEditionCount("5");
    } else {
      setAccountPin("1234");
    }
    setErrors({
      email: isZh
        ? "邮箱格式无效：缺少 @ 与域名后缀"
        : "Invalid email format: missing @ and domain",
      ...(panelTab === "proof-order"
        ? {
            title: isZh ? "印件名称不能为空" : "Print job title is required",
            copies: isZh
              ? "最低起印 20 份，当前 5 份无法开机"
              : "Minimum press run is 20 copies (5 entered)",
          }
        : {
            pin: isZh ? "口令过短（至少 8 位字符）" : "Passcode too short (minimum 8 characters)",
          }),
    });
  };

  const restoreValidSample = () => {
    setCreatorEmail("lin@koban-zine.org");
    setJobTitle(isZh ? "城市植物志 · 秋季号" : "Urban Flora · Autumn Issue");
    setEditionCount("120");
    setAccountPin("KOBAN-2026");
    setErrors({});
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
                {isZh
                  ? "孔版印前校样下单与油墨分色预设"
                  : "RISOGRAPH PROOF ORDERING & SEPARATION PRESETS"}
              </h1>
              <p
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-bold uppercase text-[var(--rso-ink-muted)]"
              >
                ⊕ {activeStock.gsm} · {RSO_DRUMS[plateA].name[locale]} +{" "}
                {RSO_DRUMS[plateB].name[locale]} · {highLpi ? "85 LPI" : "70 LPI"}
              </p>
            </div>
          </div>

          <RsoBadge tone={submittedRef ? "green" : "yellow"}>
            <RsoIcon icon={submittedRef ? ShieldCheck : Printer} size="xs" />
            {submittedRef
              ? isZh
                ? `校样单已排队 · ${submittedRef}`
                : `PROOF QUEUED · ${submittedRef}`
              : isZh
                ? "MZ-1070 双滚筒工位待命"
                : "MZ-1070 TWIN-DRUM READY"}
          </RsoBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Ink Drum Separation Presets + Paper Stock + Pre-Press Toggles */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            {/* 2-Drum Ink Separation Presets */}
            <RsoCropFrame
              label={isZh ? "双滚筒油墨分色预设" : "2-DRUM INK SEPARATION PRESETS"}
              cornerTag={`${RSO_DRUMS[plateA].code} + ${RSO_DRUMS[plateB].code}`}
              className="space-y-4"
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                {SEPARATION_PRESETS.map((preset) => {
                  const active = plateA === preset.plateA && plateB === preset.plateB;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setPlateA(preset.plateA);
                        setPlateB(preset.plateB);
                      }}
                      className="rso-focusable flex min-w-0 cursor-pointer items-center justify-between gap-3 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] px-3 py-2.5 text-left transition-transform duration-100 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]"
                      style={{
                        boxShadow: active ? "3px 3px 0 var(--rso-pink)" : "none",
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="rso-isolate relative inline-flex h-6 w-9 shrink-0 items-center">
                          <span
                            style={{ backgroundColor: RSO_DRUMS[preset.plateA].cssVar }}
                            className="rso-overprint-layer h-5 w-5 rounded-full border border-[var(--rso-rule)]"
                          />
                          <span
                            style={{ backgroundColor: RSO_DRUMS[preset.plateB].cssVar }}
                            className="rso-overprint-layer -ml-2 h-5 w-5 rounded-full border border-[var(--rso-rule)]"
                          />
                        </span>
                        <span className="truncate text-xs font-extrabold">
                          {preset.name[locale]}
                        </span>
                      </div>
                      {active ? <RsoBadge tone="pink">{isZh ? "已选" : "ON"}</RsoBadge> : null}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-3 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3 sm:grid-cols-2">
                <div className="min-w-0 space-y-1.5">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "A 版滚筒" : "PLATE A DRUM"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["pink", "blue", "green", "red"] as RsoDrumId[]).map((id) => (
                      <RsoDrumPill
                        key={id}
                        drum={id}
                        locale={locale}
                        compact
                        selected={plateA === id}
                        onClick={() => setPlateA(id)}
                      />
                    ))}
                  </div>
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "B 版叠印滚筒" : "PLATE B OVERPRINT"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["blue", "yellow", "pink", "red"] as RsoDrumId[]).map((id) => (
                      <RsoDrumPill
                        key={id}
                        drum={id}
                        locale={locale}
                        compact
                        selected={plateB === id}
                        onClick={() => setPlateB(id)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-dashed border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] px-3 py-2 text-[11px] font-bold"
              >
                <span className="text-[var(--rso-ink-muted)]">
                  {isZh ? "叠色预期：" : "OVERPRINT PREVIEW:"}
                </span>
                <span className="text-[var(--rso-ink)]">{overlapName}</span>
              </div>
            </RsoCropFrame>

            {/* Paper Stock Swatch Picker */}
            <RsoCropFrame
              label={isZh ? "未涂布纸张样册选择器" : "UNCOATED PAPER STOCK SELECTOR"}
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
                      className="rso-focusable flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3.5 text-left transition-transform duration-100 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]"
                      style={{
                        boxShadow: selected ? "3px 3px 0 var(--rso-blue)" : "none",
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: stock.swatchVar }}
                          className="h-6 w-10 rounded-[2px] border border-[var(--rso-rule)]"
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
              tone="alt"
              label={isZh ? "印前工艺与网线参数" : "PRE-PRESS PROOF & HALFTONE PREFERENCES"}
              cornerTag="MZ-PROFILE"
              className="space-y-3"
            >
              {[
                {
                  id: "trap",
                  title: isZh ? "自动双色陷印补漏白 (0.3mm)" : "Auto-Trap Overprint (0.3mm)",
                  desc: isZh
                    ? "防止两枚滚筒轻微错位时在色块接缝处露出白边"
                    : "Expands lighter plates 0.3mm to prevent white hairline gaps on drift",
                  checked: autoTrap,
                  onChange: setAutoTrap,
                  drum: "green" as const,
                },
                {
                  id: "soy",
                  title: isZh ? "100% 植物大豆油墨优先" : "100% Soy-Based Ink Only",
                  desc: isZh
                    ? "仅启用零溶剂大豆油墨滚筒，适合画册与独立读物"
                    : "Restrict jobs to solvent-free botanical soy drums for indoor zines",
                  checked: soyEcoMode,
                  onChange: setSoyEcoMode,
                  drum: "blue" as const,
                },
                {
                  id: "crop",
                  title: isZh
                    ? "打样保留四向裁切十字线 (⊕)"
                    : "Include 4-Corner Crop Crosshairs (⊕)",
                  desc: isZh
                    ? "在 3mm 出血外打印套准十字靶与滚筒编码"
                    : "Print registration crosshairs and drum codes outside 3mm bleed",
                  checked: cropMarks,
                  onChange: setCropMarks,
                  drum: "pink" as const,
                },
                {
                  id: "lpi",
                  title: isZh
                    ? "高精度 85 LPI 细腻网点（默认 70 LPI）"
                    : "Fine 85 LPI Screen (Default 70 LPI)",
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

          {/* RIGHT: Proof Job Order Ticket & Creator Studio Account */}
          <div className="min-w-0 lg:col-span-5">
            <RsoCropFrame
              label={
                panelTab === "proof-order"
                  ? isZh
                    ? "印前校样工单提交"
                    : "PROOF JOB SUBMISSION"
                  : isZh
                    ? "创作者印务账户"
                    : "CREATOR PRESS ACCOUNT"
              }
              cornerTag="PRESS BAY #02"
              className="space-y-5"
            >
              {/* Mode Tabs */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <RsoButton
                  size="sm"
                  tone={panelTab === "proof-order" ? "ink" : "paper"}
                  active={panelTab === "proof-order"}
                  onClick={() => {
                    setPanelTab("proof-order");
                    setErrors({});
                    setSubmittedRef(null);
                  }}
                >
                  <RsoIcon icon={Layers} size="xs" />
                  {isZh ? "下单校样单" : "ORDER PROOF"}
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={panelTab === "account" ? "ink" : "paper"}
                  active={panelTab === "account"}
                  onClick={() => {
                    setPanelTab("account");
                    setErrors({});
                    setSubmittedRef(null);
                  }}
                >
                  <RsoIcon icon={Lock} size="xs" />
                  {isZh ? "创作者账户" : "CREATOR LOGIN"}
                </RsoButton>
              </div>

              {/* Live Proof Job Spec Sheet Preview */}
              <div className="rso-isolate relative overflow-hidden rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-4">
                <div
                  aria-hidden="true"
                  style={{ color: RSO_DRUMS[plateA].cssVar }}
                  className="rso-overprint-layer rso-halftone-45 pointer-events-none absolute top-0 right-0 h-24 w-28"
                />
                <div
                  aria-hidden="true"
                  style={{ color: RSO_DRUMS[plateB].cssVar }}
                  className="rso-overprint-layer rso-halftone-20 pointer-events-none absolute bottom-0 left-0 h-16 w-36"
                />
                <div className="relative z-10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <RsoBadge tone={plateA}>
                      {RSO_DRUMS[plateA].name[locale]} + {RSO_DRUMS[plateB].name[locale]}
                    </RsoBadge>
                    <span
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-[10px] font-extrabold tabular-nums text-[var(--rso-ink-muted)]"
                    >
                      {activeStock.gsm} · ¥{estimatedCost}
                    </span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--rso-font-display)" }}
                    className="truncate text-lg font-extrabold"
                  >
                    {jobTitle || (isZh ? "未命名孔版印件" : "Untitled Riso Edition")}
                  </div>
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="truncate text-[11px] font-bold text-[var(--rso-ink-muted)]"
                  >
                    {parsedCopies || 0} {isZh ? "份" : "copies"} · {highLpi ? "85 LPI" : "70 LPI"} ·{" "}
                    {autoTrap ? "TRAP 0.3mm" : "NO TRAP"}
                  </div>
                </div>
              </div>

              <form onSubmit={validateAndSubmit} noValidate className="space-y-4">
                <RsoInput
                  type="email"
                  label={isZh ? "创作者 / 工作室联系邮箱" : "Creator / Studio Email"}
                  value={creatorEmail}
                  onChange={(e) => {
                    setCreatorEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="lin@koban-zine.org"
                />

                {panelTab === "proof-order" ? (
                  <>
                    <RsoInput
                      label={isZh ? "印件 / 艺术志名称" : "Zine / Print Job Title"}
                      value={jobTitle}
                      onChange={(e) => {
                        setJobTitle(e.target.value);
                        if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
                      }}
                      error={errors.title}
                      placeholder={
                        isZh ? "例如：城市植物志 · 秋季号" : "e.g. Urban Flora · Autumn Issue"
                      }
                    />
                    <RsoInput
                      type="number"
                      min={20}
                      max={2000}
                      label={isZh ? "计划印量（20–2,000 份）" : "Edition Quantity (20–2,000)"}
                      value={editionCount}
                      onChange={(e) => {
                        setEditionCount(e.target.value);
                        if (errors.copies) setErrors((prev) => ({ ...prev, copies: undefined }));
                      }}
                      error={errors.copies}
                      helper={
                        isZh
                          ? `当前双滚筒含蜡纸预估 ¥${estimatedCost}，确认后安排实体打样寄送。`
                          : `Estimated 2-drum run with master stencils: ¥${estimatedCost} incl. physical proof.`
                      }
                    />
                  </>
                ) : (
                  <RsoInput
                    type="password"
                    label={
                      isZh ? "印务账户口令（至少 8 位）" : "Creator Account Passcode (min 8 chars)"
                    }
                    value={accountPin}
                    onChange={(e) => {
                      setAccountPin(e.target.value);
                      if (errors.pin) setErrors((prev) => ({ ...prev, pin: undefined }));
                    }}
                    error={errors.pin}
                    helper={
                      isZh
                        ? "登录同步你的历史分色预设、纸张偏好与历次再版蜡纸档案。"
                        : "Syncs your saved ink presets, paper stocks, and reprint stencil archive."
                    }
                  />
                )}

                {submitting ? (
                  <RsoLoadingBar
                    drum={plateB}
                    label={
                      panelTab === "proof-order"
                        ? isZh
                          ? "正在校验分色文件并排入印前队列"
                          : "Checking separation channels & queuing proof"
                        : isZh
                          ? "正在核验创作者印务档案"
                          : "Verifying creator studio profile"
                    }
                  />
                ) : null}

                <div className="flex flex-wrap gap-2">
                  <RsoButton
                    type="submit"
                    tone="pink"
                    size="lg"
                    loading={submitting}
                    className="flex-1"
                  >
                    {!submitting ? (
                      <RsoIcon icon={submittedRef ? Check : Printer} size="sm" />
                    ) : null}
                    {submitting
                      ? isZh
                        ? "走纸校验中..."
                        : "PROCESSING..."
                      : panelTab === "proof-order"
                        ? isZh
                          ? "提交分色校样工单"
                          : "SUBMIT PROOF ORDER"
                        : isZh
                          ? "登录并同步印前预设"
                          : "SIGN IN & SYNC PRESETS"}
                  </RsoButton>
                </div>

                {/* Validation Demo Helpers */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                  <button
                    type="button"
                    onClick={triggerSampleError}
                    style={{ fontFamily: "var(--rso-font-mono)", color: "var(--rso-red-ink)" }}
                    className="rso-focusable inline-flex cursor-pointer items-center gap-1 font-extrabold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]"
                  >
                    <RsoIcon icon={AlertTriangle} size="xs" />
                    {isZh ? "测试字段校验报错" : "Test validation error"}
                  </button>
                  {Object.keys(errors).length > 0 ? (
                    <button
                      type="button"
                      onClick={restoreValidSample}
                      style={{ fontFamily: "var(--rso-font-mono)", color: "var(--rso-blue-ink)" }}
                      className="rso-focusable cursor-pointer font-extrabold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rso-blue)] dark:focus-visible:outline-[var(--rso-yellow)]"
                    >
                      {isZh ? "一键恢复有效样例" : "Restore valid input"}
                    </button>
                  ) : null}
                </div>
              </form>

              {submittedRef ? (
                <div className="rso-feed-enter flex items-start gap-2.5 rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-green)] p-3 text-xs font-bold text-[var(--rso-on-light-drum)]">
                  <RsoIcon icon={FileCheck2} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="font-extrabold uppercase">
                      {panelTab === "proof-order"
                        ? isZh
                          ? `⊕ 校样工单已受理 · ${submittedRef}`
                          : `⊕ PROOF JOB QUEUED · ${submittedRef}`
                        : isZh
                          ? `⊕ 创作者预设已同步 · ${submittedRef}`
                          : `⊕ CREATOR PRESETS SYNCED · ${submittedRef}`}
                    </div>
                    <p className="mt-0.5 font-semibold">
                      {isZh
                        ? `${activeStock.name.zh}（${activeStock.gsm}）· ${RSO_DRUMS[plateA].name.zh}+${RSO_DRUMS[plateB].name.zh}，回执已发送至 ${creatorEmail}。`
                        : `${activeStock.name.en} (${activeStock.gsm}) · ${RSO_DRUMS[plateA].name.en}+${RSO_DRUMS[plateB].name.en} confirmation sent to ${creatorEmail}.`}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3 text-[11px] font-bold text-[var(--rso-ink-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <RsoIcon icon={Sparkles} size="xs" />
                    {isZh
                      ? "首单附赠 2 张实体双色打样样张"
                      : "2 physical 2-drum proofs included on first order"}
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
