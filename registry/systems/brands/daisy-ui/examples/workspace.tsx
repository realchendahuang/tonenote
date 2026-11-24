import { Check, Copy, RotateCcw, Search, Sliders } from "lucide-react";
import * as React from "react";
import {
  DsyAlert,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyIcon,
  DsyRoleSwitcher,
  DsyToggle,
  PetalMark,
  type DsyCoreRole,
} from "../primitives";

type CatFilter = "all" | "actions" | "data" | "feedback" | "mockups";

interface CatalogComponent {
  id: string;
  name: { zh: string; en: string };
  classHint: string;
  category: Exclude<CatFilter, "all">;
  role: DsyCoreRole;
  cssSize: string;
  variants: string;
  summary: { zh: string; en: string };
}

const CATALOG_ITEMS: CatalogComponent[] = [
  {
    id: "btn",
    name: { zh: "多态操作按钮", en: "Action Button" },
    classHint: "btn btn-primary",
    category: "actions",
    role: "primary",
    cssSize: "1.4 kB",
    variants: "solid / soft / outline / ghost",
    summary: {
      zh: "内置按压缩放反馈、加载态旋转器与 4 档尺寸修饰符。",
      en: "Built-in active press detent, loading spinner, and 4 responsive sizes.",
    },
  },
  {
    id: "toggle",
    name: { zh: "厚实触感开关", en: "Tactile Toggle" },
    classHint: "toggle toggle-accent",
    category: "actions",
    role: "accent",
    cssSize: "0.9 kB",
    variants: "primary / secondary / accent",
    summary: {
      zh: "纯 CSS 复选框驱动，支持平滑圆滑块位移与键盘焦点环。",
      en: "Pure CSS checkbox switch with smooth thumb travel and crisp focus halo.",
    },
  },
  {
    id: "stat",
    name: { zh: "指标统计面板", en: "Stat Tiles" },
    classHint: "stats shadow bg-base-100",
    category: "data",
    role: "secondary",
    cssSize: "0.7 kB",
    variants: "horizontal / vertical",
    summary: {
      zh: "紧凑数字指标组，自动对齐趋势说明、图标徽标与同比涨幅。",
      en: "Compact KPI stat block with tabular numerals, figures, and trend deltas.",
    },
  },
  {
    id: "chat",
    name: { zh: "双向对话气泡", en: "Chat Bubbles" },
    classHint: "chat chat-end chat-bubble-primary",
    category: "feedback",
    role: "primary",
    cssSize: "1.1 kB",
    variants: "chat-start / chat-end",
    summary: {
      zh: "带尖角尾部、头像、时间戳与已读回执的即时消息对话组件。",
      en: "Conversational message bubbles with tails, timestamps, and delivery receipts.",
    },
  },
  {
    id: "mockup-browser",
    name: { zh: "浏览器窗口样机", en: "Browser Mockup" },
    classHint: "mockup-browser border bg-base-300",
    category: "mockups",
    role: "neutral",
    cssSize: "0.8 kB",
    variants: "toolbar / dark-chrome",
    summary: {
      zh: "内置三色窗口控制点与地址栏容器，无需截图即可嵌入真实交互组件。",
      en: "Native traffic-light toolbar and address bar frame for live interactive demos.",
    },
  },
  {
    id: "mockup-code",
    name: { zh: "终端代码样机", en: "Terminal Code Mockup" },
    classHint: "mockup-code bg-neutral",
    category: "mockups",
    role: "neutral",
    cssSize: "0.6 kB",
    variants: "data-prefix / highlight",
    summary: {
      zh: "使用 data-prefix 渲染 $ 命令行提示符或行号高亮，适合安装指引与 CLI 输出。",
      en: "Renders $-prefixed shell commands and highlighted output lines with zero JS.",
    },
  },
];

export default function DaisyUiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [role, setRole] = React.useState<DsyCoreRole>("primary");
  const [radiusPreset, setRadiusPreset] = React.useState<"playful" | "balanced" | "sharp">(
    "balanced"
  );
  const [cat, setCat] = React.useState<CatFilter>("all");
  const [query, setQuery] = React.useState("");
  const [previewLoading, setPreviewLoading] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const radiusVars = (
    radiusPreset === "playful"
      ? { "--dsy-radius-box": "18px", "--dsy-radius-field": "14px" }
      : radiusPreset === "sharp"
        ? { "--dsy-radius-box": "4px", "--dsy-radius-field": "4px" }
        : { "--dsy-radius-box": "12px", "--dsy-radius-field": "8px" }
  ) as React.CSSProperties;

  const filtered = CATALOG_ITEMS.filter((item) => {
    const okCat = cat === "all" || item.category === cat;
    const q = query.trim().toLowerCase();
    const okQ =
      q.length === 0 ||
      item.name.en.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.classHint.toLowerCase().includes(q);
    return okCat && okQ;
  });

  const handleCopy = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
        ...radiusVars,
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PetalMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-extrabold tracking-[-0.025em] sm:text-xl">
                {isZh ? "petalUI 主题生成器与组件目录" : "Theme Generator & Component Studio"}
              </h1>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-xs">
                {isZh
                  ? "实时调整当前主题主色与圆角尺度，按分类检索组件并一键复制类名。"
                  : "Tune active theme accent and corner radii live, filter components, and copy class snippets."}
              </p>
            </div>
          </div>
          <DsyBadge tone={role} variant="soft" dot>
            {role} · {radiusPreset}
          </DsyBadge>
        </header>

        {/* Live Theme Controls + Real-Time Component Preview */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <DsyCard
            title={isZh ? "主题配色与圆角" : "Theme & Corner Controls"}
            action={<Sliders size={14} style={{ color: "var(--dsy-primary-ink)" }} />}
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              <DsyRoleSwitcher value={role} onChange={setRole} locale={locale} />

              <div className="space-y-1.5">
                <div className="text-xs font-bold">{isZh ? "圆角风格" : "Corner Style"}</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "playful", zh: "圆润 18px", en: "Playful" },
                      { id: "balanced", zh: "标准 12px", en: "Balanced" },
                      { id: "sharp", zh: "利落 4px", en: "Sharp" },
                    ] as const
                  ).map((r) => (
                    <DsyButton
                      key={r.id}
                      tone={radiusPreset === r.id ? role : "neutral"}
                      variant={radiusPreset === r.id ? "solid" : "outline"}
                      size="sm"
                      onClick={() => setRadiusPreset(r.id)}
                    >
                      {isZh ? r.zh : r.en}
                    </DsyButton>
                  ))}
                </div>
              </div>

              <div style={{ borderColor: "var(--dsy-divider)" }} className="border-t pt-3">
                <DsyToggle
                  checked={previewLoading}
                  onChange={setPreviewLoading}
                  tone={role}
                  label={isZh ? "预览按钮加载态 (loading)" : "Preview loading state"}
                />
              </div>
            </div>
          </DsyCard>

          <DsyCard
            title={isZh ? "实时组件预览舞台" : "Live Component Preview"}
            action={<DsyBadge tone={role}>Live</DsyBadge>}
            className="lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <DsyButton tone={role} loading={previewLoading}>
                  {isZh ? "实心主按钮" : "Solid Action"}
                </DsyButton>
                <DsyButton tone={role} variant="soft" loading={previewLoading}>
                  {isZh ? "柔底按钮" : "Soft Button"}
                </DsyButton>
                <DsyButton tone={role} variant="outline">
                  {isZh ? "线框按钮" : "Outline"}
                </DsyButton>
                <DsyButton tone={role} variant="ghost">
                  {isZh ? "幽灵按钮" : "Ghost"}
                </DsyButton>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <DsyBadge tone="primary">primary</DsyBadge>
                <DsyBadge tone="secondary">secondary</DsyBadge>
                <DsyBadge tone="accent">accent</DsyBadge>
                <DsyBadge tone="success" variant="soft" dot>
                  success
                </DsyBadge>
                <DsyBadge tone="warning" variant="soft" dot>
                  warning
                </DsyBadge>
                <DsyBadge tone="error" variant="soft" dot>
                  error
                </DsyBadge>
              </div>

              <DsyAlert tone="info" title={isZh ? "主题变量已实时生效" : "Theme Tokens Applied"}>
                {isZh
                  ? `当前全部按钮、圆角 (${radiusPreset}) 与卡片边框均已同步更新，可直接导出至 Tailwind v4 CSS。`
                  : `All buttons, badges, and ${radiusPreset} corner radii updated live and ready to export to Tailwind v4.`}
              </DsyAlert>
            </div>
          </DsyCard>
        </div>

        {/* Searchable Component Directory */}
        <DsyCard
          eyebrow={isZh ? "组件目录" : "COMPONENT DIRECTORY"}
          title={
            isZh
              ? `已匹配 ${filtered.length} / ${CATALOG_ITEMS.length} 个组件`
              : `${filtered.length} of ${CATALOG_ITEMS.length} Components`
          }
          action={
            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--dsy-base-200)",
                  borderColor: "var(--dsy-border-strong)",
                  borderRadius: "var(--dsy-radius-field)",
                }}
                className="dsy-focus flex h-8 items-center gap-2 border px-2.5"
              >
                <Search size={13} style={{ color: "var(--dsy-ink-muted)" }} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索组件名或类名…" : "Filter by name or class…"}
                  aria-label={isZh ? "检索组件" : "Search components"}
                  className="w-36 bg-transparent text-xs outline-none sm:w-44"
                />
              </div>
              <div className="flex flex-wrap gap-1">
                {(["all", "actions", "data", "feedback", "mockups"] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    style={{
                      backgroundColor:
                        cat === c ? "var(--dsy-primary-soft)" : "var(--dsy-base-200)",
                      color: cat === c ? "var(--dsy-primary-ink)" : "var(--dsy-ink-secondary)",
                      borderRadius: "var(--dsy-radius-field)",
                    }}
                    className="dsy-ctrl dsy-focus cursor-pointer px-2.5 py-1 text-[11px] font-bold capitalize"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          }
        >
          {filtered.length === 0 ? (
            <div className="space-y-3 py-4">
              <DsyAlert tone="warning" title={isZh ? "没有匹配的组件" : "No Matching Components"}>
                {isZh
                  ? "请尝试清空搜索词或切换回全部分类。"
                  : "Try clearing your search input or switching back to all categories."}
              </DsyAlert>
              <DsyButton
                tone={role}
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCat("all");
                }}
              >
                <DsyIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清空筛选" : "Clear Filters"}</span>
              </DsyButton>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      borderColor: "var(--dsy-divider)",
                      color: "var(--dsy-ink-muted)",
                    }}
                    className="border-b text-[11px] font-bold uppercase"
                  >
                    <th className="py-2.5 pr-3">{isZh ? "组件" : "Component"}</th>
                    <th className="px-3 py-2.5">{isZh ? "核心类名" : "Class Snippet"}</th>
                    <th className="px-3 py-2.5">{isZh ? "变体支持" : "Modifiers"}</th>
                    <th className="px-3 py-2.5 text-right">{isZh ? "CSS 体积" : "CSS Gzip"}</th>
                    <th className="py-2.5 pl-3 text-right">{isZh ? "复制" : "Copy"}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr
                      key={item.id}
                      style={{ borderColor: "var(--dsy-divider)" }}
                      className="border-b last:border-b-0"
                    >
                      <td className="py-3 pr-3">
                        <div className="font-bold">{item.name[locale]}</div>
                        <div style={{ color: "var(--dsy-ink-muted)" }} className="text-[11px]">
                          {item.summary[locale]}
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <code
                          style={{
                            backgroundColor: "var(--dsy-base-200)",
                            borderRadius: "var(--dsy-radius-field)",
                            fontFamily: "var(--dsy-font-mono)",
                          }}
                          className="px-2 py-1 text-[11px] font-semibold"
                        >
                          {item.classHint}
                        </code>
                      </td>
                      <td
                        style={{ color: "var(--dsy-ink-secondary)" }}
                        className="px-3 py-3 text-[11px] whitespace-nowrap"
                      >
                        {item.variants}
                      </td>
                      <td
                        style={{ fontFamily: "var(--dsy-font-mono)" }}
                        className="dsy-tabular px-3 py-3 text-right font-semibold whitespace-nowrap"
                      >
                        {item.cssSize}
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        <DsyButton
                          tone={copiedId === item.id ? "success" : role}
                          variant="soft"
                          size="sm"
                          onClick={() => handleCopy(item.id)}
                        >
                          <DsyIcon icon={copiedId === item.id ? Check : Copy} size="xs" />
                          <span>
                            {copiedId === item.id
                              ? isZh
                                ? "已复制"
                                : "Copied"
                              : isZh
                                ? "复制"
                                : "Copy"}
                          </span>
                        </DsyButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </DsyCard>
      </div>
    </div>
  );
}
