import {
  TONE_ANIMATED_ICONS,
  ToneAnimatedIcon,
  ToneAspectRatio,
  ToneBadge,
  ToneButton,
  ToneButtonGroup,
  ToneCard,
  ToneCardContent,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
  ToneCopyButton,
  ToneIcon,
  ToneInput,
  ToneKbd,
  ToneLabel,
  ToneScrollArea,
  ToneSeparator,
  ToneStatefulButton,
  ToneToggle,
  ToneToggleGroup,
  ToneToolbar,
  ToneToolbarButton,
  ToneToolbarGroup,
  ToneToolbarSeparator,
  type ToneIconWeight,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bell,
  Bold,
  Bookmark,
  Heart,
  Italic,
  Link2,
  Pin,
  Redo2,
  Shield,
  Sparkles,
  Underline,
  Undo2,
} from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

function ButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="w-full max-w-xl space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <ToneButton variant="primary">{isZh ? "主按钮" : "Primary"}</ToneButton>
        <ToneButton variant="glass">{isZh ? "液态玻璃" : "Glass"}</ToneButton>
        <ToneButton variant="outline">{isZh ? "描边" : "Outline"}</ToneButton>
        <ToneButton variant="secondary">{isZh ? "次要" : "Secondary"}</ToneButton>
        <ToneButton variant="ghost">{isZh ? "幽灵" : "Ghost"}</ToneButton>
        <ToneButton variant="destructive">{isZh ? "删除" : "Delete"}</ToneButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-[var(--tone-border-subtle)] pt-3.5">
        <ToneButton variant="primary" size="sm">
          Small
        </ToneButton>
        <ToneButton variant="outline" size="md">
          Medium
        </ToneButton>
        <ToneButton variant="outline" size="lg">
          Large
        </ToneButton>
        <ToneButton
          variant="primary"
          loading={loading}
          onClick={() => {
            setLoading(true);
            window.setTimeout(() => setLoading(false), 1100);
          }}
        >
          {loading ? (isZh ? "发布中" : "Shipping") : isZh ? "触发加载态" : "Run loading"}
        </ToneButton>
      </div>
    </div>
  );
}

function ButtonGroupDemo({ locale }: { locale: Locale }) {
  const [active, setActive] = React.useState<"day" | "week" | "month">("week");
  return (
    <div className="flex flex-col items-center gap-3">
      <ToneButtonGroup attached>
        <ToneButton
          variant={active === "day" ? "primary" : "outline"}
          size="sm"
          onClick={() => setActive("day")}
        >
          {locale === "zh" ? "日" : "Day"}
        </ToneButton>
        <ToneButton
          variant={active === "week" ? "primary" : "outline"}
          size="sm"
          onClick={() => setActive("week")}
        >
          {locale === "zh" ? "周" : "Week"}
        </ToneButton>
        <ToneButton
          variant={active === "month" ? "primary" : "outline"}
          size="sm"
          onClick={() => setActive("month")}
        >
          {locale === "zh" ? "月" : "Month"}
        </ToneButton>
      </ToneButtonGroup>
      <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">range: {active}</span>
    </div>
  );
}

function BadgeDemo({ locale }: { locale: Locale }) {
  const [variant, setVariant] = React.useState<"soft" | "outline" | "solid">("soft");
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] p-0.5">
        {(["soft", "outline", "solid"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs font-medium transition-colors",
              variant === v
                ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneBadge tone="neutral" variant={variant}>
          {locale === "zh" ? "中性" : "Neutral"}
        </ToneBadge>
        <ToneBadge tone="accent" variant={variant}>
          Accent
        </ToneBadge>
        <ToneBadge tone="success" variant={variant} dot>
          {locale === "zh" ? "正常" : "Active"}
        </ToneBadge>
        <ToneBadge tone="warning" variant={variant}>
          {locale === "zh" ? "待处理" : "Pending"}
        </ToneBadge>
        <ToneBadge tone="danger" variant={variant}>
          {locale === "zh" ? "异常" : "Failed"}
        </ToneBadge>
        <ToneBadge tone="ai" variant={variant}>
          AI
        </ToneBadge>
      </div>
    </div>
  );
}

function CardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [upgraded, setUpgraded] = React.useState(false);
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <ToneCard>
        <ToneCardHeader>
          <ToneCardTitle>{isZh ? "项目配额" : "Workspace Quota"}</ToneCardTitle>
          <ToneBadge tone="neutral">Default</ToneBadge>
        </ToneCardHeader>
        <ToneCardContent className="space-y-1.5 text-sm text-[var(--tone-ink-secondary)]">
          <div className="flex items-center justify-between">
            <span>{isZh ? "存储空间" : "Storage"}</span>
            <span className="tone-tabular font-medium text-[var(--tone-ink)]">
              {upgraded ? "14.2 / 200 GB" : "14.2 / 50 GB"}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
            <span>{isZh ? "边缘带宽" : "Bandwidth"}</span>
            <span className="tone-tabular">1.8 TB</span>
          </div>
        </ToneCardContent>
        <ToneCardFooter className="flex justify-end gap-2">
          <ToneButton variant="outline" size="sm" onClick={() => setUpgraded(false)}>
            {isZh ? "重置" : "Reset"}
          </ToneButton>
          <ToneButton variant="primary" size="sm" onClick={() => setUpgraded(true)}>
            {upgraded ? (isZh ? "已升级" : "Upgraded") : isZh ? "升级" : "Upgrade"}
          </ToneButton>
        </ToneCardFooter>
      </ToneCard>

      <ToneCard elevated interactive>
        <ToneCardHeader>
          <ToneCardTitle>{isZh ? "交互抬升卡" : "Interactive Elevated"}</ToneCardTitle>
          <ToneBadge tone="accent" dot>
            Hover
          </ToneBadge>
        </ToneCardHeader>
        <ToneCardContent className="space-y-1.5 text-sm text-[var(--tone-ink-secondary)]">
          <div className="flex items-center justify-between">
            <span>API Key</span>
            <code className="font-mono text-xs text-[var(--tone-ink)]">sk_live_•••8a2f</code>
          </div>
          <div className="text-xs text-[var(--tone-ink-muted)]">
            {isZh ? "悬停观察微阴影与边框响应" : "Hover to feel crisp rim elevation"}
          </div>
        </ToneCardContent>
        <ToneCardFooter className="text-xs text-[var(--tone-ink-faint)]">
          {isZh ? "更新于 2 天前" : "Updated 2d ago"}
        </ToneCardFooter>
      </ToneCard>
    </div>
  );
}

function ToggleDemo({ locale }: { locale: Locale }) {
  const [pinned, setPinned] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <ToneToggle pressed={pinned} onPressedChange={setPinned} variant="outline">
        <Pin className="h-3.5 w-3.5" />
        <span>{locale === "zh" ? (pinned ? "已置顶" : "置顶") : pinned ? "Pinned" : "Pin"}</span>
      </ToneToggle>
      <ToneToggle pressed={italic} onPressedChange={setItalic} variant="default" ariaLabel="Italic">
        <Italic className="h-3.5 w-3.5" />
      </ToneToggle>
    </div>
  );
}

function ToggleGroupDemo({ locale }: { locale: Locale }) {
  const [align, setAlign] = React.useState<string[]>(["left"]);
  const [marks, setMarks] = React.useState<string[]>(["bold"]);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ToneToggleGroup
        value={align}
        onValueChange={(next) => next.length > 0 && setAlign(next)}
        ariaLabel={locale === "zh" ? "对齐方式" : "Alignment"}
        items={[
          { value: "left", icon: <AlignLeft className="h-3.5 w-3.5" />, ariaLabel: "Left" },
          { value: "center", icon: <AlignCenter className="h-3.5 w-3.5" />, ariaLabel: "Center" },
          { value: "right", icon: <AlignRight className="h-3.5 w-3.5" />, ariaLabel: "Right" },
        ]}
      />
      <ToneToggleGroup
        multiple
        value={marks}
        onValueChange={setMarks}
        ariaLabel={locale === "zh" ? "文本格式" : "Formatting"}
        items={[
          { value: "bold", icon: <Bold className="h-3.5 w-3.5" />, ariaLabel: "Bold" },
          { value: "italic", icon: <Italic className="h-3.5 w-3.5" />, ariaLabel: "Italic" },
          {
            value: "underline",
            icon: <Underline className="h-3.5 w-3.5" />,
            ariaLabel: "Underline",
          },
        ]}
      />
    </div>
  );
}

function ToolbarDemo({ locale }: { locale: Locale }) {
  const [bold, setBold] = React.useState(true);
  const [italic, setItalic] = React.useState(false);
  const [linked, setLinked] = React.useState(false);
  const [historyStep, setHistoryStep] = React.useState(3);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToneToolbar ariaLabel={locale === "zh" ? "编辑工具栏" : "Formatting toolbar"}>
        <ToneToolbarGroup>
          <ToneToolbarButton
            aria-label={locale === "zh" ? "撤销" : "Undo"}
            onClick={() => setHistoryStep((s) => Math.max(0, s - 1))}
          >
            <Undo2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton
            aria-label={locale === "zh" ? "重做" : "Redo"}
            onClick={() => setHistoryStep((s) => s + 1)}
          >
            <Redo2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
        <ToneToolbarSeparator />
        <ToneToolbarGroup>
          <ToneToolbarButton active={bold} onClick={() => setBold((v) => !v)} aria-label="Bold">
            <Bold className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton
            active={italic}
            onClick={() => setItalic((v) => !v)}
            aria-label="Italic"
          >
            <Italic className="h-3.5 w-3.5" />
          </ToneToolbarButton>
          <ToneToolbarButton active={linked} onClick={() => setLinked((v) => !v)} aria-label="Link">
            <Link2 className="h-3.5 w-3.5" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
      </ToneToolbar>

      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2 text-xs text-[var(--tone-ink)]">
        <span
          className={[
            bold ? "font-semibold" : "",
            italic ? "italic" : "",
            linked ? "text-[var(--tone-accent-ink)] underline" : "",
          ].join(" ")}
        >
          Tone UI Optical Primitives
        </span>
        <span className="ml-2 font-mono text-[10px] text-[var(--tone-ink-faint)]">
          rev #{historyStep}
        </span>
      </div>
    </div>
  );
}

/**
 * Pure monochrome Swiss architectural proportion viewfinder — zero clipart SVG.
 */
function AspectRatioDemo() {
  const [ratio, setRatio] = React.useState<"16/9" | "4/3" | "21/9">("16/9");
  const numeric = ratio === "16/9" ? 16 / 9 : ratio === "4/3" ? 4 / 3 : 21 / 9;

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] p-0.5">
          {(["16/9", "4/3", "21/9"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 font-mono text-xs font-medium transition-colors",
                ratio === r
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <ToneAspectRatio
        ratio={numeric}
        className="tone-precision-grid tone-crosshair-corners relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
      >
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full text-[var(--tone-border-strong)]"
          aria-hidden="true"
        >
          <line x1="0" y1="0" x2="320" y2="180" stroke="currentColor" strokeWidth="0.75" />
          <line x1="320" y1="0" x2="0" y2="180" stroke="currentColor" strokeWidth="0.75" />
          <rect
            x="40"
            y="24"
            width="240"
            height="132"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeWidth="0.75"
          />
        </svg>
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/95 px-3 py-1 text-sm font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            {ratio.replace("/", " : ")}
          </span>
        </div>
      </ToneAspectRatio>
    </div>
  );
}

function StatefulButtonDemo({ locale }: { locale: Locale }) {
  const [status, setStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const trigger = () => {
    if (status === "loading") return;
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), 1500);
    }, 850);
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToneStatefulButton
        status={status}
        onClick={trigger}
        idleLabel={locale === "zh" ? "发布版本" : "Publish release"}
        loadingLabel={locale === "zh" ? "发布中..." : "Publishing..."}
        successLabel={locale === "zh" ? "已发布" : "Published"}
        errorLabel={locale === "zh" ? "失败" : "Failed"}
      />
      <ToneButton variant="outline" size="sm" onClick={() => setStatus("error")}>
        {locale === "zh" ? "模拟失败" : "Simulate error"}
      </ToneButton>
    </div>
  );
}

/**
 * Restored full 24 Spring Animated Icons + 3 Optical Icon Weights wall from orig showcase.tsx.
 */
function AnimatedIconDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [iconWeight, setIconWeight] = React.useState<ToneIconWeight>("duotone");
  const [activeAnimIcons, setActiveAnimIcons] = React.useState<Partial<Record<string, boolean>>>({
    bookmark: true,
    heart: true,
    sparkles: true,
  });

  const weightSpecimens = [
    { id: "bell", label: isZh ? "通知" : "Bell", icon: Bell },
    { id: "bookmark", label: isZh ? "收藏" : "Bookmark", icon: Bookmark },
    { id: "heart", label: isZh ? "喜欢" : "Heart", icon: Heart },
    { id: "shield", label: isZh ? "安全" : "Shield", icon: Shield },
    { id: "sparkles", label: "AI", icon: Sparkles },
  ];

  return (
    <div className="w-full space-y-5">
      {/* Optical Icon Weight Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          {weightSpecimens.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--tone-ink)]"
            >
              <ToneIcon icon={item.icon} size="md" weight={iconWeight} />
              <span className="text-[var(--tone-ink-muted)]">{item.label}</span>
            </span>
          ))}
        </div>
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] p-0.5">
          {(["outline", "duotone", "filled"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setIconWeight(w)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-mono text-[11px] font-medium transition-colors",
                iconWeight === w
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Full 24 Spring Animated Icons Wall */}
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {TONE_ANIMATED_ICONS.map(({ name, component: IconComp }) => {
          const isOn = activeAnimIcons[name] ?? false;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isOn}
              onClick={() => setActiveAnimIcons((prev) => ({ ...prev, [name]: !prev[name] }))}
              className={[
                "tone-focus tone-hover-card flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-lg)] border py-3 transition-colors",
                isOn
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <IconComp size={18} active={isOn} />
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="max-w-full truncate px-1 text-[10px] text-[var(--tone-ink-faint)]"
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const CORE_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "button",
    name: "Button",
    nameZh: "按钮",
    exportName: "ToneButton",
    category: "core",
    registryItem: "button",
    keywords: ["btn", "action", "submit", "loading", "glass", "cta", "按钮", "操作"],
    code: `import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ToneButton variant="primary">Primary</ToneButton>
      <ToneButton variant="glass">Glass</ToneButton>
      <ToneButton variant="outline">Outline</ToneButton>
      <ToneButton variant="secondary">Secondary</ToneButton>
      <ToneButton variant="ghost">Ghost</ToneButton>
      <ToneButton variant="destructive">Delete</ToneButton>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "glass" | "secondary" | "outline" | "ghost" | "destructive"',
        defaultValue: '"primary"',
        descriptionZh: "按钮视觉样式（含招牌液态玻璃变体）。",
        descriptionEn: "Visual style variant including Liquid Glass.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultValue: '"md"',
        descriptionZh: "按钮尺寸。",
        descriptionEn: "Button size scale.",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示加载动画并禁用交互。",
        descriptionEn: "Show spinner and disable interaction.",
      },
    ],
    renderDemo: (locale) => <ButtonDemo locale={locale} />,
    renderThumbnail: (locale) => (
      <div className="flex items-center gap-2">
        <ToneButton variant="primary" size="sm">
          {locale === "zh" ? "主按钮" : "Primary"}
        </ToneButton>
        <ToneButton variant="glass" size="sm">
          {locale === "zh" ? "玻璃" : "Glass"}
        </ToneButton>
        <ToneButton variant="outline" size="sm">
          {locale === "zh" ? "描边" : "Outline"}
        </ToneButton>
      </div>
    ),
  },
  {
    slug: "button-group",
    name: "Button Group",
    nameZh: "按钮组",
    exportName: "ToneButtonGroup",
    category: "core",
    registryItem: "button-group",
    keywords: ["group", "attached", "split", "按钮组", "组合"],
    code: `import { ToneButton } from "@/components/ui/button";
import { ToneButtonGroup } from "@/components/ui/button-group";

export function Example() {
  return (
    <ToneButtonGroup attached>
      <ToneButton variant="outline" size="sm">Day</ToneButton>
      <ToneButton variant="primary" size="sm">Week</ToneButton>
      <ToneButton variant="outline" size="sm">Month</ToneButton>
    </ToneButtonGroup>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "排列方向。",
        descriptionEn: "Group orientation.",
      },
      {
        name: "attached",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否无缝贴合并共享边框圆角。",
        descriptionEn: "Join adjacent button borders.",
      },
    ],
    renderDemo: (locale) => <ButtonGroupDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneButtonGroup attached>
        <ToneButton variant="outline" size="sm">
          Day
        </ToneButton>
        <ToneButton variant="primary" size="sm">
          Week
        </ToneButton>
        <ToneButton variant="outline" size="sm">
          Month
        </ToneButton>
      </ToneButtonGroup>
    ),
  },
  {
    slug: "badge",
    name: "Badge",
    nameZh: "徽章",
    exportName: "ToneBadge",
    category: "core",
    registryItem: "badge",
    keywords: ["tag", "pill", "status", "chip", "徽章", "标签", "状态"],
    code: `import { ToneBadge } from "@/components/ui/badge";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <ToneBadge tone="neutral">Neutral</ToneBadge>
      <ToneBadge tone="success" dot>Active</ToneBadge>
      <ToneBadge tone="warning" variant="outline">Pending</ToneBadge>
      <ToneBadge tone="danger" variant="solid">Failed</ToneBadge>
      <ToneBadge tone="ai">AI</ToneBadge>
    </div>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "accent" | "success" | "warning" | "danger" | "info" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "语义色调。",
        descriptionEn: "Semantic color tone.",
      },
      {
        name: "variant",
        type: '"soft" | "outline" | "solid"',
        defaultValue: '"soft"',
        descriptionZh: "柔和填充、描边或实色形态。",
        descriptionEn: "Surface style.",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示前置状态圆点。",
        descriptionEn: "Render leading status dot.",
      },
    ],
    renderDemo: (locale) => <BadgeDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <ToneBadge tone="success" dot>
          Active
        </ToneBadge>
        <ToneBadge tone="warning" variant="outline">
          Pending
        </ToneBadge>
        <ToneBadge tone="accent">v12</ToneBadge>
      </div>
    ),
  },
  {
    slug: "card",
    name: "Card",
    nameZh: "卡片",
    exportName: "ToneCard",
    category: "core",
    registryItem: "card",
    keywords: ["container", "panel", "surface", "box", "卡片", "容器"],
    wideStage: true,
    code: `import {
  ToneCard,
  ToneCardHeader,
  ToneCardTitle,
  ToneCardContent,
  ToneCardFooter,
} from "@/components/ui/card";

export function Example() {
  return (
    <ToneCard elevated interactive className="w-full max-w-sm">
      <ToneCardHeader>
        <ToneCardTitle>API Key</ToneCardTitle>
      </ToneCardHeader>
      <ToneCardContent>sk_live_••••••••8a2f</ToneCardContent>
      <ToneCardFooter>Updated 2d ago</ToneCardFooter>
    </ToneCard>
  );
}`,
    props: [
      {
        name: "elevated",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用浮起阴影层次。",
        descriptionEn: "Apply elevated shadow.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用悬浮边框与抬升反馈。",
        descriptionEn: "Enable hover elevation feedback.",
      },
    ],
    renderDemo: (locale) => <CardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[var(--tone-ink)]">Quota</span>
          <ToneBadge tone="success" dot>
            OK
          </ToneBadge>
        </div>
        <div className="mt-1.5 font-mono text-[10px] text-[var(--tone-ink-muted)]">
          14.2 / 50 GB
        </div>
      </div>
    ),
  },
  {
    slug: "separator",
    name: "Separator",
    nameZh: "分割线",
    exportName: "ToneSeparator",
    category: "core",
    registryItem: "separator",
    keywords: ["divider", "hr", "line", "rule", "分割线", "分隔"],
    code: `import { ToneSeparator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="w-full max-w-xs space-y-3 text-sm">
      <div className="font-medium">Tone UI</div>
      <ToneSeparator />
      <div className="flex h-4 items-center gap-3 text-xs">
        <span>Tokens</span>
        <ToneSeparator orientation="vertical" />
        <span>Components</span>
        <ToneSeparator orientation="vertical" />
        <span>Showcases</span>
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "水平或垂直分割方向。",
        descriptionEn: "Separator orientation.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "自定义间距与颜色类。",
        descriptionEn: "Optional custom class name.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-[var(--tone-ink)]">Tone UI v12</div>
          <p className="text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "纯中性建筑平面与 Base UI 无障碍原语体系。"
              : "Pure neutral architecture on Base UI primitives."}
          </p>
        </div>
        <ToneSeparator className="my-3.5" />
        <div className="flex h-4 items-center gap-3 text-xs font-medium text-[var(--tone-ink-secondary)]">
          <span>{locale === "zh" ? "设计变量" : "Tokens"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "组件库" : "Components"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "样板房" : "Showcases"}</span>
        </div>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="font-semibold text-[var(--tone-ink)]">Tone UI</div>
        <ToneSeparator className="my-2" />
        <div className="flex h-3.5 items-center gap-2 text-[var(--tone-ink-muted)]">
          <span>Tokens</span>
          <ToneSeparator orientation="vertical" />
          <span>API</span>
          <ToneSeparator orientation="vertical" />
          <span>CLI</span>
        </div>
      </div>
    ),
  },
  {
    slug: "kbd",
    name: "Kbd",
    nameZh: "快捷键",
    exportName: "ToneKbd",
    category: "core",
    registryItem: "kbd",
    keywords: ["shortcut", "keycap", "hotkey", "keyboard", "快捷键", "按键"],
    code: `import { ToneKbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <ToneKbd>⌘</ToneKbd>
      <ToneKbd>K</ToneKbd>
      <ToneKbd inverted>Enter</ToneKbd>
    </div>
  );
}`,
    props: [
      {
        name: "inverted",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "深底反白高对比样式。",
        descriptionEn: "Inverted contrast styling.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "键帽符号或快捷键文本。",
        descriptionEn: "Keycap label.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xs divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 shadow-[var(--tone-shadow-xs)]">
        {[
          {
            label: locale === "zh" ? "全局指令面板" : "Command palette",
            keys: ["⌘", "K"],
            inverted: false,
          },
          {
            label: locale === "zh" ? "快速切换文件" : "Quick switch",
            keys: ["⇧", "⌘", "P"],
            inverted: false,
          },
          {
            label: locale === "zh" ? "执行选中命令" : "Run command",
            keys: ["Enter"],
            inverted: true,
          },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2.5 text-xs">
            <span className="text-[var(--tone-ink-secondary)]">{row.label}</span>
            <span className="inline-flex items-center gap-1">
              {row.keys.map((k) => (
                <ToneKbd key={k} inverted={row.inverted}>
                  {k}
                </ToneKbd>
              ))}
            </span>
          </div>
        ))}
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-40 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Search</span>
          <span className="inline-flex gap-0.5">
            <ToneKbd>⌘</ToneKbd>
            <ToneKbd>K</ToneKbd>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[var(--tone-ink-muted)]">Submit</span>
          <ToneKbd inverted>↵</ToneKbd>
        </div>
      </div>
    ),
  },
  {
    slug: "label",
    name: "Label",
    nameZh: "标签",
    exportName: "ToneLabel",
    category: "core",
    registryItem: "label",
    keywords: ["form", "caption", "required", "field", "标签", "表单标签"],
    code: `import { ToneLabel } from "@/components/ui/label";
import { ToneInput } from "@/components/ui/input";

export function Example() {
  return (
    <div className="w-full max-w-xs space-y-1.5">
      <ToneLabel htmlFor="email" required>Email</ToneLabel>
      <ToneInput id="email" placeholder="name@example.com" />
    </div>
  );
}`,
    props: [
      {
        name: "required",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "标记必填星号。",
        descriptionEn: "Display required indicator.",
      },
      {
        name: "optionalLabel",
        type: "string",
        descriptionZh: "可选字段提示文案。",
        descriptionEn: "Optional suffix label.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm space-y-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-1.5">
          <ToneLabel htmlFor="demo-label-email" required>
            {locale === "zh" ? "工作邮箱" : "Work email"}
          </ToneLabel>
          <ToneInput id="demo-label-email" defaultValue="dev@tonenote.dev" />
        </div>
        <div className="space-y-1.5">
          <ToneLabel
            htmlFor="demo-label-note"
            optionalLabel={locale === "zh" ? "可选" : "Optional"}
          >
            {locale === "zh" ? "备注说明" : "Release note"}
          </ToneLabel>
          <ToneInput
            id="demo-label-note"
            placeholder={locale === "zh" ? "仅团队成员可见" : "Visible to team members"}
          />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-40 space-y-1.5 text-left">
        <ToneLabel required>{locale === "zh" ? "工作邮箱" : "Work email"}</ToneLabel>
        <ToneInput defaultValue="dev@tone.dev" readOnly />
      </div>
    ),
  },
  {
    slug: "copy-button",
    name: "Copy Button",
    nameZh: "复制按钮",
    exportName: "ToneCopyButton",
    category: "core",
    registryItem: "copy-button",
    keywords: ["clipboard", "copy", "snippet", "复制", "剪贴板"],
    code: `import { ToneCopyButton } from "@/components/ui/copy-button";

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <ToneCopyButton value="npx shadcn@latest add @tone/button" />
      <ToneCopyButton value="sk_live_94f2" variant="ghost" />
    </div>
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "点击后写入剪贴板的文本。",
        descriptionEn: "Text copied to clipboard.",
      },
      {
        name: "variant",
        type: '"ghost" | "outline" | "secondary"',
        defaultValue: '"outline"',
        descriptionZh: "按钮样式。",
        descriptionEn: "Button style variant.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md space-y-2.5">
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 shadow-[var(--tone-shadow-xs)]">
          <code className="truncate font-mono text-xs text-[var(--tone-ink)]">
            npx shadcn@latest add @tone/button
          </code>
          <ToneCopyButton
            value="npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json"
            size="sm"
            locale={locale}
          />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
          <code className="truncate font-mono text-xs text-[var(--tone-ink-secondary)]">
            sk_live_tonenote_94f2a8c
          </code>
          <ToneCopyButton
            value="sk_live_tonenote_94f2a8c"
            variant="ghost"
            size="sm"
            locale={locale}
          />
        </div>
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 shadow-[var(--tone-shadow-xs)]">
        <span className="truncate font-mono text-[10px] text-[var(--tone-ink-muted)]">
          @tone/ui
        </span>
        <ToneCopyButton value="@tone/ui" size="sm" variant="ghost" locale={locale} />
      </div>
    ),
  },
  {
    slug: "stateful-button",
    name: "Stateful Button",
    nameZh: "多态按钮",
    exportName: "ToneStatefulButton",
    category: "core",
    registryItem: "primitives",
    keywords: ["async", "loading", "success", "submit", "状态按钮", "异步"],
    code: `import { ToneStatefulButton } from "@/components/tone/primitives";

export function Example() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "success">("idle");
  return (
    <ToneStatefulButton
      status={status}
      idleLabel="Publish"
      loadingLabel="Publishing..."
      successLabel="Published"
      onClick={() => {
        setStatus("loading");
        setTimeout(() => setStatus("success"), 800);
      }}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"idle" | "loading" | "success" | "error"',
        defaultValue: '"idle"',
        descriptionZh: "当前异步执行状态。",
        descriptionEn: "Current async button state.",
      },
      {
        name: "idleLabel",
        type: "string",
        descriptionZh: "默认状态文案。",
        descriptionEn: "Default idle label.",
      },
    ],
    renderDemo: (locale) => <StatefulButtonDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex items-center gap-1.5">
        <ToneStatefulButton status="idle" idleLabel="Publish" />
      </div>
    ),
  },
  {
    slug: "toggle",
    name: "Toggle",
    nameZh: "切换按钮",
    exportName: "ToneToggle",
    category: "core",
    registryItem: "toggle",
    keywords: ["pressed", "button", "pin", "format", "切换按钮", "按压"],
    code: `import { ToneToggle } from "@/components/ui/toggle";
import { Pin } from "lucide-react";

export function Example() {
  return (
    <ToneToggle defaultPressed variant="outline">
      <Pin className="h-3.5 w-3.5" />
      Pinned
    </ToneToggle>
  );
}`,
    props: [
      {
        name: "pressed",
        type: "boolean",
        descriptionZh: "受控按下状态。",
        descriptionEn: "Controlled pressed state.",
      },
      {
        name: "variant",
        type: '"default" | "outline" | "ghost"',
        defaultValue: '"default"',
        descriptionZh: "外观变体。",
        descriptionEn: "Visual variant.",
      },
    ],
    renderDemo: (locale) => <ToggleDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex items-center gap-2">
        <ToneToggle defaultPressed variant="outline" size="sm">
          <Pin className="h-3 w-3" />
          <span>Pinned</span>
        </ToneToggle>
        <ToneToggle variant="default" size="sm" ariaLabel="Italic">
          <Italic className="h-3 w-3" />
        </ToneToggle>
      </div>
    ),
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    nameZh: "切换按钮组",
    exportName: "ToneToggleGroup",
    category: "core",
    registryItem: "toggle-group",
    keywords: ["segmented", "format", "align", "multiple", "切换组", "排版"],
    code: `import { ToneToggleGroup } from "@/components/ui/toggle-group";
import { AlignLeft, AlignCenter, AlignRight } from "lucide-react";

export function Example() {
  return (
    <ToneToggleGroup
      defaultValue={["left"]}
      items={[
        { value: "left", icon: <AlignLeft className="h-3.5 w-3.5" />, ariaLabel: "Left" },
        { value: "center", icon: <AlignCenter className="h-3.5 w-3.5" />, ariaLabel: "Center" },
        { value: "right", icon: <AlignRight className="h-3.5 w-3.5" />, ariaLabel: "Right" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneToggleGroupOption>",
        descriptionZh: "切换项列表。",
        descriptionEn: "Toggle items definition.",
      },
      {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否允许多选。",
        descriptionEn: "Allow multiple pressed items.",
      },
    ],
    renderDemo: (locale) => <ToggleGroupDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneToggleGroup
        defaultValue={["bold"]}
        size="sm"
        items={[
          { value: "bold", icon: <Bold className="h-3 w-3" />, ariaLabel: "Bold" },
          { value: "italic", icon: <Italic className="h-3 w-3" />, ariaLabel: "Italic" },
          { value: "underline", icon: <Underline className="h-3 w-3" />, ariaLabel: "Underline" },
        ]}
      />
    ),
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    nameZh: "工具栏",
    exportName: "ToneToolbar",
    category: "core",
    registryItem: "toolbar",
    keywords: ["editor", "actions", "bar", "roving", "工具栏", "编辑器"],
    code: `import {
  ToneToolbar,
  ToneToolbarGroup,
  ToneToolbarButton,
  ToneToolbarSeparator,
} from "@/components/ui/toolbar";
import { Bold, Italic, Undo2, Redo2 } from "lucide-react";

export function Example() {
  return (
    <ToneToolbar>
      <ToneToolbarGroup>
        <ToneToolbarButton aria-label="Undo"><Undo2 className="h-3.5 w-3.5" /></ToneToolbarButton>
        <ToneToolbarButton aria-label="Redo"><Redo2 className="h-3.5 w-3.5" /></ToneToolbarButton>
      </ToneToolbarGroup>
      <ToneToolbarSeparator />
      <ToneToolbarGroup>
        <ToneToolbarButton active aria-label="Bold"><Bold className="h-3.5 w-3.5" /></ToneToolbarButton>
        <ToneToolbarButton aria-label="Italic"><Italic className="h-3.5 w-3.5" /></ToneToolbarButton>
      </ToneToolbarGroup>
    </ToneToolbar>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "工具栏布局方向。",
        descriptionEn: "Toolbar orientation.",
      },
      {
        name: "surface",
        type: '"solid" | "glass"',
        defaultValue: '"solid"',
        descriptionZh: "实色或液态玻璃材质表面。",
        descriptionEn: "Toolbar surface material.",
      },
    ],
    renderDemo: (locale) => <ToolbarDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneToolbar>
        <ToneToolbarGroup>
          <ToneToolbarButton aria-label="Undo">
            <Undo2 className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton active aria-label="Bold">
            <Bold className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton aria-label="Italic">
            <Italic className="h-3 w-3" />
          </ToneToolbarButton>
          <ToneToolbarButton aria-label="Link">
            <Link2 className="h-3 w-3" />
          </ToneToolbarButton>
        </ToneToolbarGroup>
      </ToneToolbar>
    ),
  },
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    nameZh: "宽高比容器",
    exportName: "ToneAspectRatio",
    category: "core",
    registryItem: "aspect-ratio",
    keywords: ["ratio", "media", "video", "16:9", "frame", "宽高比", "比例"],
    code: `import { ToneAspectRatio } from "@/components/ui/aspect-ratio";

export function Example() {
  return (
    <div className="w-full max-w-sm">
      <ToneAspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl border">
        <div className="flex h-full items-center justify-center font-mono text-xs">
          16 : 9
        </div>
      </ToneAspectRatio>
    </div>
  );
}`,
    props: [
      {
        name: "ratio",
        type: "number",
        defaultValue: "16 / 9",
        descriptionZh: "宽与高的比值（如 16/9、4/3、21/9）。",
        descriptionEn: "Width divided by height.",
      },
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "自适应铺满容器的媒体或画布内容。",
        descriptionEn: "Media element filling the aspect frame.",
      },
    ],
    renderDemo: () => <AspectRatioDemo />,
    renderThumbnail: () => (
      <div className="tone-precision-grid relative flex h-20 w-36 items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]">
        <svg
          viewBox="0 0 144 80"
          className="absolute inset-0 h-full w-full text-[var(--tone-border-strong)]"
          aria-hidden="true"
        >
          <line x1="0" y1="0" x2="144" y2="80" stroke="currentColor" strokeWidth="0.75" />
          <line x1="144" y1="0" x2="0" y2="80" stroke="currentColor" strokeWidth="0.75" />
        </svg>
        <span className="relative z-10 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--tone-ink)]">
          16 : 9
        </span>
      </div>
    ),
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    nameZh: "滚动容器",
    exportName: "ToneScrollArea",
    category: "core",
    registryItem: "scroll-area",
    keywords: ["scrollbar", "overflow", "viewport", "scroll", "滚动条", "滚动区域"],
    code: `import { ToneScrollArea } from "@/components/ui/scroll-area";

export function Example() {
  return (
    <ToneScrollArea className="h-44 w-full max-w-xs rounded-lg border p-3">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="py-1.5 text-xs">Release v12.{10 - i}.0</div>
      ))}
    </ToneScrollArea>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "both"',
        defaultValue: '"vertical"',
        descriptionZh: "滚动条方向。",
        descriptionEn: "Scrollable axes.",
      },
      {
        name: "scrollbarVisibility",
        type: '"hover" | "always" | "auto"',
        defaultValue: '"hover"',
        descriptionZh: "滚动条显示时机。",
        descriptionEn: "Scrollbar visibility policy.",
      },
    ],
    renderDemo: (locale) => {
      const releases = [
        {
          ver: "v12.0.4",
          note: locale === "zh" ? "Snell 折射管线精修" : "Snell refraction optics",
          tag: "latest",
        },
        {
          ver: "v12.0.3",
          note: locale === "zh" ? "单文件 ToneField 落地" : "Single-file ToneField",
          tag: "2d",
        },
        {
          ver: "v12.0.2",
          note: locale === "zh" ? "移动端 ActionSheet 屏内隔离" : "Contained ActionSheet",
          tag: "4d",
        },
        {
          ver: "v12.0.1",
          note: locale === "zh" ? "同心圆角公式变量" : "Concentric radius tokens",
          tag: "6d",
        },
        {
          ver: "v12.0.0",
          note: locale === "zh" ? "Base UI 1.9 全面迁移" : "Base UI 1.9 foundation",
          tag: "1w",
        },
        {
          ver: "v11.9.4",
          note: locale === "zh" ? "Web Audio 微声学引擎" : "Micro-acoustics engine",
          tag: "2w",
        },
        {
          ver: "v11.9.2",
          note: locale === "zh" ? "2000 行虚拟滚动表格" : "Virtual data grid",
          tag: "3w",
        },
      ];
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2 text-xs">
            <span className="font-medium text-[var(--tone-ink)]">
              {locale === "zh" ? "版本记录" : "Changelog"}
            </span>
            <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">7 releases</span>
          </div>
          <ToneScrollArea className="h-44 w-full">
            <div className="divide-y divide-[var(--tone-border-subtle)] px-3.5 py-1">
              {releases.map((r) => (
                <div key={r.ver} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="font-mono font-medium text-[var(--tone-ink)]">{r.ver}</div>
                    <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                      {r.note}
                    </div>
                  </div>
                  <span
                    className={[
                      "shrink-0 font-mono text-[10px]",
                      r.tag === "latest"
                        ? "text-[var(--tone-accent-ink)]"
                        : "text-[var(--tone-ink-faint)]",
                    ].join(" ")}
                  >
                    {r.tag}
                  </span>
                </div>
              ))}
            </div>
          </ToneScrollArea>
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="relative h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 font-mono text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex justify-between py-0.5 text-[var(--tone-ink)]">
          <span>v12.0.4</span>
          <span className="text-[var(--tone-accent-ink)]">latest</span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-muted)]">
          <span>v12.0.3</span>
          <span>2d</span>
        </div>
        <div className="flex justify-between py-0.5 text-[var(--tone-ink-faint)]">
          <span>v12.0.2</span>
          <span>4d</span>
        </div>
        <span className="absolute top-2 right-1 h-8 w-1 rounded-full bg-[var(--tone-ink-faint)]/65" />
      </div>
    ),
  },
  {
    slug: "animated-icon",
    name: "Animated Icon",
    nameZh: "微动效图标",
    exportName: "ToneAnimatedIcon",
    category: "core",
    registryItem: "icons",
    keywords: ["icon", "svg", "motion", "spring", "lucide", "图标", "动效图标"],
    wideStage: true,
    code: `import { ToneAnimatedIcon, TONE_ANIMATED_ICONS } from "@/components/tone/icons";

export function Example() {
  return <ToneAnimatedIcon name="sparkles" size={20} active />;
}`,
    props: [
      {
        name: "name",
        type: "ToneAnimatedIconName",
        descriptionZh: "内置 24 款微动效图标名称。",
        descriptionEn: "Built-in animated icon identifier.",
      },
      {
        name: "active",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "触发激活态路径动画。",
        descriptionEn: "Trigger active state animation.",
      },
    ],
    renderDemo: (locale) => <AnimatedIconDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid grid-cols-4 gap-2">
        {(["bell", "sparkles", "heart", "zap"] as const).map((name) => (
          <span
            key={name}
            className="flex h-9 w-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            <ToneAnimatedIcon name={name} size={15} active={name === "sparkles"} />
          </span>
        ))}
      </div>
    ),
  },
];
