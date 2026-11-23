import { Check, Code2, Copy, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  RegistryKitMark,
  ShadcnBadge,
  ShadcnButton,
  type ShadcnButtonVariant,
  ShadcnCard,
  ShadcnSeparator,
  ShadcnTabs,
} from "../primitives";

interface RfcComment {
  id: string;
  author: string;
  role: string;
  time: string;
  body: { zh: string; en: string };
}

const INITIAL_COMMENTS: RfcComment[] = [
  {
    id: "c-1",
    author: "Lin Wei",
    role: "UI Infra",
    time: "14m ago",
    body: {
      zh: "将亮色静音字色锁定为 Zinc-600 (#52525B) 后，DataTable 表头在 #F4F4F5 槽上达到 7.03:1，彻底消除小字发灰问题。",
      en: "Pinning Light muted-foreground to Zinc-600 (#52525B) lifts DataTable headers to 7.03:1 over #F4F4F5 with zero washed-out labels.",
    },
  },
  {
    id: "c-2",
    author: "Hannah Park",
    role: "Design Systems",
    time: "6m ago",
    body: {
      zh: "建议 Sheet 抽屉与 Command 对话框都沿用 --shd-bg-popover，暗色下在 #09090B 画布上用 #18181B 区分层级非常干脆。",
      en: "Binding both Sheet and Command to --shd-bg-popover (#18181B over #09090B in Dark) keeps overlay elevation unmistakably crisp.",
    },
  },
];

export default function ShadcnContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [viewMode, setViewMode] = React.useState<"preview" | "code">("preview");
  const [btnVariant, setBtnVariant] = React.useState<ShadcnButtonVariant>("default");
  const [withIcon, setWithIcon] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const [comments, setComments] = React.useState<RfcComment[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = React.useState("");

  const snippet = `<ShadcnCard className="p-4">\n  <ShadcnButton variant="${btnVariant}" size="sm">\n    ${withIcon ? "<Code2 size={14} />\n    " : ""}${isZh ? "应用 Zinc 主题" : "Apply Zinc Theme"}\n  </ShadcnButton>\n</ShadcnCard>`;

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: isZh ? "当前评审者" : "You",
        role: "Maintainer",
        time: isZh ? "刚刚" : "Just now",
        body: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg-subtle)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ backgroundColor: "var(--shd-bg)", borderColor: "var(--shd-border)" }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <RegistryKitMark className="h-6 w-6" />
            <span className="text-sm font-semibold">
              {isZh ? "组件源码文档与 RFC 讨论" : "Component Docs & RFC Review"}
            </span>
          </div>
          <ShadcnBadge variant="outline">RFC-042 · Zinc New-York</ShadcnBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Preview / Code Sandbox */}
          <ShadcnCard className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h1 className="text-base font-semibold tracking-[-0.02em]">
                  {isZh ? "Button 原语实时沙盒" : "Button Primitive Sandbox"}
                </h1>
                <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "切换变体即时同步下方可拷贝 TSX 源码。"
                    : "Switch variants to update the copy-paste TSX source live."}
                </p>
              </div>
              <ShadcnTabs
                ariaLabel="Sandbox tab"
                value={viewMode}
                onChange={setViewMode}
                options={[
                  { value: "preview", label: isZh ? "预览 Preview" : "Preview" },
                  { value: "code", label: isZh ? "源码 Code" : "Code" },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["default", "secondary", "outline", "ghost", "destructive"] as const).map((v) => (
                <ShadcnButton
                  key={v}
                  size="xs"
                  variant={btnVariant === v ? "default" : "outline"}
                  onClick={() => setBtnVariant(v)}
                >
                  {v}
                </ShadcnButton>
              ))}
              <ShadcnButton size="xs" variant="secondary" onClick={() => setWithIcon((x) => !x)}>
                {withIcon ? (isZh ? "隐藏图标" : "Hide Icon") : isZh ? "显示图标" : "Show Icon"}
              </ShadcnButton>
            </div>

            {viewMode === "preview" ? (
              <div
                style={{
                  backgroundColor: "var(--shd-bg-subtle)",
                  borderColor: "var(--shd-border)",
                  borderRadius: "var(--shd-radius-lg)",
                }}
                className="flex min-h-40 flex-col items-center justify-center gap-3 border p-6"
              >
                <ShadcnButton variant={btnVariant} size="md">
                  {withIcon && <Code2 size={14} />}
                  <span>{isZh ? "应用 Zinc 主题" : "Apply Zinc Theme"}</span>
                </ShadcnButton>
                <span
                  style={{ color: "var(--shd-ink-muted)", fontFamily: "var(--shd-font-mono)" }}
                  className="text-[11px]"
                >
                  variant=&quot;{btnVariant}&quot; · radius: 6px
                </span>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--shd-bg-muted)",
                  borderColor: "var(--shd-border)",
                  borderRadius: "var(--shd-radius-lg)",
                }}
                className="overflow-hidden border"
              >
                <div
                  style={{ borderColor: "var(--shd-border)" }}
                  className="flex items-center justify-between border-b px-3 py-2 text-xs"
                >
                  <span style={{ color: "var(--shd-ink-muted)" }} className="font-mono">
                    components/ui/button-demo.tsx
                  </span>
                  <ShadcnButton variant="outline" size="xs" onClick={handleCopy}>
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                  </ShadcnButton>
                </div>
                <pre
                  style={{ fontFamily: "var(--shd-font-mono)" }}
                  className="overflow-x-auto p-3.5 text-xs leading-relaxed"
                >
                  <code>{snippet}</code>
                </pre>
              </div>
            )}
          </ShadcnCard>

          {/* Right: RFC Engineering Discussion */}
          <ShadcnCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--shd-ink-muted)" }} />
                  <span>{isZh ? "设计令牌评审流" : "Token RFC Thread"}</span>
                </h2>
                <ShadcnBadge variant="secondary" className="shd-tabular">
                  {comments.length}
                </ShadcnBadge>
              </div>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--shd-bg-subtle)",
                      borderColor: "var(--shd-border)",
                      borderRadius: "var(--shd-radius-md)",
                    }}
                    className="space-y-1.5 border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11.5px]">
                      <span className="font-semibold">
                        {c.author}{" "}
                        <span style={{ color: "var(--shd-ink-muted)" }} className="font-normal">
                          · {c.role}
                        </span>
                      </span>
                      <span style={{ color: "var(--shd-ink-muted)" }}>{c.time}</span>
                    </div>
                    <p
                      style={{ color: "var(--shd-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? c.body.zh : c.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <ShadcnSeparator />
              <form onSubmit={handlePost} className="flex items-center gap-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={isZh ? "添加一条评审意见..." : "Add a review note..."}
                  style={{
                    backgroundColor: "var(--shd-bg-card)",
                    borderColor: "var(--shd-input)",
                    color: "var(--shd-ink)",
                    borderRadius: "var(--shd-radius-md)",
                  }}
                  className="shd-ctrl shd-focus h-8 min-w-0 flex-1 border px-2.5 text-xs"
                />
                <ShadcnButton type="submit" variant="default" size="sm">
                  <Send size={12} />
                  <span>{isZh ? "发送" : "Post"}</span>
                </ShadcnButton>
              </form>
            </div>
          </ShadcnCard>
        </div>
      </main>
    </div>
  );
}
