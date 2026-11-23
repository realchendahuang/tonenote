import {
  BookOpen,
  Check,
  Compass,
  Copy,
  Cpu,
  FlaskConical,
  Layers,
  Microscope,
  Terminal,
} from "lucide-react";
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

interface LabModule {
  id: string;
  pkg: string;
  version: string;
  tone: "cyan" | "blue" | "violet" | "orange";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  metric: string;
}

const LAB_MODULES: LabModule[] = [
  {
    id: "spectra",
    pkg: "heliolab-spectra",
    version: "v3.4",
    tone: "cyan",
    icon: Microscope,
    title: { zh: "CIELAB 光谱校准引擎", en: "CIELAB Spectral Engine" },
    desc: {
      zh: "自动校验 16 色阶感知亮度对称度，输出日夜双模式 WCAG AA 对比度报告。",
      en: "Verifies 16-tone L* symmetry across daylight parchment and nocturnal teal-slate surfaces.",
    },
    metric: "ΔE < 0.12",
  },
  {
    id: "notebook",
    pkg: "heliolab-cells",
    version: "v2.9",
    tone: "blue",
    icon: FlaskConical,
    title: { zh: "可复现计算笔记本", en: "Reproducible Notebooks" },
    desc: {
      zh: "面向 Julia 与 Python 数值模拟的无眩光分栏单元格与等宽张量矩阵输出。",
      en: "Glare-free split cells for Julia and Python simulations with tabular tensor outputs.",
    },
    metric: "JULIA · PY",
  },
  {
    id: "folio",
    pkg: "heliolab-folio",
    version: "v1.8",
    tone: "violet",
    icon: BookOpen,
    title: { zh: "长文专著与边注排版", en: "Long-Form Monograph Folio" },
    desc: {
      zh: "65ch 黄金行宽配合 Newsreader 光学衬线与可折叠参考文献边注，适合长时间精读。",
      en: "65ch reading measure pairing Newsreader optical serif with interactive citation marginalia.",
    },
    metric: "65CH MEASURE",
  },
  {
    id: "cluster",
    pkg: "heliolab-grid",
    version: "v4.1",
    tone: "orange",
    icon: Cpu,
    title: { zh: "分布式算力遥测表", en: "Cluster Telemetry Ledger" },
    desc: {
      zh: "精确捕捉收敛误差、收敛迭代步数与节点热耗，无花哨光晕干扰数值判读。",
      en: "Tracks convergence residuals, iteration counts, and thermal drift without neon clutter.",
    },
    metric: "0.04MS JITTER",
  },
];

export default function SolarizedPrecisionLanding({ locale = "zh" }: { locale?: SolLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [selectedModules, setSelectedModules] = React.useState<string[]>(["spectra", "notebook"]);
  const [copied, setCopied] = React.useState(false);

  const installCmd = `heliolab init --palette solarized --channel ${channel} --modules ${selectedModules.join(",") || "spectra"}`;

  const HERO_NOTEBOOK: SolCodeLine[] = [
    { tokens: [{ text: "# heliolab.toml · CIELAB Dual-Polarity Profile", tone: "muted" }] },
    { tokens: [{ text: "[optical_polarity]", tone: "green" }] },
    {
      tokens: [
        { text: "day_canvas", tone: "blue" },
        { text: "   = ", tone: "muted" },
        { text: '"#fdf6e3"', tone: "cyan" },
        { text: "  # Base3 · L* 97", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "night_canvas", tone: "blue" },
        { text: " = ", tone: "muted" },
        { text: '"#002b36"', tone: "cyan" },
        { text: "  # Base03 · L* 15", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "channel", tone: "blue" },
        { text: "      = ", tone: "muted" },
        { text: `"${channel}"`, tone: "accent" },
        { text: "  # AA >= 4.5:1", tone: "muted" },
      ],
    },
    { tokens: [{ text: "", tone: "plain" }] },
    { tokens: [{ text: "[workstation]", tone: "green" }] },
    {
      tokens: [
        { text: "modules", tone: "violet" },
        { text: " = [", tone: "plain" },
        {
          text: selectedModules.map((m) => `"${m}"`).join(", ") || '"spectra"',
          tone: "orange",
        },
        { text: "]", tone: "plain" },
      ],
    },
  ];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCmd);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Scientific Instrument Header */}
        <header className="mb-12">
          <div className="sol-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <SolPrismMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="sol-serif truncate text-base font-semibold text-[var(--sol-ink)]">
                  {isZh ? "曦尺科研工作台 · HelioLab" : "HelioLab Scientific"}
                </div>
                <div className="sol-mono truncate text-[10px] text-[var(--sol-ink-muted)]">
                  {isZh
                    ? "CIELAB 双极对称科研计算与长文阅读系统"
                    : "CIELAB DUAL-POLARITY COMPUTATION & READING SUITE"}
                </div>
              </div>
            </div>
            <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <SolBadge tone="accent">
                  <SolIcon icon={Compass} size="xs" />
                  <span>{isZh ? "BASE3 日读 ↔ BASE03 夜读" : "BASE3 LIGHT ↔ BASE03 DARK"}</span>
                </SolBadge>
                <SolBadge tone="green">
                  <SolIcon icon={Layers} size="xs" />
                  <span>16-TONE CIELAB</span>
                </SolBadge>
              </div>

              <h1 className="sol-serif text-[clamp(2.1rem,4.7vw,3.45rem)] leading-[1.09] font-semibold text-[var(--sol-ink)]">
                {isZh
                  ? "以光学对称尺度重构长时间科研与阅读"
                  : "Precision Polarity Engineered for Eight-Hour Deep Work"}
              </h1>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--sol-ink-sub)] sm:text-base">
                {isZh
                  ? "告别惨白眩光与刺眼纯黑。曦尺工作台基于 Solarized 经典 CIELAB 明度对称架构，将日间暖羊皮纸与夜间深海青石精准映射到同一套 AA 校准语义令牌中，支持切换青、蓝、靛紫、赤橙四路光学强调色。"
                  : "Replace blinding pure white and harsh black glare with perceptually symmetric Solarized Light and Dark surfaces. Toggle Cyan, Blue, Violet, or Orange optical channels above while keeping every equation and footnote above 4.5:1 WCAG AA."}
              </p>

              {/* Copyable Lab CLI Bar */}
              <div
                style={{
                  borderColor: "var(--sol-border-strong)",
                  backgroundColor: "var(--sol-bg-highlight)",
                  borderRadius: "var(--sol-radius-card)",
                }}
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border p-3"
              >
                <code className="sol-mono min-w-0 flex-1 truncate text-xs text-[var(--sol-accent-text)]">
                  $ {installCmd}
                </code>
                <SolButton size="sm" variant="accent" onClick={handleCopy}>
                  <SolIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
                  </span>
                </SolButton>
              </div>
            </div>

            {/* Interactive Notebook Config Preview */}
            <div className="min-w-0 lg:col-span-6">
              <SolNotebookCell
                cellTag="PROFILE"
                filename="~/.heliolab/heliolab.toml"
                statusLabel={`CHANNEL · ${channel.toUpperCase()}`}
                lines={HERO_NOTEBOOK}
                footer={
                  <div className="sol-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--sol-ink-muted)]">
                    <span className="text-[var(--sol-green-text)]">
                      ✓ {selectedModules.length} {isZh ? "个科研模块已装配" : "lab modules active"}
                    </span>
                    <span className="text-[var(--sol-accent-text)]">
                      {isZh ? "点击下方模块卡实时更新配置" : "Toggle module cards below to update"}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        </header>

        {/* Calibration Strip */}
        <section className="sol-panel mb-12 grid grid-cols-2 gap-4 p-4 sm:grid-cols-4">
          {[
            {
              k: "L* LIGHT / DARK",
              v: "97 ↔ 15",
              note: isZh ? "明度镜像对称" : "Mirrored Lightness",
            },
            { k: "MIN CONTRAST", v: "≥ 4.71:1", note: isZh ? "双模式全量 AA" : "Dual-Mode AA+" },
            { k: "ACCENT HUES", v: "8 SPECTRAL", note: isZh ? "色轮等距分布" : "Hue-Wheel Spaced" },
            {
              k: "CORNER RADIUS",
              v: "6PX / 4PX",
              note: isZh ? "光学仪器几何" : "Instrument Geometry",
            },
          ].map((item) => (
            <div key={item.k} className="min-w-0">
              <div className="sol-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--sol-ink-muted)]">
                {item.k}
              </div>
              <div className="sol-mono mt-1 text-lg font-bold text-[var(--sol-accent-text)]">
                {item.v}
              </div>
              <div className="text-xs text-[var(--sol-ink-sub)]">{item.note}</div>
            </div>
          ))}
        </section>

        {/* Modular Scientific Tooling Grid */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="sol-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                {isZh
                  ? "LABORATORY MODULES · 核心科研组件"
                  : "LABORATORY MODULES · WORKBENCH STACK"}
              </span>
              <h2 className="sol-serif mt-1 text-2xl font-semibold text-[var(--sol-ink)] sm:text-3xl">
                {isZh ? "勾选装配至 heliolab.toml 的分析套件" : "Assemble Your Scientific Suite"}
              </h2>
            </div>
            <SolBadge tone="muted">
              <SolIcon icon={Terminal} size="xs" />
              <span>ZERO-GLARE SPEC</span>
            </SolBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_MODULES.map((mod) => {
              const active = selectedModules.includes(mod.id);
              return (
                <article
                  key={mod.id}
                  style={{
                    borderColor: active ? "var(--sol-accent)" : "var(--sol-border)",
                  }}
                  className="sol-card sol-transition flex min-w-0 flex-col p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <SolBadge tone={mod.tone}>
                      <SolIcon icon={mod.icon} size="xs" />
                      <span>{mod.version}</span>
                    </SolBadge>
                    <span className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                      {mod.metric}
                    </span>
                  </div>

                  <h3 className="sol-serif text-lg font-semibold text-[var(--sol-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--sol-ink-sub)]">
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--sol-border-faint)] pt-3">
                    <span className="sol-mono truncate text-[10px] text-[var(--sol-ink-muted)]">
                      {mod.pkg}
                    </span>
                    <SolButton
                      size="sm"
                      variant={active ? "accent" : "surface"}
                      onClick={() => toggleModule(mod.id)}
                    >
                      <SolIcon icon={active ? Check : FlaskConical} size="xs" />
                      <span>
                        {active ? (isZh ? "已装配" : "Active") : isZh ? "加入配置" : "Enable"}
                      </span>
                    </SolButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
