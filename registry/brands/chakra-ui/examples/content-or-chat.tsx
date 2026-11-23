import { CheckCircle2, Code2, MessageSquare, Send, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  ChakraBadge,
  ChakraButton,
  type ChakraButtonVariant,
  ChakraCard,
  ChakraSegmented,
  type ChakraSize,
  ChakraSwitch,
  KinetixMark,
} from "../primitives";

interface A11yComment {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  body: { zh: string; en: string };
  approved?: boolean;
}

const INITIAL_COMMENTS: A11yComment[] = [
  {
    id: "chk-rev-1",
    author: "Nadia Chen",
    role: { zh: "无障碍架构师", en: "A11y Architect" },
    time: "09:40",
    body: {
      zh: "已将亮色 solid 按钮主色收敛至 teal.700 (#0F766E, 5.47:1 AA)，同时保留经典松石绿 #319795 与 #0D9488 负责焦点环与图标强调。",
      en: "Calibrated Light solid buttons to teal.700 (#0F766E, 5.47:1 AA) while retaining #319795 and #0D9488 for focus rings and graphic marks.",
    },
    approved: true,
  },
  {
    id: "chk-rev-2",
    author: "Taro Sato",
    role: { zh: "设计系统负责人", en: "Design Systems Lead" },
    time: "10:15",
    body: {
      zh: "暗色 Zinc 表面按 #09090B → #111114 → #18181B 分层，surface 变体用 #0D2B2A 底配 #5EEAD4 字色，对比度达到 10.17:1。",
      en: "Dark Zinc steps cleanly from #09090B to #111114 and #18181B; surface recipes pair #5EEAD4 on #0D2B2A at 10.17:1 AAA.",
    },
    approved: true,
  },
];

export default function ChakraContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<"solid" | "subtle" | "surface" | "outline">(
    "surface"
  );
  const [size, setSize] = React.useState<ChakraSize>("md");
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const [comments, setComments] = React.useState<A11yComment[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `chk-rev-${Date.now()}`,
        author: isZh ? "当前评审者" : "Active Reviewer",
        role: { zh: "前端工程师", en: "Frontend Engineer" },
        time: "10:52",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  const tokenReadout: Record<
    "solid" | "subtle" | "surface" | "outline",
    { bg: string; fg: string; border: string }
  > = {
    solid: { bg: "--chk-primary", fg: "--chk-ink-on-primary", border: "--chk-primary" },
    subtle: { bg: "--chk-primary-soft", fg: "--chk-primary-ink-soft", border: "transparent" },
    surface: {
      bg: "--chk-primary-soft",
      fg: "--chk-primary-ink-soft",
      border: "--chk-primary-border",
    },
    outline: { bg: "transparent", fg: "--chk-primary-ink", border: "--chk-primary-border-strong" },
  };

  const activeTokens = tokenReadout[variant];

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          borderColor: "var(--chk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "defineRecipe 演练场与无障碍评审" : "defineRecipe Playground & A11y Review"}
            </span>
          </div>
          <ChakraBadge tone="teal" variant="surface">
            RFC-151 · WCAG 2.1 AA
          </ChakraBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Recipe Sandbox */}
          <ChakraCard variant="elevated" className="space-y-5 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders size={16} style={{ color: "var(--chk-primary-ink)" }} />
                <h1 className="text-base font-bold">
                  {isZh ? "交互式 Recipe 组合沙箱" : "Interactive Recipe Sandbox"}
                </h1>
              </div>
              <ChakraBadge tone="purple" variant="subtle">
                defineRecipe
              </ChakraBadge>
            </div>

            {/* Live Stage */}
            <div
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
              }}
              className="flex min-h-[120px] flex-col items-center justify-center gap-3 border p-6"
            >
              <ChakraButton
                variant={variant as ChakraButtonVariant}
                size={size}
                loading={loading}
                disabled={disabled}
              >
                <Sparkles size={14} />
                <span>{isZh ? "发布组件令牌" : "Publish Token Recipe"}</span>
              </ChakraButton>
              <span
                style={{ color: "var(--chk-ink-muted)", fontFamily: "var(--chk-font-mono)" }}
                className="text-[11px]"
              >
                {`<ChakraButton variant="${variant}" size="${size}" />`}
              </span>
            </div>

            {/* Controls */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--chk-ink-secondary)" }}
                  className="text-xs font-semibold"
                >
                  {isZh ? "Recipe 变体（Variant）" : "Recipe Variant"}
                </div>
                <ChakraSegmented
                  ariaLabel="Recipe variant"
                  value={variant}
                  onChange={setVariant}
                  options={[
                    { value: "solid", label: "solid" },
                    { value: "subtle", label: "subtle" },
                    { value: "surface", label: "surface" },
                    { value: "outline", label: "outline" },
                  ]}
                />
              </div>

              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--chk-ink-secondary)" }}
                  className="text-xs font-semibold"
                >
                  {isZh ? "尺寸标尺（Size）" : "Size Scale"}
                </div>
                <ChakraSegmented
                  ariaLabel="Button size"
                  value={size}
                  onChange={setSize}
                  options={[
                    { value: "xs", label: "xs" },
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ChakraSwitch
                  checked={loading}
                  onChange={setLoading}
                  label={isZh ? "异步加载态" : "Loading"}
                />
                <ChakraSwitch
                  checked={disabled}
                  onChange={setDisabled}
                  label={isZh ? "禁用态" : "Disabled"}
                />
              </div>
            </div>

            {/* Live Token Readout */}
            <div
              style={{
                backgroundColor: "var(--chk-bg-canvas)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
                fontFamily: "var(--chk-font-mono)",
              }}
              className="space-y-1.5 border p-3.5 text-xs"
            >
              <div
                style={{ color: "var(--chk-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-semibold"
              >
                <Code2 size={13} />
                <span>{isZh ? "实时绑定语义变量" : "Resolved Semantic CSS Variables"}</span>
              </div>
              <div>
                <span style={{ color: "var(--chk-ink-muted)" }}>background: </span>
                <span style={{ color: "var(--chk-primary-ink)" }}>{activeTokens.bg}</span>
              </div>
              <div>
                <span style={{ color: "var(--chk-ink-muted)" }}>color: </span>
                <span style={{ color: "var(--chk-primary-ink)" }}>{activeTokens.fg}</span>
              </div>
              <div>
                <span style={{ color: "var(--chk-ink-muted)" }}>border-color: </span>
                <span style={{ color: "var(--chk-primary-ink)" }}>{activeTokens.border}</span>
              </div>
            </div>
          </ChakraCard>

          {/* Right: Accessibility Engineering Discussion Thread */}
          <ChakraCard
            variant="elevated"
            className="flex flex-col justify-between gap-4 p-5 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} style={{ color: "var(--chk-primary-ink)" }} />
                  <h2 className="text-base font-bold">
                    {isZh ? "无障碍与对比度评审流" : "Accessibility Review Stream"}
                  </h2>
                </div>
                <ChakraBadge tone="success" variant="subtle">
                  {comments.length} {isZh ? "条记录" : "entries"}
                </ChakraBadge>
              </div>

              <div className="space-y-3">
                {comments.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--chk-bg-canvas)",
                      borderColor: "var(--chk-border)",
                      borderRadius: "var(--chk-radius-md)",
                    }}
                    className="space-y-2 border p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold">{item.author}</span>
                        <ChakraBadge tone="neutral" variant="subtle">
                          {isZh ? item.role.zh : item.role.en}
                        </ChakraBadge>
                        {item.approved && (
                          <ChakraBadge tone="success" variant="surface">
                            <CheckCircle2 size={11} />
                            <span>{isZh ? "已批准" : "Approved"}</span>
                          </ChakraBadge>
                        )}
                      </div>
                      <span
                        style={{
                          color: "var(--chk-ink-muted)",
                          fontFamily: "var(--chk-font-mono)",
                        }}
                        className="chk-tabular text-[11px]"
                      >
                        {item.time}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--chk-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ borderColor: "var(--chk-border)" }}
              className="space-y-2.5 border-t pt-4"
            >
              <label
                htmlFor="chk-rfc-note"
                style={{ color: "var(--chk-ink)" }}
                className="block text-xs font-semibold"
              >
                {isZh ? "发表无障碍评审意见" : "Post A11y Review Note"}
              </label>
              <textarea
                id="chk-rfc-note"
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "记录键盘焦点环、对比度或抽屉交互反馈..."
                    : "Share focus-ring, contrast, or drawer feedback..."
                }
                style={{
                  backgroundColor: "var(--chk-bg-canvas)",
                  color: "var(--chk-ink)",
                  borderColor: "var(--chk-border-strong)",
                  borderRadius: "var(--chk-radius-sm)",
                }}
                className="chk-ctrl chk-focus w-full resize-none border p-2.5 text-xs leading-relaxed"
              />
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--chk-ink-muted)" }} className="text-[11px]">
                  {isZh ? "自动同步至工作区审核流" : "Synced to workspace audit log"}
                </span>
                <ChakraButton type="submit" variant="solid" size="sm" disabled={!draft.trim()}>
                  <Send size={13} />
                  <span>{isZh ? "发布评审" : "Post Note"}</span>
                </ChakraButton>
              </div>
            </form>
          </ChakraCard>
        </div>
      </main>
    </div>
  );
}
