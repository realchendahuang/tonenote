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
import { deriveToneOklchTheme, TONE_BRAND_HOUSE, type Locale } from "@tonenote/core";
import { Check, Download, Play } from "lucide-react";
import * as React from "react";
import { PrinciplesTopic } from "@/components/system/principles-essay";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { isChineseLocale } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * 02 · Identity (品牌与标志)
 * ========================================================================== */

type IdentityBackdrop = "light" | "dark" | "stage" | "accent";

const IDENTITY_NEUTRAL_THEME = deriveToneOklchTheme({ accent: "obsidian", canvas: "neutral" });
const IDENTITY_TERRACOTTA_THEME = deriveToneOklchTheme({ accent: "terracotta", canvas: "neutral" });

const BRAND_KIT_ASSETS = [
  {
    id: "logo-light",
    file: "/logo.svg",
    labelZh: "浅色标志",
    labelEn: "Light mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.36)",
  },
  {
    id: "logo-dark",
    file: "/logo-dark.svg",
    labelZh: "深色标志",
    labelEn: "Dark mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.45)",
  },
  {
    id: "logo-mono",
    file: "/logo-mono.svg",
    labelZh: "单色标志",
    labelEn: "Monochrome",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.36)",
  },
  {
    id: "icon-512",
    file: "/icon-512.png",
    labelZh: "应用图标",
    labelEn: "App Icon",
    format: "PNG · 512px",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg-surface"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.45)",
  },
] as const;

const BACKDROP_STYLES: Record<
  IdentityBackdrop,
  {
    bg: string;
    fg: string;
    muted: string;
    ring: string;
    guide: string;
    guideFill: string;
    badgeBg: string;
    badgeFg: string;
    markSrc: string;
  }
> = {
  light: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.4)",
    guideFill: "rgba(9, 9, 11, 0.08)",
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  stage: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.4)",
    guideFill: "rgba(9, 9, 11, 0.08)",
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  dark: {
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.48)",
    guideFill: "rgba(255, 255, 255, 0.12)",
    badgeBg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-on-primary"]!,
    markSrc: "/logo-dark.svg",
  },
  accent: {
    bg: IDENTITY_TERRACOTTA_THEME.lightVars["--tone-accent-solid"]!,
    fg: IDENTITY_TERRACOTTA_THEME.lightVars["--tone-ink-on-accent"]!,
    muted: "rgba(255, 255, 255, 0.85)",
    ring: "rgba(255, 255, 255, 0.16)",
    guide: "rgba(255, 255, 255, 0.72)",
    guideFill: "rgba(255, 255, 255, 0.2)",
    badgeBg: "#ffffff",
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    markSrc: "/logo-mono.svg",
  },
};

function IdentityTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-brand", locale);
  const [backdrop, setBackdrop] = React.useState<IdentityBackdrop>("light");
  const [showGuides, setShowGuides] = React.useState(false);
  const surface = BACKDROP_STYLES[backdrop];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "cornerRadius / smoothing",
      value: "7.2 / 30 · 0.60",
      note: t("Apple G² 连续超椭圆外框", "Apple G² continuous squircle"),
    },
    {
      token: "clearspace",
      value: "≥ 0.25× side",
      note: t("32px 标志四周 ≥ 8px 留白", "≥ 8px clearspace on 32px mark"),
    },
    {
      token: "lockup-gap",
      value: "0.375× side",
      note: t("标志与文字标志的视觉间距", "Emblem-to-wordmark optical gap"),
    },
    {
      token: "min-size",
      value: "16px digital · 6mm",
      note: t("导航推荐 24px 或 28px", "24px / 28px recommended in nav"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
            {t("背景", "Ground")}
          </span>
          <div className="tone-no-scrollbar max-w-full overflow-x-auto">
            <ToneSegmentedControl
              ariaLabel={t("切换背景对比", "Switch contrast ground")}
              size="sm"
              value={backdrop}
              onChange={setBackdrop}
              options={[
                { value: "light", label: t("浅色", "Light") },
                { value: "stage", label: t("灰底", "Stage") },
                { value: "dark", label: t("深色", "Dark") },
                { value: "accent", label: t("强调底", "Accent") },
              ]}
            />
          </div>
        </div>
        <ToneSwitch
          checked={showGuides}
          onCheckedChange={setShowGuides}
          label={t("留白标尺", "Clearspace")}
        />
      </SystemControlBar>

      <SystemStageFrame id="brand-lockup" tocLabel={t("标志与留白", "Mark & clearspace")}>
        <div className="space-y-4">
          {/* Live Header Lockup Specimen on Selected Contrast Ground */}
          <div
            style={{
              backgroundColor: surface.bg,
              color: surface.fg,
              boxShadow: `0 0 0 1px ${surface.ring}`,
            }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--tone-radius-lg)] px-5 py-6 transition-colors duration-[var(--tone-dur-control)] sm:px-6"
          >
            <div className="flex items-center">
              <div
                style={{
                  borderColor: showGuides ? surface.guide : "transparent",
                }}
                className="relative inline-flex items-center justify-center rounded-[var(--tone-radius-sm)] border border-dashed p-1.5 transition-[border-color]"
              >
                {showGuides ? (
                  <span
                    style={{ backgroundColor: surface.badgeBg, color: surface.badgeFg }}
                    className="tone-tabular absolute -top-5 left-1/2 -translate-x-1/2 rounded-[4px] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] leading-none font-medium"
                  >
                    0.25×
                  </span>
                ) : null}
                <img
                  src={surface.markSrc}
                  alt={t("Tone UI 标志", "Tone UI emblem")}
                  className="h-7 w-7 shrink-0"
                />
              </div>

              {/* 0.375x Lockup Gap Visualizer (constant width for zero horizontal shift) */}
              <span
                aria-hidden="true"
                style={
                  showGuides ? { backgroundColor: surface.guideFill, color: surface.fg } : undefined
                }
                className="inline-flex h-6 w-[11px] items-center justify-center rounded-[2px] text-[length:calc(12px*var(--tone-font-scale,1))] transition-colors"
                title="0.375×"
              >
                {showGuides ? "·" : ""}
              </span>

              <span className="text-[length:calc(17px*var(--tone-font-scale,1))] leading-none font-semibold tracking-[-0.02em] select-none">
                {TONE_BRAND_HOUSE.systemName}
              </span>
            </div>

            <div
              style={{ color: surface.muted }}
              className="flex items-center gap-5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium"
            >
              <span>{t("组件", "Components")}</span>
              <span style={{ color: surface.fg }}>{t("系统", "System")}</span>
            </div>
          </div>

          {/* Unified 4-Card Downloadable Brand Kit */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BRAND_KIT_ASSETS.map((asset) => (
              <a
                key={asset.id}
                href={asset.file}
                download
                aria-label={(() => {
                  const localizedLabel = t(asset.labelZh, asset.labelEn);
                  return t("下载{labelZh}（{format}）", "Download {labelEn} ({format})", {
                    labelZh: localizedLabel,
                    labelEn: localizedLabel,
                    format: asset.format,
                  });
                })()}
                style={{
                  backgroundColor: asset.bg,
                  color: asset.fg,
                  boxShadow: `0 0 0 1px ${asset.ring}`,
                }}
                className="tone-focus tone-pressable tone-press-card group flex min-w-0 flex-col justify-between gap-5 rounded-[var(--tone-radius-lg)] p-4 transition-transform"
              >
                <div className="flex items-center justify-center pt-3 pb-1">
                  <div
                    style={{ borderColor: showGuides ? asset.guide : "transparent" }}
                    className="inline-flex items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed p-3 transition-[border-color]"
                  >
                    <img src={asset.file} alt="" className="size-12 shrink-0 object-contain" />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
                      {t(asset.labelZh, asset.labelEn)}
                    </div>
                    <div
                      style={{ color: asset.muted }}
                      className="tone-tabular truncate text-[length:calc(12.5px*var(--tone-font-scale,1))]"
                    >
                      {asset.format}
                    </div>
                  </div>
                  <Download
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    style={{ color: asset.muted }}
                    className="mb-0.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-y-0.5"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Min-Size Ladder: 16 / 24 / 32 / 48px */}
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-5 py-5 shadow-[var(--tone-shadow-xs)]">
            <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-4">
              {[
                { px: 16, tagZh: "最小图标", tagEn: "Minimum", variant: "surface" as const },
                { px: 24, tagZh: "导航栏", tagEn: "Navigation", variant: "surface" as const },
                { px: 32, tagZh: "页头", tagEn: "Header", variant: "surface" as const },
                { px: 48, tagZh: "展示", tagEn: "Display", variant: "mono" as const },
              ].map((item) => (
                <div key={item.px} className="flex flex-col items-center gap-2.5">
                  <div
                    style={{ width: item.px, height: item.px }}
                    className="flex items-center justify-center"
                  >
                    <ToneMark className="h-full w-full" variant={item.variant} />
                  </div>
                  <div className="text-center">
                    <div className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {item.px}px
                    </div>
                    <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(item.tagZh, item.tagEn)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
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
  titleZh: string;
  titleEn: string;
  ctaZh: string;
  ctaEn: string;
  doneZh: string;
  doneEn: string;
}[] = [
  {
    value: "empty",
    zh: "空白",
    en: "Empty",
    titleZh: "暂无归档快照",
    titleEn: "No snapshots yet",
    ctaZh: "创建快照",
    ctaEn: "Create snapshot",
    doneZh: "已创建新快照",
    doneEn: "Snapshot created",
  },
  {
    value: "search",
    zh: "搜索",
    en: "Search",
    titleZh: "没有找到相关内容",
    titleEn: "No matches yet",
    ctaZh: "重置筛选",
    ctaEn: "Reset filter",
    doneZh: "已重置筛选条件",
    doneEn: "Filters cleared",
  },
  {
    value: "inbox",
    zh: "收件箱",
    en: "Inbox",
    titleZh: "没有待处理事项",
    titleEn: "Nothing to review",
    ctaZh: "查看归档",
    ctaEn: "View archive",
    doneZh: "已打开归档列表",
    doneEn: "Archive opened",
  },
  {
    value: "offline",
    zh: "离线",
    en: "Offline",
    titleZh: "当前离线",
    titleEn: "You are offline",
    ctaZh: "重新连接",
    ctaEn: "Retry connection",
    doneZh: "正在重新连接…",
    doneEn: "Reconnecting…",
  },
];

function GraphicsTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-brand", locale);
  const { mode } = useGallery();
  const [gridMode, setGridMode] = React.useState<GridMode>("optical");
  const [shadowBorder, setShadowBorder] = React.useState(true);
  const [darkBackdrop, setDarkBackdrop] = React.useState(() => mode === "dark");
  const [reticle, setReticle] = React.useState(true);
  const [emptyVariant, setEmptyVariant] = React.useState<ToneEmptyIllustrationVariant>("empty");
  const [emptyActionNote, setEmptyActionNote] = React.useState<string | null>(null);

  React.useEffect(() => {
    setDarkBackdrop(mode === "dark");
  }, [mode]);

  const activeEmpty =
    EMPTY_VARIANT_OPTIONS.find((item) => item.value === emptyVariant) ?? EMPTY_VARIANT_OPTIONS[0]!;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-shadow-border",
      value: "0 0 0 1px rgba(9,9,11,.065)",
      note: t("浅色底上给截图加描边，防止与画布融在一起", "Light screenshot edge outline"),
    },
    {
      token: ".tone-optical-grid",
      value: "40px · radial mask",
      note: t("40px 淡网格，向外渐隐", "40px radial-faded display grid"),
    },
    {
      token: ".tone-precision-grid",
      value: "24px · 5% hairline",
      note: t("24px 排版对齐细网格", "24px technical drafting grid"),
    },
    {
      token: ".tone-crosshair-corners",
      value: "7px corner reticles",
      note: t("四角对准标记", "Corner registration marks"),
    },
    {
      token: "filter (dark media)",
      value: "brightness(0.94)",
      note: t("深色模式下柔和压暗高亮配图", "Dark-mode image luminance calibration"),
    },
  ];

  const controlBar = (
    <SystemControlBar>
      <div className="tone-no-scrollbar max-w-full overflow-x-auto">
        <ToneSegmentedControl
          ariaLabel={t("选择背景网格", "Select backdrop grid")}
          size="sm"
          value={gridMode}
          onChange={setGridMode}
          options={[
            { value: "none", label: t("无网格", "None") },
            { value: "optical", label: t("淡网格", "Soft grid") },
            { value: "precision", label: t("细网格", "Fine grid") },
          ]}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3.5">
        <ToneSwitch
          checked={shadowBorder}
          onCheckedChange={setShadowBorder}
          label={t("边缘描边", "Edge outline")}
        />
        <ToneSwitch
          checked={darkBackdrop}
          onCheckedChange={setDarkBackdrop}
          label={t("暗底压暗", "Dark dim")}
        />
        <ToneSwitch
          checked={reticle}
          onCheckedChange={setReticle}
          label={t("四角标记", "Corner marks")}
        />
      </div>
    </SystemControlBar>
  );

  const stageContent = (
    <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Product Screenshot Frame on Configurable Grid & Reticle Stage */}
      {/* tone-compliance-ignore:start */}
      <div
        data-tone-mode={darkBackdrop ? "dark" : "light"}
        className={[
          "relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[var(--tone-radius-lg)] p-5 shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-control)] lg:col-span-7",
          darkBackdrop ? "bg-[#0a0a0b]" : "bg-[#fafafa]",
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
              ? darkBackdrop
                ? "0 0 0 1px rgba(255, 255, 255, 0.14), 0 10px 28px -8px rgba(0,0,0,0.55)"
                : "0 0 0 1px rgba(9, 9, 11, 0.08), 0 4px 12px -4px rgba(9, 9, 11, 0.07)"
              : "none",
            filter: darkBackdrop ? "brightness(0.94)" : "none",
          }}
          className="relative z-10 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[#ffffff] text-[#09090b] transition-[box-shadow,filter] duration-[var(--tone-dur-surface)]"
        >
          {/* Mock Window Header */}
          <div className="flex items-center justify-between border-b border-[#e8e8eb] bg-[#fafafa] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
              <span className="size-2 rounded-full bg-[#d4d4d8]" />
            </div>
            <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
              tonenote.app/workspace
            </span>
            <span className="size-2 rounded-full bg-[#bc5215]" />
          </div>

          {/* Mock White-Canvas App Screenshot Interior */}
          <div className="grid grid-cols-12 gap-3 p-3.5">
            <div className="col-span-4 space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
              <div className="h-2 w-12 rounded-full bg-[#09090b]/80" />
              <div className="h-1.5 w-full rounded-full bg-[#e4e4e7]" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#bc5215]/30" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#e4e4e7]" />
            </div>
            <div className="col-span-8 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded-full bg-[#09090b]" />
                <div className="h-4 w-12 rounded-[4px] bg-[#09090b]" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[6px] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("文档", "Docs")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#09090b]">
                    12
                  </div>
                </div>
                <div className="rounded-[6px] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("已完成", "Done")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#1a7e64]">
                    86%
                  </div>
                </div>
                <div className="rounded-[6px] bg-[#fafafa] p-2">
                  <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[#505056]">
                    {t("本周", "This week")}
                  </div>
                  <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[#09090b]">
                    +3
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* tone-compliance-ignore:end */}

      {/* Right: Monochrome Geometric Empty-State Illustration Card */}
      <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
        <ToneEmptyState
          compact
          illustration={emptyVariant}
          title={t(activeEmpty.titleZh, activeEmpty.titleEn)}
          description={emptyActionNote ?? undefined}
          action={
            <ToneButton
              variant="primary"
              size="xs"
              onClick={() => setEmptyActionNote(t(activeEmpty.doneZh, activeEmpty.doneEn))}
            >
              {t(activeEmpty.ctaZh, activeEmpty.ctaEn)}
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
                aria-pressed={active}
                onClick={() => {
                  setEmptyVariant(option.value);
                  setEmptyActionNote(null);
                }}
                className={[
                  "tone-focus flex cursor-pointer flex-col items-center gap-1 rounded-[var(--tone-radius-md)] border px-2 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors",
                  active
                    ? "border-[var(--tone-border-control)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <ToneEmptyIllustration variant={option.value} className="h-7 w-10" />
                <span className="truncate">{t(option.zh, option.en)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="graphics-framing"
        data-system-toc={t("图形与空态", "Graphics & Empty States")}
        className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("图形与空态", "Graphics & Empty States")}
        </h2>
        {controlBar}
        <SystemStageFrame id="graphics-framing-stage">{stageContent}</SystemStageFrame>
        <SystemSpecFooter
          id="reference-tokens-graphics"
          tokensTitle={t("图形与图片变量", "Graphics Tokens")}
          tokens={tokens}
        />
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame
        id="graphics-framing"
        tocLabel={t("截图框架与空态", "Screenshot frame & empty state")}
      >
        {stageContent}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 04 · Craft Standards (品质基准 · 10 项精选标准) — Positive-Only Gold Specimens
 * ========================================================================== */

type CraftCategory = "all" | "visual" | "type" | "interaction";

interface CraftBenchmarkCardProps {
  index: number;
  titleZh: string;
  titleEn: string;
  category: Exclude<CraftCategory, "all">;
  specBadge: string;
  specimen: React.ReactNode;
  action?: React.ReactNode;
  spanFull?: boolean;
  locale: Locale;
}

function CraftBenchmarkCard({
  titleZh,
  titleEn,
  specBadge,
  specimen,
  action,
  spanFull = false,
  locale,
}: CraftBenchmarkCardProps) {
  const t = useLocaleCopy("system-brand", locale);
  return (
    <div
      className={[
        "flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]",
        spanFull ? "md:col-span-2" : "",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
        <span className="min-w-0 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {t(titleZh, titleEn)}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <ToneBadge tone="neutral" className="tone-tabular">
            {specBadge}
          </ToneBadge>
          {action}
        </div>
      </div>

      <div className="flex min-h-[72px] min-w-0 items-center pt-1">
        <div className="w-full min-w-0">{specimen}</div>
      </div>
    </div>
  );
}

export function RedlinesSection({
  locale,
  embedded = false,
}: {
  locale: Locale;
  embedded?: boolean;
}) {
  const t = useLocaleCopy("system-brand", locale);
  const [category, setCategory] = React.useState<CraftCategory>("all");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionMoved, setMotionMoved] = React.useState(false);
  const [focusPreview, setFocusPreview] = React.useState(true);
  const [copyFeedback, setCopyFeedback] = React.useState<string | null>(null);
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

  const cards: readonly Omit<CraftBenchmarkCardProps, "spanFull">[] = [
    // 01. 90 / 9 / 1 Color Restraint
    {
      index: 1,
      category: "visual",
      titleZh: "90 / 9 / 1 色彩分配",
      titleEn: "90 / 9 / 1 color balance",
      specBadge: "90 · 9 · 1",
      locale,
      specimen: (
        <div className="space-y-3">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-surface)] ring-1 ring-[var(--tone-border-subtle)]">
            <span className="h-full w-[90%] bg-[var(--tone-bg-surface)]" />
            <span className="h-full w-[9%] bg-[var(--tone-primary)]" />
            <span className="h-full w-[1%] min-w-[6px] bg-[var(--tone-accent)]" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ToneButton
              variant="primary"
              size="xs"
              onClick={() => setCopyFeedback(t("已触发主操作", "Primary action"))}
            >
              {t("发布版本", "Ship release")}
            </ToneButton>
            <span className="tone-tabular inline-flex items-center gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              <Check
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="text-[var(--tone-accent)]"
              />
              <span>{t("单一视觉焦点", "Single focal accent")}</span>
            </span>
          </div>
        </div>
      ),
    },

    // 02. Concentric Corner Math
    {
      index: 2,
      category: "visual",
      titleZh: "同心圆角几何",
      titleEn: "Concentric corner math",
      specBadge: "16 − 6 = 10px",
      locale,
      specimen: (
        <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-[6px]">
          <div className="flex h-10 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("外 16px · 内 10px", "Outer 16px · Inner 10px")}
            </span>
            <span className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              pad 6px
            </span>
          </div>
        </div>
      ),
    },

    // 03. Solid Layout + Floating Glass Boundary
    {
      index: 3,
      category: "visual",
      titleZh: "实色布局与浮层玻璃",
      titleEn: "Solid layout & overlay glass",
      specBadge: "Opaque · Overlay",
      locale,
      specimen: (
        <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 shadow-[var(--tone-shadow-xs)]">
          <div className="min-w-0">
            <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("实色工作区面板", "Opaque workspace panel")}
            </div>
            <div className="truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              --tone-bg-surface
            </div>
          </div>
          <ToneGlass
            tier="floating"
            rounded="md"
            className="shrink-0 px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            {t("浮层玻璃", "Overlay glass")}
          </ToneGlass>
        </div>
      ),
    },

    // 04. Three-Tier Weight Hierarchy (400 / 500 / 600)
    {
      index: 4,
      category: "type",
      titleZh: "三档字重清晰分层",
      titleEn: "Three-tier weight hierarchy",
      specBadge: "400 · 500 · 600",
      locale,
      specimen: (
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-0.5">
            <div className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("工作区偏好设置", "Workspace preferences")}
            </div>
            <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-secondary)]">
              {t("正文轻盈克制，层级自然清晰", "Crisp optical weight without bloat")}
            </div>
          </div>
          <ToneBadge tone="neutral" className="shrink-0">
            500
          </ToneBadge>
        </div>
      ),
    },

    // 05. Tabular Numbers & True Minus
    {
      index: 5,
      category: "type",
      titleZh: "等宽数字与标准负号",
      titleEn: "Tabular figures & true minus",
      specBadge: "tabular-nums",
      locale,
      specimen: (
        <div className="flex items-center justify-between gap-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 shadow-[var(--tone-shadow-xs)]">
          <div className="space-y-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <div>{t("云端开销", "Cloud spend")}</div>
            <div>{t("季度营收", "Quarterly rev")}</div>
          </div>
          <div className="tone-tabular space-y-1 border-r border-dashed border-[var(--tone-border-strong)] pr-2.5 text-right text-[length:calc(14px*var(--tone-font-scale,1))] font-medium">
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(-1180.5, {
                locale,
                currency: isChineseLocale(locale) ? "CNY" : "USD",
              })}
            </div>
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(8880.0, {
                locale,
                currency: isChineseLocale(locale) ? "CNY" : "USD",
              })}
            </div>
          </div>
        </div>
      ),
    },

    // 06. Width-Locked Loading Button
    {
      index: 6,
      category: "interaction",
      titleZh: "加载时按钮锁定宽度",
      titleEn: "Width-locked button loading",
      specBadge: "0px shift",
      locale,
      action: (
        <ToneButton
          variant="ghost"
          size="icon-sm"
          aria-label={t("演示宽度锁定加载", "Replay width-locked loading")}
          onClick={triggerLoading}
          className="size-7"
        >
          <Play className="size-3" strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
      ),
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
            <ToneButton size="sm" variant="primary" loading={loadingDemo} onClick={triggerLoading}>
              {t("保存变更", "Save changes")}
            </ToneButton>
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
          </div>
          <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {loadingDemo
              ? t("宽度恒定不抖动", "Width stays locked")
              : t("点击体验", "Click to test")}
          </span>
        </div>
      ),
    },

    // 07. Action-Specific Microcopy
    {
      index: 7,
      category: "type",
      titleZh: "动词与对象明确清晰",
      titleEn: "Concrete verb + object copy",
      specBadge: "Verb + Object",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton
              size="xs"
              variant="primary"
              onClick={() => setCopyFeedback(t("已保存密钥配置", "Key settings saved"))}
            >
              {t("保存密钥", "Save key")}
            </ToneButton>
            <ToneButton
              size="xs"
              variant="destructive"
              onClick={() => setCopyFeedback(t("待确认删除密钥", "Confirm key deletion"))}
            >
              {t("删除密钥", "Delete key")}
            </ToneButton>
          </div>
          <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {copyFeedback ?? t("访问密钥", "API Keys")}
          </span>
        </div>
      ),
    },

    // 08. Double-Ring Keyboard Focus
    {
      index: 8,
      category: "interaction",
      titleZh: "双环键盘焦点",
      titleEn: "Double-ring focus",
      specBadge: ":focus-visible",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToneButton
            variant="secondary"
            size="sm"
            onClick={() => setFocusPreview((v) => !v)}
            style={focusPreview ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
          >
            {t("键盘焦点环", "Keyboard focus")}
          </ToneButton>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("2px 间隙 + 4px 焦点环", "2px gap + 4px ring")}
          </span>
        </div>
      ),
    },

    // 09. Crisp <=250ms Motion
    {
      index: 9,
      category: "interaction",
      titleZh: "迅捷阻尼动效",
      titleEn: "Crisp ≤250ms motion",
      specBadge: "160ms / 110ms",
      locale,
      action: (
        <ToneButton
          variant="ghost"
          size="icon-sm"
          aria-label={t("播放动效", "Play motion")}
          onClick={() => setMotionMoved((v) => !v)}
          className="size-7"
        >
          <Play className="size-3" strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
      ),
      specimen: (
        <div className="flex items-center justify-between gap-3">
          <ToneSegmentedControl<"enter" | "exit">
            ariaLabel={t("切换动效相位", "Toggle motion phase")}
            size="sm"
            fullWidth
            value={motionMoved ? "exit" : "enter"}
            onChange={(next) => setMotionMoved(next === "exit")}
            options={[
              { value: "enter", label: t("160ms 进入", "160ms enter") },
              { value: "exit", label: t("110ms 退出", "110ms exit") },
            ]}
          />
        </div>
      ),
    },

    // 10. Pure Obsidian Dark Elevation + 1px Specular Top Rim
    {
      index: 10,
      category: "visual",
      titleZh: "纯黑与 1px 顶高光",
      titleEn: "Obsidian & 1px rim",
      specBadge: "#0a0a0b → #171719",
      locale,
      specimen: (
        /* tone-compliance-ignore:start */
        <div className="rounded-[var(--tone-radius-md)] bg-[#0a0a0b] p-2.5">
          <div
            style={{
              boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
            }}
            className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border border-[#262629] bg-[#171719] px-3.5 py-2.5"
          >
            <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[#fafafa]">
              {t("纯黑浮层表面", "Pure obsidian surface")}
            </span>
            <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[#b4b4ba]">
              1px rim
            </span>
          </div>
        </div>
        /* tone-compliance-ignore:end */
      ),
    },
  ];

  const visibleCards =
    category === "all" ? cards : cards.filter((card) => card.category === category);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-radius-concentric",
      value: "max(R_out − pad, 2px)",
      note: t("嵌套容器同心圆角", "Concentric nested corner math"),
    },
    {
      token: "--tone-shadow-focus",
      value: "2px bg + 4px accent",
      note: t("双层键盘焦点环", "Double-ring keyboard focus halo"),
    },
    {
      token: "--tone-dur-control",
      value: "160ms / Exit 110ms",
      note: t("常规控件动效上限 ≤250ms", "Standard motion cap ≤250ms"),
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px 0 rgba(255, 255, 255, 0.055)",
      note: t("暗色模式 1px 顶高光", "Dark-mode 1px top catchlight"),
    },
  ];

  const hasMotionCards = category === "all" || category === "interaction";

  const controlBar = (
    <SystemControlBar>
      <div className="tone-no-scrollbar max-w-full overflow-x-auto">
        <ToneSegmentedControl
          ariaLabel={t("筛选分类", "Filter by category")}
          size="sm"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: t("全部", "All") },
            { value: "visual", label: t("视觉", "Visual") },
            { value: "type", label: t("排版与文案", "Type & Copy") },
            { value: "interaction", label: t("交互", "Interaction") },
          ]}
        />
      </div>
      {hasMotionCards ? (
        <ToneButton
          variant="secondary"
          size="xs"
          onClick={() => {
            triggerLoading();
            setMotionMoved((v) => !v);
          }}
        >
          <Play className="size-3" />
          <span>{t("演示交互", "Play motion")}</span>
        </ToneButton>
      ) : null}
    </SystemControlBar>
  );

  const benchmarkGrid = (
    <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
      {visibleCards.map((card, idx) => (
        <CraftBenchmarkCard
          key={card.index}
          {...card}
          spanFull={visibleCards.length % 2 === 1 && idx === visibleCards.length - 1}
        />
      ))}
    </div>
  );

  if (embedded) {
    return (
      <section
        id="craft-benchmarks"
        data-system-toc={t("品质基准", "Craft Standards")}
        className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <h2 className="tone-display-heading text-[length:calc(22px*var(--tone-font-scale,1))] leading-[1.24] text-[var(--tone-ink)] sm:text-[length:calc(25px*var(--tone-font-scale,1))]">
          {t("品质基准", "Craft Standards")}
        </h2>
        {controlBar}
        <SystemStageFrame id="craft-benchmarks-stage">{benchmarkGrid}</SystemStageFrame>
        <SystemSpecFooter
          id="reference-tokens-redlines"
          tokensTitle={t("品质基准变量", "Craft Standards Tokens")}
          tokens={tokens}
        />
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame id="craft-benchmarks" tocLabel={t("十项品质基准", "Ten craft benchmarks")}>
        {benchmarkGrid}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function BrandGroupTopic({
  slug,
  locale,
  embedded: _embedded,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "principles":
      return <PrinciplesTopic locale={locale} />;
    case "identity":
      return (
        <IdentityTopic locale={locale}>
          <GraphicsTopic locale={locale} embedded />
        </IdentityTopic>
      );
    default:
      return null;
  }
}
