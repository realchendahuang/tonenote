import { Braces, Check, Command, Copy, GitBranch, Layers, Package, Sparkles } from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkHuePicker,
  OdkIcon,
  OdkOrbitMark,
  OdkWorkbenchPane,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
} from "../primitives";

interface EditorPillar {
  id: string;
  metric: string;
  tone: "sky" | "coral" | "sage" | "lavender";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
}

const EDITOR_PILLARS: EditorPillar[] = [
  {
    id: "slate",
    metric: "#282C34 SLATE",
    tone: "sky",
    icon: Layers,
    title: { zh: "双阶冷静板岩层次", en: "Two-Tier Cool Slate Depth" },
    desc: {
      zh: "用 #21252B 侧栏与标签槽温柔托起 #282C34 代码画布，告别沉重纯黑与刺眼对比。",
      en: "Recessed #21252B Tree-View and tabs frame the #282C34 buffer with zero harsh glare.",
    },
  },
  {
    id: "pastel",
    metric: "6-HUE BALANCE",
    tone: "lavender",
    icon: Braces,
    title: { zh: "等亮度六通道粉彩语法", en: "Balanced 6-Hue Pastel Syntax" },
    desc: {
      zh: "晴空蓝、珊瑚红、鼠尾草、薰衣草、麦穗金与矿青均衡分布，长时间阅读仍保持清晰。",
      en: "Sky, coral, sage, lavender, gold, and cyan carry even perceptual brightness across scopes.",
    },
  },
  {
    id: "git",
    metric: "GIT GUTTER",
    tone: "sage",
    icon: GitBranch,
    title: { zh: "原生 Git 行号变更槽", en: "Native Git Gutter & Tree Badges" },
    desc: {
      zh: "Tree-View 文件名与行号槽 3px 竖条实时同步新增、修改与删除状态，变更一目了然。",
      en: "3px vertical gutter indicators and Tree-View file colors mirror added, modified, and deleted diff hunks.",
    },
  },
  {
    id: "hackable",
    metric: "ONE LIGHT AA",
    tone: "coral",
    icon: Package,
    title: { zh: "双极 One Light 与 APM 生态", en: "Atom One Light & APM Ecosystem" },
    desc: {
      zh: "一键切入 #FAFAFA Atom One Light 日间模式，全量六色文本均经 AA >= 4.58:1 校准。",
      en: "Flips cleanly into #FAFAFA Atom One Light with every syntax hue calibrated >= 4.58:1 AA.",
    },
  },
];

export default function OneDarkAtomLanding({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [italics, setItalics] = React.useState(true);
  const [selectedPackages, setSelectedPackages] = React.useState<string[]>([
    "one-dark-ui",
    "one-dark-syntax",
  ]);
  const [copied, setCopied] = React.useState(false);

  const installCmd = `apm install ${selectedPackages.join(" ") || "one-dark-ui"} --accent=${hue}`;

  const HERO_LINES: OdkCodeLine[] = [
    {
      tokens: [
        { text: "// proton.config.ts · Atom One Dark Pro Heritage", tone: "muted", italic: true },
      ],
    },
    {
      git: "added",
      tokens: [
        { text: "import ", tone: "lavender", italic: true },
        { text: "{ createWorkbench } ", tone: "plain" },
        { text: "from ", tone: "lavender", italic: true },
        { text: '"@proton/one-dark"', tone: "sage" },
        { text: ";", tone: "plain" },
      ],
    },
    {
      active: true,
      cursor: true,
      git: "modified",
      tokens: [
        { text: "export const ", tone: "lavender", italic: true },
        { text: "theme ", tone: "coral" },
        { text: "= ", tone: "cyan" },
        { text: "createWorkbench", tone: "sky" },
        { text: "({ accent: ", tone: "plain" },
        { text: `"${hue}"`, tone: "sage" },
        { text: " });", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "// packages: ", tone: "muted", italic: true },
        { text: selectedPackages.join(", ") || "one-dark-ui", tone: "gold" },
      ],
    },
    {
      git: "deleted",
      tokens: [
        { text: "const ", tone: "lavender", italic: true },
        { text: "italics ", tone: "coral" },
        { text: "= ", tone: "cyan" },
        { text: String(italics), tone: "gold" },
        { text: "; // ⌘⇧P toggle", tone: "muted", italic: true },
      ],
    },
  ];

  const togglePackage = (pkg: string) => {
    setSelectedPackages((prev) =>
      prev.includes(pkg) ? prev.filter((item) => item !== pkg) : [...prev, pkg]
    );
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCmd);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Navigation Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--odk-border)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <OdkOrbitMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                {isZh ? "ProtonLab · 质子工坊 One Dark" : "ProtonLab · One Dark Atom"}
              </div>
              <div className="odk-mono text-[11px] text-[var(--odk-ink-muted)]">
                base16-onedark.yaml · MIT · One Dark &amp; One Light
              </div>
            </div>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </header>

        {/* Hero Split: Copy + Atom IDE Pane */}
        <section className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <OdkBadge tone="accent">ONE DARK PRO · 2015–PRESENT</OdkBadge>
              <OdkBadge tone="sage">MIT OPEN SOURCE</OdkBadge>
            </div>
            <h1 className="odk-display text-3xl leading-tight font-extrabold text-[var(--odk-ink)] sm:text-4xl">
              {isZh
                ? "冷静板岩之上，恰如其分的粉彩语法秩序"
                : "Cool Slate Depth, Balanced Pastel Syntax"}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--odk-ink-sub)]">
              {isZh
                ? "从 Atom 到 VS Code One Dark Pro，#282C34 冷静板岩、#21252B 树状侧栏与六色柔和语法共同定义了这一代最受开发者喜爱的编辑器视觉基线。"
                : "Born in Atom and beloved across VS Code as One Dark Pro, #282C34 slate, recessed #21252B Tree-Views, and six perceptually balanced hues define modern developer ergonomics."}
            </p>

            {/* Selectable APM Package Chips */}
            <div className="space-y-2">
              <div className="odk-mono text-[11px] font-semibold text-[var(--odk-ink-muted)]">
                {isZh ? "选择预装 APM 主题包：" : "Toggle bundled APM packages:"}
              </div>
              <div className="flex flex-wrap gap-2">
                {["one-dark-ui", "one-dark-syntax", "one-light-ui", "git-diff-gutter"].map(
                  (pkg) => {
                    const active = selectedPackages.includes(pkg);
                    return (
                      <button
                        key={pkg}
                        type="button"
                        aria-pressed={active}
                        onClick={() => togglePackage(pkg)}
                        style={{
                          borderRadius: "var(--odk-radius-ctrl)",
                          borderColor: active ? "var(--odk-accent)" : "var(--odk-border)",
                          backgroundColor: active ? "var(--odk-accent-soft)" : "var(--odk-bg-card)",
                          color: active ? "var(--odk-accent-text)" : "var(--odk-ink-sub)",
                        }}
                        className="odk-mono odk-transition cursor-pointer border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)]"
                      >
                        {active ? "✓ " : "+ "}
                        {pkg}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <OdkButton variant="accent" onClick={handleCopy}>
                <OdkIcon icon={copied ? Check : Copy} size="xs" />
                {copied
                  ? isZh
                    ? "已复制安装命令"
                    : "Install Command Copied"
                  : isZh
                    ? "复制 APM 命令"
                    : "Copy APM Command"}
              </OdkButton>
              <OdkButton variant="tray" onClick={() => setItalics((prev) => !prev)}>
                <OdkIcon icon={Sparkles} size="xs" />
                {italics
                  ? isZh
                    ? "关闭斜体关键词"
                    : "Disable Pro Italics"
                  : isZh
                    ? "开启斜体关键词"
                    : "Enable Pro Italics"}
              </OdkButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-7">
            <OdkWorkbenchPane
              filename="proton.config.ts"
              secondaryTab="base16-onedark.yaml"
              lines={HERO_LINES}
              enableItalics={italics}
            />

            {/* Copyable CLI Install Strip */}
            <div className="odk-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
              <div className="min-w-0 flex-1 overflow-x-auto">
                <code className="odk-mono text-xs whitespace-nowrap text-[var(--odk-ink)]">
                  <span className="font-bold text-[var(--odk-accent-text)]">$ </span>
                  {installCmd}
                </code>
              </div>
              <OdkBadge tone="muted">
                <OdkIcon icon={Command} size="xs" />
                ⌘⇧P
              </OdkBadge>
            </div>
          </div>
        </section>

        {/* 4 Engineering Pillars */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDITOR_PILLARS.map((card) => (
            <article key={card.id} className="odk-card flex min-w-0 flex-col justify-between p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <OdkBadge tone={card.tone}>{card.metric}</OdkBadge>
                  <OdkIcon icon={card.icon} size="md" className="text-[var(--odk-ink-sub)]" />
                </div>
                <h2 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                  {isZh ? card.title.zh : card.title.en}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--odk-ink-sub)]">
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
