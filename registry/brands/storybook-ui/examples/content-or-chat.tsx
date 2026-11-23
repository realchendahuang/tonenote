import { Check, Code2, Copy, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  StoryBadge,
  StoryBenchMark,
  StoryButton,
  type StoryButtonVariant,
  StoryPane,
} from "../primitives";

interface QaComment {
  id: string;
  author: string;
  tag: string;
  time: string;
  body: { zh: string; en: string };
}

const INITIAL_QA: QaComment[] = [
  {
    id: "qa-1",
    author: "Mina Chen",
    tag: "Visual QA",
    time: "12m ago",
    body: {
      zh: "暗色模式下珊瑚粉主按钮改用 #FF6B9E 配深墨字 #16060D 后，对比度从 2.68:1 跃升至 7.36:1，同时保留了标志性的明快珊瑚感。",
      en: "Pairing Dark Coral #FF6B9E with #16060D berry ink boosts button contrast from 2.68:1 to 7.36:1 while preserving Storybook's vivid warmth.",
    },
  },
  {
    id: "qa-2",
    author: "Devon Wu",
    tag: "A11y Lead",
    time: "4m ago",
    body: {
      zh: "Autodocs 的 ArgTypes 表格已包裹 overflow-x-auto，390px 移动端核查属性类型零横向裁切。",
      en: "The Autodocs ArgTypes table now sits inside overflow-x-auto so 390px viewports stay cleanly aligned.",
    },
  },
];

export default function StorybookContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [docVariant, setDocVariant] = React.useState<StoryButtonVariant>("primary");
  const [showCode, setShowCode] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const [comments, setComments] = React.useState<QaComment[]>(INITIAL_QA);
  const [draft, setDraft] = React.useState("");

  const csfSnippet = `export const Primary: Story = {\n  args: {\n    variant: "${docVariant}",\n    size: "md",\n    children: "${isZh ? "发布组件故事" : "Publish Story"}",\n  },\n};`;

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `qa-${Date.now()}`,
        author: isZh ? "当前评审者" : "You",
        tag: "Reviewer",
        time: isZh ? "刚刚" : "Just now",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  const argSpecs = [
    {
      name: "variant",
      type: '"primary" | "secondary" | "soft-coral" | "outline"',
      def: '"primary"',
      desc: { zh: "控制珊瑚粉品牌色与青蓝交互态", en: "Selects Coral-Pink or Cyan-Blue role" },
    },
    {
      name: "size",
      type: '"xs" | "sm" | "md" | "lg"',
      def: '"sm"',
      desc: { zh: "工坊工具条与主表单高度阶梯", en: "Workbench toolbar and CTA height scale" },
    },
    {
      name: "loading",
      type: "boolean",
      def: "false",
      desc: { zh: "异步快照发布时展示内嵌旋转器", en: "Renders inline spinner with aria-busy" },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ backgroundColor: "var(--sbk-bg-toolbar)", borderColor: "var(--sbk-border)" }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <StoryBenchMark className="h-6 w-6" />
            <span className="text-sm font-extrabold">
              {isZh ? "Autodocs MDX 文档与视觉评审" : "Autodocs MDX & Visual QA"}
            </span>
          </div>
          <StoryBadge tone="component">ActionButton.stories.tsx</StoryBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Autodocs Canvas + ArgTypes Table */}
          <StoryPane className="space-y-4 p-5 lg:col-span-7">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-extrabold tracking-[-0.02em]">ActionButton</h1>
                <StoryBadge tone="cyan">Autodocs</StoryBadge>
                <StoryBadge tone="success">A11y Verified</StoryBadge>
              </div>
              <p style={{ color: "var(--sbk-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "用于 StoryBench 工坊发布、快照对比与插件操作的核心按钮原语，自带亮暗双极对比度保障。"
                  : "Core trigger primitive for StoryBench publishing, snapshot review, and addon actions."}
              </p>
            </div>

            {/* Canvas Block */}
            <div
              style={{
                borderColor: "var(--sbk-border)",
                borderRadius: "var(--sbk-radius-lg)",
                boxShadow: "var(--sbk-shadow-stage)",
              }}
              className="overflow-hidden border"
            >
              <div
                style={{
                  backgroundColor: "var(--sbk-bg-toolbar)",
                  borderColor: "var(--sbk-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
              >
                <div className="flex flex-wrap gap-1">
                  {(["primary", "secondary", "soft-coral", "outline"] as const).map((v) => (
                    <StoryButton
                      key={v}
                      size="xs"
                      variant={docVariant === v ? "soft-cyan" : "ghost"}
                      onClick={() => setDocVariant(v)}
                    >
                      {v}
                    </StoryButton>
                  ))}
                </div>
                <StoryButton size="xs" variant="outline" onClick={() => setShowCode((s) => !s)}>
                  <Code2 size={12} />
                  <span>
                    {showCode ? (isZh ? "隐藏代码" : "Hide Code") : isZh ? "查看代码" : "Show Code"}
                  </span>
                </StoryButton>
              </div>

              <div
                style={{ backgroundColor: "var(--sbk-bg-canvas)" }}
                className="sbk-canvas-grid flex min-h-28 items-center justify-center p-5"
              >
                <StoryButton variant={docVariant} size="md">
                  {isZh ? "发布组件故事" : "Publish Story"}
                </StoryButton>
              </div>

              {showCode && (
                <div
                  style={{
                    backgroundColor: "var(--sbk-bg-subtle)",
                    borderColor: "var(--sbk-border)",
                  }}
                  className="border-t p-3"
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span
                      style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                      className="text-[11px]"
                    >
                      CSF 3.0 Snippet
                    </span>
                    <StoryButton variant="outline" size="xs" onClick={handleCopy}>
                      {copied ? <Check size={11} /> : <Copy size={11} />}
                      <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                    </StoryButton>
                  </div>
                  <pre
                    style={{ fontFamily: "var(--sbk-font-mono)" }}
                    className="overflow-x-auto text-[11.5px] leading-relaxed"
                  >
                    <code>{csfSnippet}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* ArgTypes Spec Table */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold tracking-wide uppercase">ArgTypes</h2>
              <div
                style={{ borderColor: "var(--sbk-border)", borderRadius: "var(--sbk-radius-md)" }}
                className="w-full overflow-x-auto border"
              >
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--sbk-bg-subtle)",
                        borderColor: "var(--sbk-border)",
                        color: "var(--sbk-ink-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="px-3 py-2 font-bold">Prop</th>
                      <th className="px-3 py-2 font-bold">Type</th>
                      <th className="px-3 py-2 font-bold">Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    {argSpecs.map((arg) => (
                      <tr
                        key={arg.name}
                        style={{ borderColor: "var(--sbk-border)" }}
                        className="border-b last:border-b-0"
                      >
                        <td className="px-3 py-2 font-mono font-semibold">{arg.name}</td>
                        <td className="px-3 py-2">
                          <div
                            style={{
                              color: "var(--sbk-cyan-ink)",
                              fontFamily: "var(--sbk-font-mono)",
                            }}
                            className="text-[11px]"
                          >
                            {arg.type}
                          </div>
                          <div style={{ color: "var(--sbk-ink-muted)" }} className="text-[11px]">
                            {isZh ? arg.desc.zh : arg.desc.en}
                          </div>
                        </td>
                        <td
                          style={{
                            color: "var(--sbk-ink-secondary)",
                            fontFamily: "var(--sbk-font-mono)",
                          }}
                          className="px-3 py-2 text-[11px]"
                        >
                          {arg.def}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </StoryPane>

          {/* Right: Visual QA Review Stream */}
          <StoryPane className="flex flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                  <MessageSquare size={15} style={{ color: "var(--sbk-primary-ink)" }} />
                  <span>{isZh ? "视觉快照评审流" : "Visual QA Thread"}</span>
                </h2>
                <StoryBadge tone="coral" className="sbk-tabular">
                  {comments.length}
                </StoryBadge>
              </div>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--sbk-bg-subtle)",
                      borderColor: "var(--sbk-border)",
                      borderRadius: "var(--sbk-radius-md)",
                    }}
                    className="space-y-1.5 border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11.5px]">
                      <span className="font-bold">
                        {c.author}{" "}
                        <span style={{ color: "var(--sbk-primary-ink)" }} className="font-semibold">
                          · {c.tag}
                        </span>
                      </span>
                      <span style={{ color: "var(--sbk-ink-muted)" }}>{c.time}</span>
                    </div>
                    <p
                      style={{ color: "var(--sbk-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? c.body.zh : c.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePost}
              style={{ borderColor: "var(--sbk-border)" }}
              className="flex items-center gap-2 border-t pt-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={isZh ? "记录一条视觉验收备注..." : "Leave a visual QA comment..."}
                style={{
                  backgroundColor: "var(--sbk-bg-surface)",
                  borderColor: "var(--sbk-border-strong)",
                  color: "var(--sbk-ink)",
                  borderRadius: "var(--sbk-radius-md)",
                }}
                className="sbk-ctrl sbk-focus h-8 min-w-0 flex-1 border px-2.5 text-xs"
              />
              <StoryButton type="submit" variant="primary" size="sm">
                <Send size={12} />
                <span>{isZh ? "发布" : "Post"}</span>
              </StoryButton>
            </form>
          </StoryPane>
        </div>
      </main>
    </div>
  );
}
