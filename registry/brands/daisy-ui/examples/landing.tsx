import {
  ArrowRight,
  Blocks,
  Check,
  Code2,
  Cpu,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  CORE_ROLE_LABELS,
  DSY_ROLE_TOKENS,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyIcon,
  DsyMockupCode,
  DsyMockupWindow,
  DsyRoleSwitcher,
  DsyStat,
  DsyToggle,
  PetalMark,
  type DsyCodeLine,
  type DsyCoreRole,
} from "../primitives";

export default function DaisyUiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeRole, setActiveRole] = React.useState<DsyCoreRole>("primary");
  const [syntaxTab, setSyntaxTab] = React.useState<"semantic" | "utility">("semantic");
  const [compactRadius, setCompactRadius] = React.useState(false);
  const [shipping, setShipping] = React.useState(false);

  const roleMeta = CORE_ROLE_LABELS[activeRole];
  const roleTokens = DSY_ROLE_TOKENS[activeRole];

  const handleQuickDeploy = () => {
    setShipping(true);
    window.setTimeout(() => setShipping(false), 850);
  };

  const codeLines: DsyCodeLine[] =
    syntaxTab === "semantic"
      ? [
          { prefix: "$", code: "pnpm add -D petalkit-ui" },
          { prefix: "1", code: `<div class="card bg-base-100 rounded-box border">` },
          {
            prefix: "2",
            code: `  <button class="btn btn-${activeRole}">Launch Studio</button>`,
            highlight: activeRole === "accent" ? "accent" : "primary",
          },
          { prefix: "3", code: `  <input type="checkbox" class="toggle toggle-${activeRole}" />` },
          { prefix: "✓", code: "4 semantic tokens · auto light/dark · 0 kB JS runtime" },
        ]
      : [
          { prefix: "!", code: "Raw utility classes without semantic tokens:" },
          {
            prefix: "1",
            code: `class="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700`,
          },
          {
            prefix: "2",
            code: `  text-slate-900 dark:text-slate-100 rounded-xl p-5 shadow-sm"`,
            highlight: "warning",
          },
          {
            prefix: "3",
            code: `class="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950"`,
          },
          {
            prefix: "×",
            code: "34 repetitive utility classes · manual dark: overrides everywhere",
          },
        ];

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Navbar */}
        <nav
          style={{
            backgroundColor: "var(--dsy-base-100)",
            borderColor: "var(--dsy-border)",
            borderRadius: "var(--dsy-radius-box)",
            boxShadow: "var(--dsy-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <PetalMark className="h-7 w-7" />
            <span className="text-[15px] font-extrabold tracking-[-0.02em]">
              {isZh ? "PetalKit 花瓣组件工坊" : "PetalKit Studio"}
            </span>
            <DsyBadge tone={activeRole} variant="soft" mono>
              v5 · Tailwind
            </DsyBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DsyBadge tone="accent" variant="soft" dot>
              {isZh ? "纯 CSS · 零运行时" : "Pure CSS · 0 kB JS"}
            </DsyBadge>
            <DsyButton
              tone={activeRole}
              variant="solid"
              size="sm"
              loading={shipping}
              onClick={handleQuickDeploy}
            >
              <span>{isZh ? "一键安装主题" : "Install Theme"}</span>
              <DsyIcon icon={ArrowRight} size="xs" />
            </DsyButton>
          </div>
        </nav>

        {/* Hero Split Section */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <DsyBadge tone={activeRole} variant="solid" dot>
                {isZh ? `实时焦点：${roleMeta.zh}` : `Live Role: ${roleMeta.en}`}
              </DsyBadge>
              <DsyBadge tone="secondary" variant="soft" mono>
                WCAG 2.1 AA ≥ 4.5:1
              </DsyBadge>
            </div>

            <div className="space-y-3">
              <h1 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] sm:text-[36px]">
                {isZh ? (
                  <>
                    用语义角色搭积木，
                    <span style={{ color: roleTokens.ink }}>告别冗长原子类堆砌。</span>
                  </>
                ) : (
                  <>
                    Ship expressive UI with{" "}
                    <span style={{ color: roleTokens.ink }}>semantic Tailwind roles.</span>
                  </>
                )}
              </h1>
              <p
                style={{ color: "var(--dsy-ink-secondary)" }}
                className="text-[14px] leading-[1.65]"
              >
                {isZh
                  ? "受 daisyUI 语义化架构启发的洁净室组件体系：用 primary / secondary / accent / neutral 四大语义色与 base-100/200/300 三阶清爽层级，配合厚实实体开关与浏览器/终端样机，一键实现亮暗无损翻转。"
                  : "A clean-room semantic component grammar built around primary, secondary, accent, and neutral roles over a crisp base-100/200/300 ladder — complete with tactile toggles, badges, and browser/code mockups."}
              </p>
            </div>

            {/* Interactive Role Switcher Bar */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {isZh ? "点击即时切换整页语义角色" : "CLICK TO LIVE-SWITCH SEMANTIC ROLE"}
              </div>
              <DsyRoleSwitcher value={activeRole} onChange={setActiveRole} locale={locale} />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <DsyButton
                tone={activeRole}
                variant="solid"
                size="lg"
                radiusOverride={compactRadius ? "4px" : undefined}
                onClick={handleQuickDeploy}
                loading={shipping}
              >
                <DsyIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "启动语义工作台" : "Open Theme Workbench"}</span>
              </DsyButton>
              <DsyButton
                tone={activeRole}
                variant="outline"
                size="lg"
                radiusOverride={compactRadius ? "4px" : undefined}
                onClick={() =>
                  setSyntaxTab((prev) => (prev === "semantic" ? "utility" : "semantic"))
                }
              >
                <DsyIcon icon={Code2} size="sm" />
                <span>
                  {syntaxTab === "semantic"
                    ? isZh
                      ? "对比传统原子类"
                      : "Compare Utility Soup"
                    : isZh
                      ? "切回语义写法"
                      : "Back to Semantic"}
                </span>
              </DsyButton>
            </div>
          </div>

          {/* Right: Live Browser Mockup Preview */}
          <div className="min-w-0 lg:col-span-6">
            <DsyMockupWindow
              url={`petalkit.dev/preview?role=${activeRole}`}
              badgeText={roleMeta.tokenName}
              tone={activeRole}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="text-[15px] font-bold">
                      {isZh ? "实时语义预览卡片" : "Live Semantic Preview Card"}
                    </div>
                    <div style={{ color: "var(--dsy-ink-muted)" }} className="text-[12px]">
                      {isZh
                        ? "自动继承当前角色色与三阶表面对比度"
                        : "Inherits active role ink & surface polarity automatically"}
                    </div>
                  </div>
                  <DsyBadge tone={activeRole} variant="solid">
                    {isZh ? "已校准 AA" : "AA Verified"}
                  </DsyBadge>
                </div>

                {/* Live Component Showcase Inside Mockup */}
                <div
                  style={{
                    backgroundColor: "var(--dsy-base-200)",
                    borderColor: "var(--dsy-border)",
                    borderRadius: compactRadius ? "4px" : "var(--dsy-radius-field)",
                  }}
                  className="space-y-3 border p-3.5"
                >
                  <DsyToggle
                    checked={compactRadius}
                    onChange={setCompactRadius}
                    tone={activeRole}
                    label={isZh ? "切换紧凑 4px 圆角预设" : "Compact 4px Corner Mode"}
                    statusText={compactRadius ? "4px" : "12px"}
                    description={
                      isZh
                        ? "实时调节 radius-box / radius-field 几何性格。"
                        : "Swaps modular radius-box and radius-field geometry live."
                    }
                  />
                  <div
                    style={{ borderColor: "var(--dsy-divider)" }}
                    className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      <DsyBadge tone="primary" variant="soft">
                        primary
                      </DsyBadge>
                      <DsyBadge tone="secondary" variant="soft">
                        secondary
                      </DsyBadge>
                      <DsyBadge tone="accent" variant="soft">
                        accent
                      </DsyBadge>
                    </div>
                    <DsyButton
                      tone={activeRole}
                      variant="solid"
                      size="sm"
                      radiusOverride={compactRadius ? "4px" : undefined}
                    >
                      <DsyIcon icon={Check} size="xs" />
                      <span>{isZh ? "应用样式" : "Apply"}</span>
                    </DsyButton>
                  </div>
                </div>

                {/* Mini Role Swatch Strip */}
                <div className="grid grid-cols-4 gap-2">
                  {(["primary", "secondary", "accent", "neutral"] as const).map((r) => {
                    const t = DSY_ROLE_TOKENS[r];
                    const selected = activeRole === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setActiveRole(r)}
                        aria-pressed={selected}
                        style={{
                          backgroundColor: t.solid,
                          color: t.on,
                          borderRadius: compactRadius ? "4px" : "var(--dsy-radius-field)",
                          outline: selected ? "2px solid var(--dsy-ink)" : "none",
                          outlineOffset: "2px",
                        }}
                        className="dsy-ctrl dsy-press dsy-focus cursor-pointer py-2 text-center font-mono text-[11px] font-bold"
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              </div>
            </DsyMockupWindow>
          </div>
        </section>

        {/* Stat Strip */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <DsyStat
            label={isZh ? "语义组件原语" : "Semantic Primitives"}
            value="65+"
            desc={isZh ? "按钮、开关、样机与气泡" : "Buttons, toggles, mockups & chat"}
            tone="primary"
            icon={<DsyIcon icon={Blocks} size="sm" />}
          />
          <DsyStat
            label={isZh ? "客户端 JS 体积" : "Client JS Runtime"}
            value="0 kB"
            desc={isZh ? "纯 CSS 变量驱动换肤" : "Pure CSS variables & polarity"}
            tone="accent"
            icon={<DsyIcon icon={Cpu} size="sm" />}
          />
          <DsyStat
            label={isZh ? "类名精简比例" : "Markup Reduction"}
            value="-82%"
            desc={isZh ? "减少重复 dark: 原子类" : "Fewer repeated dark: utilities"}
            tone="secondary"
            icon={<DsyIcon icon={Zap} size="sm" />}
          />
          <DsyStat
            label={isZh ? "最低双极对比度" : "Min AA Contrast"}
            value="4.69:1"
            desc={isZh ? "亮暗 100% 校验通过" : "Verified across both modes"}
            tone="neutral"
            icon={<DsyIcon icon={Layers} size="sm" />}
          />
        </section>

        {/* Semantic vs Utility Code Mockup Comparison */}
        <DsyCard
          eyebrow={
            isZh ? "核心差异 · 为什么选择语义化组件层" : "WHY SEMANTIC CLASSES · MARKUP COMPARISON"
          }
          title={
            isZh
              ? "切换查看：语义化 Tailwind 写法 vs 传统手写明暗原子类"
              : "Toggle to Compare: Semantic Tailwind vs Raw Utility Soup"
          }
          action={
            <div className="flex flex-wrap gap-1.5">
              <DsyButton
                tone={activeRole}
                variant={syntaxTab === "semantic" ? "solid" : "soft"}
                size="sm"
                onClick={() => setSyntaxTab("semantic")}
              >
                <DsyIcon icon={Terminal} size="xs" />
                <span>{isZh ? "语义类名" : "Semantic"}</span>
              </DsyButton>
              <DsyButton
                tone="neutral"
                variant={syntaxTab === "utility" ? "solid" : "soft"}
                size="sm"
                onClick={() => setSyntaxTab("utility")}
              >
                <DsyIcon icon={Palette} size="xs" />
                <span>{isZh ? "冗长原子类" : "Raw Utilities"}</span>
              </DsyButton>
            </div>
          }
        >
          <DsyMockupCode
            title={
              syntaxTab === "semantic"
                ? `petalkit · semantic-${activeRole}.html`
                : "legacy · manual-dark-utilities.html"
            }
            lines={codeLines}
            locale={locale}
          />
        </DsyCard>
      </div>
    </div>
  );
}
