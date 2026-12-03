import {
  Calendar,
  GripVertical,
  Heading2,
  Image as ImageIcon,
  ListChecks,
  MessageSquarePlus,
  MoreHorizontal,
  Plus,
  Sparkles,
  Tag,
  User,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  NotionCallout,
  NotionEditorialSticker,
  NotionIcon,
  NotionSwitch,
  NotionTag,
  NotionTodoItem,
  NotionToggleBlock,
} from "../primitives";

type DocLocale = "zh" | "en";
type DocFont = "sans" | "serif" | "mono";
type SeedKey = "todo1" | "todo2";

type DocCopy = {
  blocks: Record<SeedKey, string>;
  breadcrumbParent: string;
  share: string;
  edited: string;
  styleMenuTitle: string;
  fontOptions: { sans: string; serif: string; mono: string };
  smallText: string;
  fullWidth: string;
  toggleCover: string;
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
  spaceAiTrigger: string;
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
      todo2: "Click any command in the / menu below to insert a new block",
    },
    breadcrumbParent: "Product Specs",
    share: "Share",
    edited: "Edited just now",
    styleMenuTitle: "Style",
    fontOptions: { sans: "Default", serif: "Serif", mono: "Mono" },
    smallText: "Small text",
    fullWidth: "Full width",
    toggleCover: "Toggle cover",
    docTitle: "Q4 Platform Launch Brief",
    props: { owner: "Owner", target: "Target", status: "Status" },
    ownerValue: "Core Product Team",
    targetValue: "Q4 Milestone",
    tags: { verified: "Approved", blockEditor: "Launch Brief" },
    rhythmTitle: "Rollout Scope & Guardrails",
    rhythmBody: (
      <>
        Start with <code className="notion-inline-code">10%</code> of enterprise workspaces in
        canary mode before widening availability. Open{" "}
        <code className="notion-inline-code">•••</code> at the top right to switch between Default,
        Serif, Mono, or Full width.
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
    slashToggle: "Type / for commands",
    spaceAiTrigger: "Ask AI (Space)",
    basicBlocks: "Basic blocks",
    menu: {
      heading: { title: "Heading 2", desc: "Medium section heading" },
      todo: { title: "To-do list", desc: "Track a task with checkbox" },
      callout: { title: "Callout", desc: "Make writing stand out" },
    },
    inserted: {
      heading: "Post-Launch Verification",
      todo: "Confirm billing webhook delivery across all staging tenants",
      callout: "Reminder: keep legacy export endpoints online for 30 days after GA.",
    },
    aiPlaceholder: "Ask AI to summarize page or draft next steps...",
    aiDrafting: "Notion AI is writing...",
    run: "Ask",
    aiNote: (input) => `Drafted summary for: "${input}" — 3 action items highlighted.`,
  },
  zh: {
    blocks: {
      todo1: "在发布冻结前完成欧洲多区域容灾演练手册终稿",
      todo2: "点击下方 / 菜单中的任一命令，即可直接插入新区块",
    },
    breadcrumbParent: "产品规范",
    share: "共享",
    edited: "刚刚编辑",
    styleMenuTitle: "页面样式",
    fontOptions: { sans: "默认", serif: "衬线", mono: "等宽" },
    smallText: "小号文字",
    fullWidth: "全宽页",
    toggleCover: "显示封面",
    docTitle: "Q4 平台发布说明",
    props: { owner: "负责人", target: "目标", status: "状态" },
    ownerValue: "核心产品团队",
    targetValue: "Q4 里程碑",
    tags: { verified: "已通过", blockEditor: "发布计划" },
    rhythmTitle: "灰度范围与护栏",
    rhythmBody: (
      <>
        首批先面向 <code className="notion-inline-code">10%</code>{" "}
        企业工作区开启灰度，确认稳定后再全量放开。点击右上角{" "}
        <code className="notion-inline-code">•••</code> 可切换默认 / 衬线 / 等宽字体与全宽页。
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
    slashToggle: "输入 / 插入区块",
    spaceAiTrigger: "按空格呼出 AI",
    basicBlocks: "基础区块",
    menu: {
      heading: { title: "标题 2", desc: "中等层级的小节标题" },
      todo: { title: "待办列表", desc: "用复选框跟踪任务" },
      callout: { title: "标注", desc: "突出显示关键提示" },
    },
    inserted: {
      heading: "上线后核验项",
      todo: "确认所有预发租户的账单回调正常送达",
      callout: "提醒：正式发布后旧版导出接口需继续保留 30 天兼容期。",
    },
    aiPlaceholder: "让 AI 总结本页，或起草下一步行动……",
    aiDrafting: "AI 正在起草内容……",
    run: "生成",
    aiNote: (input) => `已为「${input}」起草摘要，并整理 3 条行动项。`,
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
  const [smallText, setSmallText] = React.useState(false);
  const [fullWidth, setFullWidth] = React.useState(false);
  const [showCover, setShowCover] = React.useState(false);
  const [pageMenuOpen, setPageMenuOpen] = React.useState(false);
  const [slashOpen, setSlashOpen] = React.useState(false);
  const [slashKey, setSlashKey] = React.useState(0);
  const [aiOpen, setAiOpen] = React.useState(false);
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
    setAiOpen(false);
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
      {/* Authentic Quiet Notion Top Bar: Breadcrumb + Share + ••• Appearance Menu */}
      <div
        style={{ backgroundColor: "var(--notion-bg)" }}
        className="sticky top-0 z-20 flex h-[45px] items-center justify-between gap-2 px-4 text-[13.5px] sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-1.5 text-[var(--notion-ink-secondary)]">
          <span className="hidden truncate sm:inline">{copy.breadcrumbParent}</span>
          <span className="hidden opacity-40 sm:inline">/</span>
          <span className="truncate text-[var(--notion-ink-strong)]">{copy.docTitle}</span>
        </div>

        <div className="relative flex shrink-0 items-center gap-1">
          <span className="mr-2 hidden text-xs text-[var(--notion-ink-muted)] sm:inline">
            {copy.edited}
          </span>
          <button
            type="button"
            className="notion-whisper cursor-pointer rounded-[4px] px-2 py-1 text-[13.5px] text-[var(--notion-ink)] hover:bg-[var(--notion-bg-hover)]"
          >
            {copy.share}
          </button>
          <button
            type="button"
            aria-label="Page appearance and layout"
            aria-expanded={pageMenuOpen}
            onClick={() => setPageMenuOpen((v) => !v)}
            style={{
              backgroundColor: pageMenuOpen ? "var(--notion-bg-hover)" : "transparent",
            }}
            className="notion-whisper inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-[var(--notion-ink)] hover:bg-[var(--notion-bg-hover)]"
          >
            <NotionIcon icon={MoreHorizontal} size="sm" />
          </button>

          {/* Official Notion ••• Appearance & Layout Popover (Default/Serif/Mono + Toggles) */}
          {pageMenuOpen ? (
            <div
              style={{
                backgroundColor: "var(--notion-bg-popover)",
                boxShadow: "var(--notion-shadow-popover)",
              }}
              className="notion-popover-enter absolute top-full right-0 z-30 mt-1.5 w-60 rounded-[8px] p-3 text-xs"
            >
              <div className="mb-2 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                {copy.styleMenuTitle}
              </div>

              {/* 3-Font Specimen Cards (Authentic Notion "Ag" Font Tiles) */}
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    {
                      id: "sans",
                      label: copy.fontOptions.sans,
                      font: "var(--notion-font-sans)",
                    },
                    {
                      id: "serif",
                      label: copy.fontOptions.serif,
                      font: "var(--notion-font-serif)",
                    },
                    {
                      id: "mono",
                      label: copy.fontOptions.mono,
                      font: "var(--notion-font-mono)",
                    },
                  ] as const
                ).map((opt) => {
                  const active = docFont === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDocFont(opt.id)}
                      style={{
                        backgroundColor: active ? "var(--notion-bg-hover)" : "transparent",
                        color: active ? "var(--notion-app-blue)" : "var(--notion-ink-secondary)",
                      }}
                      className="notion-whisper flex cursor-pointer flex-col items-center gap-0.5 rounded-[4px] py-2 hover:bg-[var(--notion-bg-hover)]"
                    >
                      <span style={{ fontFamily: opt.font }} className="text-[20px] leading-tight">
                        Ag
                      </span>
                      <span className="text-[11px] text-[var(--notion-ink-muted)]">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{ borderColor: "var(--notion-border)" }}
                className="mt-3 space-y-2.5 border-t pt-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] text-[var(--notion-ink)]">{copy.smallText}</span>
                  <NotionSwitch
                    checked={smallText}
                    onChange={setSmallText}
                    ariaLabel={copy.smallText}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] text-[var(--notion-ink)]">{copy.fullWidth}</span>
                  <NotionSwitch
                    checked={fullWidth}
                    onChange={setFullWidth}
                    ariaLabel={copy.fullWidth}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowCover((v) => !v)}
                  className="notion-whisper flex w-full cursor-pointer items-center gap-2 rounded-[4px] py-1 text-[13px] text-[var(--notion-ink-secondary)] hover:bg-[var(--notion-bg-hover)]"
                >
                  <NotionIcon icon={ImageIcon} size="xs" />
                  <span>{copy.toggleCover}</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Optional Minimal Cover Band (hidden by default so page opens as pure paper) */}
      {showCover ? (
        <div
          style={{
            backgroundColor: "var(--notion-bg-recessed)",
            borderColor: "var(--notion-border)",
          }}
          className="h-24 border-b"
        />
      ) : null}

      <div
        style={{ fontFamily: pageFontFamily }}
        className={`mx-auto space-y-5 px-5 py-8 transition-[max-width] duration-200 sm:px-10 sm:py-12 ${
          fullWidth ? "max-w-5xl" : "max-w-[708px]"
        } ${smallText ? "text-[14px]" : "text-[15.5px]"}`}
      >
        {/* Document Icon, Title & Borderless Notion Properties */}
        <header className="space-y-4">
          <div className={showCover ? "-mt-16" : ""}>
            <NotionEditorialSticker
              kind="page-stack"
              className="h-12 w-12 text-[var(--notion-ink-strong)]"
            />
          </div>

          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[var(--notion-ink-strong)] sm:text-[40px] sm:leading-[1.18]">
            {copy.docTitle}
          </h1>

          {/* Borderless Key-Value Properties Rows (Authentic Notion Page Header) */}
          <div
            style={{ fontFamily: "var(--notion-font-sans)" }}
            className="space-y-1 pt-1 text-[13.5px]"
          >
            <div className="notion-whisper grid grid-cols-[110px_1fr] items-center gap-2 rounded-[4px] px-1 py-1 hover:bg-[var(--notion-bg-hover)] sm:grid-cols-[136px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={User} size="xs" /> {copy.props.owner}
              </span>
              <span className="min-w-0 truncate text-[var(--notion-ink)]">{copy.ownerValue}</span>
            </div>
            <div className="notion-whisper grid grid-cols-[110px_1fr] items-center gap-2 rounded-[4px] px-1 py-1 hover:bg-[var(--notion-bg-hover)] sm:grid-cols-[136px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={Calendar} size="xs" /> {copy.props.target}
              </span>
              <span className="min-w-0 truncate text-[var(--notion-ink)]">{copy.targetValue}</span>
            </div>
            <div className="notion-whisper grid grid-cols-[110px_1fr] items-center gap-2 rounded-[4px] px-1 py-1 hover:bg-[var(--notion-bg-hover)] sm:grid-cols-[136px_1fr]">
              <span className="inline-flex items-center gap-1.5 text-[var(--notion-ink-muted)]">
                <NotionIcon icon={Tag} size="xs" /> {copy.props.status}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <NotionTag tone="green" dot>
                  {copy.tags.verified}
                </NotionTag>
                <NotionTag tone="purple">{copy.tags.blockEditor}</NotionTag>
              </div>
            </div>
          </div>
        </header>

        {/* Borderless Matte Warm Yellow Callout (4px radius) */}
        <NotionCallout tone="yellow" title={copy.rhythmTitle}>
          {copy.rhythmBody}
        </NotionCallout>

        <NotionToggleBlock label={copy.toggleLabel} defaultOpen>
          {copy.toggleBody}
        </NotionToggleBlock>

        {/* Live Interactive Blocks with subtle hover drag handle */}
        <div className="space-y-1">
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

        {/* Quiet Inline Triggers: "/" Slash Menu & "Space" Floating Notion AI */}
        <div className="relative pt-1" style={{ fontFamily: "var(--notion-font-sans)" }}>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setAiOpen(false);
                setSlashOpen((v) => {
                  if (!v) setSlashKey((k) => k + 1);
                  return !v;
                });
              }}
              className="notion-whisper inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2 py-1 text-[13.5px] text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
            >
              <NotionIcon icon={Plus} size="sm" />
              <span>{copy.slashToggle}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSlashOpen(false);
                setAiOpen((v) => !v);
              }}
              className="notion-whisper inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2 py-1 text-[13.5px] text-[var(--notion-purple-ink)] hover:bg-[var(--notion-bg-hover)]"
            >
              <NotionIcon icon={Sparkles} size="xs" />
              <span>{copy.spaceAiTrigger}</span>
            </button>
          </div>

          {slashOpen ? (
            <div
              key={slashKey}
              style={{
                backgroundColor: "var(--notion-bg-popover)",
                boxShadow: "var(--notion-shadow-popover)",
              }}
              className="notion-popover-enter mt-2 w-full max-w-[280px] rounded-[8px] p-1.5 text-[13px]"
            >
              <div className="px-2.5 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                {copy.basicBlocks}
              </div>
              <button
                type="button"
                onClick={() => insertBlock("heading", copy.inserted.heading)}
                className="notion-whisper flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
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
                className="notion-whisper flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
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
                className="notion-whisper flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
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

          {/* Floating Notion AI Prompt Popover (On-Demand, Not a Fixed Bottom Chat Box) */}
          {aiOpen ? (
            <form
              onSubmit={runAi}
              style={{
                backgroundColor: "var(--notion-bg-popover)",
                boxShadow: "var(--notion-shadow-popover)",
              }}
              className="notion-popover-enter mt-2 flex items-center gap-2 rounded-[8px] px-3 py-2"
            >
              <NotionIcon icon={Wand2} size="sm" className="text-[var(--notion-purple-ink)]" />
              <input
                type="text"
                autoFocus
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={copy.aiPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[var(--notion-ink-strong)] placeholder:text-[var(--notion-ink-muted)] focus:outline-none"
              />
              <button
                type="submit"
                style={{ color: "var(--notion-blue-600)" }}
                className="notion-whisper shrink-0 cursor-pointer rounded-[4px] px-2 py-1 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
              >
                {copy.run}
              </button>
            </form>
          ) : null}
        </div>

        {aiLoading ? (
          <div
            style={{
              backgroundColor: "var(--notion-bg-recessed)",
              fontFamily: "var(--notion-font-sans)",
            }}
            className="space-y-2 rounded-[4px] p-4"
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
