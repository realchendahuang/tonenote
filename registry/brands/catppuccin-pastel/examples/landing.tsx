import {
  Check,
  Code2,
  Coffee,
  Copy,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpIcon,
  CtpLatteMark,
  ctpAccentClass,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

interface PortHighlight {
  id: string;
  file: string;
  version: string;
  tone: "mauve" | "peach" | "sapphire" | "green";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  target: string;
}

const PORT_HIGHLIGHTS: PortHighlight[] = [
  {
    id: "neovim",
    file: "lattebox.lua",
    version: "v2.8",
    tone: "mauve",
    icon: Code2,
    title: { zh: "Neovim 语义高亮", en: "Neovim Treesitter" },
    desc: {
      zh: "针对 LSP 诊断、Telescope 浮窗与 Treesitter 节点细调 Mocha/Latte 柔绒对比度。",
      en: "Fine-tuned Treesitter captures, floating diagnostics, and warm Telescope borders.",
    },
    target: "LSP · TREESITTER",
  },
  {
    id: "ghostty",
    file: "ghostty.conf",
    version: "v1.4",
    tone: "peach",
    icon: Terminal,
    title: { zh: "Ghostty 终端渲染", en: "Ghostty Terminal" },
    desc: {
      zh: "原生 16 色 ANSI 柔光映射，长时间阅读构建日志与 Diff 也不刺眼。",
      en: "Balanced 16-color ANSI pastel palette built for glare-free late-night logs.",
    },
    target: "GPU TERMINAL",
  },
  {
    id: "tmux",
    file: "tmux.conf",
    version: "v3.1",
    tone: "sapphire",
    icon: Layers,
    title: { zh: "Tmux 圆角状态栏", en: "Tmux Pill Statusbar" },
    desc: {
      zh: "Mantle 槽底托起四色粉彩胶囊标签，清晰区分多会话、Git 分支与宿主机名。",
      en: "Mantle bar with pastel status pills separating sessions, hostnames, and branches.",
    },
    target: "MULTIPLEXER",
  },
  {
    id: "btop",
    file: "btop.theme",
    version: "v1.9",
    tone: "green",
    icon: Cpu,
    title: { zh: "Btop 资源监视器", en: "Btop System Monitor" },
    desc: {
      zh: "以薄荷绿、蓝宝石与蜜桃橙渐变绘制 CPU、内存与网络折线曲线。",
      en: "Smooth green-to-sapphire-to-peach load gradients for CPU, RAM, and disk graphs.",
    },
    target: "TELEMETRY TUI",
  },
];

export default function CatppuccinPastelLanding({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const [selectedPorts, setSelectedPorts] = React.useState<string[]>(["neovim", "ghostty"]);

  const installCommand = `npx lattebox-dev@latest apply --flavour mocha --accent ${accent}`;

  const HERO_CODE: CtpCodeLine[] = [
    {
      tokens: [{ text: "# lattebox.toml · unified pastel dotfiles", tone: "muted" }],
    },
    {
      tokens: [{ text: "[theme]", tone: "mauve" }],
    },
    {
      tokens: [
        { text: "dark_flavour", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: '"mocha"', tone: "green" },
        { text: "  # #1e1e2e base", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "light_flavour", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: '"latte"', tone: "green" },
        { text: "  # #eff1f5 base", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "accent", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: `"${accent}"`, tone: "accent" },
      ],
    },
    { tokens: [{ text: "", tone: "plain" }] },
    {
      tokens: [{ text: "[ports]", tone: "mauve" }],
    },
    {
      tokens: [
        { text: "enabled", tone: "sapphire" },
        { text: " = [", tone: "plain" },
        {
          text: selectedPorts.map((p) => `"${p}"`).join(", ") || '"neovim"',
          tone: "peach",
        },
        { text: "]", tone: "plain" },
      ],
    },
  ];

  const handleCopy = () => {
    setCopiedCmd(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCommand);
    }
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  const togglePort = (id: string) => {
    setSelectedPorts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className={`ctp-root ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Cozy LatteBox Dev Header + Live Flavor Accent Switcher
         * ================================================================ */}
        <header className="mb-12">
          <div className="ctp-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <CtpLatteMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="ctp-display truncate text-sm font-bold text-[var(--ctp-ink)]">
                  {isZh ? "暖彩工作台 · LatteBox Dev" : "LatteBox Dev"}
                </div>
                <div className="ctp-mono truncate text-[10px] text-[var(--ctp-ink-muted)]">
                  {isZh
                    ? "舒缓粉彩点文件与编辑器主题套件"
                    : "SOOTHING PASTEL DOTFILE & EDITOR SUITE"}
                </div>
              </div>
            </div>

            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <CtpBadge tone="accent">
                  <CtpIcon icon={Coffee} size="xs" />
                  <span>{isZh ? "MOCHA 暗调 · LATTE 浅调" : "MOCHA DARK · LATTE LIGHT"}</span>
                </CtpBadge>
                <CtpBadge tone="green">
                  <CtpIcon icon={GitBranch} size="xs" />
                  <span>240+ PORTS</span>
                </CtpBadge>
              </div>

              <h1 className="ctp-display text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.07] font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? "把整套开发环境泡进一杯温柔粉彩拿铁"
                  : "Wrap Your Entire Dev Stack in Soothing Pastel"}
              </h1>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--ctp-ink-sub)] sm:text-base">
                {isZh
                  ? "告别刺眼纯黑与杂乱配色。暖彩工作台以 Mocha 深紫灰与 Latte 浅灰白为基底，一键同步 Neovim、Ghostty、Tmux 与 Starship，点击上方四色粉彩丸即可实时预览全界面换肤。"
                  : "Leave harsh pure-black glare behind. LatteBox Dev harmonizes Neovim, Ghostty, Tmux, and Starship across Mocha and Latte — switch Mauve, Peach, Sapphire, or Green live above."}
              </p>

              {/* Copyable CLI Quick Install Bar */}
              <div
                style={{
                  borderColor: "var(--ctp-rule-strong)",
                  backgroundColor: "var(--ctp-bg-mantle)",
                  borderRadius: "var(--ctp-radius-card)",
                }}
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border p-3"
              >
                <code className="ctp-mono min-w-0 flex-1 truncate text-xs text-[var(--ctp-accent-text)]">
                  $ {installCommand}
                </code>
                <CtpButton size="sm" variant="accent" onClick={handleCopy}>
                  <CtpIcon icon={copiedCmd ? Check : Copy} size="xs" />
                  <span>
                    {copiedCmd ? (isZh ? "已复制命令" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
                  </span>
                </CtpButton>
              </div>
            </div>

            {/* Live Hero Syntax Config Window */}
            <div className="min-w-0 lg:col-span-6">
              <CtpCodeWindow
                filename="~/.config/lattebox/lattebox.toml"
                badge={`LIVE · ${accent.toUpperCase()}`}
                lines={HERO_CODE}
                footer={
                  <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--ctp-ink-muted)]">
                    <span className="text-[var(--ctp-green-text)]">
                      ✓ {selectedPorts.length} {isZh ? "个端口已启用" : "ports active"}
                    </span>
                    <span className="text-[var(--ctp-accent-text)]">
                      {isZh ? "点击下方卡片增减同步端口" : "Click cards below to toggle ports"}
                    </span>
                  </div>
                }
              />
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Four Curated Pastel Dev Ports (Interactive Toggle Cards)
         * ================================================================ */}
        <section className="mb-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "CURATED PORTS · 核心开发工具适配" : "CURATED PORTS · FIRST-CLASS THEMES"}
              </span>
              <h2 className="ctp-display mt-1 text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
                {isZh
                  ? "点选需要写入 lattebox.toml 的工具配置"
                  : "Pick Tools to Bundle Into lattebox.toml"}
              </h2>
            </div>
            <CtpBadge tone="muted">
              <CtpIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "10PX 柔润圆角卡片" : "SOFT 10PX DEV CARDS"}</span>
            </CtpBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PORT_HIGHLIGHTS.map((port) => {
              const active = selectedPorts.includes(port.id);
              return (
                <article
                  key={port.id}
                  style={{
                    borderColor: active ? "var(--ctp-accent)" : "var(--ctp-rule)",
                  }}
                  className="ctp-card ctp-transition flex min-w-0 flex-col p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <CtpBadge tone={port.tone}>
                      <CtpIcon icon={port.icon} size="xs" />
                      <span>{port.version}</span>
                    </CtpBadge>
                    <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                      {port.file}
                    </span>
                  </div>

                  <h3 className="ctp-display text-base font-bold text-[var(--ctp-ink)]">
                    {isZh ? port.title.zh : port.title.en}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                    {isZh ? port.desc.zh : port.desc.en}
                  </p>

                  <div
                    style={{ borderColor: "var(--ctp-rule-faint)" }}
                    className="mt-4 flex items-center justify-between gap-2 border-t pt-3"
                  >
                    <span className="ctp-mono text-[10px] text-[var(--ctp-ink-muted)]">
                      {port.target}
                    </span>
                    <CtpButton
                      size="sm"
                      variant={active ? "accent" : "surface"}
                      onClick={() => togglePort(port.id)}
                    >
                      <CtpIcon icon={active ? Check : Terminal} size="xs" />
                      <span>
                        {active ? (isZh ? "已纳入" : "Added") : isZh ? "加入配置" : "Include"}
                      </span>
                    </CtpButton>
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
