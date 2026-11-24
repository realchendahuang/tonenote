import {
  Check,
  Code2,
  Copy,
  FileCode2,
  FolderOpen,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  DrcAccentPicker,
  DrcBadge,
  DrcButton,
  DrcCrescentMark,
  DrcIcon,
  drcAccentClass,
  type DrcAccentId,
  type DrcLocale,
} from "../primitives";

type AppSkinId = "vscode" | "iterm" | "obsidian" | "raycast";

const CANONICAL_SWATCHES = [
  { name: "Background", hex: "#282a36", role: { zh: "午夜画布", en: "Canvas" } },
  { name: "Current Line", hex: "#44475a", role: { zh: "行选区层", en: "Selection" } },
  { name: "Foreground", hex: "#f8f8f2", role: { zh: "月光正文", en: "Text" } },
  { name: "Comment", hex: "#6272a4", role: { zh: "暗紫注释", en: "Comment" } },
  { name: "Cyan", hex: "#8be9fd", role: { zh: "类型与内置", en: "Types" } },
  { name: "Green", hex: "#50fa7b", role: { zh: "函数与类名", en: "Functions" } },
  { name: "Orange", hex: "#ffb86c", role: { zh: "参数与常量", en: "Params" } },
  { name: "Pink", hex: "#ff79c6", role: { zh: "关键字", en: "Keywords" } },
  { name: "Purple", hex: "#bd93f9", role: { zh: "数值与布尔", en: "Numbers" } },
  { name: "Red", hex: "#ff5555", role: { zh: "异常与删除", en: "Errors" } },
  { name: "Yellow", hex: "#f1fa8c", role: { zh: "字符串", en: "Strings" } },
];

const APP_SKINS: Array<{
  id: AppSkinId;
  name: string;
  users: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tag: { zh: string; en: string };
}> = [
  {
    id: "vscode",
    name: "VS Code",
    users: "7.8M",
    icon: Code2,
    tag: { zh: "旗舰编辑器", en: "Editor" },
  },
  {
    id: "iterm",
    name: "iTerm2 + Zsh",
    users: "1.9M",
    icon: Terminal,
    tag: { zh: "合成器终端", en: "Terminal" },
  },
  {
    id: "obsidian",
    name: "Obsidian",
    users: "980K",
    icon: Layers,
    tag: { zh: "双链笔记", en: "Notes" },
  },
  {
    id: "raycast",
    name: "Raycast",
    users: "420K",
    icon: Zap,
    tag: { zh: "指令启动器", en: "Launcher" },
  },
];

export default function DraculaVampireLanding({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [activeApp, setActiveApp] = React.useState<AppSkinId>("vscode");
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);
  const [bundledApps, setBundledApps] = React.useState<AppSkinId[]>(["vscode", "iterm"]);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const bundleCmd = `npx nocturne-pack install ${bundledApps.join(" ") || "vscode"} --accent=${accent}`;

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
    }
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  const toggleBundle = (id: AppSkinId) => {
    setBundledApps((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCopyCmd = () => {
    setCopiedCmd(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(bundleCmd);
    }
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. Native Dracula Ecosystem Top Navigation Bar */}
      <nav className="border-b border-[var(--drc-border)] bg-[var(--drc-bg-deep)]/90">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <DrcCrescentMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="drc-display truncate text-sm font-bold text-[var(--drc-ink)]">
                {isZh ? "夜帷代码殿堂 · Nocturne" : "Nocturne Dracula Suite"}
              </div>
              <div className="drc-mono truncate text-[10px] text-[var(--drc-ink-muted)]">
                DRACULA DARK · ALUCARD DAYLIGHT · 400+ PORTS
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1220px] space-y-10 px-4 py-8 sm:px-8 sm:py-10">
        {/* 2. Centered Gothic-Synth Masthead + Live Multi-App Interactive Stage */}
        <section className="space-y-6">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <DrcBadge tone="accent">
                <DrcIcon icon={Moon} size="xs" />
                <span>{isZh ? "暗夜合成经典" : "GOTHIC SYNTH ICON"}</span>
              </DrcBadge>
              <DrcBadge tone="pink">
                <DrcIcon icon={Sparkles} size="xs" />
                <span>400+ APPS · ONE PALETTE</span>
              </DrcBadge>
            </div>

            <h1 className="drc-display text-[clamp(2.1rem,5vw,3.7rem)] leading-[1.06] font-bold text-[var(--drc-ink)]">
              {isZh
                ? "一套哥特暗夜色谱，点亮你桌面上的每一款工具"
                : "One Gothic-Synth Palette Across Every Editor, Shell, and App"}
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--drc-ink-sub)] sm:text-base">
              {isZh
                ? "深暮灰画布（#282A36）与行选区层（#44475A）托起吸血鬼紫、电光粉、幽青与荧光绿；白昼则无缝切换 Alucard 暖象牙纸面。点击下方应用标签，实时切换工作台预览。"
                : "Twilight #282A36 surfaces and #44475A active lines elevate purple, synth pink, spectral cyan, and neon green—paired with Alucard warm ivory for daylight. Switch live app previews below."}
            </p>

            {/* Interactive App Skin Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {APP_SKINS.map((app) => (
                <DrcButton
                  key={app.id}
                  size="sm"
                  variant={activeApp === app.id ? "accent" : "surface"}
                  aria-pressed={activeApp === app.id}
                  onClick={() => setActiveApp(app.id)}
                >
                  <DrcIcon icon={app.icon} size="xs" />
                  <span>{app.name}</span>
                  <span className="drc-mono text-[10px] opacity-75">{app.users}</span>
                </DrcButton>
              ))}
            </div>
          </div>

          {/* Full-Width Interactive App Mockup Window */}
          <div
            style={{
              boxShadow: "var(--drc-glow-accent)",
              borderRadius: "var(--drc-radius-card)",
            }}
            className="overflow-hidden border border-[var(--drc-border-strong)] bg-[var(--drc-bg-deep)]"
          >
            {/* Window Titlebar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--drc-border)] bg-[var(--drc-bg-card)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--drc-red)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--drc-yellow)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--drc-green)]" />
                <span className="drc-mono ml-2 text-xs font-medium text-[var(--drc-ink)]">
                  {activeApp === "vscode" && "nocturne-synth — src/oscillator.ts — VS Code"}
                  {activeApp === "iterm" && "mina@midnight ~/synth — zsh (iTerm2)"}
                  {activeApp === "obsidian" && "Nocturne Vault — Architecture Notes.md"}
                  {activeApp === "raycast" && "Nocturne Command Launcher · ⌘K"}
                </span>
              </div>
              <DrcBadge tone="accent">{accent.toUpperCase()} RIM</DrcBadge>
            </div>

            {/* Dynamic Live App Body */}
            {activeApp === "vscode" ? (
              <div className="grid grid-cols-1 md:grid-cols-12">
                <aside className="border-b border-[var(--drc-border)] bg-[var(--drc-bg-deep)] p-3.5 text-xs md:col-span-3 md:border-r md:border-b-0">
                  <div className="drc-mono mb-2 text-[10px] font-bold tracking-[0.12em] text-[var(--drc-ink-muted)] uppercase">
                    EXPLORER
                  </div>
                  <div className="drc-mono space-y-1 text-[11.5px]">
                    <div className="flex items-center gap-1.5 text-[var(--drc-ink-sub)]">
                      <DrcIcon
                        icon={FolderOpen}
                        size="xs"
                        className="text-[var(--drc-purple-text)]"
                      />
                      <span>src/audio</span>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-[4px] bg-[var(--drc-bg-sel)] px-2 py-1 font-semibold text-[var(--drc-ink)]">
                      <DrcIcon icon={FileCode2} size="xs" className="text-[var(--drc-cyan-text)]" />
                      <span>oscillator.ts</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 text-[var(--drc-ink-sub)]">
                      <DrcIcon icon={FileCode2} size="xs" className="text-[var(--drc-pink-text)]" />
                      <span>envelope.ts</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 text-[var(--drc-ink-sub)]">
                      <DrcIcon
                        icon={FileCode2}
                        size="xs"
                        className="text-[var(--drc-green-text)]"
                      />
                      <span>sequencer.test.ts</span>
                    </div>
                  </div>
                </aside>

                <div className="drc-mono overflow-x-auto bg-[var(--drc-bg)] p-4 text-xs leading-6 md:col-span-9">
                  <div className="min-w-[460px] space-y-0.5">
                    <div className="flex gap-4">
                      <span className="w-5 text-right text-[var(--drc-ink-muted)]">1</span>
                      <span className="italic text-[var(--drc-ink-muted)]">
                        {"// Polyphonic sawtooth voice with analog warmth"}
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <span className="w-5 text-right text-[var(--drc-ink-muted)]">2</span>
                      <span>
                        <span className="text-[var(--drc-pink-text)]">export function </span>
                        <span className="text-[var(--drc-green-text)]">createVoice</span>
                        <span>(</span>
                        <span className="italic text-[var(--drc-orange-text)]">freq</span>
                        <span className="text-[var(--drc-pink-text)]">: </span>
                        <span className="italic text-[var(--drc-cyan-text)]">number</span>
                        <span>, </span>
                        <span className="italic text-[var(--drc-orange-text)]">detune</span>
                        <span className="text-[var(--drc-pink-text)]"> = </span>
                        <span className="text-[var(--drc-purple-text)]">7.5</span>
                        <span>) {"{"}</span>
                      </span>
                    </div>
                    <div className="flex gap-4 rounded-[4px] bg-[var(--drc-bg-sel)] px-1">
                      <span className="w-5 text-right text-[var(--drc-ink)]">3</span>
                      <span>
                        <span className="text-[var(--drc-pink-text)]"> const </span>
                        <span>wave </span>
                        <span className="text-[var(--drc-pink-text)]">= </span>
                        <span className="text-[var(--drc-yellow-text)]">&quot;sawtooth&quot;</span>
                        <span>; </span>
                        <span className="text-[var(--drc-accent-text)]">
                          {`/* active ${accent} accent */`}
                        </span>
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <span className="w-5 text-right text-[var(--drc-ink-muted)]">4</span>
                      <span>
                        <span className="text-[var(--drc-pink-text)]"> return </span>
                        <span>{"{ wave, hz: "}</span>
                        <span className="text-[var(--drc-purple-text)]">Math</span>
                        <span>.</span>
                        <span className="text-[var(--drc-green-text)]">max</span>
                        <span>(</span>
                        <span className="text-[var(--drc-purple-text)]">20</span>
                        <span>, freq), detune, active: </span>
                        <span className="text-[var(--drc-purple-text)]">true</span>
                        <span>{" };"}</span>
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <span className="w-5 text-right text-[var(--drc-ink-muted)]">5</span>
                      <span>{"}"}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {activeApp === "iterm" ? (
              <div className="drc-mono space-y-2 bg-[var(--drc-bg)] p-5 text-xs leading-6">
                <div>
                  <span className="font-bold text-[var(--drc-pink-text)]">➜</span>{" "}
                  <span className="font-bold text-[var(--drc-cyan-text)]">~/nocturne-synth</span>{" "}
                  <span className="text-[var(--drc-purple-text)]">git:(main)</span>{" "}
                  <span className="text-[var(--drc-ink)]">cargo test --workspace</span>
                </div>
                <div className="text-[var(--drc-green-text)]">
                  ✓ audio::oscillator::sawtooth_harmonics ... ok (4.2ms)
                </div>
                <div className="text-[var(--drc-green-text)]">
                  ✓ audio::envelope::adsr_release_tail ...... ok (1.8ms)
                </div>
                <div className="text-[var(--drc-yellow-text)]">
                  ⚡ 18 passed · 0 failed · finished in 0.14s
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[var(--drc-pink-text)]">➜</span>
                  <span className="text-[var(--drc-cyan-text)]">~/nocturne-synth</span>
                  <span className="drc-fang-pulse inline-block h-4 w-2 bg-[var(--drc-accent)]" />
                </div>
              </div>
            ) : null}

            {activeApp === "obsidian" ? (
              <div className="grid grid-cols-1 gap-4 bg-[var(--drc-bg)] p-5 md:grid-cols-12">
                <div className="space-y-2 md:col-span-8">
                  <div className="drc-display text-lg font-bold text-[var(--drc-purple-text)]">
                    # Analog Polysynth Patch Notes
                  </div>
                  <p className="text-xs leading-6 text-[var(--drc-ink-sub)]">
                    {isZh
                      ? "将主振荡器微失谐 +7.5 音分并串联 24dB 低通滤波器，夜晚在 Dracula 暗暮画布上记录参数，清晨自动切换至 Alucard 暖象牙精读。"
                      : "Detune the primary sawtooth +7.5 cents into a 24dB ladder filter. Link patch sheets with [[Sub-Oscillator]] and [[Chorus-BBD]]."}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <DrcBadge tone="pink">#polysynth</DrcBadge>
                    <DrcBadge tone="cyan">[[Sub-Oscillator]]</DrcBadge>
                    <DrcBadge tone="green">[[Chorus-BBD]]</DrcBadge>
                  </div>
                </div>
                <div className="drc-surface flex flex-col justify-between p-3 text-xs md:col-span-4">
                  <div className="drc-mono text-[10px] text-[var(--drc-ink-muted)] uppercase">
                    BACKLINKS (3)
                  </div>
                  <div className="drc-mono mt-2 space-y-1.5 text-[11px]">
                    <div className="text-[var(--drc-cyan-text)]">↗ Live Set 2026</div>
                    <div className="text-[var(--drc-pink-text)]">↗ MIDI Clock Map</div>
                    <div className="text-[var(--drc-green-text)]">↗ Filter Calibration</div>
                  </div>
                </div>
              </div>
            ) : null}

            {activeApp === "raycast" ? (
              <div className="space-y-3 bg-[var(--drc-bg)] p-5">
                <div className="flex items-center gap-2.5 rounded-[6px] border border-[var(--drc-accent)] bg-[var(--drc-bg-card)] px-3 py-2 text-xs">
                  <DrcIcon icon={Search} size="sm" className="text-[var(--drc-accent-text)]" />
                  <span className="text-[var(--drc-ink)]">nocturne</span>
                  <span className="drc-fang-pulse inline-block h-3.5 w-1.5 bg-[var(--drc-accent)]" />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between rounded-[6px] bg-[var(--drc-bg-sel)] px-3 py-2">
                    <span className="font-semibold text-[var(--drc-ink)]">
                      Switch Dracula Accent ({accent})
                    </span>
                    <span className="drc-mono text-[10.5px] text-[var(--drc-purple-text)]">
                      ↵ RUN
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 text-[var(--drc-ink-sub)]">
                    <span>Sync Alucard Sunrise Schedule</span>
                    <span className="drc-mono text-[10.5px] text-[var(--drc-cyan-text)]">
                      ⌘ ⇧ L
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 text-[var(--drc-ink-sub)]">
                    <span>Export 400+ Theme Port Bundle</span>
                    <span className="drc-mono text-[10.5px] text-[var(--drc-green-text)]">⌘ E</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* 3. Side-by-Side Dracula Dark (#282A36) vs Alucard Light (#FFFBEB) Comparator */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="drc-display text-xl font-bold text-[var(--drc-ink)]">
                {isZh ? "暗夜 Dracula × 白昼 Alucard 同屏对照" : "Dracula Dark vs. Alucard Light"}
              </h2>
              <p className="text-xs text-[var(--drc-ink-muted)]">
                {isZh
                  ? "无需割裂两套记忆：紫、粉、青、绿四色语法角色在深暮与暖象牙间保持一致辨识。"
                  : "Consistent purple, pink, cyan, and green syntax semantics across midnight #282A36 and daylight #FFFBEB."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Authentic Dracula Dark Specimen */}
            <div
              style={{
                backgroundColor: "#282a36",
                color: "#f8f8f2",
                borderColor: "#44475a",
                borderRadius: "var(--drc-radius-card)",
              }}
              className="space-y-3 border p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#bd93f9]">
                  <DrcIcon icon={Moon} size="xs" />
                  DRACULA DARK
                </span>
                <span className="font-mono text-[11px] text-[#b6bfdf]">#282A36 / #44475A</span>
              </div>
              <div
                style={{ backgroundColor: "#21222c", borderColor: "#44475a" }}
                className="drc-mono space-y-1 rounded-[6px] border p-3 text-xs"
              >
                <div className="italic text-[#6272a4]">{"// midnight session"}</div>
                <div>
                  <span className="text-[#ff79c6]">const</span>{" "}
                  <span className="text-[#50fa7b]">palette</span> ={" "}
                  <span className="text-[#f1fa8c]">&quot;dracula&quot;</span>;
                </div>
                <div style={{ backgroundColor: "#44475a" }} className="rounded-[3px] px-1.5 py-0.5">
                  <span className="text-[#8be9fd]">accent</span>:{" "}
                  <span className="text-[#bd93f9]">#bd93f9</span>,{" "}
                  <span className="text-[#ffb86c]">glow</span>:{" "}
                  <span className="text-[#bd93f9]">true</span>
                </div>
              </div>
            </div>

            {/* Authentic Alucard Light Specimen */}
            <div
              style={{
                backgroundColor: "#fffbeb",
                color: "#1f1f29",
                borderColor: "#d9d3c3",
                borderRadius: "var(--drc-radius-card)",
              }}
              className="space-y-3 border p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#6132c2]">
                  <DrcIcon icon={Sun} size="xs" />
                  ALUCARD LIGHT
                </span>
                <span className="font-mono text-[11px] text-[#57596f]">#FFFBEB / #F5F2E8</span>
              </div>
              <div
                style={{ backgroundColor: "#f5f2e8", borderColor: "#d9d3c3" }}
                className="drc-mono space-y-1 rounded-[6px] border p-3 text-xs"
              >
                <div className="italic text-[#57596f]">{"// sunlit ivory session"}</div>
                <div>
                  <span className="text-[#a81866]">const</span>{" "}
                  <span className="text-[#147239]">palette</span> ={" "}
                  <span className="text-[#7c5a00]">&quot;alucard&quot;</span>;
                </div>
                <div style={{ backgroundColor: "#e7e2d3" }} className="rounded-[3px] px-1.5 py-0.5">
                  <span className="text-[#0c6a80]">accent</span>:{" "}
                  <span className="text-[#6132c2]">#6132c2</span>,{" "}
                  <span className="text-[#9c4706]">paper</span>:{" "}
                  <span className="text-[#6132c2]">true</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive 11-Color Canonical Dracula Spec Ribbon */}
        <section className="drc-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="drc-display text-lg font-bold text-[var(--drc-ink)]">
                {isZh ? "官方 11 色 Dracula 规范色带" : "Official 11-Color Dracula Spec Ribbon"}
              </h2>
              <p className="text-xs text-[var(--drc-ink-muted)]">
                {isZh
                  ? "点击任意色票复制十六进制色值。"
                  : "Click any canonical swatch to copy its hex value."}
              </p>
            </div>
            {copiedHex ? (
              <DrcBadge tone="green">
                <DrcIcon icon={Check} size="xs" />
                {isZh ? `已复制 ${copiedHex}` : `Copied ${copiedHex}`}
              </DrcBadge>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {CANONICAL_SWATCHES.map((sw) => (
              <button
                key={sw.name}
                type="button"
                onClick={() => handleCopyHex(sw.hex)}
                style={{ borderRadius: "var(--drc-radius-ctrl)" }}
                className="drc-transition flex cursor-pointer items-center gap-2.5 border border-[var(--drc-border)] bg-[var(--drc-bg-deep)] p-2 text-left hover:border-[var(--drc-accent)]"
              >
                <span
                  style={{ backgroundColor: sw.hex }}
                  className="h-7 w-7 shrink-0 rounded-[4px] border border-white/15"
                />
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold text-[var(--drc-ink)]">
                    {sw.name}
                  </div>
                  <div className="drc-mono truncate text-[10px] text-[var(--drc-ink-muted)]">
                    {sw.hex}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 5. Quick Bundle Installer Footer */}
        <section className="drc-surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {APP_SKINS.map((app) => {
                const on = bundledApps.includes(app.id);
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => toggleBundle(app.id)}
                    style={{ borderRadius: "var(--drc-radius-ctrl)" }}
                    className={[
                      "drc-mono cursor-pointer border px-2 py-1 text-[11px] font-medium",
                      on
                        ? "border-[var(--drc-accent)] bg-[var(--drc-accent-soft)] text-[var(--drc-accent-text)]"
                        : "border-[var(--drc-border)] bg-[var(--drc-bg-deep)] text-[var(--drc-ink-muted)]",
                    ].join(" ")}
                  >
                    {on ? "✓ " : "+ "}
                    {app.name}
                  </button>
                );
              })}
            </div>
            <code className="drc-mono block overflow-x-auto text-xs text-[var(--drc-accent-text)]">
              $ {bundleCmd}
            </code>
          </div>
          <DrcButton variant="accent" onClick={handleCopyCmd} className="shrink-0">
            <DrcIcon icon={copiedCmd ? Check : Copy} size="xs" />
            <span>
              {copiedCmd ? (isZh ? "已复制命令" : "Copied") : isZh ? "复制打包命令" : "Copy Bundle"}
            </span>
          </DrcButton>
        </section>
      </div>
    </div>
  );
}
