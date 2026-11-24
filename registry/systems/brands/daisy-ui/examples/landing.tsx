import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyChatBubble,
  DsyIcon,
  DsyMockupCode,
  DsyMockupWindow,
  DsyStat,
  DsyToggle,
  PetalMark,
  type DsyCoreRole,
} from "../primitives";

type ThemePresetId = "indigo" | "rose" | "emerald" | "corporate";

interface ThemePreset {
  id: ThemePresetId;
  label: string;
  role: DsyCoreRole;
  radiusBox: string;
  radiusField: string;
}

const THEME_PRESETS: ThemePreset[] = [
  { id: "indigo", label: "Indigo", role: "primary", radiusBox: "12px", radiusField: "8px" },
  { id: "rose", label: "Cupcake", role: "secondary", radiusBox: "18px", radiusField: "16px" },
  { id: "emerald", label: "Emerald", role: "accent", radiusBox: "10px", radiusField: "8px" },
  { id: "corporate", label: "Corporate", role: "neutral", radiusBox: "4px", radiusField: "4px" },
];

export default function DaisyUiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState<ThemePresetId>("indigo");
  const [markupMode, setMarkupMode] = React.useState<"semantic" | "utility">("semantic");
  const [liveAlerts, setLiveAlerts] = React.useState(true);
  const [liveRtl, setLiveRtl] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [stepIdx, setStepIdx] = React.useState(2);

  const preset = THEME_PRESETS.find((t) => t.id === presetId) ?? THEME_PRESETS[0];
  const activeRole = preset.role;

  const themeVars = {
    "--dsy-radius-box": preset.radiusBox,
    "--dsy-radius-field": preset.radiusField,
  } as React.CSSProperties;

  const installCmd = "npm i -D petalkit@latest";

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
        ...themeVars,
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Official daisyUI-Style Top Navbar with Live Theme Switcher */}
      <header
        style={{
          backgroundColor: "var(--dsy-base-100)",
          borderColor: "var(--dsy-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <PetalMark className="h-7 w-7" />
              <span className="text-base font-extrabold tracking-[-0.03em]">petalUI</span>
              <DsyBadge tone={activeRole} variant="soft">
                v5.2
              </DsyBadge>
            </div>
            <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
              {(isZh
                ? ["组件库", "主题画廊", "文档", "模板", "更新日志"]
                : ["Components", "Themes", "Docs", "Templates", "Changelog"]
              ).map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  style={{ color: idx === 0 ? "var(--dsy-ink)" : "var(--dsy-ink-muted)" }}
                  className="dsy-focus cursor-pointer rounded-[6px] px-1 py-0.5 text-xs font-semibold hover:text-[var(--dsy-ink)]"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Instant data-theme Preset Switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            <Palette size={14} style={{ color: "var(--dsy-ink-muted)" }} />
            {THEME_PRESETS.map((t) => {
              const sel = t.id === presetId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPresetId(t.id)}
                  style={{
                    backgroundColor: sel ? "var(--dsy-base-300)" : "var(--dsy-base-200)",
                    borderColor: sel ? "var(--dsy-border-strong)" : "var(--dsy-border)",
                    color: "var(--dsy-ink)",
                    borderRadius: "var(--dsy-radius-field)",
                  }}
                  className="dsy-ctrl dsy-focus inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 text-[11px] font-bold"
                >
                  <span
                    style={{
                      backgroundColor:
                        t.role === "primary"
                          ? "var(--dsy-primary)"
                          : t.role === "secondary"
                            ? "var(--dsy-secondary)"
                            : t.role === "accent"
                              ? "var(--dsy-accent)"
                              : "var(--dsy-neutral)",
                    }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Hero: Bold Expressive Headline + Live Browser Mockup Component Collage */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <DsyBadge tone={activeRole} variant="soft" dot>
                {isZh ? "Tailwind CSS v4 纯 CSS 组件插件" : "Pure CSS Tailwind v4 Plugin"}
              </DsyBadge>
              <DsyBadge tone="accent" variant="outline">
                data-theme=&quot;{preset.id}&quot;
              </DsyBadge>
            </div>

            <h1 className="text-3xl leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-5xl">
              {isZh ? (
                <>
                  更少类名，更快上线
                  <br />
                  <span style={{ color: "var(--dsy-primary-ink)" }}>随心换肤的 UI 积木</span>
                </>
              ) : (
                <>
                  The fastest way to build
                  <br />
                  <span style={{ color: "var(--dsy-primary-ink)" }}>clean Tailwind UIs.</span>
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--dsy-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-[15px]"
            >
              {isZh
                ? "告别几十个重复的原子类堆砌。直接编写 btn、card、toggle、chat 与 mockup-browser，点击上方主题按钮即可让整套界面瞬间换肤。"
                : "Write expressive class names like btn, card, toggle, chat, and mockup-browser instead of endless utility strings — with instant theme switching built in."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <DsyButton tone={activeRole} size="lg">
                <DsyIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "浏览 65+ 组件" : "Browse 65+ Components"}</span>
                <DsyIcon icon={ArrowRight} size="sm" />
              </DsyButton>

              <button
                type="button"
                onClick={() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1400);
                }}
                style={{
                  backgroundColor: "var(--dsy-base-100)",
                  borderColor: "var(--dsy-border-strong)",
                  borderRadius: "var(--dsy-radius-field)",
                  fontFamily: "var(--dsy-font-mono)",
                }}
                className="dsy-ctrl dsy-focus inline-flex h-12 cursor-pointer items-center gap-2.5 border px-4 text-xs font-semibold"
              >
                <Terminal size={14} style={{ color: "var(--dsy-primary-ink)" }} />
                <span>{installCmd}</span>
                {copied ? (
                  <Check size={14} style={{ color: "var(--dsy-success-ink)" }} />
                ) : (
                  <Copy size={14} style={{ color: "var(--dsy-ink-muted)" }} />
                )}
              </button>
            </div>
          </div>

          {/* Right: Signature Browser Mockup hosting live tactile components */}
          <div className="min-w-0 lg:col-span-6">
            <DsyMockupWindow
              url={`https://petalui.dev/preview?theme=${preset.id}`}
              badgeText={preset.label}
              tone={activeRole}
            >
              <div className="space-y-4">
                {/* Interactive Steps Progress */}
                <div className="grid grid-cols-4 gap-1.5">
                  {(isZh
                    ? ["1. 安装", "2. 引入", "3. 选主题", "4. 上线"]
                    : ["1. Install", "2. Plugin", "3. Theme", "4. Ship"]
                  ).map((step, i) => {
                    const done = i <= stepIdx;
                    return (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setStepIdx(i)}
                        style={{
                          backgroundColor: done ? "var(--dsy-base-100)" : "var(--dsy-base-200)",
                          borderColor: done ? "var(--dsy-primary-border)" : "var(--dsy-border)",
                          color: done ? "var(--dsy-primary-ink)" : "var(--dsy-ink-muted)",
                          borderRadius: "var(--dsy-radius-field)",
                        }}
                        className="dsy-ctrl dsy-focus cursor-pointer border px-2 py-1.5 text-center text-[11px] font-bold"
                      >
                        {step}
                      </button>
                    );
                  })}
                </div>

                {/* Live Chat Bubbles Preview */}
                <div className="space-y-2.5">
                  <DsyChatBubble
                    align="start"
                    tone="neutral"
                    author="Mina"
                    time="12:44"
                    message={
                      isZh
                        ? "刚切到 Tailwind v4，换主题只需要改一个 data-theme 属性？"
                        : "Wait — switching our entire app theme is just one data-theme attribute?"
                    }
                  />
                  <DsyChatBubble
                    align="end"
                    tone={activeRole}
                    author="Kai"
                    time="12:45"
                    footer={isZh ? "已送达 · 0 JS 运行时" : "Delivered · 0 KB runtime JS"}
                    message={
                      isZh
                        ? "对！按钮、气泡、开关和卡片全都会跟着一起变色变圆角。"
                        : "Yep! Buttons, bubbles, toggles, and cards all adapt automatically."
                    }
                  />
                </div>

                {/* Tactile Toggles & Button Bar */}
                <div
                  style={{
                    backgroundColor: "var(--dsy-base-200)",
                    borderColor: "var(--dsy-border)",
                    borderRadius: "var(--dsy-radius-field)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 border p-3"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <DsyToggle
                      checked={liveAlerts}
                      onChange={setLiveAlerts}
                      tone={activeRole}
                      label={isZh ? "即时通知" : "Alerts"}
                    />
                    <DsyToggle checked={liveRtl} onChange={setLiveRtl} tone="accent" label="RTL" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DsyButton tone={activeRole} size="sm">
                      {isZh ? "主操作" : "Primary"}
                    </DsyButton>
                    <DsyButton tone="secondary" variant="soft" size="sm">
                      {isZh ? "柔底" : "Soft"}
                    </DsyButton>
                  </div>
                </div>
              </div>
            </DsyMockupWindow>
          </div>
        </section>

        {/* Stats Strip (Authentic Ecosystem Metrics — Zero Meta-Slop!) */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <DsyStat
            tone="primary"
            label={isZh ? "纯 CSS 组件" : "CSS Components"}
            value="65+"
            desc={isZh ? "涵盖按钮、抽屉、气泡与样机" : "Buttons, drawers, chats & mockups"}
          />
          <DsyStat
            tone="secondary"
            label={isZh ? "内置主题包" : "Built-in Themes"}
            value="35"
            desc={isZh ? "支持自定义 OKLCH 主题变量" : "Custom OKLCH themes supported"}
          />
          <DsyStat
            tone="accent"
            label={isZh ? "运行时 JS 体积" : "Runtime JS"}
            value="0 kB"
            desc={isZh ? "框架无关 · React / Vue / Astro" : "Framework agnostic · Pure CSS"}
          />
          <DsyStat
            tone="neutral"
            label={isZh ? "HTML 代码精简" : "Less HTML"}
            value="-80%"
            desc={isZh ? "告别冗长重复的原子类堆砌" : "Cleaner markup with semantic classes"}
          />
        </section>

        {/* Signature Markup Comparison: Clean Component Classes vs Utility Soup */}
        <DsyCard
          eyebrow={isZh ? "代码可读性对比" : "CLEAN MARKUP COMPARISON"}
          title={
            isZh
              ? "一行语义组件类 vs 冗长手写原子类"
              : "Clean component classes vs repetitive utility strings"
          }
          action={
            <div className="flex items-center gap-1.5">
              <DsyButton
                tone={activeRole}
                variant={markupMode === "semantic" ? "solid" : "outline"}
                size="sm"
                onClick={() => setMarkupMode("semantic")}
              >
                <DsyIcon icon={Zap} size="xs" />
                <span>{isZh ? "简洁组件类" : "Component Class"}</span>
              </DsyButton>
              <DsyButton
                tone="neutral"
                variant={markupMode === "utility" ? "solid" : "outline"}
                size="sm"
                onClick={() => setMarkupMode("utility")}
              >
                <DsyIcon icon={Code2} size="xs" />
                <span>{isZh ? "手写原子类" : "Utility Only"}</span>
              </DsyButton>
            </div>
          }
        >
          <DsyMockupCode
            locale={locale}
            title={markupMode === "semantic" ? "Button.html (42 chars)" : "Button.html (284 chars)"}
            lines={
              markupMode === "semantic"
                ? [
                    {
                      prefix: "$",
                      code: "npx tailwindcss -i app.css -o dist.css",
                      highlight: "accent",
                    },
                    {
                      prefix: "1",
                      code: `<button class="btn btn-${activeRole}">`,
                      highlight: "primary",
                    },
                    { prefix: "2", code: "  Launch Workspace" },
                    { prefix: "3", code: "</button>", highlight: "primary" },
                  ]
                : [
                    {
                      prefix: "1",
                      code: '<button class="inline-flex h-10 items-center justify-center rounded-lg',
                      highlight: "warning",
                    },
                    {
                      prefix: "2",
                      code: "  bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm",
                      highlight: "warning",
                    },
                    {
                      prefix: "3",
                      code: '  hover:bg-indigo-700 active:scale-95 dark:bg-violet-400 dark:text-slate-950">',
                      highlight: "warning",
                    },
                    { prefix: "4", code: "  Launch Workspace</button>" },
                  ]
            }
          />
        </DsyCard>

        <footer
          style={{ borderColor: "var(--dsy-border)", color: "var(--dsy-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
        >
          <div className="flex items-center gap-2">
            <Layers size={14} style={{ color: "var(--dsy-primary-ink)" }} />
            <span className="font-bold text-[var(--dsy-ink)]">petalUI Studio</span>
            <span>·</span>
            <span>MIT License · Tailwind CSS v4</span>
          </div>
          <span style={{ fontFamily: "var(--dsy-font-mono)" }} className="text-[11px]">
            theme={preset.id} · radius={preset.radiusBox}
          </span>
        </footer>
      </main>
    </div>
  );
}
