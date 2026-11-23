import { Check, Code2, Copy, Layers, Moon, Palette, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  DrcAccentPicker,
  DrcBadge,
  DrcButton,
  DrcCrescentMark,
  DrcIcon,
  DrcSyntaxWindow,
  drcAccentClass,
  type DrcAccentId,
  type DrcCodeLine,
  type DrcLocale,
} from "../primitives";

interface NocturnePort {
  id: string;
  pkg: string;
  version: string;
  tone: "purple" | "pink" | "cyan" | "green";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  count: string;
}

const FLAGSHIP_PORTS: NocturnePort[] = [
  {
    id: "vscode",
    pkg: "nocturne-vscode",
    version: "v4.2",
    tone: "purple",
    icon: Code2,
    title: { zh: "VS Code 旗舰语法", en: "VS Code Semantic Pack" },
    desc: {
      zh: "完整映射 TypeScript、Rust 与 JSX 语法树，含 Alucard 日间自动切换。",
      en: "Complete semantic captures for TypeScript, Rust, and JSX with Alucard daylight sync.",
    },
    count: "7.8M DL",
  },
  {
    id: "zsh",
    pkg: "nocturne-zsh",
    version: "v2.5",
    tone: "pink",
    icon: Terminal,
    title: { zh: "Zsh 合成器提示符", en: "Zsh Synth Prompt" },
    desc: {
      zh: "电光粉 Git 分支指示与幽灵青路径缩写，终端错误码瞬时亮红告警。",
      en: "Synth-pink branch tags, spectral-cyan path segments, and crisp exit-code alerts.",
    },
    count: "1.9M DL",
  },
  {
    id: "raycast",
    pkg: "nocturne-launcher",
    version: "v1.6",
    tone: "cyan",
    icon: Zap,
    title: { zh: "桌面启动器面板", en: "Command Launcher Skin" },
    desc: {
      zh: "8px 利落圆角浮层配合 #44475A 选区高亮与吸血鬼紫快捷键徽标。",
      en: "Crisp 8px command palette panels with #44475A selection rows and purple shortcut keys.",
    },
    count: "420K DL",
  },
  {
    id: "obsidian",
    pkg: "nocturne-notes",
    version: "v3.1",
    tone: "green",
    icon: Layers,
    title: { zh: "双链笔记暗夜皮肤", en: "Knowledge Graph Theme" },
    desc: {
      zh: "兼顾深夜荧光绿标题层级与日间 Alucard 暖纸长文精读体验。",
      en: "Balances neon-green headings at night with high-contrast Alucard ivory in daylight.",
    },
    count: "980K DL",
  },
];

export default function DraculaVampireLanding({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [selectedPorts, setSelectedPorts] = React.useState<string[]>(["vscode", "zsh"]);
  const [copied, setCopied] = React.useState(false);

  const installCmd = `npx nocturne-ide apply --theme dracula --accent ${accent} --ports ${selectedPorts.join(",") || "vscode"}`;

  const HERO_CODE: DrcCodeLine[] = [
    {
      tokens: [{ text: "// nocturne.config.ts · 400+ Ports Unified", tone: "muted", italic: true }],
    },
    {
      tokens: [
        { text: "export default ", tone: "pink" },
        { text: "defineTheme", tone: "green" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  dark", tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: '"#282a36"', tone: "yellow" },
        { text: ", ", tone: "plain" },
        { text: "alucard", tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: '"#fffbeb"', tone: "yellow" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      highlight: true,
      tokens: [
        { text: "  accent", tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: `"${accent}"`, tone: "accent" },
        { text: ",  // active rim highlight", tone: "muted", italic: true },
      ],
    },
    {
      tokens: [
        { text: "  ports", tone: "cyan" },
        { text: ": [", tone: "plain" },
        { text: selectedPorts.map((p) => `"${p}"`).join(", ") || '"vscode"', tone: "orange" },
        { text: "],", tone: "plain" },
      ],
    },
    { tokens: [{ text: "});", tone: "plain" }] },
  ];

  const togglePort = (id: string) => {
    setSelectedPorts((prev) =>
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
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-12">
          <div className="drc-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <DrcCrescentMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="drc-display truncate text-sm font-bold text-[var(--drc-ink)]">
                  {isZh ? "夜帷代码殿堂 · Nocturne IDE" : "Nocturne IDE"}
                </div>
                <div className="drc-mono truncate text-[10px] text-[var(--drc-ink-muted)]">
                  {isZh
                    ? "哥特合成暗夜与 Alucard 高对比主题生态"
                    : "GOTHIC SYNTH DARK & ALUCARD LIGHT ECOSYSTEM"}
                </div>
              </div>
            </div>
            <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <DrcBadge tone="accent">
                  <DrcIcon icon={Moon} size="xs" />
                  <span>
                    {isZh ? "DRACULA 暗夜 · ALUCARD 日间" : "DRACULA DARK · ALUCARD LIGHT"}
                  </span>
                </DrcBadge>
                <DrcBadge tone="pink">
                  <DrcIcon icon={Palette} size="xs" />
                  <span>400+ PORTS</span>
                </DrcBadge>
              </div>

              <h1 className="drc-display text-[clamp(2rem,4.8vw,3.55rem)] leading-[1.07] font-bold text-[var(--drc-ink)]">
                {isZh
                  ? "一套暗夜合成语法，点亮你全部的开发工具"
                  : "One Iconic Gothic-Synth Palette Across Every Tool You Use"}
              </h1>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--drc-ink-sub)] sm:text-base">
                {isZh
                  ? "传承 GitHub 移植最广泛的 Dracula 暮灰画布（#282A36）与选区层（#44475A），融合吸血鬼紫、电光粉、幽青与荧光绿四色高对比语法，并在日间自动切换 Alucard 高可读暖纸模式。"
                  : "Anchored on #282A36 twilight surfaces and #44475A current-line highlights, Nocturne IDE brings vampire purple, synth pink, cyan, and neon green together with crisp Alucard ivory daylight mode."}
              </p>

              <div className="drc-surface mt-6 flex flex-wrap items-center justify-between gap-3 p-3">
                <code className="drc-mono min-w-0 flex-1 truncate text-xs text-[var(--drc-accent-text)]">
                  $ {installCmd}
                </code>
                <DrcButton size="sm" variant="accent" onClick={handleCopy}>
                  <DrcIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
                  </span>
                </DrcButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <DrcSyntaxWindow
                filename="nocturne.config.ts"
                badge={`SYNTH · ${accent.toUpperCase()}`}
                lines={HERO_CODE}
                footer={
                  <div className="drc-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--drc-ink-muted)]">
                    <span className="text-[var(--drc-green-text)]">
                      ✓ {selectedPorts.length} {isZh ? "个移植端口已选定" : "ports bundled"}
                    </span>
                    <span className="text-[var(--drc-accent-text)]">
                      {isZh ? "点击下方卡片切换移植包" : "Toggle port cards below"}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        </header>

        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="drc-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                {isZh ? "FLAGSHIP PORTS · 旗舰移植矩阵" : "FLAGSHIP PORTS · ECOSYSTEM"}
              </span>
              <h2 className="drc-display mt-1 text-2xl font-bold text-[var(--drc-ink)] sm:text-3xl">
                {isZh ? "选择打包至 nocturne.config.ts 的应用" : "Bundle Ports Into Your Workspace"}
              </h2>
            </div>
            <DrcBadge tone="cyan">
              <span>AA+ CONTRAST SPEC</span>
            </DrcBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLAGSHIP_PORTS.map((port) => {
              const active = selectedPorts.includes(port.id);
              return (
                <article
                  key={port.id}
                  style={{
                    borderColor: active ? "var(--drc-accent)" : "var(--drc-border)",
                    boxShadow: active ? "var(--drc-glow-accent)" : "none",
                  }}
                  className="drc-card drc-transition flex min-w-0 flex-col p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <DrcBadge tone={port.tone}>
                      <DrcIcon icon={port.icon} size="xs" />
                      <span>{port.version}</span>
                    </DrcBadge>
                    <span className="drc-mono text-[10px] text-[var(--drc-ink-muted)]">
                      {port.count}
                    </span>
                  </div>

                  <h3 className="drc-display text-base font-bold text-[var(--drc-ink)]">
                    {isZh ? port.title.zh : port.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--drc-ink-sub)]">
                    {isZh ? port.desc.zh : port.desc.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--drc-border-faint)] pt-3">
                    <span className="drc-mono truncate text-[10px] text-[var(--drc-ink-muted)]">
                      {port.pkg}
                    </span>
                    <DrcButton
                      size="sm"
                      variant={active ? "accent" : "surface"}
                      onClick={() => togglePort(port.id)}
                    >
                      <DrcIcon icon={active ? Check : Moon} size="xs" />
                      <span>{active ? (isZh ? "已加入" : "Added") : isZh ? "加入" : "Add"}</span>
                    </DrcButton>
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
