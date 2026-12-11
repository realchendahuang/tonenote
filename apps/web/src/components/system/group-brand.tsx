import {
  ToneEmptyIllustration,
  ToneEmptyState,
  type ToneEmptyIllustrationVariant,
} from "@registry/systems/brands/tone/modules/empty-state";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { TONE_BRAND_HOUSE, type Locale } from "@tonenote/core";
import { ArrowUpRight, Check, Copy, Download, Play, Plus, Sparkles, X } from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  useCopyToken,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { ToneNoteMark } from "@/components/tonenote-logo";

/* ==========================================================================
 * 01 · Principles (设计原则) — Editorial, Quiet, Visual-First
 * ========================================================================== */

function PrinciplesTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value: "#fdfdfc / #111110",
      note: isZh ? "暖中性页面底色" : "Warm-neutral page ground",
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-ink",
      value: "#1a1a17 / #f0f0ec",
      note: isZh ? "主文字墨色" : "Primary ink",
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent",
      value: "#bc5215 / #da702c",
      note: isZh ? "主强调色" : "Primary accent",
      swatch: "var(--tone-accent)",
    },
    {
      token: "--tone-text-display-sm",
      value: "clamp(1.75rem..2.5rem)",
      note: isZh ? "展示页大标题字号" : "Display heading scale",
    },
    {
      token: "TONE_BRAND_HOUSE",
      value: TONE_BRAND_HOUSE.systemName,
      note: isZh ? "品牌名称常量" : "Brand name constant",
    },
  ];

  return (
    <div className="min-w-0 space-y-16">
      {/* 01 — Let content lead */}
      <section
        id="let-content-lead"
        data-system-toc={isZh ? "把画面还给内容" : "Let content lead"}
        className="scroll-mt-24 space-y-5"
      >
        <h2 className="tone-display-heading text-[22px] leading-[1.2] tracking-[-0.022em] text-[var(--tone-ink)] sm:text-[26px]">
          {isZh ? "把画面还给内容" : "Let content lead"}
        </h2>

        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/75 p-6 sm:p-10">
          <div className="mx-auto max-w-[560px] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-7 shadow-[var(--tone-shadow-xs)] sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[13px] text-[var(--tone-ink-faint)]">
                {isZh ? "设计周记 · 04" : "Journal · 04"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-accent)]">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--tone-accent)]"
                />
                {isZh ? "已定稿" : "Ready"}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                {isZh ? "安静的界面更容易被记住" : "Quiet interfaces last longer"}
              </div>
              <p className="text-[15px] leading-[1.75] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "大面积留白让视线自然停在文字上，只有一处颜色轻轻亮起。"
                  : "Generous neutral space lets the eye rest on the words, with a single point of color."}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between gap-3 pt-1">
              <span className="text-[13px] text-[var(--tone-ink-faint)]">
                {isZh ? "3 分钟阅读" : "3 min read"}
              </span>
              <ToneButton variant="primary" size="xs">
                {isZh ? "发布" : "Publish"}
              </ToneButton>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Space over borders */}
      <section
        id="space-over-borders"
        data-system-toc={isZh ? "留白代替边框" : "Space over borders"}
        className="scroll-mt-24 space-y-5"
      >
        <h2 className="tone-display-heading text-[22px] leading-[1.2] tracking-[-0.022em] text-[var(--tone-ink)] sm:text-[26px]">
          {isZh ? "留白代替边框" : "Space over borders"}
        </h2>

        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/75 p-6 sm:p-10">
          <div className="mx-auto grid max-w-[680px] grid-cols-1 gap-5 sm:grid-cols-[180px_1fr]">
            <div className="space-y-1.5 py-2">
              {[
                { label: isZh ? "收件箱" : "Inbox", active: true },
                { label: isZh ? "今天" : "Today", active: false },
                { label: isZh ? "已归档" : "Archive", active: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={[
                    "rounded-[var(--tone-radius-md)] px-3 py-2 text-[14px]",
                    item.active
                      ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                >
                  {item.label}
                </div>
              ))}
            </div>

            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-xs)]">
              <div className="space-y-4">
                {[
                  {
                    title: isZh ? "春季版本发布说明" : "Spring release notes",
                    time: isZh ? "刚刚" : "Now",
                    dot: true,
                  },
                  {
                    title: isZh ? "移动端导航细节调整" : "Mobile navigation polish",
                    time: isZh ? "昨天" : "Yesterday",
                    dot: false,
                  },
                  {
                    title: isZh ? "用户访谈纪要" : "Customer interview notes",
                    time: isZh ? "3 天前" : "3d ago",
                    dot: false,
                  },
                ].map((row) => (
                  <div key={row.title} className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={[
                          "size-1.5 shrink-0 rounded-full",
                          row.dot ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
                        ].join(" ")}
                      />
                      <span className="truncate text-[14px] font-medium text-[var(--tone-ink)]">
                        {row.title}
                      </span>
                    </div>
                    <span className="shrink-0 text-[13px] text-[var(--tone-ink-faint)]">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Showcase, and work */}
      <section
        id="showcase-and-work"
        data-system-toc={isZh ? "展示与工作分开" : "Showcase, and work"}
        className="scroll-mt-24 space-y-5"
      >
        <h2 className="tone-display-heading text-[22px] leading-[1.2] tracking-[-0.022em] text-[var(--tone-ink)] sm:text-[26px]">
          {isZh ? "展示与工作分开" : "Showcase, and work"}
        </h2>

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Showcase */}
          <div className="space-y-3">
            <div className="relative flex min-h-[260px] flex-col justify-between gap-6 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/75 p-7">
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0 opacity-60" />
              <div
                style={{ fontSize: "var(--tone-text-display-sm)" }}
                className="tone-display-heading relative z-10 pt-2 leading-[1.14] text-balance text-[var(--tone-ink)]"
              >
                {isZh ? "简约不简单，克制不放肆" : "Simple, calm, and deliberate."}
              </div>

              <ToneGlass
                tier="floating"
                rounded="lg"
                frost={32}
                className="relative z-10 flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ToneMark className="h-7 w-7" variant="surface" />
                  <span className="truncate text-[14px] font-semibold text-[var(--tone-ink)]">
                    {TONE_BRAND_HOUSE.systemName}
                  </span>
                </div>
                <ToneButton variant="primary" size="xs">
                  {isZh ? "开始" : "Start"}
                  <ArrowUpRight className="size-3" />
                </ToneButton>
              </ToneGlass>
            </div>
            <div className="px-1 text-[14px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "官网与展示" : "Showcase"}
            </div>
          </div>

          {/* Workspace */}
          <div className="space-y-3">
            <div className="flex min-h-[260px] flex-col justify-between rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/75 p-7">
              <div className="flex flex-1 flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "最近文档" : "Recent docs"}
                  </span>
                  <ToneButton variant="primary" size="xs">
                    <Plus className="size-3" />
                    <span>{isZh ? "新建" : "New"}</span>
                  </ToneButton>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      title: isZh ? "春季版本发布说明" : "Spring release notes",
                      meta: isZh ? "刚刚" : "Just now",
                      active: true,
                    },
                    {
                      title: isZh ? "移动端导航优化" : "Mobile navigation polish",
                      meta: isZh ? "昨天" : "Yesterday",
                      active: true,
                    },
                    {
                      title: isZh ? "客户访谈纪要" : "Customer interview notes",
                      meta: isZh ? "3 天前" : "3d ago",
                      active: false,
                    },
                  ].map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between gap-3 text-[14px]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={[
                            "size-1.5 shrink-0 rounded-full",
                            row.active
                              ? "bg-[var(--tone-accent)]"
                              : "bg-[var(--tone-border-strong)]",
                          ].join(" ")}
                        />
                        <span className="truncate font-medium text-[var(--tone-ink)]">
                          {row.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-[13px] text-[var(--tone-ink-faint)]">
                        {row.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-1 text-[14px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "日常工作台" : "Workspace"}
            </div>
          </div>
        </div>
      </section>

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 02 · Identity (品牌与标志)
 * ========================================================================== */

type IdentityBackdrop = "light" | "dark" | "stage" | "accent";

const BRAND_KIT_DOWNLOADS = [
  {
    id: "logo-light",
    file: "/logo.svg",
    labelZh: "亮色标准标志",
    labelEn: "Light Mark",
    format: "SVG · #FDFDFC",
    previewBg: "#fdfdfc",
  },
  {
    id: "logo-dark",
    file: "/logo-dark.svg",
    labelZh: "暗色标准标志",
    labelEn: "Dark Mark",
    format: "SVG · #181817",
    previewBg: "#111110",
  },
  {
    id: "logo-mono",
    file: "/logo-mono.svg",
    labelZh: "纯单色反白印章",
    labelEn: "Monochrome Stamp",
    format: "SVG · #111110",
    previewBg: "#f3f3f2",
  },
  {
    id: "icon-512",
    file: "/icon-512.png",
    labelZh: "应用图标 512px",
    labelEn: "App Icon 512px",
    format: "PNG · 512×512",
    previewBg: "#111110",
  },
] as const;

const BACKDROP_STYLES: Record<
  IdentityBackdrop,
  {
    labelZh: string;
    labelEn: string;
    bg: string;
    fg: string;
    muted: string;
    border: string;
    markSrc: string;
    markMode: "light" | "dark" | "mono";
  }
> = {
  light: {
    labelZh: "浅色画布",
    labelEn: "Light",
    bg: "#fdfdfc",
    fg: "#1a1a17",
    muted: "#65645f",
    border: "#e3e3e0",
    markSrc: "/logo.svg",
    markMode: "light",
  },
  stage: {
    labelZh: "中性舞台",
    labelEn: "Stage",
    bg: "#f3f3f2",
    fg: "#1a1a17",
    muted: "#65645f",
    border: "#d8d8d3",
    markSrc: "/logo.svg",
    markMode: "light",
  },
  dark: {
    labelZh: "暖黑深色",
    labelEn: "Dark",
    bg: "#111110",
    fg: "#f0f0ec",
    muted: "#a8a69e",
    border: "#2e2d2a",
    markSrc: "/logo-dark.svg",
    markMode: "dark",
  },
  accent: {
    labelZh: "强调色底",
    labelEn: "Accent",
    bg: "#bc5215",
    fg: "#ffffff",
    muted: "rgba(255,255,255,0.78)",
    border: "rgba(255,255,255,0.22)",
    markSrc: "/logo-mono.svg",
    markMode: "mono",
  },
};

function IdentityTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyToken();
  const [backdrop, setBackdrop] = React.useState<IdentityBackdrop>("light");
  const [showGuides, setShowGuides] = React.useState(true);
  const surface = BACKDROP_STYLES[backdrop];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "cornerRadius / smoothing",
      value: "7.2 / 30 · 0.60",
      note: isZh ? "Apple G² 连续超椭圆外框" : "Apple G² continuous squircle",
    },
    {
      token: "clearspace",
      value: "≥ 0.25× side",
      note: isZh ? "32px 印章四周 ≥ 8px 净空" : "≥ 8px padding around 32px emblem",
    },
    {
      token: "lockup-gap",
      value: "0.375× side",
      note: isZh ? "印章与字标间距，视觉中线对齐" : "Emblem-to-wordmark optical gap",
    },
    {
      token: "min-size",
      value: "16px digital · 6mm",
      note: isZh ? "导航推荐 24px 或 28px" : "24px or 28px recommended in nav",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-[13.5px] font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "背景" : "Ground"}
          </span>
          <div className="tone-no-scrollbar max-w-full overflow-x-auto">
            <ToneSegmentedControl
              ariaLabel={isZh ? "切换背景对比" : "Switch contrast ground"}
              size="sm"
              surface="default"
              value={backdrop}
              onChange={setBackdrop}
              options={[
                { value: "light", label: isZh ? "浅色" : "Light" },
                { value: "stage", label: isZh ? "舞台灰" : "Stage" },
                { value: "dark", label: isZh ? "深色" : "Dark" },
                { value: "accent", label: isZh ? "赤陶底" : "Accent" },
              ]}
            />
          </div>
        </div>
        <ToneSwitch
          checked={showGuides}
          onCheckedChange={setShowGuides}
          label={isZh ? "0.25× 留白标尺" : "0.25× Clearspace"}
        />
      </SystemControlBar>

      <SystemStageFrame
        id="brand-lockup"
        tocLabel={isZh ? "标志与留白" : "Mark & clearspace"}
        actions={
          <button
            type="button"
            onClick={() => copy("brand-house", "TONE_BRAND_HOUSE")}
            className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[13px] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            {copiedKey === "brand-house" ? (
              <Check size={12} strokeWidth={2} absoluteStrokeWidth />
            ) : (
              <Copy size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            )}
            <span>TONE_BRAND_HOUSE</span>
          </button>
        }
      >
        <div className="space-y-5">
          {/* Live Header Lockup Specimen on Selected Contrast Ground */}
          <div
            style={{
              backgroundColor: surface.bg,
              color: surface.fg,
              borderColor: surface.border,
            }}
            className="rounded-[var(--tone-radius-xl)] border p-4 transition-colors duration-[var(--tone-dur-control)] sm:p-5"
          >
            <div
              style={{ borderColor: surface.border }}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-4 py-3"
            >
              <div className="flex items-center">
                <div
                  className={[
                    "relative inline-flex items-center justify-center rounded-[var(--tone-radius-sm)] transition-[padding,border-color]",
                    showGuides ? "border border-dashed border-[var(--tone-accent)] p-1.5" : "p-0",
                  ].join(" ")}
                >
                  {showGuides ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-[var(--tone-accent)] px-1.5 font-mono text-[13px] leading-tight text-[var(--tone-ink-on-accent)]">
                      0.25×
                    </span>
                  ) : null}
                  {backdrop === "light" || backdrop === "stage" ? (
                    <ToneNoteMark size={28} />
                  ) : (
                    <img src={surface.markSrc} alt="Tone UI emblem" className="h-7 w-7 shrink-0" />
                  )}
                </div>

                {/* 0.375x Lockup Gap Visualizer */}
                <span
                  aria-hidden="true"
                  className={[
                    "inline-flex h-6 items-center justify-center font-mono text-[13px]",
                    showGuides
                      ? "w-3 bg-[var(--tone-accent-soft)] text-[var(--tone-accent)]"
                      : "w-[10.5px] bg-transparent text-transparent",
                  ].join(" ")}
                  title="0.375× gap"
                >
                  {showGuides ? "·" : ""}
                </span>

                <span className="text-[17px] leading-none font-semibold tracking-[-0.025em] select-none">
                  {TONE_BRAND_HOUSE.systemName}
                </span>
              </div>

              <div
                style={{ color: surface.muted }}
                className="flex items-center gap-4 text-[13.5px] font-medium"
              >
                <span>{isZh ? "组件" : "Components"}</span>
                <span style={{ color: surface.fg }}>{isZh ? "系统" : "System"}</span>
              </div>
            </div>
          </div>

          {/* 3 Official Versions + Min-Size Ladder + Brand Kit Downloads */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-7">
              {/* Light / Dark / Mono 3 Versions */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  {
                    id: "light",
                    labelZh: "亮色版",
                    labelEn: "Light",
                    file: "/logo.svg",
                    bg: "#fdfdfc",
                    fg: "#1a1a17",
                    border: "#e3e3e0",
                  },
                  {
                    id: "dark",
                    labelZh: "暗色版",
                    labelEn: "Dark",
                    file: "/logo-dark.svg",
                    bg: "#111110",
                    fg: "#f0f0ec",
                    border: "#2e2d2a",
                  },
                  {
                    id: "mono",
                    labelZh: "单色版",
                    labelEn: "Mono",
                    file: "/logo-mono.svg",
                    bg: "#f3f3f2",
                    fg: "#1a1a17",
                    border: "#d8d8d3",
                  },
                ].map((v) => (
                  <div
                    key={v.id}
                    style={{ backgroundColor: v.bg, borderColor: v.border, color: v.fg }}
                    className="flex flex-col items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border p-3.5 text-center"
                  >
                    <div
                      className={[
                        "relative inline-flex items-center justify-center rounded-[var(--tone-radius-md)] transition-[border-color]",
                        showGuides ? "border border-dashed border-[var(--tone-accent)] p-3" : "p-3",
                      ].join(" ")}
                    >
                      {showGuides ? (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-[var(--tone-accent)] px-1.5 font-mono text-[13px] leading-tight text-[var(--tone-ink-on-accent)]">
                          0.25×
                        </span>
                      ) : null}
                      <img src={v.file} alt={v.labelEn} className="h-10 w-10 sm:h-12 sm:w-12" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium">
                        {isZh ? v.labelZh : v.labelEn}
                      </div>
                      <div className="truncate font-mono text-[13px] opacity-70">{v.file}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Min-Size Ladder: 16 / 24 / 32 / 48px */}
              <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div className="flex flex-wrap items-end justify-around gap-4 py-1">
                  {[
                    { px: 16, tagZh: "最小 Favicon", tagEn: "Min 16", variant: "surface" as const },
                    { px: 24, tagZh: "紧凑导航", tagEn: "Nav 24", variant: "surface" as const },
                    { px: 32, tagZh: "标准 Lockup", tagEn: "Header 32", variant: "solid" as const },
                    { px: 48, tagZh: "展陈印章", tagEn: "Display 48", variant: "mono" as const },
                  ].map((item) => (
                    <div key={item.px} className="flex flex-col items-center gap-2">
                      <div
                        style={{ width: item.px, height: item.px }}
                        className="flex items-center justify-center"
                      >
                        <ToneMark className="h-full w-full" variant={item.variant} />
                      </div>
                      <div className="text-center">
                        <div className="tone-tabular font-mono text-[13.5px] font-semibold text-[var(--tone-ink)]">
                          {item.px}px
                        </div>
                        <div className="text-[13px] text-[var(--tone-ink-muted)]">
                          {isZh ? item.tagZh : item.tagEn}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Downloadable Brand Kit */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
              <div>
                <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "下载标志文件" : "Download logo files"}
                </span>
              </div>
              <div className="space-y-2">
                {BRAND_KIT_DOWNLOADS.map((asset) => (
                  <a
                    key={asset.id}
                    href={asset.file}
                    download
                    className="tone-focus group flex items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 transition-colors hover:border-[var(--tone-border-hover)]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{ backgroundColor: asset.previewBg }}
                        className="flex size-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)]"
                      >
                        <img src={asset.file} alt="" className="size-5 object-contain" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
                          {isZh ? asset.labelZh : asset.labelEn}
                        </span>
                        <span className="block truncate font-mono text-[13px] text-[var(--tone-ink-faint)]">
                          {asset.file} · {asset.format}
                        </span>
                      </span>
                    </span>
                    <Download
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-muted)] transition-colors group-hover:text-[var(--tone-ink)]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 03 · Graphics & Images (辅助图形与影像)
 * ========================================================================== */

type GridMode = "none" | "optical" | "precision";

const EMPTY_VARIANT_OPTIONS: readonly {
  value: ToneEmptyIllustrationVariant;
  zh: string;
  en: string;
}[] = [
  { value: "empty", zh: "空白", en: "Empty" },
  { value: "search", zh: "搜索", en: "Search" },
  { value: "inbox", zh: "收件箱", en: "Inbox" },
  { value: "offline", zh: "离线", en: "Offline" },
];

function GraphicsTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [gridMode, setGridMode] = React.useState<GridMode>("optical");
  const [shadowBorder, setShadowBorder] = React.useState(true);
  const [dimImage, setDimImage] = React.useState(false);
  const [reticle, setReticle] = React.useState(true);
  const [emptyVariant, setEmptyVariant] = React.useState<ToneEmptyIllustrationVariant>("empty");

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-shadow-border",
      value: "0 0 0 1px rgba(26,26,23,.075)",
      note: isZh ? "防止亮底截图边缘融进白画布" : "Prevents white screenshots melting into canvas",
    },
    {
      token: ".tone-optical-grid",
      value: "40px · radial mask",
      note: isZh ? "40px 淡网格，向外渐隐" : "Radial-faded display grid (40px, 9% ink)",
    },
    {
      token: ".tone-precision-grid",
      value: "24px · 5% hairline",
      note: isZh ? "24px 细网格，用来对齐排版" : "Swiss 24px technical drafting grid",
    },
    {
      token: ".tone-crosshair-corners",
      value: "7px corner reticles",
      note: isZh ? "四角对准标记" : "Architectural corner registration marks",
    },
    {
      token: "filter (dark media)",
      value: "brightness(0.94)",
      note: isZh ? "深色模式下高亮度配图轻微压暗" : "Subtle dark-mode luminance attenuation",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "选择背景网格" : "Select backdrop grid"}
            size="sm"
            surface="default"
            value={gridMode}
            onChange={setGridMode}
            options={[
              { value: "none", label: isZh ? "无网格" : "None" },
              { value: "optical", label: isZh ? "淡网格" : "Soft grid" },
              { value: "precision", label: isZh ? "细网格" : "Fine grid" },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3.5">
          <ToneSwitch
            checked={shadowBorder}
            onCheckedChange={setShadowBorder}
            label={isZh ? "边缘描边" : "Edge outline"}
          />
          <ToneSwitch
            checked={dimImage}
            onCheckedChange={setDimImage}
            label={isZh ? "暗色下略压暗" : "Dim in dark"}
          />
          <ToneSwitch
            checked={reticle}
            onCheckedChange={setReticle}
            label={isZh ? "四角标记" : "Corner marks"}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="graphics-framing"
        tocLabel={isZh ? "截图框架与空态" : "Screenshot frame & empty state"}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Product Screenshot Frame on Configurable Grid & Reticle Stage */}
          <div
            className={[
              "relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[var(--tone-radius-xl)] p-5 shadow-[var(--tone-shadow-xs)] transition-colors lg:col-span-7",
              dimImage ? "bg-[#151514]" : "bg-[#fdfdfc]",
              gridMode === "precision" ? "tone-precision-grid" : "",
              reticle ? "tone-crosshair-corners" : "",
            ].join(" ")}
          >
            {gridMode === "optical" ? (
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0" />
            ) : null}

            {/* Simulated High-Key Product Screenshot Card */}
            <div
              style={{
                boxShadow: shadowBorder
                  ? dimImage
                    ? "0 0 0 1px rgba(240, 240, 236, 0.14), 0 10px 28px -8px rgba(0,0,0,0.55)"
                    : "0 0 0 1px rgba(26, 26, 23, 0.09), 0 4px 16px -6px rgba(26, 26, 23, 0.08)"
                  : "none",
                filter: dimImage ? "brightness(0.94)" : "none",
              }}
              className="relative z-10 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[#ffffff] text-[#1a1a17] transition-[box-shadow,filter] duration-[var(--tone-dur-surface)]"
            >
              {/* Mock Window Header */}
              <div className="flex items-center justify-between border-b border-[#e3e3e0] bg-[#f9f9f8] px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#d8d8d3]" />
                  <span className="size-2 rounded-full bg-[#d8d8d3]" />
                  <span className="size-2 rounded-full bg-[#d8d8d3]" />
                </div>
                <span className="font-mono text-[13px] text-[#7c7b75]">tonenote.app/workspace</span>
                <span className="size-2 rounded-full bg-[#bc5215]" />
              </div>

              {/* Mock White-Canvas App Screenshot Interior */}
              <div className="grid grid-cols-12 gap-3 p-3.5">
                <div className="col-span-4 space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[#f9f9f8] p-2">
                  <div className="h-2 w-12 rounded-full bg-[#1a1a17]/80" />
                  <div className="h-1.5 w-full rounded-full bg-[#e3e3e0]" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#bc5215]/30" />
                  <div className="h-1.5 w-4/5 rounded-full bg-[#e3e3e0]" />
                </div>
                <div className="col-span-8 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 w-24 rounded-full bg-[#1a1a17]" />
                    <div className="h-4 w-12 rounded-[4px] bg-[#1a1a17]" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[6px] border border-[#e3e3e0] p-2">
                      <div className="text-[13px] text-[#7c7b75]">{isZh ? "文档" : "Docs"}</div>
                      <div className="tone-tabular font-mono text-[14px] font-semibold text-[#1a1a17]">
                        12
                      </div>
                    </div>
                    <div className="rounded-[6px] border border-[#e3e3e0] p-2">
                      <div className="text-[13px] text-[#7c7b75]">{isZh ? "已完成" : "Done"}</div>
                      <div className="tone-tabular font-mono text-[14px] font-semibold text-[#24837b]">
                        86%
                      </div>
                    </div>
                    <div className="rounded-[6px] border border-[#e3e3e0] p-2">
                      <div className="text-[13px] text-[#7c7b75]">
                        {isZh ? "本周" : "This week"}
                      </div>
                      <div className="tone-tabular font-mono text-[14px] font-semibold text-[#1a1a17]">
                        +3
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Monochrome Geometric Empty-State Illustration Card */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
            <ToneEmptyState
              compact
              illustration={emptyVariant}
              title={
                emptyVariant === "empty"
                  ? isZh
                    ? "暂无归档快照"
                    : "No snapshots yet"
                  : emptyVariant === "search"
                    ? isZh
                      ? "没有找到相关内容"
                      : "No matches yet"
                    : emptyVariant === "inbox"
                      ? isZh
                        ? "没有待处理事项"
                        : "Nothing to review"
                      : isZh
                        ? "当前离线"
                        : "You are offline"
              }
              action={
                <ToneButton variant="primary" size="xs">
                  {isZh ? "创建快照" : "Create Snapshot"}
                </ToneButton>
              }
            />

            <div className="grid grid-cols-4 gap-1.5">
              {EMPTY_VARIANT_OPTIONS.map((option) => {
                const active = emptyVariant === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setEmptyVariant(option.value)}
                    className={[
                      "tone-focus flex cursor-pointer flex-col items-center gap-1 rounded-[var(--tone-radius-md)] border px-2 py-2 text-[13px] font-medium transition-colors",
                      active
                        ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                        : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <ToneEmptyIllustration variant={option.value} className="h-7 w-10" />
                    <span className="truncate">{isZh ? option.zh : option.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 04 · Do & Don't (该这样 / 别这样 · 10 组对照)
 * ========================================================================== */

type RedlineCategory = "all" | "visual" | "type" | "interaction";

interface RedlineCardProps {
  index: number;
  titleZh: string;
  titleEn: string;
  category: Exclude<RedlineCategory, "all">;
  doLabel?: string;
  dontLabel?: string;
  doNode: React.ReactNode;
  dontNode: React.ReactNode;
  action?: React.ReactNode;
  locale: Locale;
}

function RedlinePairCard({
  titleZh,
  titleEn,
  doLabel = "DO",
  dontLabel = "DON'T",
  doNode,
  dontNode,
  action,
  locale,
}: RedlineCardProps) {
  const isZh = locale === "zh";
  return (
    <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[14.5px] font-semibold text-[var(--tone-ink)]">
          {isZh ? titleZh : titleEn}
        </span>
        {action}
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-2.5">
        <div className="flex min-w-0 flex-col justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3">
          <div className="flex items-center gap-1 font-mono text-[13px] font-semibold text-[var(--tone-success-ink)]">
            <Check size={13} strokeWidth={2.2} absoluteStrokeWidth />
            <span className="truncate">{doLabel}</span>
          </div>
          <div className="min-w-0">{doNode}</div>
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3">
          <div className="flex items-center gap-1 font-mono text-[13px] font-semibold text-[var(--tone-danger-ink)]">
            <X size={13} strokeWidth={2.2} absoluteStrokeWidth />
            <span className="truncate">{dontLabel}</span>
          </div>
          <div className="min-w-0">{dontNode}</div>
        </div>
      </div>
    </div>
  );
}

function RedlinesTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<RedlineCategory>("all");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionMoved, setMotionMoved] = React.useState(false);
  const loadingTimerRef = React.useRef<number | null>(null);

  const triggerLoading = React.useCallback(() => {
    setLoadingDemo(true);
    if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
    loadingTimerRef.current = window.setTimeout(() => setLoadingDemo(false), 1200);
  }, []);

  React.useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
    };
  }, []);

  const cards: readonly RedlineCardProps[] = [
    // 01. Color 90/9/1 vs Rainbow
    {
      index: 1,
      category: "visual",
      titleZh: "让一处颜色说话，其余安静",
      titleEn: "One accent, quiet everywhere else",
      locale,
      doNode: (
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <ToneButton variant="primary" size="xs">
            {isZh ? "发布" : "Ship"}
          </ToneButton>
          <span className="inline-flex items-center gap-1 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            <span className="size-2 rounded-full bg-[var(--tone-accent)]" />
            1%
          </span>
        </div>
      ),
      dontNode: (
        /* tone-compliance-ignore:start */
        <div className="flex flex-wrap items-center gap-1">
          <span
            style={{
              background: "linear-gradient(90deg, #ec4899, #8b5cf6, #06b6d4)",
            }}
            className="inline-flex h-7 items-center rounded-full px-2.5 text-[13px] font-semibold text-white"
          >
            {isZh ? "炫彩霓虹" : "Neon CTA"}
          </span>
          <span className="size-2.5 rounded-full bg-[#22c55e]" />
          <span className="size-2.5 rounded-full bg-[#eab308]" />
        </div>
        /* tone-compliance-ignore:end */
      ),
    },

    // 02. Concentric Radius vs Equal Radius
    {
      index: 2,
      category: "visual",
      titleZh: "圆角跟着外层走",
      titleEn: "Nested corners follow the container",
      doLabel: "16 − 6 = 10px",
      dontLabel: "16 / 16px",
      locale,
      doNode: (
        <div className="rounded-[16px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-[6px]">
          <div className="h-7 rounded-[10px] border border-[var(--tone-accent)] bg-[var(--tone-bg-surface)]" />
        </div>
      ),
      dontNode: (
        <div className="rounded-[16px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-[6px]">
          <div className="h-7 rounded-[16px] border border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]" />
        </div>
      ),
    },

    // 03. Glass Boundary
    {
      index: 3,
      category: "visual",
      titleZh: "毛玻璃只用在浮层",
      titleEn: "Frosted glass only on floating layers",
      locale,
      doNode: (
        <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-[13.5px] font-medium text-[var(--tone-ink)]">
          {isZh ? "纯实色布局面板" : "Opaque layout card"}
        </div>
      ),
      dontNode: (
        <ToneGlass
          tier="floating"
          rounded="md"
          frost={42}
          className="px-2.5 py-2 text-[13.5px] text-[var(--tone-ink-muted)]"
        >
          {isZh ? "常规表单滥用毛玻璃" : "Blur abused on body"}
        </ToneGlass>
      ),
    },

    // 04. Weight 400/500/600 Sans vs Bold Serif
    {
      index: 4,
      category: "type",
      titleZh: "用字重分层级，不用粗衬线",
      titleEn: "Weight separates, bold serif shouts",
      doLabel: "400 / 600",
      dontLabel: "900",
      locale,
      doNode: (
        <div className="space-y-0.5">
          <div className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
            {isZh ? "系统设置" : "Preferences"}
          </div>
          <div className="text-[13px] font-normal text-[var(--tone-ink-muted)]">
            {isZh ? "清晰轻盈可读" : "Crisp optical weight"}
          </div>
        </div>
      ),
      dontNode: (
        /* tone-compliance-ignore:start */
        <div style={{ fontFamily: "Georgia, 'Songti SC', serif" }} className="space-y-0.5">
          <div className="text-[14px] font-black text-[var(--tone-ink)]">
            {isZh ? "系统设置" : "Preferences"}
          </div>
          <div className="text-[13px] font-bold text-[var(--tone-ink-muted)]">
            {isZh ? "粗黑衬线臃肿" : "Heavy serif mix"}
          </div>
        </div>
        /* tone-compliance-ignore:end */
      ),
    },

    // 05. Tabular Nums & True Minus
    {
      index: 5,
      category: "type",
      titleZh: "数字要能对齐",
      titleEn: "Numbers that line up",
      doLabel: isZh ? "等宽" : "Tabular",
      dontLabel: isZh ? "比例" : "Proportional",
      locale,
      doNode: (
        <div className="tone-tabular text-right font-mono text-[13.5px] text-[var(--tone-ink)]">
          <div>{formatToneNumber(-1180.5, { locale, currency: "USD" })}</div>
          <div>{formatToneNumber(8880.0, { locale, currency: "USD" })}</div>
        </div>
      ),
      dontNode: (
        <div
          style={{ fontVariantNumeric: "proportional-nums" }}
          className="text-left text-[13.5px] text-[var(--tone-ink-muted)]"
        >
          <div>-$1180.5</div>
          <div>$8880</div>
        </div>
      ),
    },

    // 06. Width-Locked Loading
    {
      index: 6,
      category: "interaction",
      titleZh: "加载时按钮不跳动",
      titleEn: "The button holds its width",
      locale,
      action: (
        <button
          type="button"
          aria-label={isZh ? "播放加载动效" : "Play loading motion"}
          onClick={triggerLoading}
          className="tone-focus inline-flex cursor-pointer items-center rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-subtle)]"
        >
          <Play className="size-2.5" />
        </button>
      ),
      doNode: (
        <div className="flex items-center gap-1.5">
          <ToneButton size="xs" variant="primary" loading={loadingDemo} onClick={triggerLoading}>
            {isZh ? "保存变更" : "Save"}
          </ToneButton>
          <span className="size-2 shrink-0 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
      ),
      dontNode: (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={triggerLoading}
            className="inline-flex h-[30px] cursor-pointer items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 text-[13px] font-medium text-[var(--tone-ink-on-primary)]"
          >
            {loadingDemo ? "..." : isZh ? "保存变更" : "Save"}
          </button>
          <span className="size-2 shrink-0 rounded-full bg-[var(--tone-danger)]" />
        </div>
      ),
    },

    // 07. Crisp Copy vs Filler
    {
      index: 7,
      category: "type",
      titleZh: "按钮写清楚要做什么",
      titleEn: "Say exactly what the button does",
      locale,
      doNode: (
        <div className="space-y-1.5">
          <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "访问密钥" : "API Keys"}
          </div>
          <ToneBadge tone="danger" variant="soft">
            {isZh ? "删除密钥" : "Delete key"}
          </ToneBadge>
        </div>
      ),
      dontNode: (
        <div className="space-y-1">
          <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "访问密钥" : "API Keys"}
          </div>
          <div className="truncate text-[13px] text-[var(--tone-ink-faint)] line-through">
            {isZh ? "在这里管理您的强大密钥" : "Manage your keys here"}
          </div>
          <ToneBadge tone="neutral" variant="outline">
            {isZh ? "确定" : "OK"}
          </ToneBadge>
        </div>
      ),
    },

    // 08. Focus-Visible Double Ring
    {
      index: 8,
      category: "interaction",
      titleZh: "键盘焦点要看得见",
      titleEn: "Keyboard focus stays visible",
      locale,
      doNode: (
        <button
          type="button"
          style={{ boxShadow: "var(--tone-shadow-focus)" }}
          className="inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 text-[13px] font-medium text-[var(--tone-ink)]"
        >
          {isZh ? "键盘焦点清晰" : "Clear focus ring"}
        </button>
      ),
      dontNode: (
        /* tone-compliance-ignore:start */
        <button
          type="button"
          className="inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[13px] text-[var(--tone-ink-muted)] outline-none"
        >
          {isZh ? "outline: none 失明" : "outline: none"}
        </button>
        /* tone-compliance-ignore:end */
      ),
    },

    // 09. Fast Motion <=250ms vs Sluggish Wobble
    {
      index: 9,
      category: "interaction",
      titleZh: "动效要快，不要弹",
      titleEn: "Quick motion, no bounce",
      doLabel: "140ms",
      dontLabel: "900ms",
      locale,
      action: (
        <button
          type="button"
          aria-label={isZh ? "播放动效" : "Play motion"}
          onClick={() => setMotionMoved((v) => !v)}
          className="tone-focus inline-flex cursor-pointer items-center rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-subtle)]"
        >
          <Play className="size-2.5" />
        </button>
      ),
      doNode: (
        <div className="relative h-6 w-full overflow-hidden rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-stage)] p-1">
          <div
            style={{
              transform: motionMoved ? "translateX(calc(100% + 28px))" : "translateX(0px)",
              transition: "transform 140ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
            className="h-4 w-8 rounded-[4px] bg-[var(--tone-primary)]"
          />
        </div>
      ),
      dontNode: (
        <div className="relative h-6 w-full overflow-hidden rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-stage)] p-1">
          <div
            style={{
              transform: motionMoved ? "translateX(calc(100% + 28px))" : "translateX(0px)",
              transition: "transform 900ms cubic-bezier(0.34, 1.8, 0.64, 1)",
            }}
            className="h-4 w-8 rounded-[4px] bg-[var(--tone-danger)]"
          />
        </div>
      ),
    },

    // 10. Dark Elevation vs Pure #000000 Void
    {
      index: 10,
      category: "visual",
      titleZh: "暗色用暖黑，不要死黑",
      titleEn: "Warm dark, never pure black",
      doLabel: "#111110 → #151514",
      dontLabel: "#000000 + #FFF",
      locale,
      doNode: (
        <div className="rounded-[var(--tone-radius-sm)] bg-[#111110] p-2">
          <div
            style={{
              boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.08)",
            }}
            className="rounded-[6px] border border-[#2e2d2a] bg-[#151514] px-2.5 py-2 text-[13px] text-[#f0f0ec]"
          >
            {isZh ? "暖黑层级清晰" : "Warm sand dark"}
          </div>
        </div>
      ),
      dontNode: (
        <div className="rounded-[var(--tone-radius-sm)] bg-[#000000] p-2">
          <div className="rounded-[6px] border border-[#ffffff] bg-[#000000] px-2.5 py-2 text-[13px] text-[#ffffff]">
            {isZh ? "死黑配刺眼白框" : "Pure black harsh rim"}
          </div>
        </div>
      ),
    },
  ];

  const visibleCards =
    category === "all" ? cards : cards.filter((card) => card.category === category);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-radius-concentric",
      value: "max(R_out − pad, 2px)",
      note: isZh ? "嵌套容器同心圆角" : "Concentric nested corner math",
    },
    {
      token: "--tone-shadow-focus",
      value: "2px bg + 4px accent",
      note: isZh ? "双层键盘焦点环" : "Double-ring keyboard focus halo",
    },
    {
      token: "--tone-dur-control",
      value: "160ms / Exit 110ms",
      note: isZh ? "常规控件动效上限 ≤250ms" : "Standard motion cap ≤250ms",
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px rgba(255,.075)",
      note: isZh ? "暗色模式 1px 顶高光" : "Dark-mode 1px top catchlight",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "筛选分类" : "Filter by category"}
            size="sm"
            surface="default"
            value={category}
            onChange={setCategory}
            options={[
              { value: "all", label: isZh ? "全部" : "All" },
              { value: "visual", label: isZh ? "视觉" : "Visual" },
              { value: "type", label: isZh ? "文字" : "Copy" },
              { value: "interaction", label: isZh ? "交互" : "Interaction" },
            ]}
          />
        </div>
        <ToneButton
          variant="outline"
          size="xs"
          onClick={() => {
            triggerLoading();
            setMotionMoved((v) => !v);
          }}
        >
          <Sparkles className="size-3" />
          <span>{isZh ? "动效" : "Motion"}</span>
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame id="redline-pairs" tocLabel={isZh ? "红线对照" : "Do / Don't pairs"}>
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCards.map((card) => (
            <RedlinePairCard key={card.index} {...card} />
          ))}
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function BrandGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "principles":
      return <PrinciplesTopic locale={locale} />;
    case "identity":
      return <IdentityTopic locale={locale} />;
    case "graphics":
      return <GraphicsTopic locale={locale} />;
    case "redlines":
      return <RedlinesTopic locale={locale} />;
    default:
      return null;
  }
}
