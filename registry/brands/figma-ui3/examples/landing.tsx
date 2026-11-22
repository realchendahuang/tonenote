import * as React from "react";
import {
  ArrowRight,
  Code2,
  Layers,
  Users,
} from "lucide-react";
import {
  FigmaBadge,
  FigmaButton,
  FigmaIcon,
  FigmaLayerGlyph,
  FigmaMultiplayerCursor,
  FigmaScrubInput,
  FigmaSegmented,
  FigmaSelectionFrame,
  FigmaToolDock,
  FigmaVectorMark,
  type FigmaLocale,
  type FigmaToolId,
} from "../primitives";

const FILL_SWATCHES = [
  { label: "Blue", hex: "#0d99ff" },
  { label: "Purple", hex: "#9747ff" },
  { label: "Green", hex: "#14ae5c" },
  { label: "Coral", hex: "#f24e1e" },
  { label: "Graphite", hex: "#383838" },
];

const COPY = {
  zh: {
    brand: "VectorCanvas",
    nav: ["设计工具", "Dev Mode", "变量令牌", "组件库", "企业版"],
    login: "登录",
    start: "免费开始",
    pill: "UI3 悬浮画布 · 空间优先协作体验",
    headline: "把画布还给创意，让工具轻盈悬浮。",
    subhead:
      "在无限点阵画布之上，以 240px 悬浮检查器、28px 可拖拽数值槽与居中底部工具岛，实时协同构建设计系统与生产级代码。",
    ctaPrimary: "打开在线画布",
    ctaSecondary: "查看 Dev Mode",
    artboardTitle: "Pricing Hero · Auto Layout",
    artboardSub: "点击下方右侧属性槽实时调节圆角、填充与组件态",
    cardTag: "Pro Plan",
    cardHeading: "多人实时画布与变量引擎",
    cardDesc: "支持多主题 Color / Radius 变量一键切换并同步至代码仓库。",
    cardBtn: "立即发布",
    inspectorTitle: "实时属性检查器",
    modeLabel: "节点类型",
    modeFrame: "画板 #0d99ff",
    modeComp: "组件 #9747ff",
    radiusLabel: "圆角",
    opacityLabel: "不透明度",
    fillLabel: "主填充色",
    devHint: "Dev Mode 已开启：显示实时 CSS 令牌",
    pillars: [
      {
        title: "悬浮底部工具岛",
        desc: "常用 6 大矢量工具（V / F / R / P / T / C）与 Dev Mode 开关集中在底部悬浮岛，最大化画布视野。",
        badge: "13px Floating",
      },
      {
        title: "选区蓝 vs 组件紫",
        desc: "普通画板用 #0d99ff 与 8px 白色角点标注；母组件 ❖、变体与变量绑定严格以 #9747ff 区分。",
        badge: "Dual Semantics",
      },
      {
        title: "实时多人协作光标",
        desc: "毫秒级同步团队成员的彩色指针、选区与画布批注图钉，零等待完成跨职能设计评审。",
        badge: "Multiplayer",
      },
    ],
  },
  en: {
    brand: "VectorCanvas",
    nav: ["Design", "Dev Mode", "Variables", "Libraries", "Enterprise"],
    login: "Log in",
    start: "Get started",
    pill: "UI3 Floating Canvas · Spatial Collaboration",
    headline: "More room for the canvas. Chrome that floats.",
    subhead:
      "Craft design systems and production specs on an infinite dot-grid canvas with floating 240px panels, 28px scrubbable wells, and a centered bottom tool dock.",
    ctaPrimary: "Launch canvas",
    ctaSecondary: "Explore Dev Mode",
    artboardTitle: "Pricing Hero · Auto Layout",
    artboardSub: "Tweak corner radius, fill swatch, or component mode live in the floating inspector",
    cardTag: "Pro Plan",
    cardHeading: "Multiplayer canvas & token variables",
    cardDesc: "Switch Light and Dark variable modes live and publish diffs straight to code.",
    cardBtn: "Publish changes",
    inspectorTitle: "Live Mini-Inspector",
    modeLabel: "Node Semantics",
    modeFrame: "Frame #0d99ff",
    modeComp: "Component #9747ff",
    radiusLabel: "Radius",
    opacityLabel: "Opacity",
    fillLabel: "Accent Fill",
    devHint: "Dev Mode active: inspecting live CSS properties",
    pillars: [
      {
        title: "Floating Bottom Tool Dock",
        desc: "Core tools (V / F / R / P / T / C) and the Dev Mode toggle anchor into a compact floating island for maximum canvas space.",
        badge: "13px Floating",
      },
      {
        title: "Selection Blue vs Component Purple",
        desc: "#0d99ff frames standard layers with 8px corner handles, while #9747ff strictly identifies master components ❖ and tokens.",
        badge: "Dual Semantics",
      },
      {
        title: "Live Multiplayer Cursors",
        desc: "Glide colored collaborator pointers and numbered critique pins across shared artboards with snappy 120ms feedback.",
        badge: "Multiplayer",
      },
    ],
  },
} as const;

export default function FigmaLandingExample({ locale = "zh" }: { locale?: FigmaLocale }) {
  const t = COPY[locale];
  const [selected, setSelected] = React.useState(true);
  const [nodeMode, setNodeMode] = React.useState<"selection" | "component">("selection");
  const [radius, setRadius] = React.useState(13);
  const [opacity, setOpacity] = React.useState(100);
  const [fillHex, setFillHex] = React.useState("#0d99ff");
  const [activeTool, setActiveTool] = React.useState<FigmaToolId>("move");
  const [devMode, setDevMode] = React.useState(false);

  return (
    <div className="fig-root fig-canvas-grid min-h-full">
      {/* Floating Compact Top Bar */}
      <header className="sticky top-0 z-20 px-4 pt-3 sm:px-8">
        <div className="fig-panel mx-auto flex h-12 max-w-5xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2">
            <FigmaVectorMark className="h-5 w-5" />
            <span className="text-[13px] font-semibold tracking-[-0.015em] text-[var(--fig-ink)]">
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-4 md:flex" aria-label="Primary">
            {t.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="fig-snap text-xs text-[var(--fig-ink-muted)] hover:text-[var(--fig-ink)]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <FigmaButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {t.login}
            </FigmaButton>
            <FigmaButton variant="blue" size="sm">
              {t.start}
            </FigmaButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-8 sm:py-14">
        {/* Hero Headline */}
        <section className="space-y-5">
          <FigmaBadge tone="purple">
            <FigmaLayerGlyph kind="component" size={11} />
            <span>{t.pill}</span>
          </FigmaBadge>

          <h1 className="max-w-[18ch] text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--fig-ink)] sm:text-5xl">
            {t.headline}
          </h1>

          <p className="max-w-[56ch] text-sm leading-relaxed text-[var(--fig-ink-muted)] sm:text-[15.5px]">
            {t.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <FigmaButton variant="blue" size="md">
              <span>{t.ctaPrimary}</span>
              <FigmaIcon icon={ArrowRight} size="sm" />
            </FigmaButton>
            <FigmaButton
              variant="secondary"
              size="md"
              onClick={() => setDevMode((v) => !v)}
            >
              <FigmaIcon icon={Code2} size="sm" className="text-[var(--fig-green)]" />
              <span>{t.ctaSecondary}</span>
            </FigmaButton>
          </div>
        </section>

        {/* Interactive Selectable Artboard + Floating Mini-Inspector + Bottom Island Dock */}
        <section className="space-y-4">
          <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_260px]">
            {/* Interactive Canvas Stage */}
            <div
              onClick={() => setSelected(true)}
              style={{ borderColor: "var(--fig-border)" }}
              className="relative flex min-h-[340px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[16px] border p-5 sm:p-8"
            >
              {/* Floating Multiplayer Cursors */}
              <FigmaMultiplayerCursor
                name="Maya"
                color="#f24e1e"
                className="absolute top-4 left-4 hidden sm:inline-flex"
              />
              <FigmaMultiplayerCursor
                name="Kai"
                color="#14ae5c"
                className="absolute right-5 bottom-16 hidden sm:inline-flex"
              />

              <div className={nodeMode === "component" ? "fig-variant-box p-3" : ""}>
                <FigmaSelectionFrame
                  label={
                    nodeMode === "component"
                      ? `❖ ${t.artboardTitle}`
                      : `# ${t.artboardTitle}`
                  }
                  dimensions={`320 × 188 · R${radius} · ${opacity}%`}
                  mode={nodeMode}
                  selected={selected}
                  onClick={() => setSelected(true)}
                >
                  <div
                    style={{
                      backgroundColor: "var(--fig-panel)",
                      borderColor: "var(--fig-border-strong)",
                      borderRadius: `${radius}px`,
                      opacity: opacity / 100,
                      boxShadow: "var(--fig-shadow-panel)",
                      transition: "border-radius 120ms var(--fig-ease-snap), opacity 120ms var(--fig-ease-snap)",
                    }}
                    className="w-[260px] max-w-full space-y-3.5 border p-4 sm:w-[320px] sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--fig-well)",
                          color: "var(--fig-ink)",
                          borderColor: "var(--fig-border)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[10.5px] font-semibold"
                      >
                        <span
                          style={{ backgroundColor: fillHex }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        {t.cardTag}
                      </span>
                      <span
                        style={{ fontFamily: "var(--fig-font-mono)" }}
                        className="text-[10.5px] text-[var(--fig-ink-muted)]"
                      >
                        {fillHex.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-sm font-semibold text-[var(--fig-ink)]">
                        {t.cardHeading}
                      </h2>
                      <p className="text-[11.5px] leading-relaxed text-[var(--fig-ink-muted)]">
                        {t.cardDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span
                        style={{
                          backgroundColor: fillHex,
                          color: "#ffffff",
                          borderRadius: `${Math.min(radius, 8)}px`,
                        }}
                        className="inline-flex h-7 items-center px-3 text-[11.5px] font-medium"
                      >
                        {t.cardBtn}
                      </span>
                      <span
                        style={{ fontFamily: "var(--fig-font-mono)" }}
                        className="text-[10.5px] text-[var(--fig-ink-tertiary)]"
                      >
                        Auto Layout · 14px
                      </span>
                    </div>
                  </div>
                </FigmaSelectionFrame>
              </div>

              {devMode ? (
                <div
                  style={{
                    backgroundColor: "var(--fig-panel)",
                    borderColor: "var(--fig-green)",
                    fontFamily: "var(--fig-font-mono)",
                  }}
                  className="mt-4 max-w-full overflow-x-auto rounded-[8px] border px-3 py-2 text-[10.5px] text-[var(--fig-ink-secondary)]"
                >
                  <div className="mb-1 font-sans text-[10px] font-semibold text-[var(--fig-green)]">
                    {t.devHint}
                  </div>
                  <code>
                    border-radius: {radius}px; opacity: {(opacity / 100).toFixed(2)}; --accent:{" "}
                    {fillHex};
                  </code>
                </div>
              ) : null}

              {/* Centered Floating Bottom Island Tool Dock */}
              <div className="mt-6">
                <FigmaToolDock
                  activeTool={activeTool}
                  onSelectTool={setActiveTool}
                  devMode={devMode}
                  onToggleDevMode={() => setDevMode((v) => !v)}
                  locale={locale}
                />
              </div>
            </div>

            {/* Floating 260px Live Property Mini-Inspector */}
            <aside className="fig-panel min-w-0 space-y-4 p-4">
              <div
                style={{ borderColor: "var(--fig-divider)" }}
                className="flex items-center justify-between border-b pb-2.5"
              >
                <span className="text-xs font-semibold text-[var(--fig-ink)]">
                  {t.inspectorTitle}
                </span>
                <FigmaBadge tone={nodeMode === "component" ? "purple" : "blue"}>
                  {activeTool.toUpperCase()}
                </FigmaBadge>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10.5px] font-medium text-[var(--fig-ink-muted)]">
                  {t.modeLabel}
                </div>
                <FigmaSegmented
                  value={nodeMode}
                  onChange={setNodeMode}
                  options={[
                    { value: "selection", label: t.modeFrame },
                    { value: "component", label: t.modeComp },
                  ]}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <span className="text-[10.5px] text-[var(--fig-ink-muted)]">{t.radiusLabel}</span>
                  <FigmaScrubInput
                    label="R"
                    value={radius}
                    onChange={setRadius}
                    min={0}
                    max={28}
                    suffix="px"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10.5px] text-[var(--fig-ink-muted)]">
                    {t.opacityLabel}
                  </span>
                  <FigmaScrubInput
                    label="%"
                    value={opacity}
                    onChange={setOpacity}
                    min={30}
                    max={100}
                    suffix="%"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[10.5px] font-medium text-[var(--fig-ink-muted)]">
                  {t.fillLabel}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {FILL_SWATCHES.map((sw) => {
                    const active = fillHex === sw.hex;
                    return (
                      <button
                        key={sw.hex}
                        type="button"
                        onClick={() => setFillHex(sw.hex)}
                        title={sw.label}
                        aria-label={sw.label}
                        style={{
                          backgroundColor: sw.hex,
                          boxShadow: active ? "0 0 0 2px var(--fig-panel), 0 0 0 3.5px var(--fig-blue)" : "none",
                        }}
                        className="fig-snap h-6 w-6 rounded-[5px]"
                      />
                    );
                  })}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--fig-divider)" }}
                className="border-t pt-3 text-[11px] leading-relaxed text-[var(--fig-ink-muted)]"
              >
                {t.artboardSub}
              </div>
            </aside>
          </div>
        </section>

        {/* 3 Floating UI3 Pillar Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.pillars.map((p, idx) => (
            <article key={p.title} className="fig-panel flex min-w-0 flex-col justify-between gap-4 p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <FigmaIcon
                    icon={idx === 0 ? Layers : idx === 1 ? Code2 : Users}
                    size="sm"
                    className={idx === 1 ? "text-[var(--fig-purple-fg)]" : "text-[var(--fig-blue-fg)]"}
                  />
                  <FigmaBadge tone={idx === 1 ? "purple" : "blue"}>{p.badge}</FigmaBadge>
                </div>
                <h3 className="text-[13.5px] font-semibold text-[var(--fig-ink)]">{p.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--fig-ink-muted)]">{p.desc}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
