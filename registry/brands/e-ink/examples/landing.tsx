import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  BookOpen,
  Contrast,
  Eye,
  Feather,
  RefreshCw,
} from "lucide-react";
import {
  EInkBadge,
  EInkBookPlate,
  EInkButton,
  EInkIcon,
  EInkRefreshSurface,
  EInkStatusBar,
  type EInkPlateKind,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface BookEntry {
  id: string;
  plate: EInkPlateKind;
  pages: string;
  progress: number;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  chapter: { zh: string; en: string };
}

const LIBRARY_BOOKS: BookEntry[] = [
  {
    id: "calm-computing",
    plate: "horizon",
    pages: "084 / 216",
    progress: 39,
    title: { zh: "宁静计算与慢速阅读", en: "Calm Computing & Slow Reading" },
    author: { zh: "林砚白 · 2024", en: "M. Lindholm · 2024" },
    chapter: { zh: "第三章 · 反射光的尊严", en: "Chapter III · The Dignity of Reflected Light" },
    excerpt: {
      zh: "屏幕不必每六十分之一秒便向视网膜脉冲闪烁一次。当文字静止在哑光微胶囊纸面，注意力终于得以从通知焦虑中抽身，重新回到逐段思考的深水区。",
      en: "A screen need not pulse at your retina sixty times every second. When ink rests motionless upon matte electrophoretic paper, human attention finally exits notification fatigue and re-enters deep, linear thought.",
    },
  },
  {
    id: "field-notes",
    plate: "compass",
    pages: "142 / 180",
    progress: 79,
    title: { zh: "北方海岸建筑田野笔记", en: "Northern Coast Architectural Notes" },
    author: { zh: "陈素言 · 2023", en: "S. Halvorsen · 2023" },
    chapter: { zh: "第七节 · 光影与灰阶尺度", en: "Section VII · Proportion Without Color" },
    excerpt: {
      zh: "剥离一切色相修饰后，建筑物与版面遵循同一法则：唯有比例、留白与碳黑实线轮廓决定空间是否耐看。十六级灰阶足以描绘从晨雾到暮石的全部层次。",
      en: "Strip away chromatic ornament and architecture obeys the same rule as a printed page: only proportion, generous margins, and crisp ink rules endure. Sixteen tones of gray hold everything from morning fog to basalt.",
    },
  },
  {
    id: "typography-paper",
    plate: "arch",
    pages: "028 / 312",
    progress: 9,
    title: { zh: "活字排印与页边距秩序", en: "Letterpress & Margin Architecture" },
    author: { zh: "沈墨轩 · 2025", en: "E. Koster · 2025" },
    chapter: { zh: "第一章 · 为什么纸张无需阴影", en: "Chapter I · Why Paper Needs No Shadow" },
    excerpt: {
      zh: "五百年来，最优秀的书页设计从未依赖渐变背景或模糊卡片。精确的行宽、克制的字距与一张哑光无眩光的纸，便是人类思想最持久的容器。",
      en: "For five centuries, great book design required neither soft drop shadows nor glass blur. Measured line length, disciplined leading, and glare-free matte paper remain the most durable vessel for thought.",
    },
  },
  {
    id: "botanical-monograph",
    plate: "leaves",
    pages: "190 / 204",
    progress: 93,
    title: { zh: "单色版画植物志", en: "Monochrome Botanical Plates" },
    author: { zh: "周清远 · 2022", en: "C. Vermeer · 2022" },
    chapter: { zh: "附录 · Bayer 网点雕版术", en: "Appendix · Ordered Halftone Engraving" },
    excerpt: {
      zh: "依靠有序点阵的疏密排列，仅用纯黑与纸白两态即可呈现树叶叶脉的细腻明暗。点阵网点不是技术妥协，而是属于电子纸的独特版画语言。",
      en: "Through ordered dot density alone, pure carbon ink and matte paper render delicate botanical veining. Halftone dithering is not a compromise—it is the native engraving language of e-paper.",
    },
  },
];

const DOCTRINE_PILLARS = [
  {
    code: "01",
    icon: Eye,
    title: { zh: "零背光刺眼", en: "Zero Backlight Glare" },
    body: {
      zh: "模拟太阳光漫反射纸面，户外正午依旧清晰如印刷本，夜间切换反相夜纸模式同样温和无蓝光。",
      en: "Reflective daylight readability like printed linen stock; seamless inverted night paper for low-light calm.",
    },
  },
  {
    code: "02",
    icon: Contrast,
    title: { zh: "严格 16 级灰阶", en: "Strict 16-Level Gray" },
    body: {
      zh: "零色相、零阴影、零渐变、零模糊；依靠 1.5px 碳黑实线与反相高亮完成全部视觉引导。",
      en: "Zero saturation, shadows, gradients, or blur—crisp 1.5px ink frames and inverted fills handle every hierarchy.",
    },
  },
  {
    code: "03",
    icon: RefreshCw,
    title: { zh: "180ms 真实全刷", en: "180ms Regal Flash" },
    body: {
      zh: "翻页或点击全刷按钮时触发真实的黑白短促反相闪烁，清除残影并保留纸书翻动的仪式感。",
      en: "Toggleable 180ms monochrome polarity pulse purges ghosting and brings tactile cadence to every page turn.",
    },
  },
  {
    code: "04",
    icon: BatteryCharging,
    title: { zh: "双稳态数周续航", en: "Multi-Week Bistable" },
    body: {
      zh: "静态阅读零刷新零耗电，拒绝后台飘浮动画与呼吸灯效，让工具回归安静与长久陪伴。",
      en: "Zero power draw while holding static pages; ban ambient animations so hardware and focus both last for weeks.",
    },
  },
];

export default function EInkLandingExample({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";

  const [selectedBookIdx, setSelectedBookIdx] = React.useState(0);
  const [heroPage, setHeroPage] = React.useState(1);
  const [flashEnabled, setFlashEnabled] = React.useState(true);
  const [refreshSignal, setRefreshSignal] = React.useState(0);

  const activeBook = LIBRARY_BOOKS[selectedBookIdx];

  const triggerFlash = () => setRefreshSignal((s) => s + 1);

  const handleSelectBook = (idx: number) => {
    setSelectedBookIdx(idx);
    setHeroPage(1);
    triggerFlash();
  };

  const handleTurnSamplePage = (delta: number) => {
    setHeroPage((p) => {
      const next = p + delta;
      if (next < 1) return 3;
      if (next > 3) return 1;
      return next;
    });
    triggerFlash();
  };

  const samplePages = [
    {
      folio: "01 / 03",
      heading: isZh ? "一页安静的电子纸" : "A Quiet Sheet of Paper",
      body: isZh
        ? "致敬 Kindle、reMarkable 与 Daylight DC-1：当界面放弃用色彩和投影争夺眼球，阅读与书写重新成为一天中最沉静的时刻。"
        : "Paying homage to Kindle, reMarkable, and Daylight DC-1: when interfaces stop competing with color and shadow, reading and writing become the calmest hour of the day.",
    },
    {
      folio: "02 / 03",
      heading: isZh ? "180ms 反相全刷的物理节奏" : "The Cadence of 180ms Refresh",
      body: isZh
        ? "点击下方翻页或顶部「手动全刷」，画面会以 180 毫秒执行一次电泳黑白反转，重置全部 16 级灰阶微胶囊，消除前页残影。"
        : "Turn a page below or press Full Refresh above to trigger an authentic 180ms electrophoretic inversion pulse, resetting all 16 grayscale microcapsules with zero ghosting.",
    },
    {
      folio: "03 / 03",
      heading: isZh ? "纯碳黑墨线与点阵网点" : "Carbon Ink & Ordered Halftones",
      body: isZh
        ? "没有投影，没有渐变，没有圆润玻璃气泡。1.5px 实线框与 Bayer 4×4 网点底纹在阳光直射下同样保持超高对比度。"
        : "No drop shadows, no glossy glass, no gradients. Crisp 1.5px carbon borders and Bayer 4x4 halftone screens hold museum-grade contrast even under direct noon sun.",
    },
  ];

  const activeSample = samplePages[heroPage - 1];

  return (
    <div className="ink-root min-h-full w-full overflow-x-hidden">
      <EInkStatusBar
        locale={locale}
        deviceLabel={isZh ? "PAPER SLATE · 10.3\"" : "PAPER SLATE · 10.3\""}
        battery="94% · 41d"
        flashEnabled={flashEnabled}
        onToggleFlash={() => setFlashEnabled((v) => !v)}
        onFullRefresh={triggerFlash}
      />

      <EInkRefreshSurface
        refreshSignal={refreshSignal}
        flashEnabled={flashEnabled}
        mode="regal"
        className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10"
      >
        {/* Hero Spread: Editorial Manifesto + Interactive E-Reader Frame */}
        <section
          style={{ borderColor: "var(--ink-border)" }}
          className="mb-10 grid grid-cols-1 gap-8 border-b-2 pb-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <EInkBadge tone="ink">
                <EInkIcon icon={Feather} size="xs" />
                <span>{isZh ? "慢速计算 · 电子纸美学" : "CALM COMPUTING · E-PAPER"}</span>
              </EInkBadge>
              <EInkBadge tone="outline">300 PPI · 16-GRAY</EInkBadge>
              <EInkBadge tone="dither">0% BLUE LIGHT</EInkBadge>
            </div>

            <h1 className="ink-book text-[clamp(2.25rem,5.8vw,4rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
              {isZh ? (
                <>
                  像印刷纸一样安静，
                  <br />
                  只留下思想与纯黑墨迹。
                </>
              ) : (
                <>
                  Quiet as Printed Paper.
                  <br />
                  Nothing but Ink and Thought.
                </>
              )}
            </h1>

            <p className="mt-4 max-w-[58ch] text-sm leading-[1.75] text-[var(--ink-secondary)] sm:text-[15px]">
              {isZh
                ? "严格恪守 16 级无色相灰阶、零投影、零渐变与零模糊纪律。以 180ms 真实电泳全刷闪烁和哑光纸感布局，构建适合深度阅读、手写思考与无干扰长文创作的专注界面。"
                : "Built under strict 16-level achromatic grayscale discipline—zero drop shadows, zero gradients, and zero blurs. Authentic 180ms electrophoretic refresh pulses turn every screen into a calm, sunlit reading slate."}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <EInkButton variant="ink" onClick={() => handleTurnSamplePage(1)}>
                <EInkIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "翻阅下一页 (触发全刷)" : "Turn Sample Page (Flash)"}</span>
                <EInkIcon icon={ArrowRight} size="xs" />
              </EInkButton>
              <EInkButton variant="paper" onClick={triggerFlash}>
                <EInkIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "手动全刷去残影" : "Purge Ghosting"}</span>
              </EInkButton>
            </div>

            <div
              style={{ borderColor: "var(--ink-border-hair)" }}
              className="ink-mono mt-6 grid grid-cols-3 gap-3 border-t pt-4 text-[11px]"
            >
              <div className="min-w-0">
                <div className="text-[var(--ink-muted)]">{isZh ? "刷新模式" : "WAVEFORM"}</div>
                <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">REGAL GC16</div>
              </div>
              <div className="min-w-0">
                <div className="text-[var(--ink-muted)]">{isZh ? "色彩饱和度" : "CHROMA"}</div>
                <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">0.0% MONO</div>
              </div>
              <div className="min-w-0">
                <div className="text-[var(--ink-muted)]">{isZh ? "待机续航" : "ENDURANCE"}</div>
                <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">6 WEEKS</div>
              </div>
            </div>
          </div>

          {/* Interactive Physical E-Reader Bezel Preview */}
          <div className="min-w-0 lg:col-span-5">
            <div
              style={{
                borderColor: "var(--ink-border)",
                backgroundColor: "var(--ink-surface)",
                borderRadius: "4px",
              }}
              className="border-2 p-3 sm:p-4"
            >
              {/* Inner Recessed Paper Viewport */}
              <div
                style={{
                  borderColor: "var(--ink-border)",
                  backgroundColor: "var(--ink-page)",
                }}
                className="flex min-h-[300px] flex-col justify-between border-[1.5px] p-5"
              >
                <div>
                  <div
                    style={{ borderColor: "var(--ink-border-hair)" }}
                    className="ink-mono mb-4 flex items-center justify-between border-b pb-2 text-[10px] text-[var(--ink-muted)]"
                  >
                    <span>{isZh ? "电子纸样本页" : "E-PAPER SPECIMEN"}</span>
                    <span>FOLIO {activeSample.folio}</span>
                  </div>
                  <h2 className="ink-book text-xl font-medium leading-snug text-[var(--ink-primary)] sm:text-2xl">
                    {activeSample.heading}
                  </h2>
                  <p className="ink-book mt-3 text-sm leading-[1.82] text-[var(--ink-secondary)]">
                    {activeSample.body}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Flat 1px bordered monochrome progress strip */}
                  <div
                    style={{ borderColor: "var(--ink-border)" }}
                    className="mb-3 h-2 w-full border bg-[var(--ink-page)]"
                  >
                    <div
                      style={{
                        width: `${(heroPage / 3) * 100}%`,
                        backgroundColor: "var(--ink-primary)",
                      }}
                      className="h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <EInkButton
                      size="sm"
                      variant="paper"
                      onClick={() => handleTurnSamplePage(-1)}
                    >
                      <EInkIcon icon={ArrowLeft} size="xs" />
                      <span>{isZh ? "上一页" : "Prev"}</span>
                    </EInkButton>
                    <span className="ink-mono text-[11px] text-[var(--ink-muted)]">
                      {activeSample.folio}
                    </span>
                    <EInkButton
                      size="sm"
                      variant="ink"
                      onClick={() => handleTurnSamplePage(1)}
                    >
                      <span>{isZh ? "下一页" : "Next"}</span>
                      <EInkIcon icon={ArrowRight} size="xs" />
                    </EInkButton>
                  </div>
                </div>
              </div>

              {/* Minimal Chin Bezel Mark */}
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="ink-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)]">
                  PAPER.ONE · MATTE GLASS
                </span>
                <span className="ink-mono text-[10px] text-[var(--ink-muted)]">
                  {flashEnabled
                    ? isZh
                      ? "180ms 全刷开启"
                      : "180ms FLASH ON"
                    : isZh
                      ? "静默翻页"
                      : "SILENT TURN"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Four Hardware Doctrine Pillars */}
        <section
          style={{ borderColor: "var(--ink-border-hair)" }}
          className="mb-10 border-b pb-10"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
              {isZh ? "电子纸设计的四条物理铁律" : "Four Physical Laws of E-Paper Design"}
            </h2>
            <span className="ink-mono text-xs text-[var(--ink-muted)]">
              {isZh ? "零色相 · 零投影 · 零焦虑" : "ZERO HUE · ZERO SHADOW · ZERO NOISE"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTRINE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
                className="min-w-0 border-[1.5px] p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <EInkBadge tone="ink">{pillar.code}</EInkBadge>
                  <EInkIcon icon={pillar.icon} size="md" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {isZh ? pillar.title.zh : pillar.title.en}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {isZh ? pillar.body.zh : pillar.body.en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Monochrome Library Shelf + Live Reading Excerpt */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <EInkBadge tone="outline">
                <EInkIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "离线书库 · 4 本在读" : "OFFLINE LIBRARY · 4 ACTIVE"}</span>
              </EInkBadge>
              <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
                {isZh ? "点击书目切换实时书摘（带全刷闪烁）" : "Select a Volume to Preview Excerpt"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {LIBRARY_BOOKS.map((book, idx) => {
                const selected = idx === selectedBookIdx;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => handleSelectBook(idx)}
                    style={{
                      borderColor: "var(--ink-border)",
                      backgroundColor: selected ? "var(--ink-primary)" : "var(--ink-page)",
                      color: selected ? "var(--ink-on-solid)" : "var(--ink-primary)",
                      borderWidth: selected ? "2px" : "1.5px",
                    }}
                    className="ink-snap flex min-w-0 cursor-pointer items-start gap-3.5 p-3.5 text-left"
                  >
                    <EInkBookPlate kind={book.plate} className="h-24 w-18 shrink-0" />
                    <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
                      <div>
                        <div className="ink-book text-sm font-medium leading-snug">
                          {isZh ? book.title.zh : book.title.en}
                        </div>
                        <div
                          style={{
                            color: selected ? "var(--ink-on-solid)" : "var(--ink-muted)",
                          }}
                          className="mt-1 text-[11px]"
                        >
                          {isZh ? book.author.zh : book.author.en}
                        </div>
                      </div>
                      <div className="mt-3">
                        <div
                          style={{
                            borderColor: selected ? "var(--ink-on-solid)" : "var(--ink-border)",
                          }}
                          className="h-1.5 w-full border"
                        >
                          <div
                            style={{
                              width: `${book.progress}%`,
                              backgroundColor: selected
                                ? "var(--ink-on-solid)"
                                : "var(--ink-primary)",
                            }}
                            className="h-full"
                          />
                        </div>
                        <div
                          style={{
                            color: selected ? "var(--ink-on-solid)" : "var(--ink-muted)",
                          }}
                          className="ink-mono mt-1 flex items-center justify-between text-[10px]"
                        >
                          <span>{book.pages}</span>
                          <span>{book.progress}%</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Book Excerpt Reading Card */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="flex min-w-0 flex-col justify-between border-2 p-6 lg:col-span-5"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <EInkBadge tone="dither">
                    {isZh ? "选定摘录" : "SELECTED EXCERPT"}
                  </EInkBadge>
                  <span className="ink-mono text-[11px] text-[var(--ink-muted)]">
                    {activeBook.pages} · {activeBook.progress}%
                  </span>
                </div>
                <h3 className="ink-book text-xl font-medium text-[var(--ink-primary)]">
                  {isZh ? activeBook.title.zh : activeBook.title.en}
                </h3>
                <div className="ink-mono mt-1 text-xs text-[var(--ink-muted)]">
                  {isZh ? activeBook.chapter.zh : activeBook.chapter.en}
                </div>
                <blockquote
                  style={{ borderColor: "var(--ink-border)" }}
                  className="ink-book mt-4 border-l-2 pl-4 text-[15px] leading-[1.85] text-[var(--ink-secondary)]"
                >
                  {isZh ? activeBook.excerpt.zh : activeBook.excerpt.en}
                </blockquote>
              </div>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4"
              >
                <span className="ink-mono text-[11px] text-[var(--ink-muted)]">
                  {isZh ? activeBook.author.zh : activeBook.author.en}
                </span>
                <EInkButton
                  size="sm"
                  variant="ink"
                  onClick={() => handleSelectBook((selectedBookIdx + 1) % LIBRARY_BOOKS.length)}
                >
                  <span>{isZh ? "下一本摘录" : "Next Volume"}</span>
                  <EInkIcon icon={ArrowRight} size="xs" />
                </EInkButton>
              </div>
            </div>
          </div>
        </section>
      </EInkRefreshSurface>
    </div>
  );
}
