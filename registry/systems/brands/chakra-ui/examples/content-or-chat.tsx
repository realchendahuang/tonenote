import { Check, Code2, Copy, MessageSquare, Send, Sliders } from "lucide-react";
import * as React from "react";
import {
  ChakraBadge,
  ChakraButton,
  ChakraCard,
  ChakraSegmented,
  ChakraSwitch,
  KinetixMark,
  type ChakraButtonVariant,
  type ChakraSize,
} from "../primitives";

interface ThreadMessage {
  id: string;
  author: string;
  initials: string;
  role: string;
  time: string;
  body: { zh: string; en: string };
}

const INITIAL_THREAD: ThreadMessage[] = [
  {
    id: "m1",
    author: "Sora Takahashi",
    initials: "ST",
    role: "UI Platform",
    time: "18m ago",
    body: {
      zh: "已验证 Drawer 在 Safari 与 Chrome 下的 Portal 挂载顺序，关闭后焦点能准确回到触发按钮。",
      en: "Verified Drawer portal stacking in Safari and Chrome; focus reliably returns to the trigger on close.",
    },
  },
  {
    id: "m2",
    author: "Devon Park",
    initials: "DP",
    role: "Frontend Architect",
    time: "7m ago",
    body: {
      zh: "建议将按钮默认 size 保持在 md (36px)，并在工具栏密集场景中提供 sm 与 xs 预设。",
      en: "Let's keep default button size at md (36px) and use sm/xs presets inside compact toolbars.",
    },
  },
];

export default function ChakraContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<ChakraButtonVariant>("solid");
  const [size, setSize] = React.useState<ChakraSize>("md");
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [messages, setMessages] = React.useState<ThreadMessage[]>(INITIAL_THREAD);
  const [draft, setDraft] = React.useState("");

  const recipeCode = `export const actionButtonRecipe = defineRecipe({
  base: {
    display: "inline-flex",
    fontWeight: "semibold",
    borderRadius: "md",
  },
  defaultVariants: {
    variant: "${variant}",
    size: "${size}",
  },
});`;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        author: isZh ? "程安" : "An Cheng",
        initials: "AC",
        role: isZh ? "前端工程师" : "Frontend Engineer",
        time: isZh ? "刚刚" : "Just now",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header
          style={{ borderColor: "var(--chk-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-7 w-7" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-[-0.025em]">
                  {isZh
                    ? "defineRecipe 交互沙箱与工程讨论"
                    : "defineRecipe Sandbox & Engineering Thread"}
                </h1>
                <ChakraBadge variant="subtle" tone="teal">
                  PR #418
                </ChakraBadge>
              </div>
              <p style={{ color: "var(--chk-ink-muted)" }} className="text-xs">
                {isZh
                  ? "实时调整按钮配方变体、尺寸与交互状态，并同步查看生成的 TypeScript 配置代码。"
                  : "Adjust recipe variants, sizes, and states live while inspecting generated TypeScript config."}
              </p>
            </div>
          </div>

          <ChakraButton
            variant="outline"
            size="sm"
            onClick={() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1200);
            }}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>
              {copied ? (isZh ? "已复制配方" : "Copied Recipe") : isZh ? "复制代码" : "Copy Recipe"}
            </span>
          </ChakraButton>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Recipe Sandbox */}
          <ChakraCard
            title={isZh ? "组件配方配置器" : "Live Recipe Configurator"}
            action={<Sliders size={14} style={{ color: "var(--chk-primary-ink)" }} />}
            className="lg:col-span-7"
          >
            <div className="space-y-5 p-5">
              {/* Live Stage Preview */}
              <div
                style={{
                  backgroundColor: "var(--chk-bg-subtle)",
                  borderColor: "var(--chk-border)",
                  borderRadius: "var(--chk-radius-md)",
                }}
                className="flex min-h-[120px] flex-wrap items-center justify-center gap-3 border p-6"
              >
                <ChakraButton variant={variant} size={size} loading={loading} disabled={disabled}>
                  {isZh ? "发布组件版本" : "Publish Release"}
                </ChakraButton>
                <ChakraButton variant="outline" size={size} disabled={disabled}>
                  {isZh ? "预览变更" : "Preview Diff"}
                </ChakraButton>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold">variant</div>
                  <ChakraSegmented
                    ariaLabel="Button variant"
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
                  <div className="text-xs font-semibold">size</div>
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
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ChakraSwitch
                  checked={loading}
                  onChange={setLoading}
                  label={isZh ? "模拟加载状态 (loading)" : "Loading state"}
                />
                <ChakraSwitch
                  checked={disabled}
                  onChange={setDisabled}
                  label={isZh ? "模拟禁用状态 (disabled)" : "Disabled state"}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--chk-bg-subtle)",
                  borderColor: "var(--chk-border)",
                  borderRadius: "var(--chk-radius-md)",
                }}
                className="overflow-x-auto border p-4"
              >
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--chk-ink-muted)]">
                  <Code2 size={13} />
                  <span>button.recipe.ts</span>
                </div>
                <pre
                  style={{ fontFamily: "var(--chk-font-mono)", color: "var(--chk-ink)" }}
                  className="text-xs leading-relaxed"
                >
                  {recipeCode}
                </pre>
              </div>
            </div>
          </ChakraCard>

          {/* Right: Live Engineering Review Discussion */}
          <ChakraCard
            title={isZh ? "组件评审记录" : "Engineering Review"}
            subtitle={isZh ? `${messages.length} 条讨论` : `${messages.length} notes`}
            action={<MessageSquare size={14} style={{ color: "var(--chk-primary-ink)" }} />}
            className="lg:col-span-5"
          >
            <div className="space-y-4 p-4">
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      backgroundColor: "var(--chk-bg-subtle)",
                      borderColor: "var(--chk-border)",
                      borderRadius: "var(--chk-radius-md)",
                    }}
                    className="space-y-2 border p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            backgroundColor: "var(--chk-primary-soft)",
                            color: "var(--chk-primary-ink)",
                          }}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                        >
                          {msg.initials}
                        </span>
                        <div>
                          <div className="text-xs font-semibold">{msg.author}</div>
                          <div style={{ color: "var(--chk-ink-muted)" }} className="text-[10px]">
                            {msg.role} · {msg.time}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p
                      style={{ color: "var(--chk-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {msg.body[locale]}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSend} className="space-y-2.5">
                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "写下对配方默认值或交互细节的评审建议…"
                      : "Leave feedback on recipe defaults or interactions…"
                  }
                  style={{
                    backgroundColor: "var(--chk-bg-surface)",
                    borderColor: "var(--chk-border-strong)",
                    color: "var(--chk-ink)",
                    borderRadius: "var(--chk-radius-sm)",
                  }}
                  className="chk-focus w-full resize-none border p-2.5 text-xs outline-none"
                />
                <div className="flex justify-end">
                  <ChakraButton type="submit" variant="solid" size="sm">
                    <Send size={12} />
                    <span>{isZh ? "发送评审意见" : "Post Review"}</span>
                  </ChakraButton>
                </div>
              </form>
            </div>
          </ChakraCard>
        </div>
      </div>
    </div>
  );
}
