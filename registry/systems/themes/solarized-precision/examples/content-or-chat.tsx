import { BookMarked, BookOpen, Check, Compass, Quote } from "lucide-react";
import * as React from "react";
import {
  SolBadge,
  SolButton,
  SolChannelPicker,
  SolIcon,
  SolNotebookCell,
  SolTabs,
  SolToggle,
  solChannelClass,
  type SolChannelId,
  type SolCodeLine,
  type SolLocale,
} from "../primitives";

type MonographId = "cielab" | "radiance" | "wavelet";

interface MonographDoc {
  id: MonographId;
  doi: string;
  readMin: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  paragraphs: { zh: string[]; en: string[] };
  formula: SolCodeLine[];
  marginalia: { ref: string; zh: string; en: string }[];
}

const MONOGRAPHS: Record<MonographId, MonographDoc> = {
  cielab: {
    id: "cielab",
    doi: "HLB-MONO-01 · 2026",
    readMin: "6 MIN",
    title: {
      zh: "论 CIELAB 对称亮度阶在昼夜代码排版中的视觉降噪效应",
      en: "On CIELAB Lightness Symmetry in Day-and-Night Technical Reading",
    },
    subtitle: {
      zh: "为何将日间纸面固定在 L*=97（#FDF6E3）并将夜间底板镜像于 L*=15（#002B36）可显著降低长时间视疲劳。",
      en: "Why anchoring daylight paper at L*=97 (#FDF6E3) and mirroring nocturnal slate at L*=15 (#002B36) eliminates chromatic recoil.",
    },
    paragraphs: {
      zh: [
        "传统界面在浅色与深色模式之间切换时，往往仅做简单的明暗反转，导致正文对比度在极端纯白与纯黑之间剧烈跳变。在连续数小时审阅公式或源码时，高眩光边缘会加速睫状肌疲劳。",
        "Solarized 体系引入了严格的 CIELAB 对称阶梯：四级基础背景与前景灰阶围绕中心轴呈镜像分布，而青、蓝、靛紫、赤橙等八枚强调色则保持均匀的感知色度，使语义高亮在昼夜切换间保持恒定权重。",
      ],
      en: [
        "Conventional themes switch between daylight and night modes via naive contrast inversion, snapping from stark #FFFFFF sheets to pitch-black #000000 voids. Over multi-hour manuscript review, extreme luminance edges trigger halation and visual fatigue.",
        "Solarized establishes a symmetric CIELAB lightness ladder: four base background and ink tones mirror across the perceptual midpoint while eight calibrated accents preserve uniform visual salience in both polarities.",
      ],
    },
    formula: [
      {
        tokens: [{ text: "// Symmetric perceptual delta across Base3 <-> Base03", tone: "muted" }],
      },
      {
        tokens: [
          { text: "ΔL* ", tone: "violet" },
          { text: "= |L*(base3) - L*(base0)| ≈ |L*(base03) - L*(base00)| = ", tone: "plain" },
          { text: "45.0", tone: "orange" },
        ],
      },
      {
        tokens: [
          { text: "chroma_spread", tone: "blue" },
          { text: "(accents) ", tone: "plain" },
          { text: "<= ", tone: "green" },
          { text: "0.08", tone: "cyan" },
          { text: "  // uniform perceptual salience", tone: "muted" },
        ],
      },
    ],
    marginalia: [
      {
        ref: "[1]",
        zh: "暖羊皮底色（#FDF6E3）模拟自然漫反射纸张，衰减短波蓝光峰刺。",
        en: "Warm parchment (#FDF6E3) approximates diffuse daylight paper, attenuating short-wave blue spikes.",
      },
      {
        ref: "[2]",
        zh: "八组高辨识光谱色保持一致的感知色度，跨昼夜背景切换时视觉权重稳定。",
        en: "Eight calibrated spectral accents preserve constant visual weight across Base3 parchment and Base03 slate.",
      },
    ],
  },
  radiance: {
    id: "radiance",
    doi: "HLB-MONO-02 · 2026",
    readMin: "5 MIN",
    title: {
      zh: "窄带光谱仪的夜间暗适应与界面色温校准",
      en: "Dark Adaptation & Display Chromaticity for Observatory Workstations",
    },
    subtitle: {
      zh: "深青灰基底与低饱和度青蓝标注如何在天文与光学实验室中维持操作员的暗室视敏度。",
      en: "How deep marine-slate panels and disciplined teal readouts preserve scotopic acuity in dim laboratories.",
    },
    paragraphs: {
      zh: [
        "在高灵敏度光学暗室中，控制终端本身往往是最大的杂散光源。纯黑背景配合刺眼高饱和纯白字符不仅会在角膜产生星芒散射，还会迫使瞳孔反复收缩。",
        "采用 #002B36 深海青石底板搭配柔和银灰墨色（#C0CFD0）与受控的 6px 卡片边界，既能保证数据表格一目了然，又将整体屏幕辐射亮度维持在舒适的线性区间内。",
      ],
      en: [
        "Inside dim spectroscopy bays, the operator console itself frequently becomes the primary source of stray glare. Harsh white copy on #000000 creates strong halation around fine tabular digits.",
        "Deep teal-slate (#002B36) paired with soft optical silver ink (#C0CFD0) and 1px calibration hairlines keeps telemetry instantly scannable while holding screen luminance in a calm, glare-free band.",
      ],
    },
    formula: [
      { tokens: [{ text: "// Observatory display luminance budget", tone: "muted" }] },
      {
        tokens: [
          { text: "L_peak ", tone: "cyan" },
          { text: "<= ", tone: "green" },
          { text: "110 cd/m²", tone: "orange" },
          { text: "  @ ", tone: "muted" },
          { text: "D65 whitepoint", tone: "blue" },
        ],
      },
    ],
    marginalia: [
      {
        ref: "[1]",
        zh: "避免使用纯黑与霓虹发光阴影，防止长时监测下的后像残留。",
        en: "Omit neon outer glows to prevent chromatic afterimages during sustained instrument monitoring.",
      },
    ],
  },
  wavelet: {
    id: "wavelet",
    doi: "HLB-MONO-03 · 2026",
    readMin: "4 MIN",
    title: {
      zh: "正交小波滤波残差的等宽表格审校规范",
      en: "Tabular Verification Rules for Orthogonal Wavelet Residuals",
    },
    subtitle: {
      zh: "利用等宽数字对齐与语义色阶分离信噪比阈值、收敛标志与异常离群点。",
      en: "Pairing tabular-nums monospace with hue-spaced Solarized indicators to isolate residual anomalies.",
    },
    paragraphs: {
      zh: [
        "多尺度小波分解会产生跨数量级的系数矩阵。若界面采用比例字体渲染数值列，小数点在垂直方向上的微小错位就会显著拖慢工程师的人工巡检效率。",
        "因此本系统强制所有度量读数、残差与时间戳走 IBM Plex Mono 等宽字族并开启 tabular-nums，再以草绿、姜黄与朱红三档状态徽章区分收敛、待定与发散通道。",
      ],
      en: [
        "Multi-resolution wavelet decompositions yield coefficients spanning several orders of magnitude. Proportional numerals shift decimal points horizontally and slow anomaly scans.",
        "Enforcing IBM Plex Mono with tabular-nums across every numeric cell — accented by Green, Yellow, and Red status tags — restores immediate vertical scan clarity.",
      ],
    },
    formula: [
      { tokens: [{ text: "// Haar / Daubechies energy conservation check", tone: "muted" }] },
      {
        tokens: [
          { text: "norm2", tone: "blue" },
          { text: "(detail_coeffs) / ", tone: "plain" },
          { text: "norm2", tone: "blue" },
          { text: "(signal) < ", tone: "plain" },
          { text: "1e-3", tone: "violet" },
        ],
      },
    ],
    marginalia: [
      {
        ref: "[1]",
        zh: "长矩阵公式块内置独立横向滚道，窄幅阅读时保持页边距与排版节奏稳定。",
        en: "Wide tensor equations scroll cleanly inside the cell container without breaking manuscript measure.",
      },
    ],
  },
};

export default function SolarizedPrecisionContent({ locale = "zh" }: { locale?: SolLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [docId, setDocId] = React.useState<MonographId>("cielab");
  const [showMarginalia, setShowMarginalia] = React.useState(true);
  const [bookmarked, setBookmarked] = React.useState<string[]>(["cielab"]);

  const doc = MONOGRAPHS[docId];
  const isSaved = bookmarked.includes(docId);

  const toggleSave = () => {
    setBookmarked((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Reader Toolbar */}
        <header className="sol-card mb-8 flex flex-wrap items-center justify-between gap-3 p-4">
          <SolTabs<MonographId>
            value={docId}
            onChange={setDocId}
            options={[
              { value: "cielab", label: isZh ? "CIELAB 专著" : "CIELAB" },
              { value: "radiance", label: isZh ? "暗室光谱" : "RADIANCE" },
              { value: "wavelet", label: isZh ? "小波校验" : "WAVELET" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <label className="sol-mono inline-flex items-center gap-2 text-[11px] text-[var(--sol-ink-sub)]">
              <span>{isZh ? "显示边注" : "Marginalia"}</span>
              <SolToggle
                checked={showMarginalia}
                onChange={setShowMarginalia}
                ariaLabel={isZh ? "切换学术边注栏" : "Toggle marginalia notes"}
              />
            </label>
            <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
          </div>
        </header>

        {/* Long-Form Folio Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article
            className={`sol-card min-w-0 p-6 sm:p-9 ${showMarginalia ? "lg:col-span-8" : "lg:col-span-12"}`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <SolBadge tone="accent">
                  <SolIcon icon={BookOpen} size="xs" />
                  <span>{doc.doi}</span>
                </SolBadge>
                <SolBadge tone="muted">{doc.readMin}</SolBadge>
              </div>
              <SolButton size="sm" variant={isSaved ? "accent" : "outline"} onClick={toggleSave}>
                <SolIcon icon={isSaved ? Check : BookMarked} size="xs" />
                <span>
                  {isSaved ? (isZh ? "已收录书签" : "Bookmarked") : isZh ? "收藏专著" : "Bookmark"}
                </span>
              </SolButton>
            </div>

            <h1 className="sol-serif text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.18] font-semibold text-[var(--sol-ink)]">
              {isZh ? doc.title.zh : doc.title.en}
            </h1>
            <p className="mt-3 border-l-2 border-[var(--sol-accent)] pl-4 text-sm leading-relaxed text-[var(--sol-ink-sub)] italic">
              {isZh ? doc.subtitle.zh : doc.subtitle.en}
            </p>

            <div className="mt-6 max-w-prose space-y-4 text-[15px] leading-[1.85] text-[var(--sol-ink)]">
              {(isZh ? doc.paragraphs.zh : doc.paragraphs.en).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-7">
              <SolNotebookCell
                cellTag="EQ. 01"
                filename={`${doc.id}_verification.math`}
                statusLabel="VERIFIED"
                lines={doc.formula}
                showLineNumbers={false}
              />
            </div>
          </article>

          {showMarginalia ? (
            <aside className="min-w-0 space-y-4 lg:col-span-4">
              <div className="sol-panel p-5">
                <div className="sol-mono mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--sol-accent-text)]">
                  <SolIcon icon={Quote} size="xs" />
                  <span>{isZh ? "学术边注 · MARGINALIA" : "MARGINALIA NOTES"}</span>
                </div>
                <div className="space-y-3">
                  {doc.marginalia.map((note) => (
                    <div
                      key={note.ref}
                      className="sol-card p-3.5 text-xs leading-relaxed text-[var(--sol-ink-sub)]"
                    >
                      <span className="sol-mono mr-1.5 font-semibold text-[var(--sol-accent-text)]">
                        {note.ref}
                      </span>
                      <span>{isZh ? note.zh : note.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sol-card p-5">
                <div className="sol-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--sol-blue-text)]">
                  <SolIcon icon={Compass} size="xs" />
                  <span>{isZh ? "阅读光学指标" : "READING TELEMETRY"}</span>
                </div>
                <dl className="sol-mono space-y-2 text-xs">
                  <div className="flex justify-between gap-2 border-b border-[var(--sol-border-faint)] pb-1.5">
                    <dt className="text-[var(--sol-ink-muted)]">MEASURE</dt>
                    <dd className="font-semibold text-[var(--sol-ink)]">65ch (optimal)</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[var(--sol-border-faint)] pb-1.5">
                    <dt className="text-[var(--sol-ink-muted)]">SAVED FOLIOS</dt>
                    <dd className="font-semibold text-[var(--sol-accent-text)]">
                      {bookmarked.length} / 3
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--sol-ink-muted)]">WHITEPOINT</dt>
                    <dd className="font-semibold text-[var(--sol-green-text)]">D65 · ΔL* 45</dd>
                  </div>
                </dl>
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
