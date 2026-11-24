import { ArrowRight, ArrowUpRight, Clock, Flame, Radio, Sparkles, Zap } from "lucide-react";
import * as React from "react";
import {
  VrgButton,
  VrgEditorialPlate,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  VrgStoryStream,
  type VrgLocale,
  type VrgPlateKind,
  type VrgStreamItem,
} from "../primitives";

export default function VergeLandingExample({ locale = "zh" }: { locale?: VrgLocale }) {
  const isZh = locale === "zh";
  const [beat, setBeat] = React.useState<"all" | "ai" | "gear" | "policy">("all");
  const [activeNav, setActiveNav] = React.useState("frontpage");
  const [subscribed, setSubscribed] = React.useState(false);
  const [selectedReviewId, setSelectedReviewId] = React.useState("rev-2");

  const streamItems: VrgStreamItem[] = [
    {
      id: "st-1",
      time: "11:48 AM",
      category: isZh ? "芯片与 AI" : "AI & SILICON",
      categoryKey: "ai",
      tone: "mint",
      headline: isZh
        ? "开源端侧视觉模型压缩至 2.4GB，离线实时 OCR 帧率翻倍"
        : "Open-weights vision model shrinks to 2.4GB with 2x faster offline OCR",
      blurb: isZh
        ? "实测在轻薄本核显上可稳定输出 42 tok/s，免去云端往返延迟。"
        : "Held 42 tok/s on integrated laptop graphics during our morning lab check.",
      author: "D. ALVAREZ",
      likes: 128,
      linkLabel: isZh ? "基准数据" : "BENCHMARK",
    },
    {
      id: "st-2",
      time: "10:31 AM",
      category: isZh ? "硬件快讯" : "HARDWARE",
      categoryKey: "gear",
      tone: "uv",
      headline: isZh
        ? "磁吸固态硬盘盒全面转向 USB4 v2，实测外录 8K RAW 不掉帧"
        : "Magnetic USB4 v2 SSD enclosures finally hold sustained 8K RAW capture",
      blurb: isZh
        ? "铝制鳍片外壳在 25 分钟满速写入后仅升温至 44 摄氏度。"
        : "Finned aluminum body peaked at 44C after 25 minutes of continuous capture.",
      author: "H. NAKAMURA",
      likes: 73,
      linkLabel: isZh ? "上手短评" : "HANDS-ON",
    },
    {
      id: "st-3",
      time: "09:14 AM",
      category: isZh ? "政策监管" : "POLICY",
      categoryKey: "policy",
      tone: "magenta",
      headline: isZh
        ? "跨平台消息互通标准定稿：主流加密聊天室须于明春开放桥接"
        : "Interoperability mandate finalized: encrypted messengers open bridges next spring",
      blurb: isZh
        ? "新草案强制端到端密钥校验在第三方客户端中保持透明可审计。"
        : "Draft requires verifiable end-to-end key checks across third-party clients.",
      author: "R. OSEI",
      likes: 194,
    },
    {
      id: "st-4",
      time: "08:05 AM",
      category: isZh ? "音频评测" : "REVIEWS",
      categoryKey: "gear",
      tone: "mint",
      headline: isZh
        ? "平面振膜头戴无线化突破：续航 48 小时并支持无损 USB-C 直连"
        : "Wireless planar headphones break 48-hour battery mark with lossless USB-C",
      blurb: isZh
        ? "编辑部连续通勤佩戴五天，高频解析力与降噪均衡性获 9.0 分。"
        : "Five days of commuter tests landed this pair a crisp 9.0 / 10 verdict.",
      author: "M. PATEL",
      likes: 91,
      linkLabel: isZh ? "完整评测" : "FULL REVIEW",
    },
  ];

  const visibleStream =
    beat === "all" ? streamItems : streamItems.filter((item) => item.categoryKey === beat);

  const reviewCards: {
    id: string;
    plate: VrgPlateKind;
    score: string;
    badge: string;
    title: string;
    summary: string;
    author: string;
    specs: string;
    good: string[];
    bad: string[];
  }[] = [
    {
      id: "rev-1",
      plate: "optics",
      score: "8.5",
      badge: isZh ? "编辑精选" : "EDITORS' CHOICE",
      title: isZh
        ? "Kino Fold 6 深度评测：终于像主力机的超薄折叠屏"
        : "Kino Fold 6 review: the thin foldable that finally acts like a daily phone",
      summary: isZh
        ? "铰链减薄 22%、外屏比例终于顺手，只是快充功率仍停留在 35W。"
        : "A 22% slimmer hinge and natural cover aspect ratio outshine modest 35W charging.",
      author: "A. REYES",
      specs: "218g · 9.4mm · 120Hz LTPO",
      good: isZh
        ? ["外屏比例与直板旗舰一致", "铰链折痕在强光下几乎不可见"]
        : ["Natural cover-screen proportions", "Nearly invisible crease in daylight"],
      bad: isZh
        ? ["有线快充峰值仅 35W", "长焦夜景涂抹略重"]
        : ["Wired charging caps at 35W", "Telephoto softens in dim scenes"],
    },
    {
      id: "rev-2",
      plate: "audio",
      score: "9.0",
      badge: isZh ? "年度推荐" : "TOP PICK",
      title: isZh
        ? "Neko ANC Studio 评测：把监听级声场塞进 245 克轻量头梁"
        : "Neko ANC Studio review: studio-grade soundstage inside a 245g frame",
      summary: isZh
        ? "物理滚轮与零底噪通透模式令人上瘾，是今年最难摘下的头戴耳机。"
        : "Tactile volume dials and hiss-free transparency make these hard to take off.",
      author: "M. PATEL",
      specs: "245g · 48h ANC · USB-C 24-bit",
      good: isZh
        ? ["245g 长时间佩戴零夹头感", "USB-C 无损直连声场解析出众"]
        : ["Featherweight 245g clamping comfort", "Clean USB-C 24-bit lossless DAC"],
      bad: isZh
        ? ["硬质收纳盒体积偏大", "不支持折叠放进外套口袋"]
        : ["Bulky hardshell travel case", "Ear cups do not fold flat"],
    },
    {
      id: "rev-3",
      plate: "prism",
      score: "7.5",
      badge: isZh ? "值得关注" : "SOLID",
      title: isZh
        ? "Helios 掌机 X 评测：120Hz OLED 惊艳，续航策略略显激进"
        : "Helios Handheld X review: glorious 120Hz OLED meets aggressive thermals",
      summary: isZh
        ? "屏幕色彩与握持曲线近乎完美，但满载风扇噪音仍需要耳机配合。"
        : "Ergonomics and OLED color shine, though peak fan pitch calls for earbuds.",
      author: "T. BROOKS",
      specs: '7.4" OLED · 120Hz · 62Wh',
      good: isZh
        ? ["120Hz HDR OLED 对比惊艳", "全尺寸霍尔摇杆回中精准"]
        : ["Punchy 120Hz HDR OLED display", "Full-size Hall-effect thumbsticks"],
      bad: isZh
        ? ["28W 满载风扇高频噪音明显", "3A 大作高刷续航约 105 分钟"]
        : ["Audible fan whine at 28W TDP", "105-minute battery in AAA titles"],
    },
  ];

  const featuredReview = reviewCards.find((c) => c.id === selectedReviewId) ?? reviewCards[1];

  const mostPopular = [
    {
      rank: "01",
      kicker: isZh ? "芯片 // 深度" : "SILICON // LAB",
      title: isZh
        ? "统一内存如何彻底改写 2026 年笔记本选购标准"
        : "How unified SRAM rewrote every 2026 laptop buying rule",
      comments: "214",
      accent: "var(--vrg-mint-text)",
    },
    {
      rank: "02",
      kicker: isZh ? "交通 // 实测" : "EV // ROAD TEST",
      title: isZh
        ? "实测五款 800V 快充桩：真实 10–80% 曲线比宣传慢多少"
        : "Testing five 800V chargers: real 10–80% curves vs. claims",
      comments: "163",
      accent: "var(--vrg-uv-text)",
    },
    {
      rank: "03",
      kicker: isZh ? "软件 // 评论" : "APPS // OPINION",
      title: isZh
        ? "浏览器正在变成操作系统：本地引擎与离线工作流的回归"
        : "Browsers are turning into local-first workstations again",
      comments: "149",
      accent: "var(--vrg-magenta-text)",
    },
    {
      rank: "04",
      kicker: isZh ? "音频 // 指南" : "AUDIO // GUIDE",
      title: isZh
        ? "编辑部 2026 降噪耳机榜单：只留六副值得掏钱的机型"
        : "The six noise-canceling headphones actually worth buying",
      comments: "98",
      accent: "var(--vrg-mint-text)",
    },
  ];

  const navTabs = [
    { id: "frontpage", label: isZh ? "头版" : "FRONTPAGE" },
    { id: "tech", label: isZh ? "科技" : "TECH" },
    { id: "reviews", label: isZh ? "评测" : "REVIEWS" },
    { id: "ai", label: "AI" },
    { id: "science", label: isZh ? "科学" : "SCIENCE" },
  ];

  return (
    <VrgShell>
      {/* Top Breaking Ticker Ribbon */}
      <VrgSlashBar height={5} />
      <div
        style={{
          backgroundColor: "var(--vrg-uv)",
          color: "var(--vrg-uv-ink)",
        }}
        className="px-4 py-1.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--vrg-mint)",
                color: "var(--vrg-mint-ink)",
              }}
              className="vrg-mono inline-flex shrink-0 items-center gap-1.5 rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase"
            >
              <Radio size={11} strokeWidth={2.5} />
              <span>{isZh ? "编辑部连线" : "LIVE DESK"}</span>
            </span>
            <p className="vrg-mono truncate text-[11px] font-semibold">
              {isZh
                ? "秋季硬件发布会图文直播进行中 · 4 份新机实测计分卡将于今日陆续上线"
                : "Autumn silicon briefing live coverage underway · 4 hardware scorecards landing today"}
            </p>
          </div>
          <span className="vrg-mono shrink-0 text-[10px] font-bold uppercase opacity-90">
            NOV 22 · EDITION 408
          </span>
        </div>
      </div>

      {/* Compact Single-Row Newsroom Masthead */}
      <header
        style={{
          backgroundColor: "var(--vrg-bg)",
          borderColor: "var(--vrg-border-strong)",
        }}
        className="border-b-2 px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span className="vrg-display text-3xl font-bold uppercase tracking-tight text-[var(--vrg-ink)]">
              SIGNAL<span style={{ color: "var(--vrg-mint-text)" }}>//</span>WIRE
            </span>
            <span className="vrg-mono hidden text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)] sm:inline">
              {isZh ? "前卫科技新闻室" : "TECH · REVIEWS · CULTURE"}
            </span>
          </div>

          <nav
            aria-label={isZh ? "频道导航" : "Section navigation"}
            className="flex flex-wrap items-center gap-1.5"
          >
            {navTabs.map((t) => {
              const active = activeNav === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveNav(t.id)}
                  style={{
                    backgroundColor: active ? "var(--vrg-mint)" : "transparent",
                    color: active ? "var(--vrg-mint-ink)" : "var(--vrg-ink)",
                    borderColor: active ? "var(--vrg-mint)" : "var(--vrg-border)",
                  }}
                  className="vrg-mono cursor-pointer rounded-[2px] border px-2.5 py-1 text-[11px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                >
                  {t.label}
                </button>
              );
            })}
            <VrgButton
              size="sm"
              variant={subscribed ? "uv" : "magenta"}
              onClick={() => setSubscribed((v) => !v)}
            >
              <Zap size={12} strokeWidth={2} />
              <span>
                {subscribed
                  ? isZh
                    ? "已订阅会员"
                    : "SUBSCRIBED"
                  : isZh
                    ? "订阅全站"
                    : "SUBSCRIBE"}
              </span>
            </VrgButton>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] space-y-10 px-4 py-6 sm:px-6 sm:py-8">
        {/* Asymmetric Frontpage Split: Cover Feature (7) + Live Story Stream (5) */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Monumental Lead Story */}
          <article
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border-strong)",
            }}
            className="vrg-accent-rule min-w-0 rounded-[2px] border-2 p-5 lg:col-span-7 sm:p-6"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <VrgSlashBadge tone="yellow">
                  <Flame size={12} strokeWidth={2} />
                  <span>{isZh ? "封面重磅" : "COVER STORY"}</span>
                </VrgSlashBadge>
                <VrgSlashBadge tone="mint">
                  <span>{isZh ? "端侧算力革命" : "LOCAL SILICON"}</span>
                </VrgSlashBadge>
              </div>
              <span className="vrg-mono inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                <Clock size={12} strokeWidth={2} />
                <span>{isZh ? "阅读 9 分钟" : "9 MIN READ"}</span>
              </span>
            </div>

            <h1 className="vrg-display text-4xl font-bold uppercase tracking-tight text-[var(--vrg-ink)] sm:text-5xl">
              {isZh
                ? "无风扇 14W 时代来临：我们在实验室拆解下一代端侧推理芯片"
                : "THE 14W FANLESS ERA: INSIDE THE NEXT WAVE OF LOCAL AI SILICON"}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[var(--vrg-ink-secondary)]">
              {isZh
                ? "云端推理账单正在逼迫硬件厂商重新思考封装架构。通过堆叠高带宽统一内存与定点张量单元，新款掌上主机无需风扇即可实时运行 32B 模型。"
                : "Cloud token bills are forcing silicon architects to rethink memory packaging from scratch. With stacked unified SRAM, compact desktops now decode 32B models silently."}
            </p>

            <div className="mt-4">
              <VrgEditorialPlate
                kind="silicon"
                label={isZh ? "LAB DIE // REV 04" : "LAB DIE // REV 04"}
              />
            </div>

            <div
              style={{ borderColor: "var(--vrg-border)" }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
            >
              <div className="vrg-mono text-xs text-[var(--vrg-ink-muted)]">
                <span className="font-bold text-[var(--vrg-ink)]">
                  {isZh ? "文 / 林澈 · 硬件实验室" : "BY LIN CHEN · HARDWARE LAB"}
                </span>{" "}
                / NOV 22
              </div>
              <VrgButton variant="mint">
                <span>{isZh ? "阅读深度拆解" : "READ DEEP DIVE"}</span>
                <ArrowRight size={13} strokeWidth={2} />
              </VrgButton>
            </div>

            {/* Sub-lead Duo Strip */}
            <div
              style={{ borderColor: "var(--vrg-border)" }}
              className="mt-5 grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-2"
            >
              {[
                {
                  kicker: isZh ? "专题 / 电池材料" : "ESSAY / BATTERIES",
                  title: isZh
                    ? "硅碳负极普及一年后：超薄机身与循环寿命能否兼得？"
                    : "One year into silicon-carbon cells: thin chassis vs. cycle life",
                  meta: isZh ? "6 分钟 · 评论 48" : "6 MIN · 48 COMMENTS",
                },
                {
                  kicker: isZh ? "快评 / 桌面生态" : "ANALYSIS / DESKTOP",
                  title: isZh
                    ? "为什么新一代开发者工具集体回归原生快捷键与本地优先"
                    : "Why modern developer apps are racing back to local-first speed",
                  meta: isZh ? "5 分钟 · 评论 72" : "5 MIN · 72 COMMENTS",
                },
              ].map((sub) => (
                <div
                  key={sub.title}
                  style={{
                    backgroundColor: "var(--vrg-bg)",
                    borderColor: "var(--vrg-border)",
                  }}
                  className="min-w-0 rounded-[2px] border p-3.5"
                >
                  <div
                    style={{ color: "var(--vrg-uv-text)" }}
                    className="vrg-mono text-[11px] font-bold uppercase"
                  >
                    {sub.kicker}
                  </div>
                  <h2 className="mt-1.5 text-sm font-bold leading-snug text-[var(--vrg-ink)]">
                    {sub.title}
                  </h2>
                  <div className="vrg-mono mt-2 text-[11px] uppercase text-[var(--vrg-ink-muted)]">
                    {sub.meta}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Right Live Story Stream Vertical Rail */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink-muted)]">
                {isZh ? "筛选快讯频道:" : "FILTER STREAM:"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "ALL" },
                    { id: "ai", label: "AI" },
                    { id: "gear", label: isZh ? "硬件" : "GEAR" },
                    { id: "policy", label: isZh ? "政策" : "POLICY" },
                  ] as const
                ).map((item) => (
                  <VrgButton
                    key={item.id}
                    size="sm"
                    variant={beat === item.id ? "mint" : "outline"}
                    onClick={() => setBeat(item.id)}
                  >
                    {item.label}
                  </VrgButton>
                ))}
              </div>
            </div>

            <VrgStoryStream
              items={visibleStream}
              locale={locale}
              title={isZh ? "今日快讯时间轴" : "TODAY'S QUICK POSTS"}
            />
          </div>
        </section>

        {/* Asymmetric 7/5 Review Verdict Spotlight + Compact Runner-Up Index */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "最新硬件评测" : "LATEST FROM REVIEWS"}
            deck={
              isZh
                ? "实验室实测打分，点击右侧机型切换完整计分卡"
                : "Lab-tested verdicts — pick any unit on the right to inspect its scorecard."
            }
            accent="mint"
            rightSlot={
              <VrgSlashBadge tone="uv">
                <Sparkles size={12} strokeWidth={2} />
                <span>{isZh ? "10 分制实测" : "10-PT VERDICT"}</span>
              </VrgSlashBadge>
            }
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Featured 7-Col Verdict Scorecard */}
            <article
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border-strong)",
              }}
              className="flex min-w-0 flex-col justify-between rounded-[2px] border-2 lg:col-span-7"
            >
              <div className="relative">
                <VrgEditorialPlate
                  kind={featuredReview.plate}
                  label={`LAB VERDICT // ${featuredReview.score} / 10`}
                />
                <div
                  style={{
                    backgroundColor: "var(--vrg-mint)",
                    color: "var(--vrg-mint-ink)",
                    borderColor: "var(--vrg-block-border)",
                  }}
                  className="vrg-display absolute top-3 right-3 rounded-[2px] border-2 px-3 py-1.5 text-3xl leading-none font-bold"
                >
                  {featuredReview.score}
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <VrgSlashBadge tone="yellow">{featuredReview.badge}</VrgSlashBadge>
                  <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {featuredReview.specs}
                  </span>
                </div>

                <h3 className="vrg-display text-2xl leading-tight font-bold uppercase text-[var(--vrg-ink)] sm:text-3xl">
                  {featuredReview.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--vrg-ink-secondary)]">
                  {featuredReview.summary}
                </p>

                {/* Signature Verge Good Stuff / Bad Stuff Split */}
                <div
                  style={{ borderColor: "var(--vrg-border)" }}
                  className="grid grid-cols-1 gap-3 border-t pt-4 sm:grid-cols-2"
                >
                  <div
                    style={{
                      backgroundColor: "var(--vrg-bg)",
                      borderColor: "var(--vrg-mint)",
                    }}
                    className="rounded-[2px] border-l-2 p-3"
                  >
                    <div
                      style={{ color: "var(--vrg-mint-text)" }}
                      className="vrg-mono text-[11px] font-bold uppercase"
                    >
                      {isZh ? "+ 亮点 / THE GOOD" : "+ THE GOOD STUFF"}
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-[var(--vrg-ink-secondary)]">
                      {featuredReview.good.map((g) => (
                        <li key={g}>• {g}</li>
                      ))}
                    </ul>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--vrg-bg)",
                      borderColor: "var(--vrg-magenta-text)",
                    }}
                    className="rounded-[2px] border-l-2 p-3"
                  >
                    <div
                      style={{ color: "var(--vrg-magenta-text)" }}
                      className="vrg-mono text-[11px] font-bold uppercase"
                    >
                      {isZh ? "− 遗憾 / THE BAD" : "− THE BAD STUFF"}
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-[var(--vrg-ink-secondary)]">
                      {featuredReview.bad.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div
                style={{ borderColor: "var(--vrg-border)" }}
                className="vrg-mono flex items-center justify-between border-t px-5 py-3 text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]"
              >
                <span>{featuredReview.author}</span>
                <span
                  style={{ color: "var(--vrg-mint-text)" }}
                  className="inline-flex items-center gap-1.5"
                >
                  <span>{isZh ? "展开完整计分卡" : "FULL SCORECARD"}</span>
                  <ArrowUpRight size={12} strokeWidth={2} />
                </span>
              </div>
            </article>

            {/* Stacked 5-Col Interactive Review Switcher Rail */}
            <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
              {reviewCards.map((card) => {
                const active = card.id === featuredReview.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedReviewId(card.id)}
                    style={{
                      backgroundColor: active ? "var(--vrg-surface-alt)" : "var(--vrg-surface)",
                      borderColor: active ? "var(--vrg-mint)" : "var(--vrg-border-strong)",
                    }}
                    className="flex min-w-0 flex-1 cursor-pointer items-start justify-between gap-3 rounded-[2px] border-2 p-4 text-left transition-colors"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <VrgSlashBadge tone={active ? "mint" : "uv"}>{card.badge}</VrgSlashBadge>
                        <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                          {card.author}
                        </span>
                      </div>
                      <h4 className="vrg-display text-lg leading-tight font-bold uppercase text-[var(--vrg-ink)]">
                        {card.title}
                      </h4>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                        {card.summary}
                      </p>
                    </div>
                    <span
                      style={{
                        backgroundColor: active ? "var(--vrg-mint)" : "var(--vrg-bg)",
                        color: active ? "var(--vrg-mint-ink)" : "var(--vrg-ink)",
                        borderColor: active ? "var(--vrg-mint)" : "var(--vrg-border-strong)",
                      }}
                      className="vrg-display shrink-0 rounded-[2px] border-2 px-2.5 py-1 text-2xl leading-none font-bold"
                    >
                      {card.score}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Brutalist Split: Numbered 01–04 Most Popular Wire + Weekend Rich Text Banner */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Numbered 01–04 Most Popular Brutalist Index */}
          <aside
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border-strong)",
            }}
            className="min-w-0 rounded-[2px] border-2 p-5 lg:col-span-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="vrg-display text-xl font-bold uppercase text-[var(--vrg-ink)]">
                {isZh ? "编辑部热榜" : "MOST POPULAR"}
              </span>
              <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-mint-text)]">
                TOP 04 // WIRE
              </span>
            </div>
            <div
              style={{ borderColor: "var(--vrg-border)" }}
              className="divide-y divide-[var(--vrg-border)] border-t"
            >
              {mostPopular.map((item) => (
                <div key={item.rank} className="flex items-start gap-3.5 py-3">
                  <span
                    style={{ color: item.accent }}
                    className="vrg-display shrink-0 text-3xl leading-none font-bold tabular-nums"
                  >
                    {item.rank}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                      {item.kicker}
                    </div>
                    <h3 className="text-sm leading-snug font-bold text-[var(--vrg-ink)]">
                      {item.title}
                    </h3>
                    <div className="vrg-mono text-[10px] font-semibold text-[var(--vrg-ink-muted)]">
                      {item.comments} {isZh ? "条读者讨论" : "COMMENTS"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Rich Text / Deep Feature Ultraviolet Banner */}
          <div
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-uv)",
            }}
            className="flex min-w-0 flex-col justify-between gap-5 rounded-[2px] border-2 p-5 sm:p-6 lg:col-span-7"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <VrgSlashBadge tone="uv">
                  <span>{isZh ? "深度长文" : "RICH TEXT"}</span>
                </VrgSlashBadge>
                <span className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-mint-text)]">
                  {isZh ? "周末特稿 / 独家调查" : "WEEKEND READS / EXCLUSIVE"}
                </span>
              </div>
              <h2 className="vrg-display text-3xl font-bold uppercase text-[var(--vrg-ink)] sm:text-4xl">
                {isZh
                  ? "算法推荐之外：为什么独立科技新闻室重新赢回深度读者"
                  : "BEYOND ALGORITHMIC FEEDS: HOW INDEPENDENT TECH DESKS WON BACK READERS"}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--vrg-ink-secondary)]">
                {isZh
                  ? "从 RSS 复兴到实时快讯流，编辑判断力与透明实测数据正在重新定义高价值内容订阅。"
                  : "From RSS revivals to live newsroom Story Streams, human curation and transparent lab data are reshaping reader trust."}
              </p>
            </div>
            <VrgEditorialPlate kind="neural" label="FEATURE // 09" />
          </div>
        </section>
      </main>
    </VrgShell>
  );
}
