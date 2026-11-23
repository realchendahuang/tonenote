import { CheckCircle2, Code2, MessageSquare, Send, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  MantineBadge,
  MantineButton,
  type MantineButtonVariant,
  MantinePaper,
  type MantineRadius,
  MantineSegmented,
  MantineSwitch,
  OpenForgeMark,
} from "../primitives";

interface RfcComment {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  body: { zh: string; en: string };
  approved?: boolean;
}

const INITIAL_RFC_COMMENTS: RfcComment[] = [
  {
    id: "rfc-1",
    author: "Elena K.",
    role: { zh: "核心维护者", en: "Core Maintainer" },
    time: "10:18",
    body: {
      zh: "已将亮色 filled 按钮主色锚定到 Open Color blue[8] (#1971C2, 5.02:1)，同时保留 blue[6] (#228BE6) 作为焦点环与图表主强调色。",
      en: "Anchored Light filled buttons to Open Color blue[8] (#1971C2, 5.02:1 AA) while preserving blue[6] (#228BE6) for focus rings and graphic marks.",
    },
    approved: true,
  },
  {
    id: "rfc-2",
    author: "Lin Hao",
    role: { zh: "设计系统工程师", en: "Design Systems" },
    time: "10:42",
    body: {
      zh: "炭黑暗色表面从 #1A1B1E 阶梯过渡至 #242424 与 #2E2E2E，按钮文字采用 #09131D 深墨配 #4DABF7，对比度达到 7.56:1 (AAA)。",
      en: "Charcoal dark surfaces step cleanly from #1A1B1E to #242424 and #2E2E2E; #09131D ink on #4DABF7 reaches 7.56:1 AAA.",
    },
    approved: true,
  },
];

export default function MantineContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<MantineButtonVariant>("filled");
  const [radius, setRadius] = React.useState<MantineRadius>("sm");
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const [comments, setComments] = React.useState<RfcComment[]>(INITIAL_RFC_COMMENTS);
  const [draft, setDraft] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `rfc-${Date.now()}`,
        author: isZh ? "当前评审者" : "Active Reviewer",
        role: { zh: "前端架构师", en: "Staff Frontend" },
        time: "11:05",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  const radiusPx: Record<MantineRadius, string> = {
    xs: "2px",
    sm: "4px",
    md: "8px",
    lg: "16px",
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenForgeMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "RFC #418 · 四态按钮 Props 演练场" : "RFC #418 · Button Props Playground"}
              </h1>
              <p className="text-xs text-[var(--mnt-ink-muted)]">
                {isZh
                  ? "实时调试变体、圆角与状态属性，并同步记录工程评审意见"
                  : "Test variant, radius, and interactive props live alongside engineering RFC sign-off"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MantineBadge tone="success">2 Approved</MantineBadge>
            <MantineBadge tone="blue">Open Color v7</MantineBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Component Props Playground */}
          <MantinePaper className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mnt-border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sliders size={15} style={{ color: "var(--mnt-primary-ink)" }} />
                <span>{isZh ? "交互式 Props 演练场" : "Interactive Props Stage"}</span>
              </span>
              <MantineBadge tone="cyan" variant="outline">
                variant=&quot;{variant}&quot;
              </MantineBadge>
            </div>

            {/* Live Stage Box */}
            <div
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderColor: "var(--mnt-border)",
                borderRadius: "var(--mnt-radius-md)",
              }}
              className="flex min-h-[120px] flex-col items-center justify-center gap-3 border border-dashed p-6"
            >
              <MantineButton
                variant={variant}
                radius={radius}
                size="md"
                loading={loading}
                disabled={disabled}
              >
                <Sparkles size={15} />
                <span>{isZh ? "发布组件版本" : "Publish Component"}</span>
              </MantineButton>
              <span
                style={{ fontFamily: "var(--mnt-font-mono)" }}
                className="text-[11px] text-[var(--mnt-ink-muted)]"
              >
                border-radius: {radiusPx[radius]} · --mnt-radius-{radius}
              </span>
            </div>

            {/* Prop Controls */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--mnt-ink)]">
                  {isZh ? "按钮变体 (variant)" : "Button Variant (variant)"}
                </div>
                <MantineSegmented
                  ariaLabel="Playground button variant"
                  value={variant}
                  onChange={setVariant}
                  options={[
                    { value: "filled", label: "filled" },
                    { value: "light", label: "light" },
                    { value: "outline", label: "outline" },
                    { value: "subtle", label: "subtle" },
                    { value: "default", label: "default" },
                    { value: "danger", label: "danger" },
                  ]}
                />
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--mnt-ink)]">
                  {isZh ? "圆角标尺 (radius)" : "Radius Scale (radius)"}
                </div>
                <MantineSegmented
                  ariaLabel="Playground button radius"
                  value={radius}
                  onChange={setRadius}
                  options={[
                    { value: "xs", label: "xs (2px)" },
                    { value: "sm", label: "sm (4px)" },
                    { value: "md", label: "md (8px)" },
                    { value: "lg", label: "lg (16px)" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <MantineSwitch
                  checked={loading}
                  onChange={setLoading}
                  label={isZh ? "加载态 (loading)" : "Loading state"}
                />
                <MantineSwitch
                  checked={disabled}
                  onChange={setDisabled}
                  label={isZh ? "禁用态 (disabled)" : "Disabled state"}
                />
              </div>
            </div>

            {/* Generated JSX Preview */}
            <div
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderColor: "var(--mnt-border)",
                borderRadius: "var(--mnt-radius-sm)",
                fontFamily: "var(--mnt-font-mono)",
              }}
              className="space-y-1 border p-3 text-xs"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--mnt-ink-muted)]">
                <Code2 size={13} />
                <span>JSX Output</span>
              </div>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[var(--mnt-ink)]">
                {`<MantineButton variant="${variant}" radius="${radius}"${loading ? " loading" : ""}${disabled ? " disabled" : ""}>\n  ${isZh ? "发布组件版本" : "Publish Component"}\n</MantineButton>`}
              </pre>
            </div>
          </MantinePaper>

          {/* Right: Engineering RFC Discussion Stream */}
          <MantinePaper className="flex flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--mnt-border)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--mnt-primary-ink)" }} />
                  <span>{isZh ? "RFC 评审流" : "RFC Review Thread"}</span>
                </span>
                <span className="mnt-tabular text-xs text-[var(--mnt-ink-muted)]">
                  {comments.length} {isZh ? "条记录" : "notes"}
                </span>
              </div>

              <div className="space-y-3">
                {comments.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderColor: "var(--mnt-border)",
                      borderRadius: "var(--mnt-radius-sm)",
                    }}
                    className="mnt-panel-in space-y-1.5 border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--mnt-ink)]">
                          {item.author}
                        </span>
                        <span className="text-[11px] text-[var(--mnt-ink-muted)]">
                          · {isZh ? item.role.zh : item.role.en}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {item.approved ? (
                          <span
                            style={{ color: "var(--mnt-success-ink)" }}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold"
                          >
                            <CheckCircle2 size={11} />
                            <span>LGTM</span>
                          </span>
                        ) : null}
                        <span
                          style={{ fontFamily: "var(--mnt-font-mono)" }}
                          className="mnt-tabular text-[10px] text-[var(--mnt-ink-muted)]"
                        >
                          {item.time}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--mnt-ink-secondary)]">
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-2 border-t border-[var(--mnt-border)] pt-3"
            >
              <label htmlFor="mnt-rfc-reply" className="block text-xs font-semibold">
                {isZh ? "追加评审备注" : "Add Review Note"}
              </label>
              <div className="flex gap-2">
                <input
                  id="mnt-rfc-reply"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh ? "输入令牌对比度或交互反馈..." : "Leave token contrast or API feedback..."
                  }
                  style={{
                    backgroundColor: "var(--mnt-bg-surface)",
                    borderColor: "var(--mnt-border-strong)",
                    color: "var(--mnt-ink)",
                    borderRadius: "var(--mnt-radius-sm)",
                  }}
                  className="mnt-ctrl mnt-focus h-9 min-w-0 flex-1 border px-3 text-xs"
                />
                <MantineButton type="submit" variant="filled" size="sm">
                  <Send size={13} />
                  <span>{isZh ? "提交" : "Post"}</span>
                </MantineButton>
              </div>
            </form>
          </MantinePaper>
        </div>
      </main>
    </div>
  );
}
