import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Cpu,
  Globe,
  Layers,
} from "lucide-react";
import * as React from "react";
import {
  SnActionButton,
  SnBadge,
  SnBrandMark,
  SnDirectoryRow,
  SnDisplayHeading,
  SnMarqueeStrip,
  SnSignalCtaTile,
  SnSwissSection,
  type SnLocale,
} from "../primitives";

interface FeaturedWork {
  index: string;
  code: string;
  city: string;
  discipline: { zh: string; en: string };
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
  license: string;
  contributors: number;
  release: string;
  metrics: Array<{ label: { zh: string; en: string }; value: string }>;
}

const FEATURED_WORKS: FeaturedWork[] = [
  {
    index: "01",
    code: "KN-HW-041",
    city: "SHANGHAI",
    discipline: { zh: "桌面仪器", en: "INSTRUMENTATION" },
    title: { zh: "K-01 旋钮式电子墨水桌牌", en: "K-01 Rotary E-Paper Desk Meter" },
    subtitle: {
      zh: "6061 阳极氧化铝外壳 · RP2040 固件 · 零云端依赖",
      en: "Milled 6061 aluminum body · RP2040 firmware · zero cloud lock-in",
    },
    summary: {
      zh: "由上海与深圳 9 位硬件建造者历时六周协作完成：无极磁编码旋钮可切换构建队列、本地空气质量与番茄计时，全部 PCB 与 STEP 模型以 MIT 开源。",
      en: "Co-engineered by 9 hardware builders across Shanghai and Shenzhen over six weeks. A magnetic rotary encoder cycles build queues, room telemetry, and focus timers with full MIT PCB and STEP files.",
    },
    license: "MIT / CERN-OHL",
    contributors: 9,
    release: "v2.4.0",
    metrics: [
      { label: { zh: "外壳公差", en: "TOLERANCE" }, value: "±0.04mm" },
      { label: { zh: "待机续航", en: "STANDBY" }, value: "42 DAYS" },
      { label: { zh: "复刻节点", en: "BUILDS" }, value: "318" },
    ],
  },
  {
    index: "02",
    code: "KN-TY-019",
    city: "TOKYO",
    discipline: { zh: "字体工程", en: "TYPE SYSTEMS" },
    title: { zh: "GridMono 中英等宽索引工具链", en: "GridMono Bilingual Index Toolchain" },
    subtitle: {
      zh: "自动校准 CJK 汉字与拉丁表格数字的光学基准线",
      en: "Optical baseline calibration between CJK glyphs and Latin tabular numerals",
    },
    summary: {
      zh: "面向技术年报、开源文档与暗色控制台的开源排印脚本集：自动输出 CSS 光学偏移变量与字重补偿表，消除高反差屏幕下的视觉发虚。",
      en: "An open typesetting toolkit for technical monographs and dark-room dashboards. Outputs optical CSS metrics and weight compensation matrices to eliminate halation on OLED panels.",
    },
    license: "SIL OFL / MIT",
    contributors: 14,
    release: "v1.8.2",
    metrics: [
      { label: { zh: "字符覆盖", en: "GLYPHS" }, value: "14,200" },
      { label: { zh: "追踪精度", en: "TRACKING" }, value: "0.005em" },
      { label: { zh: "采用站点", en: "ADOPTION" }, value: "640+" },
    ],
  },
  {
    index: "03",
    code: "KN-SY-088",
    city: "ZÜRICH",
    discipline: { zh: "本地工具", en: "LOCAL SYSTEMS" },
    title: { zh: "QuietBuild 零配置离线构建检视器", en: "QuietBuild Offline Release Inspector" },
    subtitle: {
      zh: "单文件二进制 · 亚毫秒级构建差异对比与产物签名校验",
      en: "Single-binary local CI audit with sub-millisecond artifact diffing",
    },
    summary: {
      zh: "为小型独立软件工作室打造的离线发布前检查台，以纯文本索引与清晰 1px 差异矩阵替代臃肿网页看板。",
      en: "Built for small independent studios tired of bloated cloud dashboards. Runs deterministic pre-release checksums and dependency audits directly from a crisp local surface.",
    },
    license: "Apache-2.0",
    contributors: 11,
    release: "v3.1.0",
    metrics: [
      { label: { zh: "二进制体积", en: "BINARY SIZE" }, value: "4.2 MB" },
      { label: { zh: "冷启动", en: "COLD START" }, value: "12 ms" },
      { label: { zh: "验证周次", en: "WEEKLY RUNS" }, value: "19.4K" },
    ],
  },
  {
    index: "04",
    code: "KN-AU-052",
    city: "BERLIN",
    discipline: { zh: "声学界面", en: "MODULAR AUDIO" },
    title: { zh: "Pulse-8 哑光碳黑步进音序器面板", en: "Pulse-8 Carbon Step Sequencer Faceplate" },
    subtitle: {
      zh: "16 通道信号橙 LED 矩阵 · Eurorack 24HP 标准模数",
      en: "16-channel Signal Orange LED matrix · 24HP Eurorack modular spec",
    },
    summary: {
      zh: "遵循严格瑞士面板丝印秩序的开源 Eurorack 模块：所有旋钮刻度与 LED 信号灯均按 4mm 网格排列，暗光演出下清晰可辨。",
      en: "Open-source Eurorack faceplate engineered on a strict 4mm Swiss silkscreen grid. Matte black anodized surface paired with calibrated amber-orange indicator LEDs for dark stage legibility.",
    },
    license: "MIT / OSHWA",
    contributors: 6,
    release: "v1.3.0",
    metrics: [
      { label: { zh: "模数宽度", en: "MODULE WIDTH" }, value: "24 HP" },
      { label: { zh: "响应延迟", en: "JITTER" }, value: "<0.2ms" },
      { label: { zh: "工坊批量", en: "BATCHES" }, value: "05" },
    ],
  },
  {
    index: "05",
    code: "KN-ED-014",
    city: "TAIPEI",
    discipline: { zh: "独立刊物", en: "FIELD MONOGRAPH" },
    title: { zh: "《器物与代码》第十四期双语年鉴", en: "Objects & Code — Issue 14 Bilingual Almanac" },
    subtitle: {
      zh: "224 页锁线平摊印刷 · 12 篇一线建造者长访谈与图纸折页",
      en: "224-page lay-flat sewn print · 12 studio interviews & foldout schematics",
    },
    summary: {
      zh: "记录来自亚洲与欧洲 12 间独立工作室的真实制造现场，从机械键盘注塑模具到开源浏览器排版引擎，附全套数字 PDF 归档。",
      en: "Documents twelve independent engineering and industrial craft studios across Asia and Europe—from injection mold tooling to open layout engines—with open archival PDF editions.",
    },
    license: "CC BY-SA 4.0",
    contributors: 22,
    release: "ISSUE 14",
    metrics: [
      { label: { zh: "总页数", en: "EXTENT" }, value: "224 PP" },
      { label: { zh: "首印编号", en: "PRINT RUN" }, value: "1,500" },
      { label: { zh: "涵盖城市", en: "CITIES" }, value: "12" },
    ],
  },
];

const ISSUES = [
  {
    id: "iss-14",
    num: "NO. 14",
    title: { zh: "暗室屏显与信号橙色温校准", en: "Darkroom Luminance & Signal Calibration" },
    date: "2026.09",
  },
  {
    id: "iss-15",
    num: "NO. 15",
    title: { zh: "小型 CNC 桌面仪表的结构公差手册", en: "Milled Desktop Enclosure Tolerance Manual" },
    date: "2026.10",
  },
  {
    id: "iss-16",
    num: "NO. 16",
    title: { zh: "170px 瑞士边栏与长文阅读节奏", en: "170px Swiss Rails & Editorial Cadence" },
    date: "2026.11",
  },
];

export default function SignalNoirLandingExample({ locale = "zh" }: { locale?: SnLocale }) {
  const isZh = locale === "zh";
  const [selectedWorkIdx, setSelectedWorkIdx] = React.useState("01");
  const [selectedIssueId, setSelectedIssueId] = React.useState("iss-16");
  const [cohortJoined, setCohortJoined] = React.useState(false);
  const [hostRequested, setHostRequested] = React.useState(false);

  const activeWork =
    FEATURED_WORKS.find((w) => w.index === selectedWorkIdx) ?? FEATURED_WORKS[0];
  const activeIssue = ISSUES.find((i) => i.id === selectedIssueId) ?? ISSUES[2];

  const principles = isZh
    ? [
        {
          num: "01",
          title: "拒绝概念泡沫",
          body: "每个进入年鉴的项目必须附带可运行代码、可加工 CAD 图纸或可验证物理原型，不收空泛白皮书。",
        },
        {
          num: "02",
          title: "默认开源归档",
          body: "工具、丝印文件与测试数据全部以明晰许可证公开发布，令后来者可以直接站在真实基线上继续推进。",
        },
        {
          num: "03",
          title: "同城实体协作",
          body: "线上同步仓库，线下在 18 座城市的实体工作台面对面拆解硬件、审校排版与展示成品。",
        },
      ]
    : [
        {
          num: "01",
          title: "Ship Real Artifacts",
          body: "Every catalog entry requires running code, machinable CAD schematics, or a tested physical prototype—never slideware manifestos.",
        },
        {
          num: "02",
          title: "Open By Default",
          body: "Toolchains, silkscreen drawings, and benchmark datasets ship under permissive licenses so the next builder starts ahead.",
        },
        {
          num: "03",
          title: "City Bench Cadence",
          body: "Repositories stay global while hardware tear-downs, type clinics, and demo nights happen around real benches in 18 cities.",
        },
      ];

  return (
    <div className="sn-root min-h-full w-full overflow-x-hidden">
      {/* Top Editorial Masthead */}
      <header
        style={{
          borderColor: "var(--sn-border)",
          backgroundColor: "var(--sn-bg)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <SnBrandMark locale={locale} />

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden items-center gap-6 md:flex"
          >
            {[
              { num: "01", label: isZh ? "宣言" : "ETHOS" },
              { num: "02", label: isZh ? "作品目录" : "ARCHIVE" },
              { num: "03", label: isZh ? "季刊" : "DISPATCHES" },
              { num: "04", label: isZh ? "城市章节" : "CHAPTERS" },
            ].map((item) => (
              <span
                key={item.num}
                className="sn-mono inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] uppercase"
              >
                <span style={{ color: "var(--sn-copper)" }}>{item.num}</span>
                <span style={{ color: "var(--sn-ink-body)" }}>{item.label}</span>
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <SnBadge tone="signal" dot className="hidden sm:inline-flex">
              {isZh ? "18 城同步在线" : "18 CITIES LIVE"}
            </SnBadge>
            <SnActionButton
              variant="primary"
              size="sm"
              onClick={() => setCohortJoined((v) => !v)}
            >
              {cohortJoined ? (
                <>
                  <Check size={14} strokeWidth={1.75} />
                  <span>{isZh ? "已登记秋季席位" : "Cohort Reserved"}</span>
                </>
              ) : (
                <>
                  <span>{isZh ? "申请加入网络" : "Join Network"}</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </>
              )}
            </SnActionButton>
          </div>
        </div>
      </header>

      {/* Sculptural Hero Section — Full-Width Glow Backdrop */}
      <section style={{ backgroundImage: "var(--sn-hero-glow)" }} className="w-full">
        <div className="mx-auto max-w-[1280px] px-4 pt-12 pb-12 sm:px-8 sm:pt-18 sm:pb-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              style={{ color: "var(--sn-copper)" }}
              className="sn-mono text-xs font-semibold tracking-[0.1em]"
            >
              00
            </span>
            <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
              {isZh
                ? "KINETA LAB // 独立硬件、系统与排印建造者协作网络"
                : "KINETA LAB // CREATIVE-ENGINEERING & EDITORIAL BUILDER NETWORK"}
            </span>
          </div>
          <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
            EDITION 2026 · VOL. IV
          </span>
        </div>

        <SnDisplayHeading as="h1" size="hero" period className="max-w-5xl">
          {isZh ? (
            <>
              亲手造物，
              <br />
              在暗室之外公开交付
            </>
          ) : (
            <>
              Tools built by hand,
              <br />
              shared in the open
            </>
          )}
        </SnDisplayHeading>

        {/* Asymmetrical Editorial Lead & Tabular Network Figures */}
        <div
          style={{ borderColor: "var(--sn-border)" }}
          className="mt-10 grid grid-cols-1 gap-8 border-t pt-8 lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-6">
            <p
              style={{ color: "var(--sn-ink-body)" }}
              className="max-w-xl text-[15px] leading-[1.7] sm:text-base"
            >
              {isZh
                ? "信号工坊联结横跨 18 座城市的独立工程师、硬件匠人与排印研究者。我们每季度发起 48 小时实体构建冲刺，出版可复刻图纸与开源工具链，拒绝空谈与过度包装。"
                : "Kineta Lab unites independent systems engineers, industrial craftspeople, and typographers across 18 cities. Every quarter we run 48-hour bench sprints and publish reproducible hardware schematics, open software, and print monographs."}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <SnActionButton
                variant="primary"
                size="lg"
                onClick={() => setCohortJoined(true)}
              >
                <span>
                  {cohortJoined
                    ? isZh
                      ? "已加入 2026 秋季观察名单"
                      : "On Autumn 2026 Cohort List"
                    : isZh
                      ? "申请 2026 秋季驻留"
                      : "Apply for Autumn Cohort"}
                </span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </SnActionButton>
              <SnActionButton
                variant="outline"
                size="lg"
                onClick={() => setSelectedWorkIdx("02")}
              >
                <span>{isZh ? "浏览开源年鉴" : "Browse Open Archive"}</span>
              </SnActionButton>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-6">
            {[
              {
                idx: "M1",
                val: "2,480",
                label: isZh ? "活跃建造者" : "ACTIVE BUILDERS",
              },
              {
                idx: "M2",
                val: "1,284",
                label: isZh ? "开源归档" : "OPEN RELEASES",
              },
              {
                idx: "M3",
                val: "18",
                label: isZh ? "城市章节" : "CITY CHAPTERS",
              },
            ].map((stat) => (
              <div
                key={stat.idx}
                style={{ borderColor: "var(--sn-border)" }}
                className="flex min-w-0 flex-col justify-between border-l pl-3.5 sm:pl-5"
              >
                <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-[10px] font-semibold">
                  {stat.idx}
                </span>
                <div className="mt-4">
                  <div
                    style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                    className="sn-mono text-[clamp(1.65rem,3.4vw,2.6rem)] leading-none font-bold tracking-[-0.03em]"
                  >
                    {stat.val}
                  </div>
                  <div style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker mt-2">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Action Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Card A: Cohort Fellowship Entry */}
          <div className="sn-card flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-xs font-semibold">
                    01
                  </span>
                  <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                    {isZh ? "季度驻留与冲刺" : "QUARTERLY FELLOWSHIP"}
                  </span>
                </div>
                <h2
                  style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                  className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
                >
                  {isZh ? "加入 2026 秋季构建驻留计划" : "Enter the Autumn 2026 Build Cohort"}
                </h2>
              </div>
              <Cpu size={20} strokeWidth={1.5} style={{ color: "var(--sn-ink-muted)" }} className="shrink-0" />
            </div>

            <p style={{ color: "var(--sn-ink-body)" }} className="text-sm leading-relaxed">
              {isZh
                ? "为期 8 周的跨城协同冲刺，提供小型加工经费、开源硬件打样与线下演示夜席位。面向硬件、工具链与交互排印实践者。"
                : "An 8-week cross-city build cycle providing micro-grants for CNC/PCB fabrication, peer code & type critique, and live city demo-night slots."}
            </p>

            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-xs">
                {isZh ? "截止日期：11 月 20 日 · 40 席" : "CLOSES NOV 20 · 40 SEATS"}
              </span>
              <SnActionButton
                variant={cohortJoined ? "signal" : "primary"}
                size="sm"
                onClick={() => setCohortJoined((v) => !v)}
              >
                <span>
                  {cohortJoined
                    ? isZh
                      ? "已预留申报号 #KN-409"
                      : "Slot #KN-409 Reserved"
                    : isZh
                      ? "启动申报"
                      : "Start Application"}
                </span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </SnActionButton>
            </div>
          </div>

          {/* Card B: Warm-Glow Quarterly Monographs */}
          <div className="sn-card-warm flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-xs font-semibold">
                    02
                  </span>
                  <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                    {isZh ? "田野刊物与图纸集" : "FIELD DISPATCHES"}
                  </span>
                </div>
                <h2
                  style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                  className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
                >
                  {activeIssue.title[locale]}
                </h2>
              </div>
              <BookOpen
                size={20}
                strokeWidth={1.5}
                style={{ color: "var(--sn-signal-text)" }}
                className="shrink-0"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {ISSUES.map((iss) => {
                const active = iss.id === activeIssue.id;
                return (
                  <button
                    key={iss.id}
                    type="button"
                    onClick={() => setSelectedIssueId(iss.id)}
                    style={{
                      backgroundColor: active ? "var(--sn-action-bg)" : "var(--sn-bg-elevated)",
                      color: active ? "var(--sn-action-ink)" : "var(--sn-ink-body)",
                      borderColor: active ? "var(--sn-action-bg)" : "var(--sn-border)",
                    }}
                    className="sn-transition sn-focus sn-mono cursor-pointer rounded-[var(--sn-radius-pill)] border px-3 py-1 text-[11px] font-medium"
                  >
                    {iss.num} · {iss.date}
                  </button>
                );
              })}
            </div>

            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <span style={{ color: "var(--sn-signal-text)" }} className="sn-mono text-xs font-medium">
                {isZh ? "PDF + 印刷版同步开放阅览" : "OPEN ARCHIVE PDF + SEWN PRINT"}
              </span>
              <span
                style={{ color: "var(--sn-ink)" }}
                className="sn-mono inline-flex items-center gap-1 text-xs font-semibold"
              >
                {activeIssue.num}
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </span>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Seamless City & Discipline Ticker */}
      <SnMarqueeStrip
        items={[
          "TOKYO · 01",
          "SHANGHAI · 02",
          "ZÜRICH · 03",
          "BERLIN · 04",
          "TAIPEI · 05",
          "COPENHAGEN · 06",
          "SINGAPORE · 07",
          "SHENZHEN · 08",
          isZh ? "开源硬件与桌面仪器" : "OPEN HARDWARE & INSTRUMENTS",
          isZh ? "瑞士编辑排印系统" : "NEO-SWISS EDITORIAL SYSTEMS",
        ]}
      />

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* 01: Editorial Showcase + Interactive Directory */}
        <SnSwissSection
          index="01"
          kicker={isZh ? "精选开源目录" : "SELECTED ARCHIVE"}
          meta="01 — 05 INDEX"
          bordered={false}
          title={
            <SnDisplayHeading as="h2" size="section" period>
              {isZh ? "近期公开交付的代表器物" : "Recent open artifacts"}
            </SnDisplayHeading>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Numbered Directory List */}
            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="min-w-0 border-t lg:col-span-7"
            >
              {FEATURED_WORKS.map((work) => (
                <SnDirectoryRow
                  key={work.index}
                  index={work.index}
                  title={work.title[locale]}
                  subtitle={work.subtitle[locale]}
                  category={work.discipline[locale]}
                  meta={work.release}
                  active={work.index === activeWork.index}
                  onClick={() => setSelectedWorkIdx(work.index)}
                />
              ))}
            </div>

            {/* Live Selected Specimen Inspection Plate */}
            <div
              key={activeWork.index}
              className="sn-card sn-stage-enter flex min-w-0 flex-col justify-between gap-5 p-6 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <SnBadge tone="signal" dot>
                    {activeWork.code}
                  </SnBadge>
                  <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                    {activeWork.city} · {activeWork.release}
                  </span>
                </div>

                <h3
                  style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                  className="mt-4 text-xl font-bold tracking-[-0.025em]"
                >
                  {activeWork.title[locale]}
                </h3>
                <p
                  style={{ color: "var(--sn-ink-body)" }}
                  className="mt-3 text-sm leading-relaxed"
                >
                  {activeWork.summary[locale]}
                </p>
              </div>

              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="grid grid-cols-3 gap-2 border-y py-4"
              >
                {activeWork.metrics.map((m) => (
                  <div key={m.label.en} className="min-w-0">
                    <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono truncate text-[10px] uppercase">
                      {m.label[locale]}
                    </div>
                    <div style={{ color: "var(--sn-ink)" }} className="sn-mono mt-1 text-sm font-bold">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="sn-mono text-[11px]" style={{ color: "var(--sn-ink-muted)" }}>
                  <span>{activeWork.license}</span>
                  <span className="mx-2">·</span>
                  <span>
                    {activeWork.contributors} {isZh ? "位贡献者" : "BUILDERS"}
                  </span>
                </div>
                <SnActionButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const nextIdx =
                      (FEATURED_WORKS.findIndex((w) => w.index === activeWork.index) + 1) %
                      FEATURED_WORKS.length;
                    setSelectedWorkIdx(FEATURED_WORKS[nextIdx].index);
                  }}
                >
                  <span>{isZh ? "下一项档案" : "Next Specimen"}</span>
                  <ArrowRight size={13} strokeWidth={1.6} />
                </SnActionButton>
              </div>
            </div>
          </div>
        </SnSwissSection>

        {/* 02: Editorial Ethos Columns */}
        <SnSwissSection
          index="02"
          kicker={isZh ? "工作准绳" : "OPERATING ETHOS"}
          meta="3 AXIOMS"
        >
          <div
            style={{ borderColor: "var(--sn-border)" }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {principles.map((p) => (
              <div key={p.num} className="sn-card flex min-w-0 flex-col justify-between gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span
                    style={{ color: "var(--sn-copper)" }}
                    className="sn-mono text-xs font-semibold tracking-[0.1em]"
                  >
                    {p.num}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--sn-signal)" }}
                    className="h-1.5 w-1.5"
                  />
                </div>
                <div>
                  <h3
                    style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                    className="text-lg font-bold tracking-[-0.02em]"
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{ color: "var(--sn-ink-body)" }}
                    className="mt-2.5 text-sm leading-relaxed"
                  >
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SnSwissSection>

        {/* 03: Full-Bleed Signal Orange High-Conviction CTA */}
        <section className="pb-14">
          <SnSignalCtaTile
            kicker={isZh ? "03 // 城市演示夜与工坊共建" : "03 // OPEN CHAPTER CALL"}
            meta="AUTUMN 2026"
            title={
              hostRequested
                ? isZh
                  ? "已收到您的分会筹建意向。"
                  : "Chapter Host Brief Received."
                : isZh
                  ? "在你的城市点亮下一场深夜硬件与排印演示。"
                  : "Host the next late-night hardware & type demo in your city."
            }
            description={
              isZh
                ? "只需一张长桌、六台正在运转的原型机和开放记录的耐心。信号工坊提供视觉手册、跨城播报与开源归档基础设施。"
                : "All it takes is one long workbench, six working prototypes, and honest field notes. Kineta Lab supplies the print kit, cross-city dispatch, and open archive."
            }
            actionLabel={
              hostRequested
                ? isZh
                  ? "已提交筹建意向"
                  : "Brief Submitted"
                : isZh
                  ? "发起城市分会"
                  : "Propose a Chapter"
            }
            onClick={() => setHostRequested((v) => !v)}
          />
        </section>
      </div>

      {/* Sculptural Typography Footer */}
      <footer
        style={{
          backgroundColor: "var(--sn-bg-soft)",
          borderColor: "var(--sn-border)",
        }}
        className="border-t pt-12 pb-8"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid grid-cols-2 gap-8 pb-12 sm:grid-cols-4">
            <div className="col-span-2 space-y-3 sm:col-span-1">
              <div className="flex items-center gap-2">
                <Globe size={15} strokeWidth={1.5} style={{ color: "var(--sn-copper)" }} />
                <span style={{ color: "var(--sn-ink)" }} className="sn-mono text-xs font-semibold">
                  KINETA LAB
                </span>
              </div>
              <p style={{ color: "var(--sn-ink-muted)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "独立建造者协作网络。所有示例内容均为原创虚构工坊设定。"
                  : "Independent creative-engineering collective. Grounded, clean-room studio showcase."}
              </p>
            </div>

            {[
              {
                head: isZh ? "索引" : "INDEX",
                links: isZh
                  ? ["开源档案", "城市章节", "季度驻留", "田野年鉴"]
                  : ["Open Archive", "City Chapters", "Fellowship", "Field Almanac"],
              },
              {
                head: isZh ? "学科" : "DISCIPLINES",
                links: isZh
                  ? ["桌面仪器", "字体工程", "本地工具", "声学硬件"]
                  : ["Instrumentation", "Type Systems", "Local Tools", "Modular Audio"],
              },
              {
                head: isZh ? "协议" : "PROTOCOLS",
                links: isZh
                  ? ["MIT / OSHWA", "无障碍红线", "公开账本", "联系编辑部"]
                  : ["MIT / OSHWA", "WCAG AA Spec", "Open Ledger", "Editorial Desk"],
              },
            ].map((col) => (
              <div key={col.head} className="space-y-2.5">
                <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
                  {col.head}
                </div>
                <ul className="space-y-1.5">
                  {col.links.map((l) => (
                    <li
                      key={l}
                      style={{ color: "var(--sn-ink-body)" }}
                      className="text-xs"
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Colossal Sculptural Footer Wordmark */}
          <div
            style={{ borderColor: "var(--sn-border)" }}
            className="border-t pt-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div
                style={{
                  color: "var(--sn-ink)",
                  fontFamily: "var(--sn-font-display)",
                }}
                className="text-[clamp(2.8rem,10vw,7.25rem)] leading-[0.86] font-bold tracking-[-0.04em] select-none"
              >
                KINETA LAB
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: "var(--sn-signal)" }}
                  className="ml-[0.06em] inline-block h-[0.19em] w-[0.19em] align-baseline"
                />
              </div>
              <div className="sn-mono flex items-center gap-4 pb-1 text-[11px] uppercase" style={{ color: "var(--sn-ink-muted)" }}>
                <span className="inline-flex items-center gap-1.5">
                  <Compass size={13} strokeWidth={1.5} />
                  <span>18 CITIES</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers size={13} strokeWidth={1.5} />
                  <span>TN-THEME-101</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
