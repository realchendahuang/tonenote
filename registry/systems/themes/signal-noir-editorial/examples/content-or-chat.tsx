import { Bookmark, Calendar, Check, Clock, MapPin } from "lucide-react";
import * as React from "react";
import {
  SnActionButton,
  SnBadge,
  SnBrandMark,
  SnChapterStage,
  SnDirectoryRow,
  SnDisplayHeading,
  SnFilterBar,
  SnSwissSection,
  type SnChapterItem,
  type SnFilterOption,
  type SnLocale,
} from "../primitives";

type DispatchCategory = "all" | "sprint" | "essay" | "clinic" | "hardware";

interface DispatchEntry {
  id: string;
  index: string;
  category: Exclude<DispatchCategory, "all">;
  kindLabel: { zh: string; en: string };
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  takeaways: { zh: string[]; en: string[] };
  author: string;
  city: string;
  date: string;
  readTime: string;
}

const CHAPTERS_ZH: SnChapterItem[] = [
  {
    id: "ch-01",
    num: "01",
    city: "上海",
    kicker: "硬件原语 · 48 小时工作台冲刺",
    title: "阳极氧化桌面仪表外壳与磁编码旋钮共创",
    summary: "静安地下工坊连续两日开放台式 CNC 与示波器工位，18 位建造者协同完成 K-01 电子墨水桌牌第三版装配与固件标定。",
    schedule: "11 月 14 日 14:00 · 静安工坊 B2",
    metricLabel: "已登记席位",
    metricValue: "28 / 32",
    tags: ["CNC", "RP2040", "硬件冲刺"],
  },
  {
    id: "ch-02",
    num: "02",
    city: "东京",
    kicker: "字体工程 · 双语基线诊所",
    title: "中日拉丁混排 11px 索引栏与 84px 主标对齐",
    summary: "代官山排印实验室针对暗色 OLED 屏幕的字重膨胀问题展开实测，发布开源 Optical Baseline CSS 校准表。",
    schedule: "11 月 16 日 16:30 · 代官山工作室",
    metricLabel: "校对字样",
    metricValue: "68",
    tags: ["双语排印", "基线", "暗色屏"],
  },
  {
    id: "ch-03",
    num: "03",
    city: "苏黎世",
    kicker: "瑞士栏网 · 印刷档案复核",
    title: "170px 左侧索引栏在响应式视口中的比例转译",
    summary: "对照 1960 年代苏黎世展览图录与现代数字看板，推演单栏折行、1px 细线节奏与无障碍阅读焦点的结构平衡。",
    schedule: "11 月 19 日 19:00 · LIMMAT HALL",
    metricLabel: "归档图版",
    metricValue: "24",
    tags: ["170PX RAIL", "网格", "档案"],
  },
  {
    id: "ch-04",
    num: "04",
    city: "柏林",
    kicker: "声学硬件 · 深夜演示夜",
    title: "碳黑阳极 Eurorack 面板与信号橙指示灯矩阵",
    summary: "克罗伊茨贝格地下声学工坊实测 4mm 丝印栅格与低眩光信号灯，六组开源模块化合成器现场联机演示。",
    schedule: "11 月 21 日 20:00 · KREUZBERG LAB",
    metricLabel: "现场原型",
    metricValue: "09",
    tags: ["EURORACK", "丝印", "声学"],
  },
  {
    id: "ch-05",
    num: "05",
    city: "台北",
    kicker: "独立出版 · 锁线年鉴印前审校",
    title: "《器物与代码》Issue 16 纸张油墨与折页打样",
    summary: "与小型印厂核对再生纸基与专色信号橙油墨覆盖率，确保 224 页技术图纸跨页平摊零断线。",
    schedule: "11 月 23 日 15:00 · 大稻埕印刷所",
    metricLabel: "印前校样",
    metricValue: "16",
    tags: ["独立出版", "专色印刷", "年鉴"],
  },
  {
    id: "ch-06",
    num: "06",
    city: "哥本哈根",
    kicker: "本地工具 · 离线构建工作坊",
    title: "单文件二进制发布校验与零云端协作流",
    summary: "围绕 QuietBuild 工具链演示完全离线环境下的依赖锁定、签名核验与极速差异输出。",
    schedule: "11 月 26 日 18:30 · NORREBRO STUDIO",
    metricLabel: "参与开发者",
    metricValue: "34",
    tags: ["RUST", "本地优先", "CI 审校"],
  },
  {
    id: "ch-07",
    num: "07",
    city: "新加坡",
    kicker: "局域网协议 · 多屏演示测试",
    title: "LocalMesh 线下演示夜低延迟多工位切换演练",
    summary: "测试 12 台不同平台建造者笔记本在无公网依赖下实现毫秒级投影切换与实时状态索引。",
    schedule: "11 月 28 日 19:30 · JALAN BESAR",
    metricLabel: "实测延迟",
    metricValue: "18 ms",
    tags: ["局域网", "演示夜", "协议"],
  },
  {
    id: "ch-08",
    num: "08",
    city: "深圳",
    kicker: "供应链田野 · 小批量制造考察",
    title: "50 套以内精密机加工与贴片打样避坑笔记",
    summary: "实地走访三家精密五金与 SMT 小批产线，整理开源硬件社区可复用的公差标注与来料检视清单。",
    schedule: "11 月 30 日 13:30 · 华强北实验仓",
    metricLabel: "实测厂商",
    metricValue: "12",
    tags: ["小批制造", "SMT", "公差清单"],
  },
];

const CHAPTERS_EN: SnChapterItem[] = [
  {
    id: "ch-01",
    num: "01",
    city: "SHANGHAI",
    kicker: "HARDWARE SPRINT · 48H BENCH",
    title: "Anodized Desktop Enclosures & Magnetic Rotary Dials",
    summary: "Two-day open CNC and oscilloscope bench in Jingan. 18 builders assemble and calibrate Batch-03 of the open-source K-01 e-paper desk meter.",
    schedule: "NOV 14 · 14:00 · JINGAN STUDIO B2",
    metricLabel: "BENCH SEATS",
    metricValue: "28 / 32",
    tags: ["CNC", "RP2040", "SPRINT"],
  },
  {
    id: "ch-02",
    num: "02",
    city: "TOKYO",
    kicker: "TYPE ENGINEERING · BASELINE CLINIC",
    title: "Aligning 11px Tabular Indices with 84px Grotesque Type",
    summary: "Daikanyama typography lab benchmarks dark-mode OLED weight halation and publishes an open optical CSS offset sheet for CJK + Latin layouts.",
    schedule: "NOV 16 · 16:30 · DAIKANYAMA LOFT",
    metricLabel: "SPECIMENS",
    metricValue: "68",
    tags: ["BILINGUAL TYPE", "BASELINE", "DARK UI"],
  },
  {
    id: "ch-03",
    num: "03",
    city: "ZÜRICH",
    kicker: "SWISS RAIL · ARCHIVAL REVIEW",
    title: "Translating the 170px Index Rail Across Fluid Viewports",
    summary: "Comparing 1960s Zürich exhibition catalogs with modern telemetry layouts to preserve hairline rhythm from 1440px down to 390px screens.",
    schedule: "NOV 19 · 19:00 · LIMMAT HALL",
    metricLabel: "ARCHIVE PLATES",
    metricValue: "24",
    tags: ["170PX RAIL", "GRID", "ARCHIVE"],
  },
  {
    id: "ch-04",
    num: "04",
    city: "BERLIN",
    kicker: "MODULAR AUDIO · NIGHT DEMO",
    title: "Matte-Carbon Eurorack Panels & Signal Orange LED Grids",
    summary: "Kreuzberg late-night bench testing 4mm silkscreen tolerances and calibrated indicator lamps across six live open-hardware synth rigs.",
    schedule: "NOV 21 · 20:00 · KREUZBERG LAB",
    metricLabel: "LIVE RIGS",
    metricValue: "09",
    tags: ["EURORACK", "SILKSCREEN", "AUDIO"],
  },
  {
    id: "ch-05",
    num: "05",
    city: "TAIPEI",
    kicker: "INDEPENDENT PRINT · PRESS CHECK",
    title: "Objects & Code Issue 16 Lay-Flat Bindery Proofing",
    summary: "Checking uncoated archival paper stocks and spot Signal Orange ink density with an independent bindery for 224-page schematic spreads.",
    schedule: "NOV 23 · 15:00 · DADAOCHENG PRESS",
    metricLabel: "PRESS PROOFS",
    metricValue: "16",
    tags: ["PRINT", "SPOT INK", "ALMANAC"],
  },
  {
    id: "ch-06",
    num: "06",
    city: "COPENHAGEN",
    kicker: "LOCAL TOOLS · OFFLINE WORKSHOP",
    title: "Single-Binary Release Signing & Zero-Cloud Workflows",
    summary: "Hands-on walkthrough of QuietBuild deterministic artifact checks, offline lockfile audits, and hairline terminal diff reports.",
    schedule: "NOV 26 · 18:30 · NORREBRO STUDIO",
    metricLabel: "BUILDERS",
    metricValue: "34",
    tags: ["RUST", "LOCAL-FIRST", "RELEASE CI"],
  },
  {
    id: "ch-07",
    num: "07",
    city: "SINGAPORE",
    kicker: "LAN PROTOCOL · MULTI-BENCH TEST",
    title: "LocalMesh Zero-Latency Demo Night Projection Relay",
    summary: "Load-testing instant laptop switching across twelve demo tables over isolated local Wi-Fi with live tabular speaker queues.",
    schedule: "NOV 28 · 19:30 · JALAN BESAR",
    metricLabel: "MEASURED LATENCY",
    metricValue: "18 ms",
    tags: ["LAN RELAY", "DEMO NIGHT", "PROTOCOL"],
  },
  {
    id: "ch-08",
    num: "08",
    city: "SHENZHEN",
    kicker: "FIELD MANUFACTURING · SMALL BATCH",
    title: "Under-50-Unit CNC Machining & SMT Assembly Field Notes",
    summary: "On-site walkthrough of three precision metal and quick-turn PCB shops, publishing a practical tolerance and incoming-QC checklist.",
    schedule: "NOV 30 · 13:30 · HUAQIANGBEI LAB",
    metricLabel: "SHOPS AUDITED",
    metricValue: "12",
    tags: ["SMALL BATCH", "SMT", "TOLERANCE"],
  },
];

const DISPATCHES: DispatchEntry[] = [
  {
    id: "disp-01",
    index: "01",
    category: "essay",
    kindLabel: { zh: "田野长文", en: "FIELD ESSAY" },
    title: {
      zh: "为什么深色碳黑界面必须抛弃纯黑与蓝色阴影",
      en: "Why Warm Carbon Matte Beats Pure Black and Neon Shadows",
    },
    subtitle: {
      zh: "#0A0A0A 到 #1C1C1E 的四阶表面如何避免 OLED 拖影与视觉疲劳",
      en: "How a four-step warm carbon ladder avoids OLED smearing and sterile contrast fatigue",
    },
    excerpt: {
      zh: "纯黑 #000000 叠加纯白 #FFFFFF 在高刷新率 OLED 上容易引发边缘晕影。通过引入 #0A0A0A 画布与 #141413 卡片槽，并仅用 1px #2A2A2E 细线标定层级，长文阅读与数据审校能同时保持锐利与沉静。",
      en: "Pure #000000 against #FFFFFF causes harsh halation on modern OLED displays. Stepping through warm matte carbon (#0A0A0A to #1C1C1E) anchored by 1px #2A2A2E hairlines preserves clarity during long editorial and engineering sessions.",
    },
    takeaways: {
      zh: [
        "正文采用 #B6B6B2（9.06:1）而非刺眼纯白，主标题保留 #F7F7F5",
        "浅色模式不可直接复用高饱和 #FF6A00 作为小号文字，需映射至 #C24900",
        "每个视口仅保留一处信号橙高信念色块，确保焦点标点不稀释",
      ],
      en: [
        "Set long-form body copy in #B6B6B2 (9.06:1) while reserving #F7F7F5 for headlines",
        "Map light-mode text accents to burnt orange #C24900 (>= 4.54:1) while keeping #FF6A00 graphic",
        "Limit full-bleed Signal Orange surfaces to one focal peak per viewport fold",
      ],
    },
    author: "L. Chen",
    city: "SHANGHAI",
    date: "2026.11.08",
    readTime: "7 MIN",
  },
  {
    id: "disp-02",
    index: "02",
    category: "sprint",
    kindLabel: { zh: "冲刺纪要", en: "BUILD SPRINT" },
    title: {
      zh: "48 小时完成开源磁编码桌面仪表：上海与东京联机复盘",
      en: "48-Hour Open Rotary Desk Meter: Shanghai & Tokyo Postmortem",
    },
    subtitle: {
      zh: "从三轴铝合金外壳加工公差到低功耗局部刷新的完整记录",
      en: "From 3-axis aluminum tolerances to low-power partial e-paper refresh",
    },
    excerpt: {
      zh: "我们在周六上午十点同步冻结接口规范：硬件组负责磁铁偏心距修正，固件组用 Rust 编写无阻塞旋钮去抖，周日下午六点全部 12 台样机上电联调通过。",
      en: "Interface specs froze Saturday at 10:00. Hardware corrected magnet eccentricity while firmware shipped non-blocking Rust detent decoding—12 units booted cleanly by Sunday 18:00.",
    },
    takeaways: {
      zh: [
        "将外壳壁厚从 1.5mm 增至 2.2mm 彻底消除旋钮阻尼共振",
        "局部刷新周期控制在 240ms，待机整机功耗压降至 180µA",
        "全套 STEP 与 Gerber 文件已随 v2.4.0 归档至公共仓库",
      ],
      en: [
        "Increasing enclosure wall thickness to 2.2mm eliminated encoder vibration",
        "Partial refresh tuned to 240ms with idle draw measured at 180µA",
        "Complete STEP, BOM, and Gerber archives published under MIT / CERN-OHL",
      ],
    },
    author: "M. Takahashi",
    city: "TOKYO",
    date: "2026.11.04",
    readTime: "9 MIN",
  },
  {
    id: "disp-03",
    index: "03",
    category: "clinic",
    kindLabel: { zh: "排印诊所", en: "TYPE CLINIC" },
    title: {
      zh: "10px 等宽导语与 84px 巨幅标题：极端字阶对比的排版尺度",
      en: "10px Technical Kickers vs 84px Display Type: Scale Discipline",
    },
    subtitle: {
      zh: "苏黎世分会排印对谈实录与响应式 clamp() 比例表",
      en: "Notes from the Zürich typography session with responsive clamp() tables",
    },
    excerpt: {
      zh: "许多数字界面缺乏视觉张力，并非因为缺少装饰图形，而是字号梯度过于平庸。在 170px 左侧索引栏内固定 11px 大写等宽编号，能为右侧巨幅主标腾出极强的建筑级留白。",
      en: "Flat digital interfaces rarely lack ornament—they lack decisive typographic scale contrast. Anchoring 11px uppercase monospace indices inside a 170px rail creates immediate architectural poise.",
    },
    takeaways: {
      zh: [
        "主标字距收紧至 -0.03em，行高压缩至 0.96（中文展示标题 1.04）",
        "所有统计数字与编号强制启用 tabular-nums 防止切换跳动",
        "方形信号橙句点高度锁定为字号的 0.19em，与基线平齐",
      ],
      en: [
        "Tighten display tracking to -0.03em with 0.96 line-height for sculptural punch",
        "Lock all indices and KPIs to tabular-nums so state transitions never jitter",
        "Size the square Signal Orange period to 0.19em aligned cleanly to baseline",
      ],
    },
    author: "E. Keller",
    city: "ZÜRICH",
    date: "2026.10.29",
    readTime: "6 MIN",
  },
  {
    id: "disp-04",
    index: "04",
    category: "hardware",
    kindLabel: { zh: "硬件笔记", en: "HARDWARE NOTE" },
    title: {
      zh: "哑光黑阳极面板上的信号橙丝印油墨选型与耐久测试",
      en: "Signal Orange Silkscreen Ink Calibration on Matte Black Aluminum",
    },
    subtitle: {
      zh: "柏林声学工坊对 6 种工业油墨在暗室灯光下的反光与耐磨对比",
      en: "Berlin audio lab tests 6 industrial inks for dark-stage legibility and wear",
    },
    excerpt: {
      zh: "在黑底铝板上直接单次丝印橙色往往发暗发灰。先铺一层高遮盖白底再套印高纯度信号橙，可在暗光演出现场保持高辨识度，同时不产生刺眼反光。",
      en: "Single-pass orange ink over black anodizing turns muddy. Printing an opaque white underbase before high-chroma Signal Orange keeps legends razor-sharp under dim club lighting.",
    },
    takeaways: {
      zh: [
        "双层套印（白底 + 信号橙）使暗光辨识距离提升 2.3 倍",
        "选用 4mm 瑞士模数刻度网格，单手盲操旋钮定位更稳",
        "经过 5,000 次酒精擦拭测试无边缘脱落",
      ],
      en: [
        "White underbase + Signal Orange topcoat improves dark-room legibility 2.3x",
        "Strict 4mm panel grid simplifies blind tactile operation during live sets",
        "Zero edge flaking across 5,000 solvent abrasion cycles",
      ],
    },
    author: "N. Weber",
    city: "BERLIN",
    date: "2026.10.22",
    readTime: "5 MIN",
  },
  {
    id: "disp-05",
    index: "05",
    category: "sprint",
    kindLabel: { zh: "冲刺纪要", en: "BUILD SPRINT" },
    title: {
      zh: "12 台笔记本零云端瞬间切屏：新加坡演示夜现场压测",
      en: "Zero-Cloud Instant Demo Switching: Singapore Night Stress Test",
    },
    subtitle: {
      zh: "LocalMesh 局域网中继在 60 人场地的实测延迟与容错记录",
      en: "Measured latency and failover logs from a 60-person demo floor",
    },
    excerpt: {
      zh: "线下技术演示最常见的时间黑洞是反复插拔 HDMI 线。我们用单台迷你主机运行 LocalMesh 中继，让建造者通过 4 位数字码在 18ms 内接管大屏。",
      en: "Swapping HDMI cables kills demo-night momentum. Running LocalMesh on a single mini-PC lets builders claim the main screen in 18ms using a 4-digit bench code.",
    },
    takeaways: {
      zh: [
        "局域网 5GHz 频段下 1080p60 端到端切换中位数 18ms",
        "内置自动回退队列，断线 2 秒内无缝切回公共日程屏",
        "全程离线运行，无需现场 Wi-Fi 接入外网",
      ],
      en: [
        "18ms median switchover at 1080p60 over dedicated local 5GHz AP",
        "Automatic 2-second fallback returns cleanly to the Swiss schedule board",
        "100% offline operation independent of venue internet reliability",
      ],
    },
    author: "R. Patel",
    city: "SINGAPORE",
    date: "2026.10.17",
    readTime: "6 MIN",
  },
  {
    id: "disp-06",
    index: "06",
    category: "hardware",
    kindLabel: { zh: "硬件笔记", en: "HARDWARE NOTE" },
    title: {
      zh: "50 套小批量 SMT 与精密机加工的来料核验表",
      en: "Incoming QC Checklist for 50-Unit SMT & CNC Prototype Runs",
    },
    subtitle: {
      zh: "深圳实验仓开源的可打印单页质检单（含公差与焊接目检项）",
      en: "Printable one-page tolerance and solder-joint inspection guide from Shenzhen",
    },
    excerpt: {
      zh: "独立硬件项目最怕在 50 套小批阶段踩中螺柱偏移或阻焊色差。我们将过去六次社区团购踩坑浓缩为 14 项实操检视点，新项目可直接打印放上工作台。",
      en: "Small-batch hardware runs fail on tiny tolerances: shifted standoffs, uneven matte solder mask, or crooked USB-C shells. We distilled six community runs into 14 printable bench checks.",
    },
    takeaways: {
      zh: [
        "首批首件必须用实体 PCB 试装验证所有 M2 沉头孔同心度",
        "要求板厂提供哑光黑阻焊色卡照片后再放行整批生产",
        "预留 6% 备品电路板用于老化抽测与演示样机周转",
      ],
      en: [
        "Always dry-fit a real PCB into the first-article enclosure before batch approval",
        "Verify matte black solder-mask finish under natural light before full run",
        "Budget 6% spare boards for burn-in checks and chapter demo kits",
      ],
    },
    author: "H. Lin",
    city: "SHENZHEN",
    date: "2026.10.11",
    readTime: "8 MIN",
  },
];

export default function SignalNoirContentExample({ locale = "zh" }: { locale?: SnLocale }) {
  const isZh = locale === "zh";
  const chapters = isZh ? CHAPTERS_ZH : CHAPTERS_EN;
  const [activeChapterId, setActiveChapterId] = React.useState(chapters[0].id);
  const [rsvpChapters, setRsvpChapters] = React.useState<string[]>(["ch-01"]);
  const [category, setCategory] = React.useState<DispatchCategory>("all");
  const [selectedDispatchId, setSelectedDispatchId] = React.useState(DISPATCHES[0].id);
  const [savedIds, setSavedIds] = React.useState<string[]>(["disp-01"]);

  const filteredDispatches =
    category === "all" ? DISPATCHES : DISPATCHES.filter((d) => d.category === category);

  const activeDispatch =
    filteredDispatches.find((d) => d.id === selectedDispatchId) ??
    filteredDispatches[0] ??
    DISPATCHES[0];

  const isChapterRsvped = rsvpChapters.includes(activeChapterId);
  const isDispatchSaved = savedIds.includes(activeDispatch.id);

  const toggleChapterRsvp = (chapter: SnChapterItem) => {
    setRsvpChapters((prev) =>
      prev.includes(chapter.id) ? prev.filter((id) => id !== chapter.id) : [...prev, chapter.id]
    );
  };

  const toggleSaveDispatch = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filterOptions: SnFilterOption[] = [
    { id: "all", label: isZh ? "全部纪要" : "All Dispatches", count: DISPATCHES.length },
    {
      id: "sprint",
      label: isZh ? "构建冲刺" : "Build Sprints",
      count: DISPATCHES.filter((d) => d.category === "sprint").length,
    },
    {
      id: "essay",
      label: isZh ? "田野长文" : "Field Essays",
      count: DISPATCHES.filter((d) => d.category === "essay").length,
    },
    {
      id: "clinic",
      label: isZh ? "排印诊所" : "Type Clinics",
      count: DISPATCHES.filter((d) => d.category === "clinic").length,
    },
    {
      id: "hardware",
      label: isZh ? "硬件笔记" : "Hardware Notes",
      count: DISPATCHES.filter((d) => d.category === "hardware").length,
    },
  ];

  return (
    <div className="sn-root min-h-full w-full overflow-x-hidden">
      {/* Editorial Hub Masthead */}
      <header
        style={{
          borderColor: "var(--sn-border)",
          backgroundColor: "var(--sn-bg)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <SnBrandMark locale={locale} compact />
            <span
              aria-hidden="true"
              style={{ backgroundColor: "var(--sn-border-strong)" }}
              className="hidden h-4 w-[1px] sm:inline-block"
            />
            <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
              {isZh ? "活动日程与田野刊物 // ISSUE 16" : "EVENTS & FIELD JOURNAL // ISSUE 16"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <SnBadge tone="copper">
              {isZh ? `已预约 ${rsvpChapters.length} 场` : `${rsvpChapters.length} RSVP`}
            </SnBadge>
            <SnBadge tone="signal" dot>
              {isZh ? `收藏 ${savedIds.length} 篇` : `${savedIds.length} SAVED`}
            </SnBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Editorial Intro */}
        <div className="mb-8 max-w-3xl space-y-3">
          <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
            00 // {isZh ? "01–08 城市章节舞台与一线工程纪要" : "01–08 CHAPTER STAGE & FIELD ARCHIVE"}
          </div>
          <SnDisplayHeading as="h1" size="section" period>
            {isZh ? "线下工作台与公开刊物" : "Chapters & Dispatches"}
          </SnDisplayHeading>
          <p style={{ color: "var(--sn-ink-body)" }} className="text-sm leading-relaxed sm:text-[15px]">
            {isZh
              ? "点击下方 01–08 编号切换八座核心城市章节的近期工作台冲刺与演示夜安排，或在下方目录按学科筛选工坊一手复盘。"
              : "Step through numbered chapters 01–08 to inspect upcoming bench sprints and press checks across eight hubs, then filter field engineering notes below."}
          </p>
        </div>

        {/* 01: 01–08 Chapter Stage Switcher */}
        <SnSwissSection
          index="01"
          kicker={isZh ? "01—08 章节舞台" : "01—08 CHAPTER STAGE"}
          meta={isZh ? "8 城同步" : "8 CORE HUBS"}
        >
          <SnChapterStage
            chapters={chapters}
            activeId={activeChapterId}
            onSelect={setActiveChapterId}
            actionLabel={
              isChapterRsvped
                ? isZh
                  ? "已登记本章席位"
                  : "Bench Seat Reserved"
                : isZh
                  ? "预约本章工作台席位"
                  : "Reserve Bench Seat"
            }
            onAction={toggleChapterRsvp}
          />
        </SnSwissSection>

        {/* 02: Filterable Stories & Activities Directory */}
        <SnSwissSection
          index="02"
          kicker={isZh ? "刊物与活动目录" : "DISPATCH DIRECTORY"}
          meta={`${String(filteredDispatches.length).padStart(2, "0")} ITEMS`}
          title={
            <SnFilterBar
              options={filterOptions}
              value={category}
              onChange={(id) => setCategory(id as DispatchCategory)}
              label={isZh ? "按分类筛选刊物与活动" : "Filter dispatches"}
            />
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Directory Column */}
            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="min-w-0 border-t lg:col-span-7"
            >
              {filteredDispatches.map((entry) => (
                <SnDirectoryRow
                  key={entry.id}
                  index={entry.index}
                  title={entry.title[locale]}
                  subtitle={entry.subtitle[locale]}
                  category={entry.kindLabel[locale]}
                  meta={`${entry.city} · ${entry.readTime}`}
                  active={entry.id === activeDispatch.id}
                  onClick={() => setSelectedDispatchId(entry.id)}
                />
              ))}
            </div>

            {/* Right Active Editorial Reader Card */}
            <article
              key={activeDispatch.id}
              className="sn-card sn-stage-enter flex min-w-0 flex-col justify-between gap-6 p-6 lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <SnBadge tone="signal" dot>
                    {activeDispatch.index} · {activeDispatch.kindLabel[locale]}
                  </SnBadge>
                  <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[11px]">
                    {activeDispatch.date}
                  </span>
                </div>

                <h2
                  style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                  className="text-xl leading-[1.15] font-bold tracking-[-0.025em]"
                >
                  {activeDispatch.title[locale]}
                </h2>

                <div
                  style={{ borderColor: "var(--sn-border)", color: "var(--sn-ink-muted)" }}
                  className="sn-mono flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y py-2.5 text-[11px]"
                >
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} strokeWidth={1.6} />
                    {activeDispatch.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} strokeWidth={1.6} />
                    {activeDispatch.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={12} strokeWidth={1.6} />
                    {activeDispatch.author}
                  </span>
                </div>

                <p style={{ color: "var(--sn-ink-body)" }} className="text-sm leading-[1.72]">
                  {activeDispatch.excerpt[locale]}
                </p>

                {/* Key Field Takeaways */}
                <div
                  style={{
                    backgroundColor: "var(--sn-bg-elevated)",
                    borderColor: "var(--sn-border)",
                  }}
                  className="space-y-2 rounded-[var(--sn-radius-sm)] border p-4"
                >
                  <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
                    {isZh ? "核心实测要点" : "KEY BENCH TAKEAWAYS"}
                  </div>
                  <ul className="space-y-2">
                    {activeDispatch.takeaways[locale].map((pt, idx) => (
                      <li
                        key={pt}
                        style={{ color: "var(--sn-ink-body)" }}
                        className="flex items-start gap-2.5 text-xs leading-relaxed"
                      >
                        <span
                          style={{ color: "var(--sn-signal-badge-ink)" }}
                          className="sn-mono shrink-0 font-semibold"
                        >
                          0{idx + 1}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <SnActionButton
                  variant={isDispatchSaved ? "signal" : "primary"}
                  size="sm"
                  onClick={() => toggleSaveDispatch(activeDispatch.id)}
                >
                  {isDispatchSaved ? (
                    <>
                      <Check size={14} strokeWidth={1.75} />
                      <span>{isZh ? "已收入阅读档案" : "Saved to Archive"}</span>
                    </>
                  ) : (
                    <>
                      <Bookmark size={14} strokeWidth={1.6} />
                      <span>{isZh ? "收藏本篇纪要" : "Save Dispatch"}</span>
                    </>
                  )}
                </SnActionButton>

                <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[11px]">
                  CC BY-SA 4.0
                </span>
              </div>
            </article>
          </div>
        </SnSwissSection>
      </main>
    </div>
  );
}
