import { BookOpen, Check, Compass, Copy, Cpu, FlaskConical, Microscope, Play } from "lucide-react";
import * as React from "react";
import {
  SolBadge,
  SolButton,
  SolChannelPicker,
  SolIcon,
  SolNotebookCell,
  SolPrismMark,
  solChannelClass,
  type SolChannelId,
  type SolCodeLine,
  type SolLocale,
} from "../primitives";

interface CielabTone {
  id: string;
  hex: string;
  lStar: number;
  family: "base" | "accent";
  lightRole: { zh: string; en: string };
  darkRole: { zh: string; en: string };
}

const SOLARIZED_16: CielabTone[] = [
  {
    id: "base03",
    hex: "#002b36",
    lStar: 15,
    family: "base",
    lightRole: { zh: "最深强调墨", en: "Deepest ink" },
    darkRole: { zh: "暗室主底色", en: "Dark canvas" },
  },
  {
    id: "base02",
    hex: "#073642",
    lStar: 20,
    family: "base",
    lightRole: { zh: "次深强调墨", en: "Heavy ink" },
    darkRole: { zh: "暗室高亮层", en: "Dark highlight" },
  },
  {
    id: "base01",
    hex: "#586e75",
    lStar: 45,
    family: "base",
    lightRole: { zh: "粗体强调字", en: "Emphasized ink" },
    darkRole: { zh: "注释次级字", en: "Comments" },
  },
  {
    id: "base00",
    hex: "#657b83",
    lStar: 50,
    family: "base",
    lightRole: { zh: "日间正文基调", en: "Light body" },
    darkRole: { zh: "暗室辅助线", en: "Subtle rule" },
  },
  {
    id: "base0",
    hex: "#839496",
    lStar: 60,
    family: "base",
    lightRole: { zh: "浅色辅助线", en: "Subtle rule" },
    darkRole: { zh: "夜间正文基调", en: "Dark body" },
  },
  {
    id: "base1",
    hex: "#93a1a1",
    lStar: 65,
    family: "base",
    lightRole: { zh: "注释与页眉", en: "Comments" },
    darkRole: { zh: "夜间粗体字", en: "Emphasized ink" },
  },
  {
    id: "base2",
    hex: "#eee8d5",
    lStar: 92,
    family: "base",
    lightRole: { zh: "日间高亮层", en: "Light highlight" },
    darkRole: { zh: "反白衬底", en: "Inverse surface" },
  },
  {
    id: "base3",
    hex: "#fdf6e3",
    lStar: 97,
    family: "base",
    lightRole: { zh: "日间暖羊皮底", en: "Light canvas" },
    darkRole: { zh: "最高亮纸色", en: "Inverse paper" },
  },
  {
    id: "yellow",
    hex: "#b58900",
    lStar: 60,
    family: "accent",
    lightRole: { zh: "类型与定理标", en: "Types & lemmas" },
    darkRole: { zh: "类型与定理标", en: "Types & lemmas" },
  },
  {
    id: "orange",
    hex: "#cb4b16",
    lStar: 50,
    family: "accent",
    lightRole: { zh: "常量与阈值", en: "Constants" },
    darkRole: { zh: "常量与阈值", en: "Constants" },
  },
  {
    id: "red",
    hex: "#dc322f",
    lStar: 50,
    family: "accent",
    lightRole: { zh: "异常与发散", en: "Divergence" },
    darkRole: { zh: "异常与发散", en: "Divergence" },
  },
  {
    id: "magenta",
    hex: "#d33682",
    lStar: 50,
    family: "accent",
    lightRole: { zh: "宏与特殊算符", en: "Macros" },
    darkRole: { zh: "宏与特殊算符", en: "Macros" },
  },
  {
    id: "violet",
    hex: "#6c71c4",
    lStar: 50,
    family: "accent",
    lightRole: { zh: "张量与索引", en: "Tensors" },
    darkRole: { zh: "张量与索引", en: "Tensors" },
  },
  {
    id: "blue",
    hex: "#268bd2",
    lStar: 55,
    family: "accent",
    lightRole: { zh: "函数与方程", en: "Functions" },
    darkRole: { zh: "函数与方程", en: "Functions" },
  },
  {
    id: "cyan",
    hex: "#2aa198",
    lStar: 60,
    family: "accent",
    lightRole: { zh: "数值与光谱通道", en: "Spectral channel" },
    darkRole: { zh: "数值与光谱通道", en: "Spectral channel" },
  },
  {
    id: "green",
    hex: "#859900",
    lStar: 60,
    family: "accent",
    lightRole: { zh: "关键字与收敛", en: "Keywords" },
    darkRole: { zh: "关键字与收敛", en: "Keywords" },
  },
];

const LAB_MODULES = [
  {
    id: "spectra",
    icon: Microscope,
    tone: "cyan" as const,
    metric: "ΔE < 0.12",
    title: { zh: "CIELAB 光谱标定", en: "CIELAB Spectrometer" },
    desc: {
      zh: "测量 16 色阶感知明度 L* 对称度，保持昼夜切换时的稳定视觉权重。",
      en: "Measures 16-tone L* lightness symmetry across daylight parchment and marine-slate labs.",
    },
  },
  {
    id: "notebook",
    icon: FlaskConical,
    tone: "blue" as const,
    metric: "JULIA · PY",
    title: { zh: "可复现计算单元", en: "Reproducible Cells" },
    desc: {
      zh: "面向 Julia 与 Python 数值模拟的无眩光分栏单元格与等宽矩阵输出。",
      en: "Glare-free split cells for Julia and Python simulations with tabular matrix output.",
    },
  },
  {
    id: "folio",
    icon: BookOpen,
    tone: "violet" as const,
    metric: "65CH",
    title: { zh: "专著与边注排印", en: "Monograph & Marginalia" },
    desc: {
      zh: "65ch 黄金行宽配 Newsreader 光学衬线与可折叠参考文献边注。",
      en: "65ch measure pairing Newsreader optical serif with interactive citation marginalia.",
    },
  },
  {
    id: "cluster",
    icon: Cpu,
    tone: "orange" as const,
    metric: "0.04 MS",
    title: { zh: "算力收敛遥测", en: "Cluster Telemetry" },
    desc: {
      zh: "精确捕捉迭代残差、步长与节点热耗，绝无花哨光晕干扰数值判读。",
      en: "Tracks residuals, iteration steps, and node thermals without neon visual noise.",
    },
  },
];

export default function SolarizedPrecisionLanding({ locale = "zh" }: { locale?: SolLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [activeToneId, setActiveToneId] = React.useState<string>("cyan");
  const [runCount, setRunCount] = React.useState(1);
  const [copiedHex, setCopiedHex] = React.useState(false);

  const selectedTone = SOLARIZED_16.find((t) => t.id === activeToneId) ?? SOLARIZED_16[14];

  const JULIA_CELL: SolCodeLine[] = [
    { tokens: [{ text: "# In [1] · Helmholtz Spectral Dispersion (Julia 1.11)", tone: "muted" }] },
    {
      tokens: [
        { text: "function ", tone: "green" },
        { text: "cielab_mirror", tone: "blue" },
        { text: "(L_day::", tone: "plain" },
        { text: "Float64", tone: "yellow" },
        { text: ", L_night::", tone: "plain" },
        { text: "Float64", tone: "yellow" },
        { text: ")", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "    ΔL ", tone: "violet" },
        { text: "= ", tone: "muted" },
        { text: "round", tone: "blue" },
        { text: "(abs(L_day - L_night); digits=", tone: "plain" },
        { text: "2", tone: "orange" },
        { text: ")", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "    return ", tone: "green" },
        { text: "(channel = ", tone: "plain" },
        { text: `:${channel}`, tone: "accent" },
        { text: ", delta_L = ΔL, converged = ", tone: "plain" },
        { text: "true", tone: "cyan" },
        { text: ")", tone: "plain" },
      ],
    },
    { tokens: [{ text: "end", tone: "green" }] },
  ];

  const handleCopyHex = () => {
    setCopiedHex(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(selectedTone.hex);
    }
    window.setTimeout(() => setCopiedHex(false), 1400);
  };

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. Optical Laboratory Instrument Navigation Bar */}
      <nav className="border-b border-[var(--sol-border)] bg-[var(--sol-bg-highlight)]/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SolPrismMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="sol-serif truncate text-base font-semibold text-[var(--sol-ink)]">
                {isZh ? "曦尺科研工作台 · HelioLab" : "HelioLab Scientific"}
              </div>
              <div className="sol-mono truncate text-[10px] text-[var(--sol-ink-muted)]">
                SOLARIZED 16-TONE CIELAB PRECISION · BASE3 ↔ BASE03
              </div>
            </div>
          </div>

          <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-7 sm:px-8 sm:py-10">
        {/* 2. Editorial Scientific Masthead + Runnable Computational Notebook */}
        <section className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <SolBadge tone="accent">
                <SolIcon icon={Compass} size="xs" />
                <span>CIELAB L* SYMMETRY</span>
              </SolBadge>
              <SolBadge tone="blue">16 PRECISION TONES</SolBadge>
            </div>

            <h1 className="sol-serif text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.1] font-semibold text-[var(--sol-ink)]">
              {isZh
                ? "以 CIELAB 感知对称色度，构建零眩光科研与长文阅读台"
                : "CIELAB lightness symmetry engineered for calm computation and deep reading"}
            </h1>

            <p className="max-w-[58ch] text-sm leading-[1.8] text-[var(--sol-ink-sub)]">
              {isZh
                ? "告别惨白刺眼与纯黑星芒。Solarized 将暖羊皮纸日间底色（Base3 #FDF6E3，L* 97）与深海青石夜间底色（Base03 #002B36，L* 15）沿明度中轴精准镜像，使八枚科学强调色在昼夜皆保持恒定辨识度。"
                : "Leave harsh pure-white glare and pitch-black halation behind. Solarized mirrors warm parchment Base3 (#FDF6E3, L* 97) against marine-slate Base03 (#002B36, L* 15) so eight chromatic accents hold identical visual weight day and night."}
            </p>

            {/* Mirrored Base3 vs Base03 Optical Card */}
            <div className="grid grid-cols-2 gap-3">
              <div
                style={{ backgroundColor: "#fdf6e3", color: "#3d5259", borderColor: "#d8d0ba" }}
                className="sol-mono rounded-[6px] border p-3.5 text-xs"
              >
                <div className="flex items-center justify-between text-[10px] text-[#586e75]">
                  <span>BASE3 · DAYLIGHT</span>
                  <span className="font-bold text-[#146e67]">L* 97</span>
                </div>
                <div className="mt-1.5 text-sm font-bold">#FDF6E3</div>
                <div className="mt-0.5 text-[10.5px] text-[#657b83]">highlight #EEE8D5</div>
              </div>
              <div
                style={{ backgroundColor: "#002b36", color: "#c0cfd0", borderColor: "#144856" }}
                className="sol-mono rounded-[6px] border p-3.5 text-xs"
              >
                <div className="flex items-center justify-between text-[10px] text-[#839496]">
                  <span>BASE03 · NOCTURNAL</span>
                  <span className="font-bold text-[#2aa198]">L* 15</span>
                </div>
                <div className="mt-1.5 text-sm font-bold">#002B36</div>
                <div className="mt-0.5 text-[10.5px] text-[#93a1a1]">highlight #073642</div>
              </div>
            </div>
          </div>

          {/* Right Live Executable Julia Notebook Cell */}
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <SolNotebookCell
              filename="cielab_symmetry.jl"
              cellTag={`In [${runCount}]`}
              lines={JULIA_CELL}
              footer={
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="sol-mono text-[11px] text-[var(--sol-green-text)]">
                    Out [{runCount}]: (channel = :{channel}, delta_L = 82.0, converged = true)
                  </span>
                  <SolButton size="sm" variant="accent" onClick={() => setRunCount((c) => c + 1)}>
                    <SolIcon icon={Play} size="xs" />
                    <span>{isZh ? "运行单元" : "Run Cell"}</span>
                  </SolButton>
                </div>
              }
            />
          </div>
        </section>

        {/* 3. Interactive 16-Tone CIELAB Colorimeter & Symmetry Inspector */}
        <section className="sol-card space-y-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="sol-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--sol-accent-text)] uppercase">
                ETHAN SCHOONOVER 16-TONE MATRIX
              </div>
              <h2 className="sol-serif mt-0.5 text-xl font-semibold text-[var(--sol-ink)]">
                {isZh
                  ? "八级对称单色基阶 × 八枚光学强调色检视器"
                  : "8 Monotone Bases × 8 Optical Accents"}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="sol-mono text-xs font-semibold text-[var(--sol-ink)]">
                {selectedTone.id} · {selectedTone.hex.toUpperCase()} · L* {selectedTone.lStar}
              </span>
              <SolButton size="sm" variant="surface" onClick={handleCopyHex}>
                <SolIcon icon={copiedHex ? Check : Copy} size="xs" />
                <span>{copiedHex ? (isZh ? "已复制" : "Copied") : selectedTone.hex}</span>
              </SolButton>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {SOLARIZED_16.map((tone) => {
              const active = tone.id === selectedTone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setActiveToneId(tone.id)}
                  className={[
                    "sol-transition flex cursor-pointer flex-col gap-1.5 rounded-[4px] border p-2 text-left",
                    active
                      ? "border-[var(--sol-accent)] bg-[var(--sol-accent-soft)] ring-1 ring-[var(--sol-accent)]"
                      : "border-[var(--sol-border)] bg-[var(--sol-bg-highlight)]/60 hover:border-[var(--sol-border-strong)]",
                  ].join(" ")}
                >
                  <span
                    style={{ backgroundColor: tone.hex }}
                    className="h-7 w-full rounded-[3px] border border-black/15"
                  />
                  <span className="sol-mono truncate text-[10.5px] font-bold text-[var(--sol-ink)]">
                    {tone.id}
                  </span>
                  <span className="sol-mono text-[9.5px] text-[var(--sol-ink-muted)]">
                    L*{tone.lStar}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Tone Symmetry Readout */}
          <div className="grid grid-cols-1 gap-3 rounded-[4px] border border-[var(--sol-border)] bg-[var(--sol-bg-recess)]/70 p-3.5 text-xs sm:grid-cols-3">
            <div>
              <div className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                {isZh ? "浅色暖羊皮角色" : "SOLARIZED LIGHT ROLE"}
              </div>
              <div className="mt-1 font-semibold text-[var(--sol-ink)]">
                {isZh ? selectedTone.lightRole.zh : selectedTone.lightRole.en}
              </div>
            </div>
            <div>
              <div className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                {isZh ? "深海青石角色" : "SOLARIZED DARK ROLE"}
              </div>
              <div className="mt-1 font-semibold text-[var(--sol-ink)]">
                {isZh ? selectedTone.darkRole.zh : selectedTone.darkRole.en}
              </div>
            </div>
            <div>
              <div className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                {isZh ? "CIELAB 相对明度" : "CIELAB L* VALUE"}
              </div>
              <div className="sol-mono mt-1 font-bold text-[var(--sol-accent-text)]">
                L* = {selectedTone.lStar} ({selectedTone.family.toUpperCase()})
              </div>
            </div>
          </div>
        </section>

        {/* 4. Four Scientific Workstation Modules */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_MODULES.map((mod) => (
            <article
              key={mod.id}
              className="sol-card flex min-w-0 flex-col justify-between gap-3 p-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <SolBadge tone={mod.tone}>
                    <SolIcon icon={mod.icon} size="xs" />
                    <span>{mod.metric}</span>
                  </SolBadge>
                </div>
                <h3 className="sol-serif text-base font-semibold text-[var(--sol-ink)]">
                  {isZh ? mod.title.zh : mod.title.en}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--sol-ink-sub)]">
                  {isZh ? mod.desc.zh : mod.desc.en}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
