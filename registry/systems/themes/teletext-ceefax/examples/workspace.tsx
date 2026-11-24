import { BookOpen, RefreshCw, Search, Tv } from "lucide-react";
import * as React from "react";
import {
  TtxBadge,
  TtxButton,
  TtxFastextBar,
  TtxHeaderBar,
  TtxIcon,
  TtxInput,
  TtxMosaicBanner,
  type TtxLocale,
} from "../primitives";

type MagazineId = "ALL" | "100" | "200" | "300" | "400" | "500";

interface TeletextPageRecord {
  page: string;
  magazine: Exclude<MagazineId, "ALL">;
  subpages: string;
  status: "FLASH" | "LIVE" | "STATIC";
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  lines: Array<{ zh: string; en: string }>;
}

const TELETEXT_PAGES: TeletextPageRecord[] = [
  {
    page: "101",
    magazine: "100",
    subpages: "3/3",
    status: "FLASH",
    title: { zh: "国内与国际头条速报", en: "NATIONAL & WORLD HEADLINES" },
    summary: {
      zh: "跨海峡主干光纤投运、夜间列车提速方案公布",
      en: "Subsea fiber live; overnight rail upgrade announced",
    },
    lines: [
      {
        zh: "01. 跨海峡光缆主干今晨正式启用，电文轮播刷新提速 3 倍。",
        en: "01. CROSS-CHANNEL FIBER TRUNK LIVE; VBI CAROUSEL 3X FASTER.",
      },
      {
        zh: "02. 国家铁路局公布冬季夜间快车时刻表，详见 P430。",
        en: "02. RAIL BOARD RELEASES WINTER SLEEPER TIMETABLE ON P430.",
      },
      {
        zh: "03. 欧洲广播联盟批准新一代 8 色块状马赛克字符扩展。",
        en: "03. BROADCAST UNION APPROVES LEVEL 1.5 MOSAIC EXTENSIONS.",
      },
    ],
  },
  {
    page: "102",
    magazine: "100",
    subpages: "2/2",
    status: "LIVE",
    title: { zh: "科技与微机简讯", en: "MICROCOMPUTING & SCIENCE" },
    summary: {
      zh: "8 位家用微机校园普及计划突破百万台",
      en: "Classroom 8-bit micro program surpasses 1M units",
    },
    lines: [
      {
        zh: "01. 校园微机计划已向 12,400 所中学交付标准 8 位机。",
        en: "01. SCHOOL MICRO SCHEME DELIVERS TO 12,400 CLASSROOMS.",
      },
      {
        zh: "02. 今晚 P700 电子杂志将附赠 40 列 BASIC 绘图源码。",
        en: "02. TONIGHT'S P700 LISTING PRINTS A 40-COL BASIC PLOTTER.",
      },
    ],
  },
  {
    page: "200",
    magazine: "200",
    subpages: "4/4",
    status: "LIVE",
    title: { zh: "城市交易所综合指数", en: "CITY EXCHANGE COMPOSITE" },
    summary: {
      zh: "FT 指数 +38.4，科技与公用事业板块领涨",
      en: "Composite +38.4; microelectronics & utilities lead",
    },
    lines: [
      {
        zh: "FT-100  2,842.6  (+38.4)  |  VOLUME: 412M SHARES",
        en: "FT-100  2,842.6  (+38.4)  |  VOLUME: 412M SHARES",
      },
      {
        zh: "GBP/USD 1.2740   (+0.003) |  GOLD:   418.50 (+4.2)",
        en: "GBP/USD 1.2740   (+0.003) |  GOLD:   418.50 (+4.2)",
      },
      {
        zh: "10Y GILT 4.28%   (-0.02)  |  BRENT:   18.92 (-0.34)",
        en: "10Y GILT 4.28%   (-0.02)  |  BRENT:   18.92 (-0.34)",
      },
    ],
  },
  {
    page: "302",
    magazine: "300",
    subpages: "3/3",
    status: "LIVE",
    title: { zh: "周六甲级足球赛实时比分", en: "SATURDAY FOOTBALL VIDIPRINTER" },
    summary: {
      zh: "北城 2-1 东港 · 泰晤士联 1-1 蓝桥",
      en: "North City 2-1 Eastport · Thames Utd 1-1 Bridge",
    },
    lines: [
      {
        zh: "NORTH CITY    2 - 1  EASTPORT   (FT · 42,100)",
        en: "NORTH CITY    2 - 1  EASTPORT   (FT · 42,100)",
      },
      {
        zh: "THAMES UTD    1 - 1  BLUEBRIDGE (82' LIVE)",
        en: "THAMES UTD    1 - 1  BLUEBRIDGE (82' LIVE)",
      },
      {
        zh: "HIGHLAND FC   3 - 0  MIDVALE    (FT · 28,450)",
        en: "HIGHLAND FC   3 - 0  MIDVALE    (FT · 28,450)",
      },
    ],
  },
  {
    page: "400",
    magazine: "400",
    subpages: "2/2",
    status: "STATIC",
    title: { zh: "全国 24 小时气象与海运预报", en: "24HR WEATHER & SHIPPING FORECAST" },
    summary: {
      zh: "东南部晴朗 15C，北海阵风 5 级",
      en: "South East fair 15C; North Sea gusts Force 5",
    },
    lines: [
      {
        zh: "LONDON 15C FAIR · MANCHESTER 12C CLOUD · EDINBURGH 09C RAIN",
        en: "LONDON 15C FAIR · MANCHESTER 12C CLOUD · EDINBURGH 09C RAIN",
      },
      {
        zh: "DOVER / WIGHT: SW FORCE 4-5, MODERATE, GOOD VISIBILITY.",
        en: "DOVER / WIGHT: SW FORCE 4-5, MODERATE, GOOD VISIBILITY.",
      },
    ],
  },
  {
    page: "500",
    magazine: "500",
    subpages: "2/2",
    status: "STATIC",
    title: { zh: "今夜黄金时段电视节目单", en: "TONIGHT'S TELEVISION LISTINGS" },
    summary: {
      zh: "19:30 晚间新闻 · 20:00 微机实验室 · 21:30 星空",
      en: "19:30 News · 20:00 Micro Lab · 21:30 Cosmos",
    },
    lines: [
      {
        zh: "19:30 EVENING NEWS [P888 字幕] · 20:00 MICRO COMPUTING LAB",
        en: "19:30 EVENING NEWS [P888 SUBS] · 20:00 MICRO COMPUTING LAB",
      },
      {
        zh: "21:30 DEEP SPACE HORIZON · 22:30 LATE CITY REVIEW",
        en: "21:30 DEEP SPACE HORIZON · 22:30 LATE CITY REVIEW",
      },
    ],
  },
];

export default function TeletextCeefaxWorkspace({ locale = "zh" }: { locale?: TtxLocale }) {
  const isZh = locale === "zh";
  const [magazine, setMagazine] = React.useState<MagazineId>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedPage, setSelectedPage] = React.useState("101");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return TELETEXT_PAGES.filter((p) =>
      magazine === "ALL" ? true : p.magazine === magazine
    ).filter(
      (p) =>
        !q ||
        p.page.includes(q) ||
        `p${p.page}`.includes(q) ||
        p.title.zh.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.summary.zh.toLowerCase().includes(q) ||
        p.summary.en.toLowerCase().includes(q)
    );
  }, [magazine, query]);

  const activeRecord =
    filtered.find((p) => p.page === selectedPage) ??
    TELETEXT_PAGES.find((p) => p.page === selectedPage) ??
    TELETEXT_PAGES[0];

  const handleHeaderJump = (digits: string) => {
    const exact = TELETEXT_PAGES.find((p) => p.page === digits);
    if (exact) {
      setMagazine("ALL");
      setQuery("");
      setSelectedPage(exact.page);
    } else {
      setQuery(digits);
    }
  };

  const resetIndex = () => {
    setMagazine("ALL");
    setQuery("");
    setSelectedPage("101");
  };

  const magTabs: Array<{ id: MagazineId; label: string }> = [
    { id: "ALL", label: isZh ? "全部 ALL" : "ALL" },
    { id: "100", label: isZh ? "100 新闻" : "100 NEWS" },
    { id: "200", label: isZh ? "200 财经" : "200 CITY" },
    { id: "300", label: isZh ? "300 体育" : "300 SPORT" },
    { id: "400", label: isZh ? "400 气象" : "400 WTHR" },
    { id: "500", label: isZh ? "500 电视" : "500 TV" },
  ];

  return (
    <div className="ttx-root ttx-scanlines min-h-full w-full overflow-x-hidden">
      <TtxHeaderBar
        pageNumber={activeRecord.page}
        sectionLabel={isZh ? "P200 频道杂志总目录" : "P200 MAGAZINE DIRECTORY"}
        onJumpPage={handleHeaderJump}
        locale={locale}
      />

      <main className="mx-auto max-w-6xl space-y-4 p-3 sm:p-5">
        <TtxMosaicBanner
          title={isZh ? "频道杂志检索与实时解码台" : "MAGAZINE CATALOG & DECODER DESK"}
          subtitle={
            isZh
              ? "按 100–500 频道号或关键词检索，右侧实时解码 40 列电文页面"
              : "FILTER BY MAGAZINE 100-500 OR 3-DIGIT PAGE CODE WITH INSTANT 40-COL PREVIEW"
          }
          pageCode={`P${activeRecord.page}`}
          tone="green"
        />

        {/* Magazine Filter + 3-Digit Search */}
        <section
          style={{
            backgroundColor: "var(--ttx-bg-surface)",
            borderColor: "var(--ttx-rule-strong)",
          }}
          className="flex flex-col justify-between gap-3 border-2 p-3 sm:flex-row sm:items-end"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {magTabs.map((tab) => {
              const active = magazine === tab.id;
              return (
                <TtxButton
                  key={tab.id}
                  variant={active ? "yellow" : "outline"}
                  size="sm"
                  onClick={() => setMagazine(tab.id)}
                >
                  {tab.label}
                </TtxButton>
              );
            })}
          </div>
          <div className="w-full min-w-0 sm:w-64">
            <TtxInput
              prefixCode="P#"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "输入页码 (如 302) 或关键词..." : "Page (e.g. 302) or keyword..."}
            />
          </div>
        </section>

        {/* Split Directory Table + Live Decoded Page Viewer */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Directory List or Empty P404 Recovery */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 border-2 lg:col-span-7"
          >
            <div
              style={{ borderColor: "var(--ttx-rule)" }}
              className="ttx-mono flex items-center justify-between border-b-2 px-3 py-2 text-xs font-bold"
            >
              <span className="text-[var(--ttx-yellow)]">
                {isZh ? "已播发电文页面" : "ACTIVE CAROUSEL PAGES"}
              </span>
              <span className="text-[var(--ttx-cyan)]">
                {filtered.length} / {TELETEXT_PAGES.length}
              </span>
            </div>

            {filtered.length === 0 ? (
              /* Mandatory Empty-State Recovery */
              <div className="p-6 text-center">
                <div
                  style={{
                    backgroundColor: "var(--ttx-bg)",
                    borderColor: "var(--ttx-red)",
                  }}
                  className="mx-auto max-w-md space-y-3 border-2 border-dashed p-5"
                >
                  <div className="ttx-pixel flex items-center justify-center gap-2 text-sm font-bold text-[var(--ttx-red)]">
                    <TtxIcon icon={Search} size="sm" />
                    <span>P404 {isZh ? "轮播中未找到该页面" : "PAGE NOT IN CAROUSEL"}</span>
                  </div>
                  <p className="ttx-mono text-xs text-[var(--ttx-ink-muted)]">
                    {isZh
                      ? `未在当前频道轮播中匹配到 "${query}"，点击下方按钮立即复位至 P100–P500 完整目录。`
                      : `No broadcast page matched "${query}". Reset filters to restore the full P100-P500 carousel.`}
                  </p>
                  <div className="flex justify-center">
                    <TtxButton variant="yellow" onClick={resetIndex}>
                      <TtxIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "重置目录返回 P100" : "RESET TO P100 INDEX"}</span>
                    </TtxButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[var(--ttx-rule)]">
                {filtered.map((item) => {
                  const isSel = item.page === activeRecord.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => setSelectedPage(item.page)}
                      style={{
                        backgroundColor: isSel ? "var(--ttx-blue-soft)" : undefined,
                      }}
                      className="ttx-step flex w-full cursor-pointer items-start justify-between gap-3 px-3 py-2.5 text-left hover:bg-[var(--ttx-bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ttx-yellow)]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                            P{item.page}
                          </span>
                          <TtxBadge
                            tone={
                              item.status === "FLASH"
                                ? "red"
                                : item.status === "LIVE"
                                  ? "green"
                                  : "cyan"
                            }
                            flash={item.status === "FLASH"}
                          >
                            {item.status}
                          </TtxBadge>
                          <span className="ttx-mono text-[10px] text-[var(--ttx-ink-muted)]">
                            SUB {item.subpages}
                          </span>
                        </div>
                        <div className="ttx-mono mt-1 text-xs font-bold text-[var(--ttx-cyan)]">
                          {isZh ? item.title.zh : item.title.en}
                        </div>
                        <div className="ttx-mono mt-0.5 truncate text-[11px] text-[var(--ttx-ink-secondary)]">
                          {isZh ? item.summary.zh : item.summary.en}
                        </div>
                      </div>
                      <TtxIcon
                        icon={BookOpen}
                        size="sm"
                        className="mt-1 shrink-0 text-[var(--ttx-yellow)]"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right: Decoded 40-Column Teletext Screen Preview */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg)",
              borderColor: "var(--ttx-yellow-fill)",
            }}
            className="min-w-0 space-y-3 border-2 p-4 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--ttx-rule)] pb-2">
              <div className="flex items-center gap-2">
                <TtxIcon icon={Tv} size="sm" className="text-[var(--ttx-yellow)]" />
                <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                  {isZh
                    ? `实时解码 · P${activeRecord.page}`
                    : `LIVE DECODER · P${activeRecord.page}`}
                </span>
              </div>
              <TtxBadge tone="green">SUB {activeRecord.subpages}</TtxBadge>
            </div>

            <div className="ttx-pixel text-base font-bold text-[var(--ttx-cyan)]">
              {isZh ? activeRecord.title.zh : activeRecord.title.en}
            </div>

            <div className="space-y-2">
              {activeRecord.lines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: "var(--ttx-bg-surface)",
                    borderColor: "var(--ttx-rule)",
                  }}
                  className="ttx-mono border px-2.5 py-2 text-xs font-medium text-[var(--ttx-ink)]"
                >
                  {isZh ? line.zh : line.en}
                </div>
              ))}
            </div>

            <div className="ttx-mono flex flex-wrap items-center justify-between gap-2 pt-2 text-[10px] text-[var(--ttx-green)]">
              <span>SIGNAL LOCK: 99.8%</span>
              <span>ERR RATE: 0.00%</span>
            </div>
          </section>
        </div>

        {/* Fastext Footer */}
        <TtxFastextBar
          red={{
            label: isZh ? "新闻 100" : "NEWS 100",
            page: "101",
            onClick: () => {
              setMagazine("100");
              setSelectedPage("101");
            },
          }}
          green={{
            label: isZh ? "财经 200" : "CITY 200",
            page: "200",
            onClick: () => {
              setMagazine("200");
              setSelectedPage("200");
            },
          }}
          yellow={{
            label: isZh ? "体育 300" : "SPORT 300",
            page: "302",
            onClick: () => {
              setMagazine("300");
              setSelectedPage("302");
            },
          }}
          blue={{ label: isZh ? "全部索引" : "ALL PAGES", page: "ALL", onClick: resetIndex }}
        />
      </main>
    </div>
  );
}
