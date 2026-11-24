import { Code2, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import { AuraGridMark, PrimeButton, PrimeCard, PrimeSwitch, PrimeTag } from "../primitives";

interface ReviewComment {
  id: string;
  author: string;
  role: string;
  time: string;
  body: string;
}

export default function PrimeVueContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [ptRootBorder, setPtRootBorder] = React.useState(true);
  const [ptHeaderTint, setPtHeaderTint] = React.useState(true);
  const [ptStripedRow, setPtStripedRow] = React.useState(false);
  const [ptRounded, setPtRounded] = React.useState(true);

  const [draft, setDraft] = React.useState("");
  const [comments, setComments] = React.useState<ReviewComment[]>([
    {
      id: "c1",
      author: "Chen Yao",
      role: isZh ? "Vue 架构师" : "Vue Staff Engineer",
      time: "09:42",
      body: isZh
        ? "使用 Pass-Through (pt) 直接向 DataTable 的 header 与 bodyRow 注入语义令牌，无需写任何 !important 全局覆盖。"
        : "Pass-Through (pt) hooks inject semantic tokens straight into DataTable header and bodyRow without brittle !important overrides.",
    },
    {
      id: "c2",
      author: "Elena K.",
      role: isZh ? "前端平台负责人" : "Frontend Platform Lead",
      time: "10:18",
      body: isZh
        ? "开启 cssLayer 选项后，Aura 主题样式会自动包裹在 @layer primevue 中，与 Tailwind 工具类零优先级冲突。"
        : "With cssLayer enabled, Aura styles live inside @layer primevue so Tailwind utility overrides stay completely predictable.",
    },
  ]);

  const ptObject = {
    root: {
      class: ptRootBorder
        ? "border border-[var(--prv-primary-border)]"
        : "border border-[var(--prv-border)]",
      style: { borderRadius: ptRounded ? "12px" : "4px" },
    },
    header: {
      class: ptHeaderTint
        ? "bg-[var(--prv-primary-soft)] text-[var(--prv-primary-ink)]"
        : "bg-[var(--prv-bg-muted)]",
    },
    bodyRow: {
      class: ptStripedRow ? "even:bg-[var(--prv-bg-subtle)]" : "bg-[var(--prv-bg-card)]",
    },
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c${prev.length + 1}`,
        author: isZh ? "当前维护者" : "You",
        role: isZh ? "前端核心组" : "Frontend Core",
        time: isZh ? "刚刚" : "Just now",
        body: text,
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prv-bg)",
        color: "var(--prv-ink)",
        fontFamily: "var(--prv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div
          style={{
            backgroundColor: "var(--prv-bg-card)",
            borderColor: "var(--prv-border)",
            borderRadius: "var(--prv-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AuraGridMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--prv-font-mono)", color: "var(--prv-primary-ink)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                PASS-THROUGH (PT) SANDBOX & ARCHITECTURE RFC
              </div>
              <h1 className="truncate text-lg font-bold tracking-[-0.02em]">
                {isZh
                  ? "Pass-Through (pt) 深度覆写沙箱与评审流"
                  : "Pass-Through (pt) Sandbox & RFC Thread"}
              </h1>
            </div>
          </div>
          <PrimeTag severity="info">
            <Code2 size={11} />
            <span>pt.root / pt.header / pt.bodyRow</span>
          </PrimeTag>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7-col Live Pass-Through Customizer */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <PrimeCard
              title={
                isZh
                  ? "声明式 Pass-Through (pt) 实时预览"
                  : "Declarative Pass-Through (pt) Live Sandbox"
              }
              subtitle={
                isZh
                  ? "切换内部 DOM 区块属性，观察组件与生成的 pt JSON 同步变化"
                  : "Toggle internal DOM section overrides and inspect live preview + JSON"
              }
            >
              <div className="space-y-4 p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <PrimeSwitch
                    checked={ptRootBorder}
                    onChange={setPtRootBorder}
                    label={isZh ? "pt.root 祖母绿描边" : "pt.root Emerald Rim"}
                  />
                  <PrimeSwitch
                    checked={ptHeaderTint}
                    onChange={setPtHeaderTint}
                    label={isZh ? "pt.header 翡翠软底" : "pt.header Soft Tint"}
                  />
                  <PrimeSwitch
                    checked={ptStripedRow}
                    onChange={setPtStripedRow}
                    label={isZh ? "pt.bodyRow 斑马纹" : "pt.bodyRow Striped Rows"}
                  />
                  <PrimeSwitch
                    checked={ptRounded}
                    onChange={setPtRounded}
                    label={isZh ? "pt.root 12px 圆角" : "pt.root 12px Radius"}
                  />
                </div>

                {/* Live Styled Preview Card */}
                <div
                  style={{
                    borderColor: ptRootBorder ? "var(--prv-primary-border)" : "var(--prv-border)",
                    borderRadius: ptRounded ? "var(--prv-radius-lg)" : "var(--prv-radius-xs)",
                    backgroundColor: "var(--prv-bg-card)",
                  }}
                  className="overflow-hidden border"
                >
                  <div
                    style={{
                      backgroundColor: ptHeaderTint
                        ? "var(--prv-primary-soft)"
                        : "var(--prv-bg-muted)",
                      color: ptHeaderTint ? "var(--prv-primary-ink)" : "var(--prv-ink)",
                      borderColor: "var(--prv-border)",
                    }}
                    className="flex items-center justify-between border-b px-3.5 py-2 text-xs font-semibold"
                  >
                    <span>pt.header // Aura DataTable Preview</span>
                    <PrimeTag severity="success">LIVE</PrimeTag>
                  </div>
                  {[
                    { k: "AG-2041", v: "DataTable Core", s: "148" },
                    { k: "AG-2044", v: "Token Compiler", s: "92" },
                    { k: "AG-2048", v: "Sync Gateway", s: "14" },
                  ].map((row, idx) => (
                    <div
                      key={row.k}
                      style={{
                        backgroundColor:
                          ptStripedRow && idx % 2 === 1
                            ? "var(--prv-bg-subtle)"
                            : "var(--prv-bg-card)",
                        borderColor: "var(--prv-border)",
                      }}
                      className="flex items-center justify-between border-b px-3.5 py-2 text-xs last:border-b-0"
                    >
                      <span
                        style={{
                          fontFamily: "var(--prv-font-mono)",
                          color: "var(--prv-primary-ink)",
                        }}
                        className="font-semibold"
                      >
                        {row.k}
                      </span>
                      <span style={{ color: "var(--prv-ink)" }}>{row.v}</span>
                      <span
                        style={{
                          fontFamily: "var(--prv-font-mono)",
                          color: "var(--prv-ink-muted)",
                        }}
                        className="prv-tabular"
                      >
                        {row.s}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Live Generated JSON */}
                <div
                  style={{
                    backgroundColor: "var(--prv-bg-subtle)",
                    borderColor: "var(--prv-border)",
                    borderRadius: "var(--prv-radius-md)",
                  }}
                  className="overflow-x-auto border p-3"
                >
                  <pre
                    style={{
                      fontFamily: "var(--prv-font-mono)",
                      color: "var(--prv-ink-secondary)",
                    }}
                    className="text-[11.5px] leading-relaxed"
                  >
                    {`<DataTable :pt="${JSON.stringify(ptObject, null, 2)}" />`}
                  </pre>
                </div>
              </div>
            </PrimeCard>
          </div>

          {/* Right 5-col RFC Thread */}
          <div className="min-w-0 lg:col-span-5">
            <PrimeCard
              title={isZh ? "组件主题架构评审讨论" : "Component Architecture RFC"}
              action={
                <PrimeTag severity="secondary">
                  <MessageSquare size={11} />
                  <span>{comments.length}</span>
                </PrimeTag>
              }
            >
              <div className="space-y-3 p-4">
                <div className="space-y-2.5">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      style={{
                        backgroundColor: "var(--prv-bg-subtle)",
                        borderColor: "var(--prv-border)",
                        borderRadius: "var(--prv-radius-md)",
                      }}
                      className="space-y-1 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span
                            style={{ color: "var(--prv-ink)" }}
                            className="text-xs font-semibold"
                          >
                            {c.author}
                          </span>
                          <span
                            style={{ color: "var(--prv-ink-muted)" }}
                            className="ml-1.5 text-[11px]"
                          >
                            {c.role}
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: "var(--prv-font-mono)",
                            color: "var(--prv-ink-muted)",
                          }}
                          className="prv-tabular text-[10.5px]"
                        >
                          {c.time}
                        </span>
                      </div>
                      <p
                        style={{ color: "var(--prv-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {c.body}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handlePost} className="space-y-2 pt-1">
                  <label
                    htmlFor="prv-rfc-input"
                    style={{ color: "var(--prv-ink)" }}
                    className="block text-xs font-semibold"
                  >
                    {isZh ? "发表主题评审意见" : "Add Architecture Note"}
                  </label>
                  <textarea
                    id="prv-rfc-input"
                    rows={3}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "记录 Pass-Through 钩子或预设主题建议..."
                        : "Share Pass-Through hook or preset notes..."
                    }
                    style={{
                      backgroundColor: "var(--prv-bg-card)",
                      borderColor: "var(--prv-input)",
                      color: "var(--prv-ink)",
                      borderRadius: "var(--prv-radius-sm)",
                    }}
                    className="prv-ctrl prv-focus w-full resize-none border p-2.5 text-xs"
                  />
                  <div className="flex justify-end">
                    <PrimeButton type="submit" variant="primary" size="sm" disabled={!draft.trim()}>
                      <Send size={13} />
                      <span>{isZh ? "发布评审" : "Post Comment"}</span>
                    </PrimeButton>
                  </div>
                </form>
              </div>
            </PrimeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
