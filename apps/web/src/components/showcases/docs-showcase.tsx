"use client";

import { ToneSelectionToolbar } from "@registry/systems/brands/tone/extensions";
import {
  ToneInlineReview,
  type ToneInlineReviewStatus,
} from "@registry/systems/brands/tone/modules/ai-stream";
import {
  ToneAvatarGroup,
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneCodeBlock,
  ToneInput,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneProse,
  ToneToaster,
  ToneTooltipProvider,
  type ToneTreeNode,
  ToneTreeView,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  BookOpen,
  Check,
  Copy,
  FileEdit,
  History,
  MessageSquarePlus,
  PanelLeft,
  Search,
  Sparkles,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";

interface DocPage {
  id: string;
  sectionZh: string;
  sectionEn: string;
  titleZh: string;
  titleEn: string;
  updatedZh: string;
  updatedEn: string;
  statusZh: string;
  statusEn: string;
  leadZh: string;
  leadEn: string;
  bodyZh: string;
  bodyEn: string;
  reviewOriginalZh: string;
  reviewProposedZh: string;
  reviewOriginalEn: string;
  reviewProposedEn: string;
  reviewRationaleZh: string;
  reviewRationaleEn: string;
  codeFile: string;
  code: string;
  outlineZh: readonly string[];
  outlineEn: readonly string[];
}

const DOC_PAGES: ReadonlyArray<DocPage> = [
  {
    id: "surface-depth",
    sectionZh: "设计规范",
    sectionEn: "Design Spec",
    titleZh: "表面层级与光学材质",
    titleEn: "Surface Hierarchy & Optics",
    updatedZh: "14 分钟前",
    updatedEn: "14m ago",
    statusZh: "已审定",
    statusEn: "Approved",
    leadZh:
      "内容平面保持高对比不透明表面，仅在顶栏、悬浮条与工具胶囊上启用液态玻璃折射，确保正文阅读零干扰。",
    leadEn:
      "Keep content planes opaque and high-contrast, reserving Liquid Glass strictly for floating navigation and overlays.",
    bodyZh:
      "在浅色主题下，侧边栏与微沉画布采用极轻中性灰（#f7f7f9 / #f3f3f6）托起纯白卡片（#ffffff），辅以 1px 半透明描边与双层柔影；暗色主题通过 4 级黑曜石明度阶梯与顶部 1px 镜面微光分离层级。",
    bodyEn:
      "In light mode, subtle cool-neutral sidebars and recessed trays elevate pure white cards with translucent hairlines; dark mode separates depth via four obsidian stops and crisp top specular edges.",
    reviewOriginalZh: "所有卡片统一使用 1px 实线灰框区分边界，无需额外背景色阶。",
    reviewProposedZh: "通过微沉底盘与纯白卡片的明度差建立空间层次，配合半透明 1px 描边消除硬线感。",
    reviewOriginalEn:
      "Use uniform solid borders on every card without surface luminance separation.",
    reviewProposedEn:
      "Separate depth using recessed tray luminance paired with translucent 1px hairlines.",
    reviewRationaleZh: "对齐 Tone UI 浅色景深规范，消除白框套白框的扁平感。",
    reviewRationaleEn:
      "Aligns with surface depth guidelines and prevents flat white-on-white framing.",
    codeFile: "tokens.css",
    code: `:root {
  --tone-bg: #ffffff;
  --tone-bg-sidebar: #f7f7f9;
  --tone-bg-recessed: #f3f3f6;
  --tone-border: rgba(9, 9, 11, 0.09);
}`,
    outlineZh: ["表面明度阶梯", "行内评审建议", "语义 Token 定义"],
    outlineEn: ["Surface Ladder", "Inline Review", "Semantic Tokens"],
  },
  {
    id: "wal-pool",
    sectionZh: "工程架构",
    sectionEn: "Architecture",
    titleZh: "SQLite WAL 边缘连接池",
    titleEn: "SQLite WAL Edge Pool",
    updatedZh: "2 小时前",
    updatedEn: "2h ago",
    statusZh: "评审中",
    statusEn: "In Review",
    leadZh:
      "将边缘节点高频写入收敛到单写者租约通道，读取交由 8 路只读连接池并发执行，避免检查点锁竞争。",
    leadEn:
      "Isolate mutations behind a single-writer lease while serving concurrent reads across an 8-connection WAL reader pool.",
    bodyZh:
      "配合按路由首次命中惰性编译查询计划，12 个边缘区域冷启动 P99 由 218ms 降至 41ms，常驻峰值内存下降 38%。",
    bodyEn:
      "Paired with lazy per-route prepared statements, 12-region cold-start P99 drops from 218ms to 41ms with 38% lower peak RSS.",
    reviewOriginalZh: "busy_timeout 默认设为 1000ms，超时后交由调用方重试。",
    reviewProposedZh:
      "busy_timeout 统一设为 5000ms 并开启 wal_autocheckpoint = 1000，消除突发写尖峰报错。",
    reviewOriginalEn: "Keep busy_timeout at 1000ms and rely on caller-level retries.",
    reviewProposedEn:
      "Set busy_timeout to 5000ms with wal_autocheckpoint = 1000 to absorb write bursts.",
    reviewRationaleZh: "压测 10,000 次事务下 SQLITE_BUSY 降至 0 次。",
    reviewRationaleEn: "Verified zero SQLITE_BUSY errors across 10k-transaction soak tests.",
    codeFile: "src/pool/sqlite-wal.ts",
    code: `export const pool = createWalPool("./data/edge.db", {
  writer: 1,
  readers: 8,
  busyTimeoutMs: 5000,
  walAutocheckpoint: 1000,
});`,
    outlineZh: ["读写隔离策略", "参数修订建议", "连接池配置"],
    outlineEn: ["Read/Write Isolation", "Parameter Review", "Pool Config"],
  },
  {
    id: "motion-rules",
    sectionZh: "设计规范",
    sectionEn: "Design Spec",
    titleZh: "微交互与动效克制准则",
    titleEn: "Motion & Restraint Rules",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
    statusZh: "已审定",
    statusEn: "Approved",
    leadZh:
      "交互过渡只驱动 GPU 合成属性（transform、opacity），退场快于入场，键盘命令面板 0ms 瞬开。",
    leadEn:
      "Animate compositor-only properties (transform, opacity), exit faster than enter, and open keyboard palettes at 0ms.",
    bodyZh:
      "禁止使用 transition: all 造成意外属性动画与掉帧；所有入场过渡自动响应 prefers-reduced-motion 并优雅降级。",
    bodyEn:
      "Never use transition: all; every entrance honors prefers-reduced-motion with crisp instant fallbacks.",
    reviewOriginalZh: "卡片切换时叠加 4px 高斯模糊淡入以增强仪式感。",
    reviewProposedZh: "移除入场高斯模糊，改为 160ms 纯位移与透明度微阻尼弹簧，保持工具响应凌厉。",
    reviewOriginalEn: "Apply a 4px blur fade on every card entrance for visual flair.",
    reviewProposedEn:
      "Use a crisp 160ms transform + opacity spring without blur for snappy tool feel.",
    reviewRationaleZh: "消除视觉拖影与低端设备掉帧，提升桌面级工具质感。",
    reviewRationaleEn: "Removes haze and keeps desktop tool interactions immediate.",
    codeFile: "motion-tokens.ts",
    code: `export const TONE_SPRING_SNAPPY = {
  type: "spring",
  stiffness: 520,
  damping: 38,
  mass: 0.9,
} as const;`,
    outlineZh: ["合成属性红线", "入场动效修订", "弹簧参数"],
    outlineEn: ["Compositor Redline", "Entrance Review", "Spring Spec"],
  },
];

function DocsShowcaseInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [activeDocId, setActiveDocId] = React.useState<string>(DOC_PAGES[0]!.id);
  const [treeQuery, setTreeQuery] = React.useState("");
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [reviewStatuses, setReviewStatuses] = React.useState<
    Record<string, ToneInlineReviewStatus>
  >({});
  const [comments, setComments] = React.useState<
    Array<{ id: string; docId: string; quote: string; author: string; time: string }>
  >([
    {
      id: "c-1",
      docId: "surface-depth",
      quote: "侧边栏与微沉画布采用极轻中性灰托起纯白卡片",
      author: "林知夏",
      time: "10m",
    },
  ]);

  const activeDoc = DOC_PAGES.find((d) => d.id === activeDocId) ?? DOC_PAGES[0]!;
  const currentReviewStatus = reviewStatuses[activeDoc.id] ?? "pending";

  const treeNodes: ReadonlyArray<ToneTreeNode> = React.useMemo(() => {
    const q = treeQuery.trim().toLowerCase();
    const filterDoc = (doc: DocPage) =>
      !q ||
      doc.titleZh.toLowerCase().includes(q) ||
      doc.titleEn.toLowerCase().includes(q) ||
      doc.codeFile.toLowerCase().includes(q);

    const designDocs = DOC_PAGES.filter((d) => d.sectionEn === "Design Spec" && filterDoc(d));
    const archDocs = DOC_PAGES.filter((d) => d.sectionEn === "Architecture" && filterDoc(d));

    const nodes: ToneTreeNode[] = [];
    if (designDocs.length > 0) {
      nodes.push({
        id: "folder-design",
        label: isZh ? "设计规范" : "Design Spec",
        kind: "folder",
        badge: String(designDocs.length),
        children: designDocs.map((d) => ({
          id: d.id,
          label: isZh ? d.titleZh : d.titleEn,
          kind: "file",
        })),
      });
    }
    if (archDocs.length > 0) {
      nodes.push({
        id: "folder-arch",
        label: isZh ? "工程架构" : "Architecture",
        kind: "folder",
        badge: String(archDocs.length),
        children: archDocs.map((d) => ({
          id: d.id,
          label: isZh ? d.titleZh : d.titleEn,
          kind: "file",
        })),
      });
    }
    return nodes;
  }, [isZh, treeQuery]);

  const docComments = comments.filter((c) => c.docId === activeDoc.id);

  const handleAddComment = (selectedText: string) => {
    const clean = selectedText.trim().slice(0, 72);
    if (!clean) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        docId: activeDoc.id,
        quote: clean,
        author: isZh ? "沈清音" : "Alex Chen",
        time: isZh ? "刚刚" : "now",
      },
      ...prev,
    ]);
    toast({ title: isZh ? "已添加行内批注" : "Inline comment added", tone: "success" });
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full overflow-x-clip antialiased"
    >
      {/* Left Docs Tree Sidebar */}
      {sidebarOpen && (
        <aside className="hidden w-[232px] shrink-0 flex-col gap-3 border-r border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-3 @3xl:flex">
          <div className="flex items-center justify-between px-1 py-0.5">
            <div className="flex items-center gap-2">
              <ToneMark className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-[-0.015em]">
                {isZh ? "Tone 文档" : "Tone Docs"}
              </span>
            </div>
            <ToneBadge tone="secondary">v12</ToneBadge>
          </div>

          <ToneInput
            value={treeQuery}
            onChange={(e) => setTreeQuery(e.target.value)}
            leadingIcon={<Search size={13} />}
            clearable
            onClear={() => setTreeQuery("")}
            placeholder={isZh ? "筛选文档..." : "Filter docs..."}
          />

          <div className="flex-1 overflow-y-auto">
            <ToneTreeView
              nodes={treeNodes}
              selectedId={activeDoc.id}
              defaultExpanded={["folder-design", "folder-arch"]}
              onSelect={(id) => {
                if (DOC_PAGES.some((d) => d.id === id)) {
                  setActiveDocId(id);
                }
              }}
            />
          </div>

          <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-[11px] text-[var(--tone-ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={12} />
              <span>{isZh ? "划选正文可唤醒工具条" : "Select text for toolbar"}</span>
            </span>
          </div>
        </aside>
      )}

      {/* Main Editor & Outline Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg)]/95 px-4 py-2.5 backdrop-blur-md @3xl:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <ToneButton
              variant="ghost"
              size="icon"
              aria-label={isZh ? "切换目录树" : "Toggle sidebar"}
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden @3xl:inline-flex"
            >
              <PanelLeft size={14} />
            </ToneButton>
            <ToneBreadcrumb
              items={[
                { label: isZh ? activeDoc.sectionZh : activeDoc.sectionEn },
                { label: isZh ? activeDoc.titleZh : activeDoc.titleEn },
              ]}
            />
          </div>

          <div className="flex items-center gap-2.5">
            <ToneAvatarGroup
              size="xs"
              items={[{ name: "沈清音" }, { name: "林知夏" }, { name: "周明远" }]}
            />
            <ToneBadge variant="plain" dot tone={activeDoc.id === "wal-pool" ? "info" : "success"}>
              {isZh ? activeDoc.statusZh : activeDoc.statusEn}
            </ToneBadge>
            <ToneButton
              variant="outline"
              size="sm"
              onClick={() => {
                void navigator.clipboard?.writeText(isZh ? activeDoc.titleZh : activeDoc.titleEn);
                toast({ title: isZh ? "已复制文档链接" : "Document link copied", tone: "success" });
              }}
            >
              <Copy size={12} />
              <span>{isZh ? "分享" : "Share"}</span>
            </ToneButton>
          </div>
        </header>

        {/* Mobile Quick Doc Switcher (< @3xl) */}
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] px-4 py-2 @3xl:hidden">
          {DOC_PAGES.map((doc) => {
            const active = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveDocId(doc.id)}
                className={[
                  "shrink-0 cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? doc.titleZh : doc.titleEn}
              </button>
            );
          })}
        </div>

        {/* Content Grid: Center Prose + Right Outline/Comments */}
        <div className="grid flex-1 grid-cols-1 @5xl:grid-cols-[minmax(0,1fr)_240px]">
          <article className="min-w-0 px-5 py-6 @3xl:px-10 @3xl:py-8">
            <div className="mx-auto max-w-[66ch] space-y-6">
              <header className="space-y-3 border-b border-[var(--tone-border)] pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--tone-ink-faint)]">
                  <span className="inline-flex items-center gap-1">
                    <FileEdit size={12} />
                    <span>{isZh ? activeDoc.updatedZh : activeDoc.updatedEn}</span>
                  </span>
                  <span>·</span>
                  <span style={{ fontFamily: "var(--tone-font-mono)" }}>{activeDoc.codeFile}</span>
                </div>
                <h1 className="tone-display-heading text-2xl text-[var(--tone-ink)] @3xl:text-3xl">
                  {isZh ? activeDoc.titleZh : activeDoc.titleEn}
                </h1>
              </header>

              {/* Selectable Prose wrapped by Floating Liquid Glass Selection Toolbar */}
              <ToneSelectionToolbar
                locale={locale}
                clearOnAction
                actions={[
                  {
                    id: "comment",
                    label: isZh ? "加批注" : "Comment",
                    icon: <MessageSquarePlus size={12} />,
                    onSelect: handleAddComment,
                  },
                  {
                    id: "polish",
                    label: isZh ? "AI 润色" : "AI Polish",
                    icon: <Sparkles size={12} />,
                    onSelect: () =>
                      toast({
                        title: isZh ? "已生成行内修改建议" : "Generated inline suggestion",
                        tone: "info",
                      }),
                  },
                  {
                    id: "copy",
                    label: isZh ? "复制" : "Copy",
                    icon: <Check size={12} />,
                    onSelect: (text) => {
                      void navigator.clipboard?.writeText(text);
                      toast({ title: isZh ? "已复制选区" : "Copied selection", tone: "success" });
                    },
                  },
                ]}
              >
                <ToneProse className="space-y-4">
                  <p className="text-[15px] leading-relaxed text-[var(--tone-ink)]">
                    {isZh ? activeDoc.leadZh : activeDoc.leadEn}
                  </p>
                  <p className="text-[var(--tone-ink-secondary)]">
                    {isZh ? activeDoc.bodyZh : activeDoc.bodyEn}
                  </p>
                </ToneProse>
              </ToneSelectionToolbar>

              {/* Interactive AI Inline Review Block */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold tracking-wide text-[var(--tone-ink-muted)] uppercase">
                    {isZh ? "行内评审建议" : "Inline Review"}
                  </h2>
                  <ToneBadge tone={currentReviewStatus === "accepted" ? "success" : "ai"} dot>
                    {currentReviewStatus === "accepted"
                      ? isZh
                        ? "已采纳"
                        : "Accepted"
                      : currentReviewStatus === "reverted"
                        ? isZh
                          ? "已还原"
                          : "Reverted"
                        : isZh
                          ? "待确认"
                          : "Pending"}
                  </ToneBadge>
                </div>

                <ToneInlineReview
                  original={isZh ? activeDoc.reviewOriginalZh : activeDoc.reviewOriginalEn}
                  proposed={isZh ? activeDoc.reviewProposedZh : activeDoc.reviewProposedEn}
                  confidence={0.96}
                  source={{ label: activeDoc.codeFile }}
                  rationale={isZh ? activeDoc.reviewRationaleZh : activeDoc.reviewRationaleEn}
                  status={currentReviewStatus}
                  onStatusChange={(next) => {
                    setReviewStatuses((prev) => ({ ...prev, [activeDoc.id]: next }));
                    toast({
                      title:
                        next === "accepted"
                          ? isZh
                            ? "已应用文档修订"
                            : "Revision applied"
                          : isZh
                            ? "已还原原文"
                            : "Reverted to original",
                      tone: next === "accepted" ? "success" : "neutral",
                    });
                  }}
                  locale={locale}
                />
              </section>

              {/* Code Reference */}
              <ToneCodeBlock
                locale={locale}
                tabs={[{ id: activeDoc.id, label: activeDoc.codeFile, code: activeDoc.code }]}
              />
            </div>
          </article>

          {/* Right Outline & Comments Rail */}
          <aside className="hidden flex-col gap-5 border-l border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-4 @5xl:flex">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold tracking-wider text-[var(--tone-ink-faint)] uppercase">
                {isZh ? "大纲" : "On this page"}
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--tone-ink-secondary)]">
                {(isZh ? activeDoc.outlineZh : activeDoc.outlineEn).map((heading, i) => (
                  <li key={heading} className="flex items-center gap-2">
                    <span className="tone-tabular font-mono text-[10px] text-[var(--tone-ink-faint)]">
                      0{i + 1}
                    </span>
                    <span className="truncate">{heading}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-[var(--tone-border)] pt-4">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[var(--tone-ink-faint)] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <History size={12} />
                  <span>{isZh ? "批注" : "Comments"}</span>
                </span>
                <span className="tone-tabular font-mono">{docComments.length}</span>
              </div>
              {docComments.length === 0 ? (
                <p className="text-xs text-[var(--tone-ink-faint)]">
                  {isZh ? "划选左侧正文添加批注" : "Highlight text to comment"}
                </p>
              ) : (
                <div className="space-y-2">
                  {docComments.map((c) => (
                    <div
                      key={c.id}
                      className="space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[var(--tone-ink-faint)]">
                        <span className="font-medium text-[var(--tone-ink)]">{c.author}</span>
                        <span>{c.time}</span>
                      </div>
                      <p className="line-clamp-2 border-l-2 border-[var(--tone-border-strong)] pl-2 text-[11px] text-[var(--tone-ink-secondary)]">
                        {c.quote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function ToneDocsShowcase({ locale = "zh" }: { locale?: Locale }) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <DocsShowcaseInner locale={locale} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
