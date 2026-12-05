import {
  ToneAlert,
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
  ToneCheckbox,
  ToneDialog,
  ToneDropdownMenu,
  ToneInput,
  ToneKbd,
  TonePopover,
  ToneProgress,
  ToneRadioGroup,
  ToneSelect,
  ToneSeparator,
  ToneSkeleton,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  ToneTextarea,
  ToneTooltip,
  ToneTooltipProvider,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Bell, Copy, Download, MoreHorizontal, Search, Settings, Trash2 } from "lucide-react";
import * as React from "react";
import { ToneGlass } from "@/components/tone-chrome";

export type ComponentCategoryId =
  | "core"
  | "form"
  | "feedback"
  | "navigation"
  | "overlay"
  | "data"
  | "glass";

export interface ComponentCategorySpec {
  id: ComponentCategoryId;
  labelZh: string;
  labelEn: string;
}

export const COMPONENT_CATEGORIES: readonly ComponentCategorySpec[] = [
  { id: "core", labelZh: "基础", labelEn: "Core" },
  { id: "form", labelZh: "表单", labelEn: "Form" },
  { id: "feedback", labelZh: "反馈", labelEn: "Feedback" },
  { id: "navigation", labelZh: "导航", labelEn: "Navigation" },
  { id: "overlay", labelZh: "浮层", labelEn: "Overlay" },
  { id: "data", labelZh: "数据", labelEn: "Data" },
  { id: "glass", labelZh: "玻璃材质", labelEn: "Liquid Glass" },
] as const;

export interface ComponentPropRow {
  name: string;
  type: string;
  defaultValue?: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface ComponentDocEntry {
  slug: string;
  name: string;
  exportName: string;
  category: ComponentCategoryId;
  registryItem: string;
  summaryZh: string;
  summaryEn: string;
  code: string;
  props: readonly ComponentPropRow[];
  renderDemo: (locale: Locale) => React.ReactNode;
}

function ButtonDemo({ locale }: { locale: Locale }) {
  const [loading, setLoading] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <ToneButton variant="primary">{locale === "zh" ? "主要按钮" : "Primary"}</ToneButton>
      <ToneButton variant="secondary">{locale === "zh" ? "次要按钮" : "Secondary"}</ToneButton>
      <ToneButton variant="ghost">{locale === "zh" ? "幽灵按钮" : "Ghost"}</ToneButton>
      <ToneButton variant="danger">{locale === "zh" ? "危险操作" : "Danger"}</ToneButton>
      <ToneButton
        variant="primary"
        loading={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 900);
        }}
      >
        {locale === "zh" ? "点击加载" : "Click to Load"}
      </ToneButton>
    </div>
  );
}

function InputDemo({ locale }: { locale: Locale }) {
  const [val, setVal] = React.useState("");
  return (
    <div className="w-full max-w-sm space-y-3">
      <ToneInput
        value={val}
        onChange={(e) => setVal(e.target.value)}
        leadingIcon={<Search className="h-3.5 w-3.5" />}
        trailing={<ToneKbd>⌘K</ToneKbd>}
        clearable
        onClear={() => setVal("")}
        placeholder={locale === "zh" ? "输入关键词过滤..." : "Type to filter..."}
      />
      <ToneInput
        type="password"
        defaultValue="tone-ui-secret"
        togglePassword
        placeholder={locale === "zh" ? "密码输入" : "Password"}
      />
    </div>
  );
}

function TextareaDemo({ locale }: { locale: Locale }) {
  const [text, setText] = React.useState(
    locale === "zh"
      ? "Tone UI 使用高对比语义变量与克制的物理微交互。"
      : "Tone UI pairs high-contrast semantic tokens with restrained spring motion."
  );
  return (
    <div className="w-full max-w-md">
      <ToneTextarea
        rows={3}
        maxLength={160}
        showCount
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={locale === "zh" ? "输入多行说明..." : "Write a note..."}
      />
    </div>
  );
}

function CheckboxDemo({ locale }: { locale: Locale }) {
  const [a, setA] = React.useState(true);
  const [b, setB] = React.useState(false);
  return (
    <div className="space-y-3">
      <ToneCheckbox
        checked={a}
        onCheckedChange={setA}
        label={
          locale === "zh" ? "启用 shadcn 单组件按需同步" : "Enable per-component registry sync"
        }
      />
      <ToneCheckbox
        checked={b}
        onCheckedChange={setB}
        label={locale === "zh" ? "自动注入 CJK 混排护栏" : "Inject CJK mixed typography guardrails"}
      />
    </div>
  );
}

function RadioGroupDemo({ locale }: { locale: Locale }) {
  const [val, setVal] = React.useState<"glass" | "solid" | "auto">("glass");
  return (
    <div className="w-full max-w-sm">
      <ToneRadioGroup
        value={val}
        onValueChange={setVal}
        variant="cards"
        options={[
          {
            value: "glass",
            label: "Liquid Glass",
            meta: locale === "zh" ? "悬浮工具条与浮层折射" : "Refractive floating chrome",
          },
          {
            value: "solid",
            label: "Opaque Solid",
            meta: locale === "zh" ? "高对比实色表面" : "High-contrast crisp surface",
          },
          {
            value: "auto",
            label: "System Adaptive",
            meta: locale === "zh" ? "随系统降低透明度设置降级" : "Honors reduced transparency",
          },
        ]}
      />
    </div>
  );
}

function SwitchDemo({ locale }: { locale: Locale }) {
  const [enabled, setEnabled] = React.useState(true);
  const [reduced, setReduced] = React.useState(false);
  return (
    <div className="space-y-3">
      <ToneSwitch
        checked={enabled}
        onCheckedChange={setEnabled}
        label={locale === "zh" ? "启用实时对比度校验" : "Live contrast verification"}
      />
      <ToneSwitch
        checked={reduced}
        onCheckedChange={setReduced}
        label={locale === "zh" ? "减弱动效（Reduced Motion）" : "Reduced motion"}
      />
    </div>
  );
}

function SliderDemo({ locale }: { locale: Locale }) {
  const [frost, setFrost] = React.useState(48);
  return (
    <div className="w-full max-w-sm">
      <ToneSlider
        value={frost}
        onValueChange={setFrost}
        min={0}
        max={100}
        label={locale === "zh" ? "玻璃雾度" : "Glass Frost"}
        showValue
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}

function SelectDemo({ locale }: { locale: Locale }) {
  const [pkg, setPkg] = React.useState("pnpm");
  return (
    <div className="w-full max-w-xs">
      <ToneSelect
        value={pkg}
        onValueChange={setPkg}
        options={[
          { value: "pnpm", label: "pnpm dlx" },
          { value: "npm", label: "npx (npm)" },
          { value: "yarn", label: "yarn dlx" },
          { value: "bun", label: "bunx --bun" },
        ]}
        placeholder={locale === "zh" ? "选择包管理器" : "Select package manager"}
      />
    </div>
  );
}

function ProgressDemo({ locale }: { locale: Locale }) {
  const [value, setValue] = React.useState(68);
  return (
    <div className="w-full max-w-sm space-y-4">
      <ToneProgress
        value={value}
        tone="primary"
        label={locale === "zh" ? "构建进度" : "Registry build"}
        showValue
      />
      <ToneProgress
        value={Math.min(100, value + 18)}
        tone="success"
        label={locale === "zh" ? "无障碍达标" : "A11y compliance"}
        showValue
      />
      <div className="flex items-center gap-2">
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => setValue((v) => Math.max(10, v - 15))}
        >
          -15%
        </ToneButton>
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => setValue((v) => Math.min(100, v + 15))}
        >
          +15%
        </ToneButton>
      </div>
    </div>
  );
}

function TabsDemo({ locale }: { locale: Locale }) {
  const [tab, setTab] = React.useState<"overview" | "tokens" | "api">("overview");
  return (
    <div className="w-full max-w-md space-y-3">
      <ToneTabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "overview", label: locale === "zh" ? "概览" : "Overview" },
          { value: "tokens", label: "Tokens", badge: 12 },
          { value: "api", label: "Props API" },
        ]}
      />
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-xs text-[var(--tone-ink-muted)]">
        {tab === "overview"
          ? locale === "zh"
            ? "当前选中：概览面板（弹簧胶囊过渡）。"
            : "Active panel: Overview (spring pill indicator)."
          : tab === "tokens"
            ? locale === "zh"
              ? "当前选中：12 组语义 Token 定义。"
              : "Active panel: 12 semantic token groups."
            : locale === "zh"
              ? "当前选中：完整 TypeScript Props API 文档。"
              : "Active panel: Strict TypeScript Props API."}
      </div>
    </div>
  );
}

function DialogDemo({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <ToneButton variant="primary" onClick={() => setOpen(true)}>
        {locale === "zh" ? "打开对话框" : "Open Dialog"}
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title={locale === "zh" ? "发布设计系统版本" : "Publish design system release"}
        description={
          locale === "zh"
            ? "将重新生成单组件 shadcn JSON 清单并同步到边缘缓存。"
            : "This regenerates per-component shadcn JSON manifests and syncs edge cache."
        }
        footer={
          <div className="flex items-center justify-end gap-2">
            <ToneButton variant="secondary" size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton variant="primary" size="sm" onClick={() => setOpen(false)}>
              {locale === "zh" ? "确认发布" : "Confirm"}
            </ToneButton>
          </div>
        }
      >
        <p className="text-sm text-[var(--tone-ink-muted)]">
          {locale === "zh"
            ? "所有现有组件导入路径均保持向后兼容，无破坏性变更。"
            : "All existing component imports remain backwards-compatible with zero breaking changes."}
        </p>
      </ToneDialog>
    </div>
  );
}

function PopoverDemo({ locale }: { locale: Locale }) {
  return (
    <TonePopover
      trigger={
        <ToneButton variant="secondary" size="sm">
          <Bell className="mr-1.5 h-3.5 w-3.5" />
          {locale === "zh" ? "通知偏好" : "Notification prefs"}
        </ToneButton>
      }
    >
      <div className="w-60 space-y-2 p-1">
        <p className="text-xs font-semibold text-[var(--tone-ink)]">
          {locale === "zh" ? "渠道订阅" : "Channels"}
        </p>
        <p className="text-xs text-[var(--tone-ink-muted)]">
          {locale === "zh"
            ? "当 Registry 发布新组件或 Token 变更时推送通知。"
            : "Receive updates when new registry components or tokens ship."}
        </p>
      </div>
    </TonePopover>
  );
}

function TooltipDemo({ locale }: { locale: Locale }) {
  return (
    <ToneTooltipProvider delay={120}>
      <div className="flex items-center gap-3">
        <ToneTooltip content={locale === "zh" ? "复制安装命令" : "Copy install command"}>
          <ToneButton variant="secondary" size="sm">
            <Copy className="mr-1.5 h-3.5 w-3.5" />
            {locale === "zh" ? "悬停查看提示" : "Hover for tooltip"}
          </ToneButton>
        </ToneTooltip>
        <ToneTooltip content={locale === "zh" ? "下载 W3C DTCG JSON" : "Download W3C DTCG JSON"}>
          <ToneButton variant="ghost" size="sm">
            <Download className="h-4 w-4" />
          </ToneButton>
        </ToneTooltip>
      </div>
    </ToneTooltipProvider>
  );
}

function DropdownMenuDemo({ locale }: { locale: Locale }) {
  const [lastAction, setLastAction] = React.useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <ToneDropdownMenu
        trigger={
          <ToneButton variant="secondary" size="sm">
            <MoreHorizontal className="mr-1.5 h-3.5 w-3.5" />
            {locale === "zh" ? "更多操作" : "Actions"}
          </ToneButton>
        }
        items={[
          {
            label: locale === "zh" ? "复制 Registry URL" : "Copy Registry URL",
            icon: <Copy className="h-3.5 w-3.5" />,
            shortcut: "⌘C",
            onSelect: () => setLastAction("Copy URL"),
          },
          {
            label: locale === "zh" ? "偏好设置" : "Preferences",
            icon: <Settings className="h-3.5 w-3.5" />,
            shortcut: "⌘,",
            onSelect: () => setLastAction("Preferences"),
          },
          { type: "separator" },
          {
            label: locale === "zh" ? "移除配置" : "Remove preset",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            destructive: true,
            onSelect: () => setLastAction("Remove"),
          },
        ]}
      />
      {lastAction ? (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-[11px] text-[var(--tone-ink-faint)]"
        >
          Triggered: {lastAction}
        </span>
      ) : null}
    </div>
  );
}

function GlassDemo({ locale }: { locale: Locale }) {
  const [frost, setFrost] = React.useState(32);
  return (
    <div className="w-full max-w-md space-y-4">
      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--tone-accent) 30%, transparent), transparent 55%), radial-gradient(circle at 85% 80%, rgba(16, 185, 129, 0.25), transparent 55%)",
        }}
        className="flex min-h-[150px] items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-5"
      >
        <ToneGlass frost={frost} rounded="xl" interactive className="w-full p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--tone-ink)]">ToneGlass Surface</span>
            <ToneBadge tone="info">{frost}%</ToneBadge>
          </div>
          <p className="mt-1 text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "移动光标查看镜面高光追踪，拖动滑块调节光学雾度。"
              : "Move pointer for specular glint; drag slider to tune frost optics."}
          </p>
        </ToneGlass>
      </div>
      <ToneSlider
        value={frost}
        onValueChange={setFrost}
        min={0}
        max={100}
        label={locale === "zh" ? "光学雾度" : "Frost"}
        showValue
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}

export const COMPONENT_CATALOG: readonly ComponentDocEntry[] = [
  {
    slug: "button",
    name: "Button",
    exportName: "ToneButton",
    category: "core",
    registryItem: "button",
    summaryZh: "高对比主动作与次级触发器，内置按压反馈、加载态与键盘焦点环。",
    summaryEn:
      "High-contrast action trigger with tactile press feedback, loading state, and focus ring.",
    code: `import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex gap-2">
      <ToneButton variant="primary">Primary</ToneButton>
      <ToneButton variant="secondary">Secondary</ToneButton>
      <ToneButton variant="ghost">Ghost</ToneButton>
      <ToneButton variant="danger">Danger</ToneButton>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost" | "danger" | "glass"',
        defaultValue: '"secondary"',
        descriptionZh: "按钮视觉层级与语义角色",
        descriptionEn: "Visual hierarchy and semantic role",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "icon"',
        defaultValue: '"md"',
        descriptionZh: "控件高度与内边距规格",
        descriptionEn: "Control height and horizontal padding",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示内置加载指示并禁用重复提交",
        descriptionEn: "Shows inline spinner and disables clicks",
      },
    ],
    renderDemo: (locale) => <ButtonDemo locale={locale} />,
  },
  {
    slug: "badge",
    name: "Badge",
    exportName: "ToneBadge",
    category: "core",
    registryItem: "badge",
    summaryZh: "紧凑的状态标签与元信息胶囊，支持语义色点与无边框纯文本模式。",
    summaryEn: "Compact status indicator pill supporting semantic dots and plain variant.",
    code: `import { ToneBadge } from "@/components/ui/badge";

export function Example() {
  return (
    <div className="flex gap-2">
      <ToneBadge tone="neutral">Neutral</ToneBadge>
      <ToneBadge tone="info" dot>Info</ToneBadge>
      <ToneBadge tone="success" dot>Online</ToneBadge>
      <ToneBadge tone="warning" dot>Beta</ToneBadge>
      <ToneBadge tone="danger" dot>Error</ToneBadge>
    </div>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "danger" | "ai"',
        defaultValue: '"neutral"',
        descriptionZh: "状态语义色调",
        descriptionEn: "Semantic status tone",
      },
      {
        name: "variant",
        type: '"pill" | "plain"',
        defaultValue: '"pill"',
        descriptionZh: "带边框胶囊或纯文本模式",
        descriptionEn: "Bordered pill or plain inline style",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在文本前渲染 6px 状态圆点",
        descriptionEn: "Renders a 6px status indicator dot",
      },
    ],
    renderDemo: () => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneBadge tone="neutral">Neutral</ToneBadge>
        <ToneBadge tone="info" dot>
          Info
        </ToneBadge>
        <ToneBadge tone="success" dot>
          AA Pass
        </ToneBadge>
        <ToneBadge tone="warning" dot>
          Preview
        </ToneBadge>
        <ToneBadge tone="danger" dot>
          Critical
        </ToneBadge>
        <ToneBadge tone="ai" dot>
          AI Ready
        </ToneBadge>
      </div>
    ),
  },
  {
    slug: "card",
    name: "Card",
    exportName: "ToneCard",
    category: "core",
    registryItem: "card",
    summaryZh: "Opaque 实色内容容器，采用复合子组件结构（Header / Title / Content / Footer）。",
    summaryEn: "Opaque content surface composed with Header, Title, Content, and Footer.",
    code: `import {
  ToneCard,
  ToneCardHeader,
  ToneCardTitle,
  ToneCardContent,
  ToneCardFooter,
} from "@/components/ui/card";

export function Example() {
  return (
    <ToneCard>
      <ToneCardHeader>
        <ToneCardTitle>Token Summary</ToneCardTitle>
      </ToneCardHeader>
      <ToneCardContent>19 single-file shadcn components ready.</ToneCardContent>
      <ToneCardFooter>Updated just now</ToneCardFooter>
    </ToneCard>
  );
}`,
    props: [
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用悬浮边框与微阴影反馈",
        descriptionEn: "Enables hover border & elevation highlight",
      },
    ],
    renderDemo: (locale) => (
      <ToneCard className="w-full max-w-sm">
        <ToneCardHeader>
          <ToneCardTitle>{locale === "zh" ? "设计令牌摘要" : "Token Summary"}</ToneCardTitle>
          <ToneBadge tone="success" dot>
            v11
          </ToneBadge>
        </ToneCardHeader>
        <ToneCardContent>
          <p className="text-sm text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "采用 Opaque 实色表面与 1px 精密描边，保障正文与表单全天候高可读性。"
              : "Opaque solid surface with hairline borders for crisp readability across light & dark modes."}
          </p>
        </ToneCardContent>
        <ToneCardFooter className="justify-between text-xs text-[var(--tone-ink-faint)]">
          <span>W3C DTCG 2025.10</span>
          <ToneButton variant="secondary" size="sm">
            {locale === "zh" ? "查看规范" : "Inspect"}
          </ToneButton>
        </ToneCardFooter>
      </ToneCard>
    ),
  },
  {
    slug: "separator",
    name: "Separator",
    exportName: "ToneSeparator",
    category: "core",
    registryItem: "separator",
    summaryZh: "水平或垂直 1px 语义分割线，带标准 ARIA separator 角色。",
    summaryEn: "Horizontal or vertical 1px hairline divider with ARIA separator role.",
    code: `import { ToneSeparator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="space-y-3">
      <div>Foundations</div>
      <ToneSeparator />
      <div className="flex h-5 items-center gap-3">
        <span>Tokens</span>
        <ToneSeparator orientation="vertical" />
        <span>Components</span>
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        descriptionZh: "分割线排列方向",
        descriptionEn: "Divider orientation",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-sm space-y-3 text-sm text-[var(--tone-ink)]">
        <div className="font-medium">Tone UI Design System</div>
        <ToneSeparator />
        <div className="flex h-5 items-center gap-3 text-xs text-[var(--tone-ink-muted)]">
          <span>{locale === "zh" ? "设计系统" : "Foundations"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "组件库" : "Components"}</span>
          <ToneSeparator orientation="vertical" />
          <span>{locale === "zh" ? "样板房" : "Showcases"}</span>
        </div>
      </div>
    ),
  },
  {
    slug: "kbd",
    name: "Kbd",
    exportName: "ToneKbd",
    category: "core",
    registryItem: "kbd",
    summaryZh: "等宽按键提示微组件，用于快捷键组合与命令面板。",
    summaryEn: "Monospace keycap indicator for keyboard shortcuts and command menus.",
    code: `import { ToneKbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-1.5">
      <ToneKbd>⌘</ToneKbd>
      <ToneKbd>K</ToneKbd>
    </div>
  );
}`,
    props: [
      {
        name: "inverted",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在深色/主色按钮内部反色显示",
        descriptionEn: "Inverted contrast for dark/primary backgrounds",
      },
    ],
    renderDemo: (locale) => (
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--tone-ink-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span>{locale === "zh" ? "快速搜索" : "Quick Search"}</span>
          <ToneKbd>⌘</ToneKbd>
          <ToneKbd>K</ToneKbd>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span>{locale === "zh" ? "切换明暗" : "Toggle Mode"}</span>
          <ToneKbd>⇧</ToneKbd>
          <ToneKbd>D</ToneKbd>
        </span>
      </div>
    ),
  },
  {
    slug: "input",
    name: "Input",
    exportName: "ToneInput",
    category: "form",
    registryItem: "input",
    summaryZh: "单行文本输入框，支持前后置插槽、一键清除、密码显隐与错误态。",
    summaryEn:
      "Single-line text input with leading/trailing slots, clear button, password toggle, and error state.",
    code: `import { ToneInput } from "@/components/ui/input";

export function Example() {
  return <ToneInput clearable placeholder="Search components..." />;
}`,
    props: [
      {
        name: "leadingIcon",
        type: "React.ReactNode",
        descriptionZh: "输入框左侧图标",
        descriptionEn: "Icon rendered before input value",
      },
      {
        name: "clearable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "有值时显示清除按钮",
        descriptionEn: "Shows clear button when non-empty",
      },
      {
        name: "togglePassword",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "密码输入显隐切换",
        descriptionEn: "Toggles password visibility",
      },
      {
        name: "error",
        type: "string | boolean | null",
        descriptionZh: "错误边框与提示文案",
        descriptionEn: "Error border & message",
      },
    ],
    renderDemo: (locale) => <InputDemo locale={locale} />,
  },
  {
    slug: "textarea",
    name: "Textarea",
    exportName: "ToneTextarea",
    category: "form",
    registryItem: "textarea",
    summaryZh: "多行文本域，支持字符计数与校验错误提示。",
    summaryEn: "Multi-line text area with optional character counter and validation styling.",
    code: `import { ToneTextarea } from "@/components/ui/textarea";

export function Example() {
  return <ToneTextarea rows={3} maxLength={160} showCount placeholder="Write a note..." />;
}`,
    props: [
      {
        name: "showCount",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "在右下角显示当前字数/上限",
        descriptionEn: "Displays character count badge",
      },
      {
        name: "error",
        type: "string | boolean | null",
        descriptionZh: "校验错误态",
        descriptionEn: "Validation error state",
      },
    ],
    renderDemo: (locale) => <TextareaDemo locale={locale} />,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    exportName: "ToneCheckbox",
    category: "form",
    registryItem: "checkbox",
    summaryZh: "基于 @base-ui/react/checkbox 构建，支持选中、未选与半选态。",
    summaryEn:
      "Built on @base-ui/react/checkbox with checked, unchecked, and indeterminate states.",
    code: `import { ToneCheckbox } from "@/components/ui/checkbox";

export function Example() {
  const [checked, setChecked] = useState(true);
  return <ToneCheckbox checked={checked} onCheckedChange={setChecked} label="Enable sync" />;
}`,
    props: [
      {
        name: "checked",
        type: 'boolean | "indeterminate"',
        descriptionZh: "受控选中状态",
        descriptionEn: "Controlled checked state",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        descriptionZh: "状态变更回调",
        descriptionEn: "Change callback",
      },
      {
        name: "label",
        type: "string",
        descriptionZh: "关联点击区域标签",
        descriptionEn: "Clickable label text",
      },
    ],
    renderDemo: (locale) => <CheckboxDemo locale={locale} />,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    exportName: "ToneRadioGroup",
    category: "form",
    registryItem: "radio-group",
    summaryZh: "基于 @base-ui/react/radio-group，支持列表模式与高质感卡片单选模式。",
    summaryEn:
      "Built on @base-ui/react/radio-group with both compact list and selectable card layouts.",
    code: `import { ToneRadioGroup } from "@/components/ui/radio-group";

export function Example() {
  const [val, setVal] = useState("glass");
  return (
    <ToneRadioGroup
      value={val}
      onValueChange={setVal}
      variant="cards"
      options={[
        { value: "glass", label: "Liquid Glass" },
        { value: "solid", label: "Opaque Solid" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "ReadonlyArray<ToneRadioOption<T>>",
        descriptionZh: "单选项数组（value / label / meta）",
        descriptionEn: "Radio options array",
      },
      {
        name: "variant",
        type: '"list" | "cards"',
        defaultValue: '"list"',
        descriptionZh: "列表或卡片单选样式",
        descriptionEn: "List or selectable card style",
      },
    ],
    renderDemo: (locale) => <RadioGroupDemo locale={locale} />,
  },
  {
    slug: "switch",
    name: "Switch",
    exportName: "ToneSwitch",
    category: "form",
    registryItem: "switch",
    summaryZh: "基于 @base-ui/react/switch 的即时开关控件，配备弹簧滑块手感。",
    summaryEn: "Instant binary toggle built on @base-ui/react/switch with spring thumb physics.",
    code: `import { ToneSwitch } from "@/components/ui/switch";

export function Example() {
  const [on, setOn] = useState(true);
  return <ToneSwitch checked={on} onCheckedChange={setOn} label="Live contrast check" />;
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        descriptionZh: "受控开关状态",
        descriptionEn: "Controlled toggle state",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        descriptionZh: "状态变更回调",
        descriptionEn: "Toggle callback",
      },
      {
        name: "label",
        type: "string",
        descriptionZh: "开关说明文本",
        descriptionEn: "Accessible label",
      },
    ],
    renderDemo: (locale) => <SwitchDemo locale={locale} />,
  },
  {
    slug: "slider",
    name: "Slider",
    exportName: "ToneSlider",
    category: "form",
    registryItem: "slider",
    summaryZh: "连续数值滑块，支持等宽数值读数、步长与自定义格式化。",
    summaryEn:
      "Continuous range slider with tabular value readout, step control, and custom formatter.",
    code: `import { ToneSlider } from "@/components/ui/slider";

export function Example() {
  const [val, setVal] = useState(48);
  return <ToneSlider value={val} onValueChange={setVal} label="Frost" showValue />;
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前数值",
        descriptionEn: "Controlled numeric value",
      },
      {
        name: "min / max / step",
        type: "number",
        defaultValue: "0 / 100 / 1",
        descriptionZh: "数值边界与步进",
        descriptionEn: "Range bounds and step increment",
      },
      {
        name: "showValue",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "展示实时数值读数",
        descriptionEn: "Displays formatted live value",
      },
    ],
    renderDemo: (locale) => <SliderDemo locale={locale} />,
  },
  {
    slug: "select",
    name: "Select",
    exportName: "ToneSelect",
    category: "form",
    registryItem: "select",
    summaryZh: "基于 @base-ui/react/select 的下拉选择器，带 Liquid Glass 浮层与键盘导航。",
    summaryEn:
      "Dropdown selector built on @base-ui/react/select with Liquid Glass popup and keyboard support.",
    code: `import { ToneSelect } from "@/components/ui/select";

export function Example() {
  const [pm, setPm] = useState("pnpm");
  return (
    <ToneSelect
      value={pm}
      onValueChange={setPm}
      options={[
        { value: "pnpm", label: "pnpm dlx" },
        { value: "npm", label: "npx (npm)" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "当前选中项值",
        descriptionEn: "Selected option value",
      },
      {
        name: "options",
        type: "ReadonlyArray<ToneSelectOption>",
        descriptionZh: "候选项列表",
        descriptionEn: "Selectable options list",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        descriptionZh: "触发器尺寸",
        descriptionEn: "Trigger size",
      },
    ],
    renderDemo: (locale) => <SelectDemo locale={locale} />,
  },
  {
    slug: "alert",
    name: "Alert",
    exportName: "ToneAlert",
    category: "feedback",
    registryItem: "alert",
    summaryZh: "内联语义通知条，支持 neutral / info / success / warning / destructive 五种语义态。",
    summaryEn:
      "Inline semantic callout supporting neutral, info, success, warning, and destructive tones.",
    code: `import { ToneAlert } from "@/components/ui/alert";

export function Example() {
  return (
    <ToneAlert tone="info" title="shadcn Registry Ready">
      Install individual Tone UI components without pulling unused code.
    </ToneAlert>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "info" | "success" | "warning" | "destructive"',
        defaultValue: '"neutral"',
        descriptionZh: "通知语义等级",
        descriptionEn: "Semantic severity tone",
      },
      {
        name: "title",
        type: "string",
        descriptionZh: "通知标题",
        descriptionEn: "Callout heading",
      },
      {
        name: "dismissible",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "允许用户手动关闭",
        descriptionEn: "Shows close action",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md space-y-3">
        <ToneAlert
          tone="info"
          title={locale === "zh" ? "支持单组件按需安装" : "Per-component installation"}
        >
          {locale === "zh"
            ? "直接运行 npx shadcn@latest add 即可将源码拉入项目。"
            : "Run npx shadcn@latest add to copy source directly into your repo."}
        </ToneAlert>
        <ToneAlert
          tone="success"
          title={locale === "zh" ? "WCAG AA 对比度校验通过" : "WCAG AA Contrast Verified"}
        >
          {locale === "zh"
            ? "浅色与暗色极性均已通过自动对比度门禁。"
            : "Both light and dark polarities pass automated contrast gates."}
        </ToneAlert>
      </div>
    ),
  },
  {
    slug: "progress",
    name: "Progress",
    exportName: "ToneProgress",
    category: "feedback",
    registryItem: "progress",
    summaryZh: "带平滑物理过渡的线性进度条，支持等宽百分比读数与多种语义色。",
    summaryEn:
      "Linear progress indicator with smooth motion easing and tabular percentage readout.",
    code: `import { ToneProgress } from "@/components/ui/progress";

export function Example() {
  return <ToneProgress value={68} tone="primary" label="Build" showValue />;
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前进度值",
        descriptionEn: "Current progress value",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        descriptionZh: "最大刻度值",
        descriptionEn: "Maximum scale value",
      },
      {
        name: "tone",
        type: '"primary" | "accent" | "success" | "warning" | "danger"',
        defaultValue: '"primary"',
        descriptionZh: "填充条颜色语义",
        descriptionEn: "Bar semantic tone",
      },
    ],
    renderDemo: (locale) => <ProgressDemo locale={locale} />,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    exportName: "ToneSkeleton",
    category: "feedback",
    registryItem: "skeleton",
    summaryZh: "低噪点加载骨架占位块，匹配卡片、头像与正文行高。",
    summaryEn: "Low-noise loading placeholder matching avatars, headings, and body copy.",
    code: `import { ToneSkeleton } from "@/components/ui/skeleton";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ToneSkeleton className="h-10 w-10" rounded="full" />
      <div className="space-y-2 flex-1">
        <ToneSkeleton className="h-3.5 w-32" />
        <ToneSkeleton className="h-3 w-48" />
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "rounded",
        type: '"sm" | "md" | "lg" | "full"',
        defaultValue: '"md"',
        descriptionZh: "占位块圆角规格",
        descriptionEn: "Border radius preset",
      },
    ],
    renderDemo: () => (
      <div className="flex w-full max-w-sm items-center gap-3.5">
        <ToneSkeleton className="h-11 w-11 shrink-0" rounded="full" />
        <div className="flex-1 space-y-2">
          <ToneSkeleton className="h-3.5 w-32" />
          <ToneSkeleton className="h-3 w-full" />
          <ToneSkeleton className="h-3 w-2/3" />
        </div>
      </div>
    ),
  },
  {
    slug: "tabs",
    name: "Tabs",
    exportName: "ToneTabs",
    category: "navigation",
    registryItem: "tabs",
    summaryZh: "基于 @base-ui/react/tabs 与 motion layoutId 的弹簧分段/下划线选项卡。",
    summaryEn: "Spring-animated segmented or underline tabs built on @base-ui/react/tabs.",
    code: `import { ToneTabs } from "@/components/ui/tabs";

export function Example() {
  const [tab, setTab] = useState("overview");
  return (
    <ToneTabs
      value={tab}
      onChange={setTab}
      items={[
        { value: "overview", label: "Overview" },
        { value: "tokens", label: "Tokens", badge: 12 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneTabItem<T>>",
        descriptionZh: "标签项列表（value / label / badge）",
        descriptionEn: "Tab item definitions",
      },
      {
        name: "variant",
        type: '"segmented" | "underline"',
        defaultValue: '"segmented"',
        descriptionZh: "胶囊分段或底线样式",
        descriptionEn: "Segmented pill or underline rail",
      },
    ],
    renderDemo: (locale) => <TabsDemo locale={locale} />,
  },
  {
    slug: "dialog",
    name: "Dialog",
    exportName: "ToneDialog",
    category: "overlay",
    registryItem: "dialog",
    summaryZh: "基于 @base-ui/react/dialog 的无障碍模态对话框，自动管理焦点陷阱与滚动锁定。",
    summaryEn:
      "Accessible modal dialog built on @base-ui/react/dialog with focus trap and backdrop dismissal.",
    code: `import { ToneDialog } from "@/components/ui/dialog";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <ToneDialog open={open} onClose={() => setOpen(false)} title="Confirm Release">
      Ready to publish per-component manifests.
    </ToneDialog>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制对话框显隐",
        descriptionEn: "Controls dialog visibility",
      },
      {
        name: "onClose",
        type: "() => void",
        descriptionZh: "关闭回调",
        descriptionEn: "Close handler",
      },
      {
        name: "title / description",
        type: "string",
        descriptionZh: "标题与辅助描述（自动绑定 ARIA）",
        descriptionEn: "ARIA-linked title and description",
      },
      {
        name: "maxWidth",
        type: '"sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        descriptionZh: "弹窗最大宽度",
        descriptionEn: "Maximum dialog width",
      },
    ],
    renderDemo: (locale) => <DialogDemo locale={locale} />,
  },
  {
    slug: "popover",
    name: "Popover",
    exportName: "TonePopover",
    category: "overlay",
    registryItem: "popover",
    summaryZh: "基于 @base-ui/react/popover 的悬浮面板，自动定位边界并应用 Liquid Glass。",
    summaryEn: "Anchored floating panel on @base-ui/react/popover with Liquid Glass styling.",
    code: `import { TonePopover } from "@/components/ui/popover";

export function Example() {
  return (
    <TonePopover trigger={<ToneButton variant="secondary">Open</ToneButton>}>
      Popover content
    </TonePopover>
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发元素",
        descriptionEn: "Trigger element",
      },
      {
        name: "side / align",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom" / "start"',
        descriptionZh: "弹出方位与对齐方式",
        descriptionEn: "Placement side and alignment",
      },
    ],
    renderDemo: (locale) => <PopoverDemo locale={locale} />,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    exportName: "ToneTooltip",
    category: "overlay",
    registryItem: "tooltip",
    summaryZh: "轻量延时提示泡，配合 ToneTooltipProvider 实现同组快速连续预览。",
    summaryEn:
      "Lightweight delayed tooltip paired with ToneTooltipProvider for instant group switching.",
    code: `import { ToneTooltip, ToneTooltipProvider } from "@/components/ui/tooltip";

export function Example() {
  return (
    <ToneTooltipProvider>
      <ToneTooltip content="Copy command">
        <ToneButton variant="secondary">Hover me</ToneButton>
      </ToneTooltip>
    </ToneTooltipProvider>
  );
}`,
    props: [
      {
        name: "content",
        type: "React.ReactNode",
        descriptionZh: "提示内容",
        descriptionEn: "Tooltip content",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"top"',
        descriptionZh: "显示方向",
        descriptionEn: "Placement side",
      },
    ],
    renderDemo: (locale) => <TooltipDemo locale={locale} />,
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    exportName: "ToneDropdownMenu",
    category: "overlay",
    registryItem: "dropdown-menu",
    summaryZh: "基于 @base-ui/react/menu 的操作菜单，支持图标、快捷键、分割线与危险项。",
    summaryEn:
      "Action menu on @base-ui/react/menu supporting icons, shortcuts, separators, and danger items.",
    code: `import { ToneDropdownMenu } from "@/components/ui/dropdown-menu";

export function Example() {
  return (
    <ToneDropdownMenu
      trigger={<ToneButton variant="secondary">Actions</ToneButton>}
      items={[
        { label: "Copy URL", shortcut: "⌘C", onSelect: () => {} },
        { type: "separator" },
        { label: "Delete", danger: true, onSelect: () => {} },
      ]}
    />
  );
}`,
    props: [
      {
        name: "trigger",
        type: "React.ReactNode",
        descriptionZh: "触发按钮节点",
        descriptionEn: "Menu trigger node",
      },
      {
        name: "items",
        type: "ReadonlyArray<ToneDropdownMenuItem>",
        descriptionZh: "菜单项与分割线声明",
        descriptionEn: "Menu items and separators",
      },
    ],
    renderDemo: (locale) => <DropdownMenuDemo locale={locale} />,
  },
  {
    slug: "avatar",
    name: "Avatar",
    exportName: "ToneAvatar",
    category: "data",
    registryItem: "avatar",
    summaryZh: "确定性几何纹理头像与头像组，支持在线状态点与多尺寸规格。",
    summaryEn: "Deterministic geometric avatar & avatar group with online status indicators.",
    code: `import { ToneAvatar, ToneAvatarGroup } from "@/components/ui/avatar";

export function Example() {
  return (
    <ToneAvatarGroup>
      <ToneAvatar name="Ada Lovelace" status="online" />
      <ToneAvatar name="Alan Turing" status="away" />
      <ToneAvatar name="Grace Hopper" status="busy" />
    </ToneAvatarGroup>
  );
}`,
    props: [
      {
        name: "name",
        type: "string",
        descriptionZh: "用于首字母与确定性纹理种子",
        descriptionEn: "Display name & deterministic seed",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        descriptionZh: "头像尺寸",
        descriptionEn: "Avatar diameter",
      },
      {
        name: "status",
        type: '"online" | "busy" | "away" | "offline"',
        descriptionZh: "右下角状态点",
        descriptionEn: "Presence status dot",
      },
    ],
    renderDemo: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-2.5">
          <ToneAvatar name="Ada Lovelace" size="sm" status="online" />
          <ToneAvatar name="Alan Turing" size="md" status="away" />
          <ToneAvatar name="Grace Hopper" size="lg" status="busy" />
        </div>
        <ToneAvatarGroup
          size="md"
          items={[
            { name: "Linus Torvalds" },
            { name: "Ken Thompson" },
            { name: "Margaret Hamilton" },
          ]}
        />
      </div>
    ),
  },
  {
    slug: "glass",
    name: "Liquid Glass",
    exportName: "ToneGlass",
    category: "glass",
    registryItem: "base",
    summaryZh: "Tone UI 标志性光学液态玻璃容器：Snell 折射、光标高光追踪与防嵌套自动降级。",
    summaryEn:
      "Signature Liquid Glass surface with Snell refraction, pointer specular glint, and nested degradation.",
    code: `import { ToneGlass } from "@/components/tone-chrome";

export function Example() {
  return (
    <ToneGlass frost={32} rounded="xl" interactive className="p-4">
      Floating Liquid Glass Surface
    </ToneGlass>
  );
}`,
    props: [
      {
        name: "frost",
        type: "number (0–100)",
        defaultValue: "33",
        descriptionZh: "连续光学雾度（Clear → Regular → Frosted → Tinted）",
        descriptionEn: "Continuous optical frost (Clear to Tinted)",
      },
      {
        name: "rounded",
        type: '"md" | "lg" | "xl" | "2xl" | "pill"',
        defaultValue: '"2xl"',
        descriptionZh: "圆角几何形状",
        descriptionEn: "Corner radius shape",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用光标镜面高光追踪",
        descriptionEn: "Enables pointer specular glint",
      },
    ],
    renderDemo: (locale) => <GlassDemo locale={locale} />,
  },
] as const;

export function findComponentEntry(slug?: string): ComponentDocEntry {
  if (!slug) return COMPONENT_CATALOG[0];
  const normalized = slug.toLowerCase();
  return (
    COMPONENT_CATALOG.find(
      (item) => item.slug === normalized || item.exportName.toLowerCase() === normalized
    ) ?? COMPONENT_CATALOG[0]
  );
}
