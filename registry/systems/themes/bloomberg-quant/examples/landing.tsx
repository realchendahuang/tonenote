import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Clock,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  BbgBadge,
  BbgButton,
  BbgCommandBar,
  BbgIcon,
  BbgOrderbookDepth,
  BbgPanel,
  BbgYieldCurveChart,
  QuantWireMark,
  type BbgLocale,
} from "../primitives";

interface TapeQuote {
  symbol: string;
  price: string;
  delta: string;
  pct: string;
  up: boolean;
}

const TAPE_QUOTES: TapeQuote[] = [
  { symbol: "SPX", price: "5,984.20", delta: "+28.45", pct: "+0.48%", up: true },
  { symbol: "NDX", price: "21,142.85", delta: "+164.10", pct: "+0.78%", up: true },
  { symbol: "US10Y", price: "4.286%", delta: "-0.024", pct: "-2.4bp", up: true },
  { symbol: "DXY", price: "105.42", delta: "-0.31", pct: "-0.29%", up: false },
  { symbol: "EURUSD", price: "1.0618", delta: "+0.0042", pct: "+0.40%", up: true },
  { symbol: "XAUUSD", price: "2,678.50", delta: "+19.80", pct: "+0.74%", up: true },
  { symbol: "CL1", price: "69.44", delta: "-0.88", pct: "-1.25%", up: false },
];

interface SectorCell {
  code: string;
  name: { zh: string; en: string };
  chg: string;
  vol: string;
  up: boolean;
}

const SECTORS: SectorCell[] = [
  {
    code: "SEMI",
    name: { zh: "算力半导体", en: "Semiconductors" },
    chg: "+2.41%",
    vol: "4.2B",
    up: true,
  },
  {
    code: "RATE",
    name: { zh: "主权利率债", en: "Sovereign Rates" },
    chg: "+0.62%",
    vol: "19.8B",
    up: true,
  },
  {
    code: "FINL",
    name: { zh: "机构银行", en: "Money-Center Banks" },
    chg: "+1.18%",
    vol: "3.1B",
    up: true,
  },
  {
    code: "ENRG",
    name: { zh: "上游能源", en: "Crude & Gas" },
    chg: "-1.34%",
    vol: "2.4B",
    up: false,
  },
  {
    code: "HLTH",
    name: { zh: "生物医药", en: "Biotech & Med" },
    chg: "-0.42%",
    vol: "1.9B",
    up: false,
  },
  {
    code: "INDU",
    name: { zh: "精密制造", en: "Aerospace & Ind" },
    chg: "+0.85%",
    vol: "2.7B",
    up: true,
  },
];

interface FunctionModule {
  code: string;
  hotkey: string;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  latency: string;
}

const FUNCTION_DIRECTORY: FunctionModule[] = [
  {
    code: "YCRV <GO>",
    hotkey: "F1",
    title: { zh: "全球主权收益率曲线", en: "Global Sovereign Yield Curves" },
    desc: {
      zh: "实时追踪 1M–30Y 期限结构、2s10s 利差倒挂与跨币种基差掉期。",
      en: "Real-time 1M–30Y term structure, 2s10s slope spread, and cross-currency basis swaps.",
    },
    latency: "1.4ms",
  },
  {
    code: "DEPTH <GO>",
    hotkey: "F2",
    title: { zh: "全市场 L2/L3 盘口聚合", en: "Consolidated L2/L3 Orderbook" },
    desc: {
      zh: "聚合 14 家一级做市商买卖队列、隐藏冰山单检测与滑点预估。",
      en: "Aggregates 14 Tier-1 market makers with hidden iceberg detection and slippage estimation.",
    },
    latency: "0.9ms",
  },
  {
    code: "PORT <GO>",
    hotkey: "F3",
    title: { zh: "多资产组合与 Greeks 风控", en: "Multi-Asset Portfolio & Greeks" },
    desc: {
      zh: "毫秒重算组合 Delta/Gamma/Vega 敞口、压力测试情景与 VaR 限额。",
      en: "Sub-second portfolio Delta/Gamma/Vega exposure, stress scenarios, and intraday VaR limits.",
    },
    latency: "3.2ms",
  },
  {
    code: "TOP <GO>",
    hotkey: "F4",
    title: { zh: "机构快讯电报与因子情绪", en: "Institutional Wire & Alpha Sentiment" },
    desc: {
      zh: "央行决议、财报闪讯与大宗异动直连量化情绪打分，零延迟推送交易台。",
      en: "Central bank flashes, earnings prints, and block trades piped directly to desk sentiment scores.",
    },
    latency: "2.1ms",
  },
];

export default function BloombergQuantLanding({ locale = "zh" }: { locale?: BbgLocale }) {
  const isZh = locale === "zh";
  const [command, setCommand] = React.useState("US10Y YCRV");
  const [activeFocus, setActiveFocus] = React.useState("US10Y YCRV");
  const [activeTenor, setActiveTenor] = React.useState("10Y");
  const [selectedLevelMsg, setSelectedLevelMsg] = React.useState(
    isZh
      ? "点击任意买卖档位快速填入模拟执行指令"
      : "CLICK ANY L2 LEVEL TO STAGE AN EXECUTION TICKET"
  );
  const [busy, setBusy] = React.useState(false);

  const runCommand = (raw: string) => {
    const clean = (raw || "US10Y YCRV").toUpperCase();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setActiveFocus(clean);
    }, 180);
  };

  return (
    <div className="bbg-root min-h-full w-full overflow-x-hidden">
      {/* Top Global Terminal Masthead */}
      <header
        style={{
          backgroundColor: "var(--bbg-bg-panel)",
          borderColor: "var(--bbg-rule-strong)",
        }}
        className="border-b px-3 py-2 sm:px-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <QuantWireMark className="h-6 w-6 shrink-0" />
            <div className="bbg-mono flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase">
              <span className="text-[var(--bbg-ink)]">
                {isZh ? "量脉金融终端" : "QUANTWIRE TERMINAL"}
              </span>
              <span className="text-[var(--bbg-amber-text)]">V9.4 DESK</span>
            </div>
          </div>

          <div className="bbg-mono flex flex-wrap items-center gap-2 text-[10px] tracking-[0.06em] uppercase">
            <span className="inline-flex items-center gap-1.5 text-[var(--bbg-bid-text)]">
              <span className="bbg-pulse-dot inline-block h-2 w-2 bg-[var(--bbg-bid)]" />
              <span>NY4 / LD4 / HK1 {isZh ? "直连" : "CONNECTED"}</span>
            </span>
            <span className="text-[var(--bbg-ink-muted)]">|</span>
            <span className="inline-flex items-center gap-1 text-[var(--bbg-ink-secondary)]">
              <BbgIcon icon={Clock} size="xs" />
              <span>16:42:08.412 UTC</span>
            </span>
          </div>
        </div>
      </header>

      {/* Live Benchmark Ticker Tape */}
      <div
        style={{
          backgroundColor: "var(--bbg-bg-surface)",
          borderColor: "var(--bbg-rule)",
        }}
        className="border-b px-3 py-1.5 sm:px-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-1">
          {TAPE_QUOTES.map((q) => (
            <button
              key={q.symbol}
              type="button"
              onClick={() => {
                const nextCmd = `${q.symbol} DES`;
                setCommand(nextCmd);
                runCommand(nextCmd);
              }}
              className="bbg-mono inline-flex cursor-pointer items-center gap-1.5 text-[11px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)]"
            >
              <span className="font-bold text-[var(--bbg-amber-text)]">{q.symbol}</span>
              <span className="font-semibold text-[var(--bbg-ink)]">{q.price}</span>
              <span className={q.up ? "text-[var(--bbg-bid-text)]" : "text-[var(--bbg-ask-text)]"}>
                {q.pct}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Terminal Content */}
      <main className="mx-auto max-w-7xl space-y-4 px-3 py-4 sm:px-5">
        {/* <GO> Command Bar */}
        <BbgCommandBar
          value={command}
          onChange={setCommand}
          onExecute={runCommand}
          loading={busy}
          locale={locale}
        />

        {/* Hero Desk Telemetry Strip */}
        <section
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule-strong)",
          }}
          className="grid grid-cols-1 gap-0 border lg:grid-cols-12"
        >
          <div
            style={{ borderColor: "var(--bbg-rule)" }}
            className="min-w-0 space-y-3 border-b p-4 lg:col-span-7 lg:border-r lg:border-b-0 sm:p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <BbgBadge tone="amber">
                <BbgIcon icon={Terminal} size="xs" />
                <span>{activeFocus} &lt;GO&gt;</span>
              </BbgBadge>
              <BbgBadge tone="bid">
                <BbgIcon icon={Zap} size="xs" />
                <span>{isZh ? "超低延迟 0.9ms" : "0.9MS TICK BUS"}</span>
              </BbgBadge>
              <BbgBadge tone="muted">0PX STRICT GRID</BbgBadge>
            </div>

            <h1 className="bbg-display text-2xl leading-tight font-bold tracking-tight text-[var(--bbg-ink)] sm:text-3xl">
              {isZh
                ? "零冗余量化盘面，为每秒千万级报价与机构风控而生。"
                : "Zero-latency market telemetry built for institutional execution desks."}
            </h1>

            <p className="max-w-2xl text-xs leading-relaxed text-[var(--bbg-ink-secondary)] sm:text-sm">
              {isZh
                ? "量脉金融终端（QuantWire Terminal）摒弃一切消费级圆角与松散留白：纯黑 OLED 盘面搭配琥珀橙 <GO> 指令行、严格等宽数字表格、实时五档买卖深度与主权收益率曲线，让交易员、固收分析师与风控官在单屏之内掌控全局。"
                : "QuantWire Terminal strips away consumer fluff in favor of pure keyboard speed: pitch-black OLED bays, amber <GO> command tickers, tabular-nums market blotters, L2 bid/ask depth ladders, and live sovereign yield-curve analytics."}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <BbgButton
                variant="go"
                onClick={() => {
                  setCommand("US10Y YCRV");
                  runCommand("US10Y YCRV");
                }}
              >
                <BbgIcon icon={Activity} size="xs" />
                <span>{isZh ? "启动 US10Y 收益率曲线 <GO>" : "LAUNCH US10Y YCRV <GO>"}</span>
              </BbgButton>
              <BbgButton
                variant="panel"
                onClick={() => {
                  setCommand("NVQ DEPTH");
                  runCommand("NVQ DEPTH");
                }}
              >
                <BbgIcon icon={Layers} size="xs" />
                <span>{isZh ? "查看 L2 聚合盘口" : "OPEN L2 ORDERBOOK"}</span>
              </BbgButton>
            </div>
          </div>

          {/* Right KPI Telemetry Cells */}
          <div className="grid min-w-0 grid-cols-2 divide-x divide-y divide-[var(--bbg-rule)] lg:col-span-5">
            <div className="p-3.5">
              <div className="bbg-mono text-[10px] tracking-[0.08em] uppercase text-[var(--bbg-ink-muted)]">
                {isZh ? "美债 10Y 收益率" : "US 10Y BENCHMARK"}
              </div>
              <div className="bbg-display mt-1 text-xl font-bold text-[var(--bbg-cyan-text)]">
                4.286%
              </div>
              <div className="bbg-mono mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--bbg-bid-text)]">
                <BbgIcon icon={ArrowDownRight} size="xs" />
                <span>-2.4 BP {isZh ? "日内" : "INTRADAY"}</span>
              </div>
            </div>

            <div className="p-3.5">
              <div className="bbg-mono text-[10px] tracking-[0.08em] uppercase text-[var(--bbg-ink-muted)]">
                {isZh ? "机构盘口吞吐" : "L2 TICK THROUGHPUT"}
              </div>
              <div className="bbg-display mt-1 text-xl font-bold text-[var(--bbg-amber-text)]">
                1.42M/s
              </div>
              <div className="bbg-mono mt-1 text-[11px] text-[var(--bbg-ink-secondary)]">
                P99: 0.88 ms
              </div>
            </div>

            <div className="p-3.5">
              <div className="bbg-mono text-[10px] tracking-[0.08em] uppercase text-[var(--bbg-ink-muted)]">
                {isZh ? "波动率指数 VIX" : "IMPLIED VOL (VIX)"}
              </div>
              <div className="bbg-display mt-1 text-xl font-bold text-[var(--bbg-ink)]">14.62</div>
              <div className="bbg-mono mt-1 inline-flex items-center gap-1 text-[11px] text-[var(--bbg-ask-text)]">
                <BbgIcon icon={ArrowUpRight} size="xs" />
                <span>+0.41 (+2.88%)</span>
              </div>
            </div>

            <div className="p-3.5">
              <div className="bbg-mono text-[10px] tracking-[0.08em] uppercase text-[var(--bbg-ink-muted)]">
                {isZh ? "直连流动性场所" : "CONNECTED VENUES"}
              </div>
              <div className="bbg-display mt-1 text-xl font-bold text-[var(--bbg-bid-text)]">
                14 / 14
              </div>
              <div className="bbg-mono mt-1 text-[11px] text-[var(--bbg-ink-secondary)]">
                FIX 5.0 · ITCH
              </div>
            </div>
          </div>
        </section>

        {/* Quadrant Row: Yield Curve + L2 Orderbook Depth */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <BbgPanel
            code="QW 101"
            title={isZh ? "美国主权国债收益率曲线 (YCRV)" : "US SOVEREIGN YIELD CURVE (YCRV)"}
            subtitle={isZh ? "点击期限节点检视历史利差" : "CLICK TENOR NODE FOR SPREAD TELEMETRY"}
            accentHeader
            className="lg:col-span-7"
          >
            <BbgYieldCurveChart
              activeTenor={activeTenor}
              onSelectTenor={setActiveTenor}
              locale={locale}
            />
          </BbgPanel>

          <BbgPanel
            code="QW 102"
            title={isZh ? "L2 买卖五档盘口深度 (DEPTH)" : "L2 ORDERBOOK DEPTH LADDER"}
            rightSlot={<BbgBadge tone="bid">{isZh ? "实时撮合" : "LIVE BOOK"}</BbgBadge>}
            className="lg:col-span-5"
          >
            <BbgOrderbookDepth
              locale={locale}
              onSelectLevel={(side, lvl) =>
                setSelectedLevelMsg(
                  isZh
                    ? `已选定 ${side === "BID" ? "买盘" : "卖盘"} 价格 ${lvl.price} · 数量 ${lvl.size} — 按 <GO> 路由`
                    : `STAGED ${side} @ ${lvl.price} FOR ${lvl.size} — READY FOR <GO>`
                )
              }
            />
            <div
              style={{
                backgroundColor: "var(--bbg-bg-surface)",
                borderColor: "var(--bbg-rule)",
              }}
              className="bbg-mono mt-2.5 border px-2.5 py-1.5 text-[10px] text-[var(--bbg-amber-text)]"
            >
              &gt; {selectedLevelMsg}
            </div>
          </BbgPanel>
        </div>

        {/* Bottom Row: Sector Heatmap + Function Key Directory */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <BbgPanel
            code="QW 201"
            title={isZh ? "板块资金热力矩阵 (HEAT)" : "SECTOR LIQUIDITY MATRIX (HEAT)"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SECTORS.map((sec) => (
                <div
                  key={sec.code}
                  style={{
                    backgroundColor: sec.up ? "var(--bbg-bid-soft)" : "var(--bbg-ask-soft)",
                    borderColor: sec.up ? "var(--bbg-bid)" : "var(--bbg-ask)",
                  }}
                  className="bbg-mono min-w-0 border p-2.5"
                >
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className="font-bold text-[var(--bbg-ink)]">{sec.code}</span>
                    <span className="text-[var(--bbg-ink-muted)]">{sec.vol}</span>
                  </div>
                  <div className="mt-1 truncate text-[11px] text-[var(--bbg-ink-secondary)]">
                    {isZh ? sec.name.zh : sec.name.en}
                  </div>
                  <div
                    className={`mt-1.5 text-sm font-bold ${
                      sec.up ? "text-[var(--bbg-bid-text)]" : "text-[var(--bbg-ask-text)]"
                    }`}
                  >
                    {sec.chg}
                  </div>
                </div>
              ))}
            </div>
          </BbgPanel>

          <BbgPanel
            code="QW 300"
            title={isZh ? "机构功能指令目录 (MENU)" : "INSTITUTIONAL FUNCTION DIRECTORY"}
            rightSlot={
              <span className="bbg-mono inline-flex items-center gap-1 text-[10px] text-[var(--bbg-ink-muted)]">
                <BbgIcon icon={ShieldCheck} size="xs" />
                <span>FIX 5.0 / SOC2</span>
              </span>
            }
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FUNCTION_DIRECTORY.map((mod) => (
                <button
                  key={mod.code}
                  type="button"
                  onClick={() => {
                    const bare = mod.code.replace(" <GO>", "");
                    setCommand(bare);
                    runCommand(bare);
                  }}
                  style={{
                    backgroundColor: "var(--bbg-bg-surface)",
                    borderColor: "var(--bbg-rule)",
                  }}
                  className="bbg-transition min-w-0 cursor-pointer border p-3 text-left hover:border-[var(--bbg-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bbg-amber)]"
                >
                  <div className="bbg-mono flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[var(--bbg-amber-text)]">
                      [{mod.hotkey}] {mod.code}
                    </span>
                    <span className="text-[10px] text-[var(--bbg-bid-text)]">{mod.latency}</span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[var(--bbg-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--bbg-ink-muted)]">
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>
                </button>
              ))}
            </div>
          </BbgPanel>
        </div>

        {/* Footer System Ribbon */}
        <footer
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule)",
          }}
          className="bbg-mono flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[10px] text-[var(--bbg-ink-muted)]"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <BbgIcon icon={BarChart3} size="xs" className="text-[var(--bbg-amber-text)]" />
              <span>QUANTWIRE TERMINAL · TN-THEME-037</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <BbgIcon icon={Globe} size="xs" />
              <span>{isZh ? "合成模拟行情 · 零外部依赖" : "SYNTHETIC DESK QUOTES"}</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[var(--bbg-ink-secondary)]">
            <BbgIcon icon={Cpu} size="xs" />
            <span>KERNEL: QW-MATCH-09</span>
          </span>
        </footer>
      </main>
    </div>
  );
}
