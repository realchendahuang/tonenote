import {
  Calendar,
  GripVertical,
  Heading2,
  ListChecks,
  Maximize2,
  MessageSquarePlus,
  Plus,
  Tag,
  User,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  NotionCallout,
  NotionEditorialSticker,
  NotionIcon,
  NotionSegmentedControl,
  NotionTag,
  NotionTodoItem,
  NotionToggleBlock,
} from "../primitives";

type DocLocale = "zh" | "en";
type DocFont = "sans" | "serif" | "mono";
type SeedKey = "todo1" | "todo2";

type DocCopy = {
  blocks: Record<SeedKey, string>;
  fontOptions: { sans: string; serif: string; mono: string };
  fullWidth: string;
  specBadge: string;
  edited: string;
  docTitle: string;
  props: { owner: string; target: string; status: string };
  ownerValue: string;
  targetValue: string;
  tags: { verified: string; blockEditor: string };
  rhythmTitle: string;
  rhythmBody: React.ReactNode;
  toggleLabel: string;
  toggleBody: React.ReactNode;
  slashToggle: string;
  basicBlocks: string;
  menu: {
    heading: { title: string; desc: string };
    todo: { title: string; desc: string };
    callout: { title: string; desc: string };
  };
  inserted: { heading: string; todo: string; callout: string };
  aiPlaceholder: string;
  aiDrafting: string;
  run: string;
  aiNote: (input: string) => string;
};

const COPY: Record<DocLocale, DocCopy> = {
  en: {
    blocks: {
      todo1: "Finalize EU multi-region failover runbook before launch freeze",
      todo2: "Click any command in the / menu below to insert a new section",
    },
    fontOptions: { sans: "Default", serif: "Serif", mono: "Mono" },
    fullWidth: "Full width",
    specBadge: "RFC · 04",
    edited: "Edited just now",
    docTitle: "Q4 Platform Launch Brief",
    props: { owner: "Owner", target: "Target", status: "Status" },
    ownerValue: "Core Product Team",
    targetValue: "Q4 Milestone",
    tags: { verified: "Approved", blockEditor: "Launch Brief" },
    rhythmTitle: "Rollout Scope & Guardrails",
    rhythmBody: (
      <>
        Start with <code className="notion-inline-code">10%</code> of enterprise workspaces in
        canary mode before widening availability. Switch to{" "}
        <code className="notion-inline-code">Full width</code> above when reviewing wide rollout
        tables.
      </>
    ),
    toggleLabel: "Incident rollback protocol",
    toggleBody: (
      <>
        If p99 indexing latency exceeds <code className="notion-inline-code">400ms</code> for five
        minutes, trigger <code className="notion-inline-code">/rollback</code> from the release
        channel and notify customer support leads immediately.
      </>
    ),
    slashToggle: "Type / or click to toggle Slash Menu",
    basicBlocks: "Basic Blocks",
    menu: {
      heading: { title: "Heading 2", desc: "Medium section heading" },
      todo: { title: "To-do list", desc: "Track a task with checkbox" },
      callout: { title: "Callout", desc: "Highlight an important note" },
    },
    inserted: {
      heading: "Post-Launch Verification",
      todo: "Confirm billing webhook delivery across all staging tenants",
      callout: "Reminder: keep legacy export endpoints online for 30 days after GA.",
    },
    aiPlaceholder: "Ask Workspace AI to summarize page or draft next steps...",
    aiDrafting: "Workspace AI is drafting a structured block...",
    run: "Run",
    aiNote: (input) => `Drafted summary for: "${input}" — 3 action items highlighted.`,
  },
  zh: {
    blocks: {
      todo1: "在发布冻结前完成欧洲多区域容灾演练手册终稿",
      todo2: "点击下方 / 菜单中的任一命令，即可直接插入新区块",
    },
    fontOptions: { sans: "默认", serif: "衬线", mono: "等宽" },
    fullWidth: "全宽页",
    specBadge: "提案 · 04",
    edited: "刚刚编辑",
    docTitle: "Q4 平台发布说明",
    props: { owner: "负责人", target: "目标", status: "状态" },
    ownerValue: "核心产品团队",
    targetValue: "Q4 里程碑",
    tags: { verified: "已通过", blockEditor: "发布计划" },
    rhythmTitle: "灰度范围与护栏",
    rhythmBody: (
      <>
        首批先面向 <code className="notion-inline-code">10%</code>{" "}
        企业工作区开启灰度，确认稳定后再全量放开。审阅宽表格时可在上方切换{" "}
        <code className="notion-inline-code">全宽页</code> 视图。
      </>
    ),
    toggleLabel: "异常回滚预案",
    toggleBody: (
      <>
        若索引 p99 延迟连续 5 分钟超过 <code className="notion-inline-code">400ms</code>
        ，请在发布频道执行 <code className="notion-inline-code">/rollback</code>{" "}
        并同步通知客户支持负责人。
      </>
    ),
    slashToggle: "输入 / 或点击以开关斜杠菜单",
    basicBlocks: "基础区块",
    menu: {
      heading: { title: "标题 2", desc: "中等层级的小节标题" },
      todo: { title: "待办列表", desc: "用复选框跟踪任务" },
      callout: { title: "标注", desc: "醒目提示关键信息" },
    },
    inserted: {
      heading: "上线后核验项",
      todo: "确认所有预发租户的账单回调正常送达",
      callout: "提醒：正式发布后旧版导出接口需继续保留 30 天兼容期。",
    },
    aiPlaceholder: "让 Workspace AI 总结本页，或起草下一步……",
    aiDrafting: "Workspace AI 正在起草结构化区块……",
    run: "运行",
    aiNote: (input) => `已为「${input}」起草摘要，并高亮 3 条行动项。`,
  },
};

interface InsertedBlock {
  id: string;
  kind: "heading" | "callout" | "todo";
  copyKey?: SeedKey;
  text?: string;
  checked?: boolean;
}

export function NotionDocAndSlashExample({ locale = "en" }: { locale?: DocLocale } = {}) {
  const copy = COPY[locale];
  const [docFont, setDocFont] = React.useState<DocFont>("sans");
  const [fullWidth, setFullWidth] = React.useState(false);
  const [slashOpen, setSlashOpen] = React.useState(true);
  const [slashKey, setSlashKey] = React.useState(0);
  const [aiInput, setAiInput] = React.useState("");
  const [aiLoading, setAiLoading] = React.useState(false);
  const [aiNote, setAiNote] = React.useState<string | null>(null);
  const [blocks, setBlocks] = React.useState<InsertedBlock[]>([
    {
      id: "b1",
      kind: "todo",
      copyKey: "todo1",
      checked: true,
    },
    {
      id: "b2",
      kind: "todo",
      copyKey: "todo2",
      checked: false,
    },
  ]);

  const timerRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const insertBlock = (kind: InsertedBlock["kind"], text: string) => {
    setBlocks((prev) => [...prev, { id: `b-${Date.now()}`, kind, text, checked: false }]);
    setSlashOpen(false);
  };

  const runAi = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = aiInput.trim();
    if (!trimmed) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setAiLoading(true);
    setAiNote(null);
    setAiInput("");
    timerRef.current = window.setTimeout(() => {
      setAiLoading(false);
      setAiNote(copy.aiNote(trimmed));
    }, 680);
  };

  const pageFontFamily =
    docFont === "serif"
      ? "var(--notion-font-serif)"
      : docFont === "mono"
        ? "var(--notion-font-mono)"
        : "var(--notion-font-sans)";

  return (
    <div
      style={{
        backgroundColor: "var(--notion-bg)",
        color: "var(--notion-ink)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="min-h-full"
    >
      {/* Top Page Style Toolbar (3-Font Switcher + Full Width) */}
      <div
        style={{
          backgroundColor: "var(--notion-bg)",
          borderColor: "var(--notion-border)",
        }}
        className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs sm:px-6"
      >
        <div className="flex items-center gap-2 text-[var(--notion-ink-muted)]">
          <span className="rounded-[4px] bg-[var(--notion-bg-recessed)] px-2 py-0.5 font-medium text-[var(--notion-ink)]">
            {copy.specBadge}
          </span>
          <span className="hidden sm:inline">{copy.edited}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NotionSegmentedControl
            value={docFont}
            onChange={setDocFont}
            shape="rounded"
            options={[
              { value: "sans", label: copy.fontOptions.sans },
              { value: "serif", label: copy.fontOptions.serif },
              { value: "mono", label: copy.fontOptions.mono },
            ]}
          />
          <button
            type="button"
            onClick={() => setFullWidth((w) => !w)}
            style={{
              backgroundColor: fullWidth ? "var(--notion-blue-bg)" : "transparent",
              color: fullWidth ? "var(--notion-blue-ink)" : "var(--notion-ink-muted)",
              borderColor: fullWidth ? "transparent" : "var(--notion-border)",
            }}
            className="notion-whisper inline-flex items-center gap-1 rounded-[6px] border px-2 py-1 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
          >
            <NotionIcon icon={Maximize2} size="xs" />
            <span>{copy.fullWidth}</span>
          </button>
        </div>
      </div>

      {/* Token-Calibrated Subtle Warm Stone Cover Band */}
      <div
        style={{
          backgroundColor: "var(--notion-bg-recessed)",
          borderColor: "var(--notion-border)",
        }}
        className="h-20 border-b"
      />

      <div
        style={{ fontFamily: pageFontFamily }}
        className={`mx-auto space-y-6 px-4 py-7 transition-[max-width] duration-200 sm:px-8 ${
          fullWidth ? "max-w-5xl" : "max-w-[708px]"
        }`}
      >
        {/* Document Emblem, Title & Properties Grid */}
        <header className="space-y-4">
          <div className="-mt-12 inline-flex rounded-[12px] border border-[var(--notion-border-strong)] bg-[var(--notion-bg-card)] p-1.5 text-[var(--notion-ink-strong)] shadow-xs">
            <NotionEditorialSticker kind="page-stack" className="h-11 w-11" />
          </div>

          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[var(--notion-ink-strong)] sm:text-4xl">
            {copy.docTitle}
          </h1>

          {/* Structured Key-Value Properties Table */}
          <div
            style={{ borderColor: "var(--notion-border)", fontFamily: "var(--notion-font-sans)" }}
            className="grid gap-y-2 border-y py-3.5 text-[13px]"
          >
            <div className="grid grid-cols-[96px_1fr] items-center gap-2 sm:grid-cols-[120px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={User} size="xs" /> {copy.props.owner}
              </span>
              <span className="min-w-0 truncate font-medium">{copy.ownerValue}</span>
            </div>
            <div className="grid grid-cols-[96px_1fr] items-center gap-2 sm:grid-cols-[120px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={Calendar} size="xs" /> {copy.props.target}
              </span>
              <span className="min-w-0 truncate">{copy.targetValue}</span>
            </div>
            <div className="grid grid-cols-[96px_1fr] items-center gap-2 sm:grid-cols-[120px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={Tag} size="xs" /> {copy.props.status}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <NotionTag tone="teal" dot>
                  {copy.tags.verified}
                </NotionTag>
                <NotionTag tone="purple">{copy.tags.blockEditor}</NotionTag>
              </div>
            </div>
          </div>
        </header>

        <NotionCallout tone="yellow" title={copy.rhythmTitle}>
          {copy.rhythmBody}
        </NotionCallout>

        <NotionToggleBlock label={copy.toggleLabel} defaultOpen>
          {copy.toggleBody}
        </NotionToggleBlock>

        {/* Live Interactive Blocks with subtle hover drag handle */}
        <div className="space-y-1.5">
          {blocks.map((block) => {
            const text = block.copyKey ? copy.blocks[block.copyKey] : (block.text ?? "");
            return (
              <div key={block.id} className="notion-row-enter group flex items-start gap-1">
                <span
                  aria-hidden="true"
                  className="mt-1.5 hidden shrink-0 text-[var(--notion-ink-faint)] opacity-0 transition-opacity duration-100 group-hover:opacity-100 sm:inline-flex"
                >
                  <NotionIcon icon={GripVertical} size="xs" />
                </span>
                <div className="min-w-0 flex-1">
                  {block.kind === "heading" ? (
                    <h2 className="pt-2 text-xl font-semibold tracking-tight text-[var(--notion-ink-strong)]">
                      {text}
                    </h2>
                  ) : block.kind === "callout" ? (
                    <NotionCallout tone="green">{text}</NotionCallout>
                  ) : (
                    <NotionTodoItem
                      checked={Boolean(block.checked)}
                      label={text}
                      onToggle={() =>
                        setBlocks((prev) =>
                          prev.map((b) => (b.id === block.id ? { ...b, checked: !b.checked } : b))
                        )
                      }
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Slash Trigger + True Floating Popover (150ms Expo Out + --notion-shadow-popover) */}
        <div className="relative pt-1" style={{ fontFamily: "var(--notion-font-sans)" }}>
          <button
            type="button"
            onClick={() => {
              setSlashOpen((v) => {
                if (!v) setSlashKey((k) => k + 1);
                return !v;
              });
            }}
            className="notion-whisper inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-sm text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
          >
            <NotionIcon icon={Plus} size="sm" />
            <span>{copy.slashToggle}</span>
          </button>

          {slashOpen ? (
            <div
              key={slashKey}
              style={{
                backgroundColor: "var(--notion-bg-card)",
                boxShadow: "var(--notion-shadow-popover)",
              }}
              className="notion-popover-enter mt-2 w-full max-w-[288px] rounded-[10px] p-1.5 text-[13px]"
            >
              <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                {copy.basicBlocks}
              </div>
              <button
                type="button"
                onClick={() => insertBlock("heading", copy.inserted.heading)}
                className="notion-whisper flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon icon={Heading2} size="sm" className="text-[var(--notion-ink-muted)]" />
                <div>
                  <div className="font-medium text-[var(--notion-ink-strong)]">
                    {copy.menu.heading.title}
                  </div>
                  <div className="text-[11px] text-[var(--notion-ink-muted)]">
                    {copy.menu.heading.desc}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => insertBlock("todo", copy.inserted.todo)}
                className="notion-whisper flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon
                  icon={ListChecks}
                  size="sm"
                  className="text-[var(--notion-ink-muted)]"
                />
                <div>
                  <div className="font-medium text-[var(--notion-ink-strong)]">
                    {copy.menu.todo.title}
                  </div>
                  <div className="text-[11px] text-[var(--notion-ink-muted)]">
                    {copy.menu.todo.desc}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => insertBlock("callout", copy.inserted.callout)}
                className="notion-whisper flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon
                  icon={MessageSquarePlus}
                  size="sm"
                  className="text-[var(--notion-ink-muted)]"
                />
                <div>
                  <div className="font-medium text-[var(--notion-ink-strong)]">
                    {copy.menu.callout.title}
                  </div>
                  <div className="text-[11px] text-[var(--notion-ink-muted)]">
                    {copy.menu.callout.desc}
                  </div>
                </div>
              </button>
            </div>
          ) : null}
        </div>

        {/* Inline AI Prompt Bar with authentic .notion-shimmer sweep */}
        <form
          onSubmit={runAi}
          style={{
            backgroundColor: "var(--notion-bg-recessed)",
            borderColor: "var(--notion-border-strong)",
            fontFamily: "var(--notion-font-sans)",
          }}
          className="flex items-center gap-2 rounded-[10px] border px-3 py-2 focus-within:border-[var(--notion-app-blue)]"
        >
          <NotionIcon icon={Wand2} size="sm" className="text-[var(--notion-purple-ink)]" />
          <input
            type="text"
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            placeholder={copy.aiPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[13.5px] placeholder:text-[var(--notion-ink-muted)] focus:outline-none"
          />
          <button
            type="submit"
            style={{ color: "var(--notion-blue-600)" }}
            className="notion-whisper shrink-0 rounded-[6px] px-2.5 py-1 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
          >
            {copy.run}
          </button>
        </form>

        {aiLoading ? (
          <div
            style={{
              backgroundColor: "var(--notion-bg-card)",
              borderColor: "var(--notion-border)",
              fontFamily: "var(--notion-font-sans)",
            }}
            className="space-y-2 rounded-[8px] border p-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--notion-purple-ink)]">
              <NotionIcon icon={Wand2} size="xs" />
              <span>{copy.aiDrafting}</span>
            </div>
            <div className="notion-shimmer h-3 w-[88%] rounded-[4px]" />
            <div className="notion-shimmer h-3 w-[66%] rounded-[4px]" />
          </div>
        ) : aiNote ? (
          <div className="notion-row-enter">
            <NotionCallout tone="purple" icon={<NotionIcon icon={Wand2} size="sm" />}>
              {aiNote}
            </NotionCallout>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default NotionDocAndSlashExample;
