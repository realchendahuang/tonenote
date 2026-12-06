import {
  ToneActionTile,
  ToneAnnotationThread,
  ToneBookmarkCard,
  ToneDirectoryBar,
  ToneDirectoryHeader,
  ToneDocumentHeader,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneFeatureStage,
  ToneIndexedList,
  ToneMarquee,
  ToneShowcaseCard,
  ToneSlashMenu,
  type ToneAnnotationThreadItem,
  type ToneSlashCommandItem,
} from "@registry/systems/brands/tone/extensions";
import { ToneBadge, ToneButton, ToneGlass } from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  ArrowUpRight,
  Blocks,
  BookOpen,
  Code2,
  FileText,
  Heading2,
  Layers,
  ListChecks,
  MessageSquare,
  Sparkles,
  Table2,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { ArchitecturalOpticalBackdrop } from "../optical-demo-stage";
import type { ComponentDocEntry } from "./types";

const LazyAuthGlassBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.AuthGlassBlockHeavyDemo }))
);
const LazySettingsWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.SettingsWorkspaceBlockHeavyDemo }))
);
const LazyAiWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.AiWorkspaceBlockHeavyDemo }))
);
const LazyAnalyticsDashboardBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.AnalyticsDashboardBlockHeavyDemo }))
);
const LazyEditorialPortalBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.EditorialPortalBlockHeavyDemo }))
);
const LazyAgentStudioBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.AgentStudioBlockHeavyDemo }))
);
const LazyIssueWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.IssueWorkspaceBlockHeavyDemo }))
);
const LazyBillingTeamBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.BillingTeamBlockHeavyDemo }))
);
const LazyOnboardingWizardBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.OnboardingWizardBlockHeavyDemo }))
);
const LazyKnowledgeDocsBlock = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.KnowledgeDocsBlockHeavyDemo }))
);

function BlockFallback({ locale }: { locale: Locale }) {
  return (
    <div className="flex h-64 w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]">
      {locale === "zh" ? "加载业务区块..." : "Loading block..."}
    </div>
  );
}

function DirectoryBarDemo({ locale }: { locale: Locale }) {
  const [cat, setCat] = React.useState("all");
  const [q, setQ] = React.useState("");
  const counts: Record<string, number> = { all: 174, ui: 79, ai: 18, charts: 12 };
  return (
    <div className="w-full">
      <ToneDirectoryBar
        value={cat}
        onValueChange={setCat}
        query={q}
        onQueryChange={setQ}
        resultCount={counts[cat] ?? 174}
        searchPlaceholder={locale === "zh" ? "筛选目录..." : "Filter directory..."}
        locale={locale}
        chips={[
          { value: "all", label: locale === "zh" ? "全部" : "All", count: 174 },
          { value: "ui", label: "UI", count: 79 },
          { value: "ai", label: "AI", count: 18 },
          { value: "charts", label: "Charts", count: 12 },
        ]}
      />
    </div>
  );
}

function ActionTileDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [picked, setPicked] = React.useState("");
  return (
    <div className="w-full max-w-lg space-y-2.5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToneActionTile
          tone="primary"
          eyebrow="CLI"
          title={isZh ? "按需安装" : "Registry CLI"}
          icon={<Terminal className="h-4 w-4" />}
          meta="/r/tone/registry.json"
          onClick={() => setPicked("CLI → /r/tone/registry.json")}
          locale={locale}
        />
        <ToneActionTile
          tone="surface"
          eyebrow="Blocks"
          title={isZh ? "整页区块" : "Page Blocks"}
          icon={<Blocks className="h-4 w-4" />}
          meta="10 blocks"
          onClick={() => setPicked("Blocks → 10 full-page blocks")}
          locale={locale}
        />
      </div>
      {picked ? (
        <div className="text-center font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {picked}
        </div>
      ) : null}
    </div>
  );
}

function SlashMenuDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [lastPicked, setLastPicked] = React.useState("");
  const items = React.useMemo<ToneSlashCommandItem[]>(
    () => [
      {
        id: "h2",
        label: isZh ? "二级标题" : "Heading 2",
        description: isZh ? "插入带锚点的章节主标题" : "Insert section heading with anchor",
        group: isZh ? "基础块" : "Basic",
        icon: <Heading2 className="h-3.5 w-3.5" />,
        shortcut: "##",
      },
      {
        id: "checklist",
        label: isZh ? "待办清单" : "Checklist",
        description: isZh ? "可勾选的任务列表项" : "Interactive task checklist",
        group: isZh ? "基础块" : "Basic",
        icon: <ListChecks className="h-3.5 w-3.5" />,
        shortcut: "[]",
      },
      {
        id: "code",
        label: isZh ? "代码块" : "Code Block",
        description: isZh ? "支持 TypeScript / Diff 语法高亮" : "Syntax-highlighted code fence",
        group: isZh ? "工程块" : "Engineering",
        icon: <Code2 className="h-3.5 w-3.5" />,
        shortcut: "```",
      },
      {
        id: "table",
        label: isZh ? "结构表格" : "Data Table",
        description: isZh ? "等宽数字对齐的二维数据表" : "Tabular-aligned data grid",
        group: isZh ? "工程块" : "Engineering",
        icon: <Table2 className="h-3.5 w-3.5" />,
      },
      {
        id: "ai-draft",
        label: isZh ? "AI 续写段落" : "AI Continue",
        description: isZh ? "基于上下文流式补全文档段落" : "Draft next paragraph in context",
        group: "AI",
        icon: <Sparkles className="h-3.5 w-3.5" />,
        badge: "AI",
      },
    ],
    [isZh]
  );

  return (
    <div className="w-full max-w-xl space-y-2.5">
      <ToneSlashMenu
        items={items}
        showPreview
        locale={locale}
        onSelect={(item) => setLastPicked(item.label)}
      />
      {lastPicked ? (
        <div className="text-center font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {isZh ? `已插入命令：/${lastPicked}` : `Inserted block: /${lastPicked}`}
        </div>
      ) : null}
    </div>
  );
}

function AnnotationThreadDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [threads, setThreads] = React.useState<ToneAnnotationThreadItem[]>(() => [
    {
      id: "t-1",
      quote: isZh
        ? "常规浮层默认采用纯 CSS 中性光学玻璃，零 RGB 彩边色散。"
        : "Floating chrome defaults to neutral CSS Liquid Glass with zero RGB dispersion.",
      status: "open",
      suggestion: isZh
        ? "常规浮层默认采用纯 CSS 中性光学玻璃（dispersionPx=0），可选开启边缘折射。"
        : "Floating chrome defaults to neutral CSS Liquid Glass (dispersionPx=0), with opt-in refraction.",
      comments: [
        {
          id: "c-1",
          author: isZh ? "林栖" : "Lin Qi",
          body: isZh
            ? "建议把可选折射渐进增强也写进第一句，避免开发者误以为删掉了折射能力。"
            : "Mention opt-in refraction upfront so readers know progressive refraction is still supported.",
          timestamp: "10:18",
        },
        {
          id: "c-2",
          author: "Tone Review Bot",
          body: isZh
            ? "已生成带参数口径的修订建议，点击下方「采纳建议」即可原地应用。"
            : "Drafted a calibrated wording suggestion—click Apply to adopt inline.",
          timestamp: "10:19",
          isAi: true,
        },
      ],
    },
  ]);

  const handleReply = (threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `c-${Date.now()}`,
                  author: isZh ? "我" : "You",
                  body: text,
                  timestamp: isZh ? "刚刚" : "Just now",
                },
              ],
            }
          : t
      )
    );
  };

  const handleToggleResolve = (threadId: string, nextStatus: "open" | "resolved") => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, status: nextStatus } : t)));
  };

  const handleApplySuggestion = (threadId: string, suggestion: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, quote: suggestion, suggestion: undefined, status: "resolved" }
          : t
      )
    );
  };

  return (
    <div className="w-full max-w-lg">
      <ToneAnnotationThread
        threads={threads}
        onReply={handleReply}
        onToggleResolve={handleToggleResolve}
        onApplySuggestion={handleApplySuggestion}
        locale={locale}
      />
    </div>
  );
}

function DocumentHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [title, setTitle] = React.useState(
    isZh ? "Tone UI 空间材质与双语排印规范" : "Tone UI Spatial Craft & Bilingual Type Spec"
  );

  React.useEffect(() => {
    setTitle(
      isZh ? "Tone UI 空间材质与双语排印规范" : "Tone UI Spatial Craft & Bilingual Type Spec"
    );
  }, [isZh]);

  return (
    <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
      <ToneDocumentHeader
        eyebrow={isZh ? "架构设计文档 · SPEC-12" : "Architecture Spec · SPEC-12"}
        icon={<BookOpen className="h-4 w-4" />}
        title={title}
        onTitleChange={setTitle}
        subtitle={
          isZh
            ? "点击标题可直接行内编辑，支持文档状态、协作者头像组与阅读时长标注。"
            : "Click the title to edit inline. Supports status badges, collaborators & read time."
        }
        status="verified"
        collaborators={[{ name: "Chen" }, { name: "Lin" }, { name: "Mina" }]}
        updatedAt={isZh ? "10 分钟前更新" : "Updated 10m ago"}
        readingMinutes={6}
        tags={["L0–L4", "Liquid Glass", "CJK"]}
        actions={
          <ToneButton variant="outline" size="sm">
            {isZh ? "导出 Markdown" : "Export MD"}
          </ToneButton>
        }
        locale={locale}
      />
    </div>
  );
}

function BookmarkCardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [clicked, setClicked] = React.useState("");
  return (
    <div className="w-full max-w-xl space-y-3">
      <ToneBookmarkCard
        title={
          isZh
            ? "Tone UI 单一标准设计规范（DESIGN.md）"
            : "Tone UI Single-Standard Spec (DESIGN.md)"
        }
        url="https://tonenote.chendahuang.com/packs/tone/DESIGN.md"
        domain="tonenote.chendahuang.com"
        description={
          isZh
            ? "14 阶 Zinc 中性灰、Geist + Tone CJK 混排基准、中性液态玻璃与 4 档 Clarity 标定表。"
            : "14-step Zinc ladder, Geist + Tone CJK baselines, neutral Liquid Glass & 4 clarity stops."
        }
        meta={isZh ? "规格文档 · MIT" : "Specification · MIT"}
        onClick={() => setClicked("DESIGN.md")}
      />
      <ToneBookmarkCard
        compact
        title={isZh ? "shadcn v3 组件注册表索引" : "shadcn v3 Registry Index"}
        url="https://tonenote.chendahuang.com/r/tone/registry.json"
        domain="tonenote.chendahuang.com"
        meta="101 items"
        onClick={() => setClicked("registry.json")}
      />
      {clicked ? (
        <div className="text-center font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {isZh ? `已选中书签：${clicked}` : `Selected bookmark: ${clicked}`}
        </div>
      ) : null}
    </div>
  );
}

export const EDITORIAL_BLOCKS_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Editorial (7) ──
  {
    slug: "editorial-hero",
    name: "Editorial Hero",
    nameZh: "编辑式首屏",
    exportName: "ToneEditorialHero",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["hero", "landing", "masthead", "portal", "首屏"],
    wideStage: true,
    code: `import { ToneEditorialHero } from "@/components/tone/editorial";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneEditorialHero
      eyebrow="Tone UI 2.0"
      title="Interface architecture for calm tools"
      actions={<ToneButton>Browse components</ToneButton>}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "大号展示标题。",
        descriptionEn: "Display headline.",
      },
      {
        name: "align",
        type: '"left" | "center"',
        defaultValue: '"left"',
        descriptionZh: "排版对齐方式。",
        descriptionEn: "Layout alignment.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full">
        <ToneEditorialHero
          eyebrow="Tone UI · v2.0"
          title={locale === "zh" ? "更干净的界面组件" : "Cleaner UI components"}
          lead={
            locale === "zh"
              ? "开箱即用，代码可直接放进你的项目里自由修改。"
              : "Ready to use out of the box, easy to customize in your project."
          }
          actions={
            <div className="flex flex-wrap gap-2">
              <ToneButton size="sm">{locale === "zh" ? "浏览组件" : "Components"}</ToneButton>
              <ToneButton variant="outline" size="sm">
                {locale === "zh" ? "看样式" : "Styles"}
              </ToneButton>
            </div>
          }
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 space-y-1 text-left">
        <div className="font-mono text-[8px] tracking-wider text-[var(--tone-accent-ink)] uppercase">
          TONE UI · V2
        </div>
        <div className="text-xs leading-tight font-semibold text-[var(--tone-ink)]">
          Interface primitives for calm tools
        </div>
        <div className="pt-1">
          <span className="inline-block rounded bg-[var(--tone-primary)] px-2 py-0.5 text-[9px] text-[var(--tone-ink-on-primary)]">
            Browse
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "indexed-list",
    name: "Indexed List",
    nameZh: "编号索引列表",
    exportName: "ToneIndexedList",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["directory", "numbered", "changelog", "index", "索引列表"],
    wideStage: true,
    code: `import { ToneIndexedList } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneIndexedList
      items={[
        { id: "1", title: "Tokens", meta: "CSS" },
        { id: "2", title: "Primitives", meta: "79 files" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneIndexedListItem>",
        descriptionZh: "列表条目数组。",
        descriptionEn: "List items.",
      },
      {
        name: "variant",
        type: '"flush" | "bordered"',
        defaultValue: '"flush"',
        descriptionZh: "分割线或卡片外框。",
        descriptionEn: "Flush or bordered container.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xl">
        <ToneIndexedList
          variant="bordered"
          locale={locale}
          items={[
            {
              id: "1",
              title: locale === "zh" ? "样式变量" : "Style Tokens",
              description: "styles/tone-tokens.css",
              meta: "CSS",
            },
            {
              id: "2",
              title: locale === "zh" ? "基础组件" : "Core Components",
              description: "components/ui/*.tsx",
              meta: "79",
            },
            {
              id: "3",
              title: locale === "zh" ? "业务场景区块" : "Blocks",
              description: "components/tone/blocks.tsx",
              meta: "10",
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between py-1">
          <span className="text-[var(--tone-ink-faint)]">01</span>
          <span className="font-medium text-[var(--tone-ink)]">Tokens</span>
          <span className="text-[var(--tone-ink-muted)]">CSS</span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="text-[var(--tone-ink-faint)]">02</span>
          <span className="font-medium text-[var(--tone-ink)]">Primitives</span>
          <span className="text-[var(--tone-ink-muted)]">79</span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="text-[var(--tone-ink-faint)]">03</span>
          <span className="font-medium text-[var(--tone-ink)]">Blocks</span>
          <span className="text-[var(--tone-ink-muted)]">10</span>
        </div>
      </div>
    ),
  },
  {
    slug: "feature-stage",
    name: "Feature Stage",
    nameZh: "特性切换舞台",
    exportName: "ToneFeatureStage",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["showcase", "tabs", "rail", "preview", "特性舞台"],
    wideStage: true,
    code: `import { ToneFeatureStage } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneFeatureStage
      items={[
        { id: "tokens", label: "Tokens", stage: <div className="p-6">Tokens Canvas</div> },
        { id: "motion", label: "Motion", stage: <div className="p-6">Motion Canvas</div> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneFeatureStageItem>",
        descriptionZh: "左侧导航项与对应画布。",
        descriptionEn: "Rail items and stage canvases.",
      },
      {
        name: "railPosition",
        type: '"left" | "right"',
        defaultValue: '"left"',
        descriptionZh: "索引轨道所在侧边。",
        descriptionEn: "Index rail placement.",
      },
    ],
    renderDemo: (locale) => {
      const isZh = locale === "zh";
      return (
        <div className="w-full">
          <ToneFeatureStage
            locale={locale}
            canvasTitle={isZh ? "实时画布" : "Live Canvas"}
            items={[
              {
                id: "tokens",
                label: "Design Tokens",
                summary: isZh ? "明暗双色与玻璃质感" : "Light & dark colors and glass styles",
                stage: (
                  <div className="grid grid-cols-3 gap-2.5 p-4 font-mono text-xs">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded bg-[var(--tone-bg-recessed)]" />
                      <div className="text-[11px] font-medium text-[var(--tone-ink)]">
                        --tone-bg
                      </div>
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">Zinc neutral</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded bg-[var(--tone-accent)]" />
                      <div className="text-[11px] font-medium text-[var(--tone-ink)]">
                        --tone-accent
                      </div>
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">#0B7FFF</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded bg-[var(--tone-primary)]" />
                      <div className="text-[11px] font-medium text-[var(--tone-ink)]">
                        --tone-primary
                      </div>
                      <div className="text-[10px] text-[var(--tone-ink-muted)]">15.4:1 AA+</div>
                    </div>
                  </div>
                ),
              },
              {
                id: "registry",
                label: "Registry CLI",
                summary: isZh ? "按需拉取单文件源码" : "Single-file source installs",
                stage: (
                  <div className="p-4">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3.5 font-mono text-xs">
                      <div className="text-[var(--tone-ink-muted)]">
                        $ npx shadcn@latest add @tone/glass
                      </div>
                      <div className="mt-1.5 text-[var(--tone-success-ink)]">
                        ✓ src/components/ui/glass.tsx (ready)
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="flex h-16 w-44 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="w-16 space-y-1 text-left">
          <div className="rounded bg-[var(--tone-bg-selected)] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            01 Tokens
          </div>
          <div className="px-1.5 py-0.5 text-[var(--tone-ink-muted)]">02 CLI</div>
        </div>
        <div className="flex flex-1 flex-col justify-between rounded border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="flex gap-1">
            <span className="h-3 flex-1 rounded-sm bg-[var(--tone-bg-surface)]" />
            <span className="h-3 flex-1 rounded-sm bg-[var(--tone-accent)]" />
          </div>
          <span className="font-mono text-[9px] text-[var(--tone-ink-muted)]">--tone-accent</span>
        </div>
      </div>
    ),
  },
  {
    slug: "directory-bar",
    name: "Directory Bar",
    nameZh: "目录筛选栏",
    exportName: "ToneDirectoryBar",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["filter", "chips", "search", "catalog", "分类筛选栏"],
    wideStage: true,
    code: `import { ToneDirectoryBar } from "@/components/tone/editorial";

export function Example() {
  const [cat, setCat] = React.useState("all");
  return (
    <ToneDirectoryBar
      value={cat}
      onValueChange={setCat}
      chips={[
        { value: "all", label: "All", count: 174 },
        { value: "ui", label: "UI", count: 79 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "chips",
        type: "ReadonlyArray<ToneDirectoryChip>",
        descriptionZh: "分类筛选胶囊。",
        descriptionEn: "Category filter chips.",
      },
      {
        name: "resultCount",
        type: "number",
        descriptionZh: "右侧实时匹配计数。",
        descriptionEn: "Live matching result count.",
      },
    ],
    renderDemo: (locale) => <DirectoryBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex items-center gap-1 rounded-[var(--tone-radius-full)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-1 text-[10px]">
        <span className="rounded-full bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
          All 174
        </span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">UI</span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">AI</span>
      </div>
    ),
  },
  {
    slug: "showcase-card",
    name: "Showcase Card",
    nameZh: "作品展示卡",
    exportName: "ToneShowcaseCard",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["gallery", "card", "media", "portfolio", "展示卡"],
    code: `import { ToneShowcaseCard } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneShowcaseCard
      index="01"
      eyebrow="Scene"
      title="Issue Tracker"
      meta="Kanban · Split View"
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "卡片标题。",
        descriptionEn: "Card title.",
      },
      {
        name: "index",
        type: "string",
        descriptionZh: "编号印记（如 01）。",
        descriptionEn: "Ordinal stamp.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xs">
        <ToneShowcaseCard
          index="01"
          eyebrow="Showcase"
          title={locale === "zh" ? "研发工单工作台" : "Issue Tracker"}
          badge={<ToneBadge tone="neutral">Live</ToneBadge>}
          meta="ToneFilterBar · ToneSheet"
          media={
            <div className="relative h-32 w-full overflow-hidden">
              <ArchitecturalOpticalBackdrop className="h-full w-full" />
              <div className="relative z-10 flex h-full items-center justify-center p-4">
                <ToneGlass
                  variant="regular"
                  rounded="md"
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[var(--tone-ink)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                  <span>Cycle 24 · 14 active</span>
                </ToneGlass>
              </div>
            </div>
          }
          locale={locale}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left shadow-[var(--tone-shadow-xs)]">
        <div className="relative flex h-12 w-full items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)]">
          <ArchitecturalOpticalBackdrop className="h-full w-full" />
          <ToneGlass
            variant="regular"
            rounded="md"
            className="relative z-10 px-2 py-0.5 font-mono text-[9px] text-[var(--tone-ink)]"
          >
            Cycle 24
          </ToneGlass>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px]">
          <span className="font-semibold text-[var(--tone-ink)]">Issue Tracker</span>
          <span className="font-mono text-[9px] text-[var(--tone-ink-faint)]">01</span>
        </div>
      </div>
    ),
  },
  {
    slug: "action-tile",
    name: "Action Tile",
    nameZh: "行动磁贴",
    exportName: "ToneActionTile",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["cta", "tile", "card", "link", "入口卡"],
    code: `import { ToneActionTile } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneActionTile
      tone="primary"
      eyebrow="CLI"
      title="Install via Registry"
      meta="npx shadcn@latest"
    />
  );
}`,
    props: [
      {
        name: "tone",
        type: '"primary" | "surface" | "subtle"',
        defaultValue: '"surface"',
        descriptionZh: "高对比主色或中性卡面。",
        descriptionEn: "Surface tone.",
      },
      {
        name: "href",
        type: "string",
        descriptionZh: "可选跳转链接。",
        descriptionEn: "Optional target URL.",
      },
    ],
    renderDemo: (locale) => <ActionTileDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex h-16 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] p-2.5 text-left text-[10px] text-[var(--tone-ink-on-primary)]">
        <div className="flex justify-between opacity-75">
          <span className="font-mono">CLI</span>
          <ArrowUpRight className="h-3 w-3" />
        </div>
        <span className="font-semibold">Install via Registry</span>
      </div>
    ),
  },
  {
    slug: "marquee",
    name: "Marquee",
    nameZh: "无缝滚动带",
    exportName: "ToneMarquee",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["ticker", "logos", "scroll", "ribbon", "跑马灯"],
    wideStage: true,
    code: `import { ToneMarquee } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneMarquee
      items={[
        { id: "1", content: <span>React 19</span> },
        { id: "2", content: <span>Base UI</span> },
        { id: "3", content: <span>Tailwind v4</span> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "durationSec",
        type: "number",
        defaultValue: "34",
        descriptionZh: "单轮循环时长（秒）。",
        descriptionEn: "Loop duration in seconds.",
      },
      {
        name: "pauseOnHover",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "悬停或聚焦时暂停。",
        descriptionEn: "Pause on hover/focus.",
      },
    ],
    renderDemo: () => (
      <div className="w-full max-w-xl">
        <ToneMarquee
          durationSec={22}
          items={["React 19", "Base UI 1.9", "Tailwind v4", "TypeScript", "TanStack", "Motion"].map(
            (label) => ({
              id: label,
              content: (
                <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--tone-ink)]">
                  {label}
                </span>
              ),
            })
          )}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex items-center gap-1.5 overflow-hidden font-mono text-[10px] text-[var(--tone-ink)]">
        <span className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5">
          React 19
        </span>
        <span className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5">
          Base UI
        </span>
      </div>
    ),
  },
  {
    slug: "slash-menu",
    name: "Slash Menu",
    nameZh: "斜杠指令菜单",
    exportName: "ToneSlashMenu",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["slash", "command", "editor", "notion", "blocks", "斜杠菜单", "插入块"],
    code: `import { ToneSlashMenu } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneSlashMenu
      showPreview
      items={[
        { id: "h2", label: "Heading 2", group: "Basic", shortcut: "##" },
        { id: "code", label: "Code Block", group: "Engineering", shortcut: "\`\`\`" },
      ]}
      onSelect={(item) => console.log(item.id)}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneSlashCommandItem>",
        descriptionZh: "分组斜杠命令条目列表（含快捷键、图标、徽标与关键词）。",
        descriptionEn: "Grouped slash command entries with shortcuts, icons & keywords.",
      },
      {
        name: "surface",
        type: '"glass" | "solid"',
        defaultValue: '"glass"',
        descriptionZh: "液态玻璃浮层或实色纸面卡片。",
        descriptionEn: "Floating Liquid Glass or solid card surface.",
      },
      {
        name: "showPreview",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "桌面端右侧附带当前命令说明预览面板。",
        descriptionEn: "Show side preview pane for highlighted command on desktop.",
      },
      {
        name: "onSelect",
        type: "(item: ToneSlashCommandItem) => void",
        descriptionZh: "回车或点击选中命令后的回调。",
        descriptionEn: "Called when a command is selected via Enter or click.",
      },
    ],
    renderDemo: (locale) => <SlashMenuDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="rounded bg-[var(--tone-bg-recessed)] px-2 py-0.5 font-mono text-[9px] text-[var(--tone-ink-muted)]">
          / code...
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--tone-bg-selected)] px-2 py-1 font-medium text-[var(--tone-ink)]">
          <span>Code Block</span>
          <span className="font-mono text-[8.5px] text-[var(--tone-ink-faint)]">```</span>
        </div>
        <div className="flex items-center justify-between px-2 py-0.5 text-[var(--tone-ink-muted)]">
          <span>AI Continue</span>
          <span className="font-mono text-[8.5px] text-[var(--tone-accent-ink)]">AI</span>
        </div>
      </div>
    ),
  },
  {
    slug: "annotation-thread",
    name: "Annotation Thread",
    nameZh: "行内批注线索",
    exportName: "ToneAnnotationThread",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["comment", "review", "annotation", "thread", "批注", "审阅", "协作评论"],
    code: `import { ToneAnnotationThread } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneAnnotationThread
      threads={[
        {
          id: "t-1",
          quote: "Floating chrome defaults to neutral CSS Liquid Glass.",
          status: "open",
          suggestion: "Floating chrome defaults to neutral Liquid Glass (dispersionPx=0).",
          comments: [{ id: "c-1", author: "Lin", body: "Add default dispersion note.", timestamp: "10:18" }],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "threads",
        type: "ReadonlyArray<ToneAnnotationThreadItem>",
        descriptionZh: "包含引用原文、状态、修订建议与回复流的批注线索列表。",
        descriptionEn: "Annotation threads with quoted excerpt, status, suggestion & comments.",
      },
      {
        name: "onReply",
        type: "(threadId: string, text: string) => void",
        descriptionZh: "提交新回复时的回调（内置中文 IME 组合输入保护）。",
        descriptionEn: "Called when a new reply is submitted.",
      },
      {
        name: "onToggleResolve",
        type: '(threadId: string, nextStatus: "open" | "resolved") => void',
        descriptionZh: "切换批注「已解决 / 重新打开」状态。",
        descriptionEn: "Toggles resolved / open state for a thread.",
      },
      {
        name: "onApplySuggestion",
        type: "(threadId: string, suggestion: string) => void",
        descriptionZh: "一键采纳行内文字修订建议。",
        descriptionEn: "Applies an inline wording suggestion.",
      },
    ],
    renderDemo: (locale) => <AnnotationThreadDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[9.5px] shadow-[var(--tone-shadow-xs)]">
        <div className="border-l-2 border-[var(--tone-accent)] pl-2 text-[var(--tone-ink-muted)]">
          “Neutral Liquid Glass...”
        </div>
        <div className="flex items-center gap-1.5 text-[var(--tone-ink)]">
          <MessageSquare className="h-3 w-3 text-[var(--tone-accent-ink)]" />
          <span className="font-medium">2 replies · Suggestion</span>
        </div>
      </div>
    ),
  },
  {
    slug: "document-header",
    name: "Document Header",
    nameZh: "文档元信息头",
    exportName: "ToneDocumentHeader",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["doc", "article", "header", "metadata", "wiki", "文档头", "知识库"],
    wideStage: true,
    code: `import { ToneDocumentHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDocumentHeader
      eyebrow="SPEC-12"
      title="Spatial Craft & Bilingual Type"
      status="verified"
      readingMinutes={6}
      tags={["L0-L4", "Liquid Glass"]}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "文档主标题；配合 onTitleChange 支持行内直接编辑。",
        descriptionEn: "Document title; inline-editable when onTitleChange is provided.",
      },
      {
        name: "status",
        type: '"draft" | "review" | "published" | "verified"',
        descriptionZh: "文档审校/发布状态徽标。",
        descriptionEn: "Lifecycle status badge.",
      },
      {
        name: "collaborators",
        type: "ReadonlyArray<{ name: string; src?: string }>",
        descriptionZh: "协作者叠层头像列表。",
        descriptionEn: "Collaborator avatar group.",
      },
      {
        name: "readingMinutes",
        type: "number",
        descriptionZh: "预计阅读分钟数（等宽数字显示）。",
        descriptionEn: "Estimated reading time in minutes.",
      },
    ],
    renderDemo: (locale) => <DocumentHeaderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-mono text-[var(--tone-ink-faint)]">SPEC-12</span>
          <span className="rounded-full bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[8.5px] font-medium text-[var(--tone-success-ink)]">
            Verified
          </span>
        </div>
        <div className="text-[11px] font-semibold text-[var(--tone-ink)]">Spatial Craft Spec</div>
        <div className="font-mono text-[9px] text-[var(--tone-ink-muted)]">6 min · 3 authors</div>
      </div>
    ),
  },
  {
    slug: "bookmark-card",
    name: "Bookmark Card",
    nameZh: "链接书签卡",
    exportName: "ToneBookmarkCard",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["bookmark", "link", "embed", "preview", "reference", "书签卡", "外链预览"],
    code: `import { ToneBookmarkCard } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneBookmarkCard
      title="Tone UI Single-Standard Spec (DESIGN.md)"
      url="https://tonenote.chendahuang.com/packs/tone/DESIGN.md"
      description="14-step Zinc ladder, Geist + CJK baselines & neutral Liquid Glass."
      meta="Specification · MIT"
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "书签标题。",
        descriptionEn: "Bookmark title.",
      },
      {
        name: "url",
        type: "string",
        descriptionZh: "目标链接地址（自动提取域名显示）。",
        descriptionEn: "Target URL (auto-derives host domain).",
      },
      {
        name: "description",
        type: "string",
        descriptionZh: "可选摘要说明。",
        descriptionEn: "Optional summary snippet.",
      },
      {
        name: "compact",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "紧凑单行书签样式。",
        descriptionEn: "Compact single-row presentation.",
      },
    ],
    renderDemo: (locale) => <BookmarkCardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="min-w-0">
          <div className="truncate text-[10px] font-semibold text-[var(--tone-ink)]">DESIGN.md</div>
          <div className="truncate font-mono text-[8.5px] text-[var(--tone-ink-faint)]">
            tonenote.chendahuang.com
          </div>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)]" />
      </div>
    ),
  },
  {
    slug: "editorial-section",
    name: "Editorial Section",
    nameZh: "编辑式章节容器",
    exportName: "ToneEditorialSection",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["section", "rail", "layout", "swiss", "grid", "章节容器", "瑞士网格"],
    wideStage: true,
    code: `import { ToneEditorialSection } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneEditorialSection
      index="01"
      eyebrow="Material Law"
      title="Paper for content, Glass for chrome"
      description="Separate reading surfaces from floating controls with 1px hairlines."
      spacing="compact"
    >
      <div>Section body content</div>
    </ToneEditorialSection>
  );
}`,
    props: [
      {
        name: "index",
        type: "string | number",
        descriptionZh: "章节编号印记（如 01 / 02）。",
        descriptionEn: "Ordinal section stamp (e.g. 01).",
      },
      {
        name: "layout",
        type: '"rail" | "stacked"',
        defaultValue: '"rail"',
        descriptionZh: "桌面端左栏标题轨或上下堆叠布局。",
        descriptionEn: "Two-column desktop rail or stacked layout.",
      },
      {
        name: "spacing",
        type: '"default" | "lg" | "compact"',
        defaultValue: '"default"',
        descriptionZh: "纵向留白节奏。",
        descriptionEn: "Vertical section rhythm.",
      },
      {
        name: "stickyRail",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "长章节滚动时吸附左侧标题轨。",
        descriptionEn: "Pin left metadata rail while scrolling tall content.",
      },
    ],
    renderDemo: (locale) => {
      const isZh = locale === "zh";
      return (
        <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 shadow-[var(--tone-shadow-xs)]">
          <ToneEditorialSection
            index="01"
            eyebrow={isZh ? "材质二元律" : "Material Law"}
            title={isZh ? "内容归纸面，操控归玻璃" : "Paper for content, Glass for chrome"}
            description={
              isZh
                ? "左轨承载编号与导语，右侧自然排布业务卡片或文档正文。"
                : "Left rail anchors ordinal index & summary while main column holds content."
            }
            spacing="compact"
            bordered={false}
            locale={locale}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 text-xs">
                <div className="font-semibold text-[var(--tone-ink)]">
                  {isZh ? "实色纸面" : "Solid Paper"}
                </div>
                <p className="mt-1 text-[var(--tone-ink-muted)]">
                  {isZh ? "高对比阅读与数据录入" : "High-contrast reading & forms"}
                </p>
              </div>
              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 text-xs">
                <div className="font-semibold text-[var(--tone-ink)]">
                  {isZh ? "中性液态玻璃" : "Neutral Liquid Glass"}
                </div>
                <p className="mt-1 text-[var(--tone-ink-muted)]">
                  {isZh ? "仅限浮空顶栏、浮岛与弹层" : "Floating chrome & overlays only"}
                </p>
              </div>
            </div>
          </ToneEditorialSection>
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-12 gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="col-span-4 space-y-1">
          <div className="font-mono text-[9px] text-[var(--tone-accent-ink)]">01</div>
          <div className="h-1.5 w-8 rounded bg-[var(--tone-ink)]/60" />
        </div>
        <div className="col-span-8 space-y-1.5">
          <div className="h-4 rounded bg-[var(--tone-bg-subtle)]" />
          <div className="h-4 rounded bg-[var(--tone-bg-subtle)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "directory-header",
    name: "Directory Header",
    nameZh: "目录页头统计栏",
    exportName: "ToneDirectoryHeader",
    category: "editorial",
    registryItem: "editorial",
    keywords: ["directory", "header", "stats", "catalog", "portal", "目录页头", "统计栏"],
    wideStage: true,
    code: `import { ToneDirectoryHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDirectoryHeader
      eyebrow="Tone UI Registry"
      title="Component Directory"
      stats={[
        { id: "ui", label: "Atomic UI", value: 79 },
        { id: "slices", label: "Slices", value: 14 },
        { id: "blocks", label: "Blocks", value: 10 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "目录大标题。",
        descriptionEn: "Primary directory heading.",
      },
      {
        name: "stats",
        type: "ReadonlyArray<ToneDirectoryStat>",
        descriptionZh: "等宽数字门户指标阵列。",
        descriptionEn: "Tabular-numeral directory metrics.",
      },
      {
        name: "avatars",
        type: "ReadonlyArray<{ name: string; src?: string }>",
        descriptionZh: "维护者/贡献者头像组。",
        descriptionEn: "Stacked contributor avatars.",
      },
      {
        name: "actions",
        type: "React.ReactNode",
        descriptionZh: "右上角主动作插槽。",
        descriptionEn: "Right-aligned header actions slot.",
      },
    ],
    renderDemo: (locale) => {
      const isZh = locale === "zh";
      return (
        <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
          <ToneDirectoryHeader
            eyebrow={isZh ? "开源资产目录" : "Open Registry"}
            title={isZh ? "Tone UI 组件体系" : "Tone UI Catalog"}
            description={
              isZh
                ? "覆盖 L0–L4 五层架构，所有切片均通过 TypeScript 严格校验与按需裁剪。"
                : "L0–L4 layered architecture with strict TypeScript verification and modular slices."
            }
            avatars={[{ name: "Chen" }, { name: "Lin" }, { name: "Aria" }, { name: "Ken" }]}
            avatarLabel={isZh ? "核心维护团队" : "Core maintainers"}
            stats={[
              { id: "ui", label: isZh ? "原子 UI" : "Atomic UI", value: 79 },
              { id: "slices", label: isZh ? "独立切片" : "Slices", value: 14 },
              { id: "blocks", label: isZh ? "业务区块" : "Blocks", value: 10 },
            ]}
            actions={
              <ToneButton variant="primary" size="sm">
                {isZh ? "安装基础包" : "Install Base"}
              </ToneButton>
            }
            bordered={false}
            locale={locale}
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="text-[11px] font-semibold text-[var(--tone-ink)]">Catalog</div>
        <div className="grid grid-cols-3 gap-1 font-mono text-[9px]">
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 font-semibold">79</div>
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 font-semibold">14</div>
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 font-semibold">10</div>
        </div>
      </div>
    ),
  },

  // ── Blocks (10, lazy loaded) ──
  {
    slug: "auth-glass-block",
    name: "Auth Glass Block",
    nameZh: "液态玻璃认证区块",
    exportName: "ToneAuthGlassBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["login", "otp", "auth", "signup", "block", "登录认证"],
    wideStage: true,
    code: `import { ToneAuthGlassBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAuthGlassBlock brand="Tone Studio" defaultEmail="dev@tonenote.dev" />;
}`,
    props: [
      { name: "brand", type: "string", descriptionZh: "品牌名称。", descriptionEn: "Brand label." },
      {
        name: "surface",
        type: '"glass" | "solid"',
        defaultValue: '"glass"',
        descriptionZh: "玻璃或纯色卡片表面。",
        descriptionEn: "Card surface style.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyAuthGlassBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop dark className="h-full w-full" />
        <ToneGlass
          tone="dark"
          variant="regular"
          rounded="md"
          className="relative z-10 w-32 p-2 text-center text-[10px] text-white"
        >
          <div className="font-semibold">Sign in</div>
          <div className="mt-1 rounded bg-white/12 py-0.5 font-mono text-[9px] text-white/80">
            dev@tone.dev
          </div>
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "settings-workspace-block",
    name: "Settings Workspace Block",
    nameZh: "设置中心区块",
    exportName: "ToneSettingsWorkspaceBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["settings", "preferences", "account", "block", "设置页"],
    wideStage: true,
    code: `import { ToneSettingsWorkspaceBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneSettingsWorkspaceBlock contained />;
}`,
    props: [
      {
        name: "contained",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "内嵌于容器高度内滚动。",
        descriptionEn: "Contain inside parent box.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazySettingsWorkspaceBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="w-16 space-y-1 border-r border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-1.5 text-left">
          <div className="rounded bg-[var(--tone-bg-selected)] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            Profile
          </div>
          <div className="px-1.5 text-[var(--tone-ink-muted)]">Keys</div>
        </div>
        <div className="flex-1 p-2 text-left">
          <div className="font-semibold text-[var(--tone-ink)]">Preferences</div>
          <div className="mt-1 font-mono text-[var(--tone-ink-muted)]">5 sections</div>
        </div>
      </div>
    ),
  },
  {
    slug: "ai-workspace-block",
    name: "AI Workspace Block",
    nameZh: "AI 协作工作台区块",
    exportName: "ToneAiWorkspaceBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["chat", "agent", "assistant", "diff", "block", "AI工作台"],
    wideStage: true,
    code: `import { ToneAiWorkspaceBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAiWorkspaceBlock locale="zh" />;
}`,
    props: [
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "工作台界面语言。",
        descriptionEn: "UI language.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "外容器样式类。",
        descriptionEn: "Optional class name.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyAiWorkspaceBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-0.5">
          <div className="font-medium text-[var(--tone-accent-ink)]">✦ AI Agent · Diff</div>
          <div className="font-mono text-[9px] text-[var(--tone-ink-muted)]">+3 hunks reviewed</div>
        </div>
        <div className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[9px] text-[var(--tone-ink-faint)]">
          Ask assistant...
        </div>
      </div>
    ),
  },
  {
    slug: "analytics-dashboard-block",
    name: "Analytics Dashboard Block",
    nameZh: "数据分析仪表盘区块",
    exportName: "ToneAnalyticsDashboardBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["dashboard", "kpi", "charts", "grid", "block", "仪表盘"],
    wideStage: true,
    code: `import { ToneAnalyticsDashboardBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAnalyticsDashboardBlock rowCount={240} />;
}`,
    props: [
      {
        name: "rowCount",
        type: "number",
        defaultValue: "2000",
        descriptionZh: "内置虚拟表格模拟行数。",
        descriptionEn: "Simulated virtual grid rows.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "仪表盘界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyAnalyticsDashboardBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 font-mono text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="grid grid-cols-3 gap-1">
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 font-semibold text-[var(--tone-ink)]">
            128k
          </div>
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 font-semibold text-[var(--tone-ink)]">
            24ms
          </div>
          <div className="rounded bg-[var(--tone-bg-subtle)] p-1 text-[var(--tone-success-ink)]">
            99.9%
          </div>
        </div>
        <div className="flex h-6 items-end gap-1 rounded bg-[var(--tone-bg-subtle)] px-1.5 pb-1">
          {[40, 75, 55, 90, 68, 95].map((h, i) => (
            <span
              key={i}
              style={{ height: `${Math.round((h / 100) * 16)}px` }}
              className="flex-1 rounded-t bg-[var(--tone-accent)]"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    slug: "editorial-portal-block",
    name: "Editorial Portal Block",
    nameZh: "编辑式门户区块",
    exportName: "ToneEditorialPortalBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["landing", "portal", "hero", "directory", "block", "官网门户"],
    wideStage: true,
    code: `import { ToneEditorialPortalBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneEditorialPortalBlock brandName="Tone UI" />;
}`,
    props: [
      {
        name: "brandName",
        type: "string",
        descriptionZh: "门户顶部品牌名。",
        descriptionEn: "Masthead brand label.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "门户界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyEditorialPortalBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-1.5 font-semibold text-[var(--tone-ink)]">
          <Layers className="h-3 w-3 text-[var(--tone-accent)]" />
          <span>Tone Portal</span>
        </div>
        <div className="grid grid-cols-2 gap-1 font-mono text-[9px] text-[var(--tone-ink-muted)]">
          <div className="rounded bg-[var(--tone-bg-subtle)] px-1.5 py-1">01 Docs</div>
          <div className="rounded bg-[var(--tone-bg-subtle)] px-1.5 py-1">02 API</div>
        </div>
      </div>
    ),
  },
  {
    slug: "agent-studio-block",
    name: "Agent Studio Block",
    nameZh: "AI Agent 工作室区块",
    exportName: "ToneAgentStudioBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["agent", "studio", "artifact", "dag", "chat", "block", "智能体工作室"],
    wideStage: true,
    code: `import { ToneAgentStudioBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAgentStudioBlock defaultArtifactView="preview" locale="zh" />;
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "工作台标题。",
        descriptionEn: "Optional studio heading.",
      },
      {
        name: "defaultArtifactView",
        type: '"preview" | "code" | "diff" | "outline"',
        defaultValue: '"preview"',
        descriptionZh: "右侧 Artifact 画布默认展示模式。",
        descriptionEn: "Initial right-pane artifact view mode.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyAgentStudioBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="grid h-20 w-44 grid-cols-12 gap-1.5 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="col-span-6 flex flex-col justify-between rounded bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="font-semibold text-[var(--tone-accent-ink)]">Agent DAG</div>
          <div className="font-mono text-[8px] text-[var(--tone-ink-muted)]">Thread · 2/3</div>
        </div>
        <div className="col-span-6 flex flex-col justify-between rounded border border-[var(--tone-border-subtle)] p-1.5">
          <div className="font-semibold text-[var(--tone-ink)]">Artifact</div>
          <div className="font-mono text-[8px] text-[var(--tone-ink-faint)]">v2 · Diff</div>
        </div>
      </div>
    ),
  },
  {
    slug: "issue-workspace-block",
    name: "Issue Workspace Block",
    nameZh: "研发工单工作台区块",
    exportName: "ToneIssueWorkspaceBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["issue", "linear", "kanban", "tracker", "project", "block", "研发工单"],
    wideStage: true,
    code: `import { ToneIssueWorkspaceBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneIssueWorkspaceBlock defaultView="kanban" locale="zh" />;
}`,
    props: [
      {
        name: "issues",
        type: "ReadonlyArray<ToneIssueItem>",
        descriptionZh: "可选外部工单数据源，缺省提供内置示例数据。",
        descriptionEn: "Optional custom issue dataset overriding built-in defaults.",
      },
      {
        name: "defaultView",
        type: '"table" | "kanban" | "activity"',
        defaultValue: '"kanban"',
        descriptionZh: "默认展示视图（表格 / 看板 / 动态流）。",
        descriptionEn: "Initial workspace view mode.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyIssueWorkspaceBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="grid h-20 w-44 grid-cols-3 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left font-mono text-[8px] shadow-[var(--tone-shadow-xs)]">
        <div className="space-y-1 rounded bg-[var(--tone-bg-subtle)] p-1">
          <div className="text-[var(--tone-ink-faint)]">Todo</div>
          <div className="h-3 rounded bg-[var(--tone-bg-surface)]" />
        </div>
        <div className="space-y-1 rounded bg-[var(--tone-bg-subtle)] p-1">
          <div className="text-[var(--tone-accent-ink)]">Active</div>
          <div className="h-3 rounded bg-[var(--tone-bg-surface)]" />
          <div className="h-3 rounded bg-[var(--tone-bg-surface)]" />
        </div>
        <div className="space-y-1 rounded bg-[var(--tone-bg-subtle)] p-1">
          <div className="text-[var(--tone-success-ink)]">Done</div>
          <div className="h-3 rounded bg-[var(--tone-bg-surface)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "billing-team-block",
    name: "Billing & Team Block",
    nameZh: "计费与团队权限区块",
    exportName: "ToneBillingTeamBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["billing", "pricing", "rbac", "api-key", "team", "block", "计费权限"],
    wideStage: true,
    code: `import { ToneBillingTeamBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneBillingTeamBlock defaultTab="billing" locale="zh" />;
}`,
    props: [
      {
        name: "defaultTab",
        type: '"billing" | "rbac" | "keys"',
        defaultValue: '"billing"',
        descriptionZh: "默认进入套餐计费、角色权限矩阵或 API 密钥页签。",
        descriptionEn: "Initial tab (billing plans, RBAC matrix, or API keys).",
      },
      {
        name: "onSelectPlan",
        type: '(tierId: string, billing: "monthly" | "yearly") => void',
        descriptionZh: "切换或订阅计费方案回调。",
        descriptionEn: "Called when a subscription plan is selected.",
      },
      {
        name: "onSavePolicy",
        type: "(policy: TonePermissionMap) => void",
        descriptionZh: "保存 RBAC 权限矩阵变更回调。",
        descriptionEn: "Called when RBAC permission policy changes are saved.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyBillingTeamBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between font-semibold text-[var(--tone-ink)]">
          <span>Billing & RBAC</span>
          <span className="font-mono text-[8.5px] text-[var(--tone-accent-ink)]">Pro</span>
        </div>
        <div className="grid grid-cols-3 gap-1 font-mono text-[8px] text-[var(--tone-ink-muted)]">
          <div className="rounded bg-[var(--tone-bg-subtle)] px-1 py-1 text-center">Plans</div>
          <div className="rounded bg-[var(--tone-bg-subtle)] px-1 py-1 text-center">Matrix</div>
          <div className="rounded bg-[var(--tone-bg-subtle)] px-1 py-1 text-center">Keys</div>
        </div>
      </div>
    ),
  },
  {
    slug: "onboarding-wizard-block",
    name: "Onboarding Wizard Block",
    nameZh: "多步初始化向导区块",
    exportName: "ToneOnboardingWizardBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["onboarding", "wizard", "stepper", "setup", "block", "引导向导"],
    wideStage: true,
    code: `import { ToneOnboardingWizardBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneOnboardingWizardBlock surface="glass" locale="zh" />;
}`,
    props: [
      {
        name: "surface",
        type: '"glass" | "solid"',
        defaultValue: '"glass"',
        descriptionZh: "液态玻璃或实色纸面向导卡片。",
        descriptionEn: "Liquid Glass or solid paper surface.",
      },
      {
        name: "onComplete",
        type: "(payload: ToneOnboardingWizardPayload) => void",
        descriptionZh: "完成全部初始化步骤时的提交回调。",
        descriptionEn: "Called upon finishing the multi-step setup.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyOnboardingWizardBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="flex h-20 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[9px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-primary)]" />
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-accent)]" />
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-bg-muted)]" />
        </div>
        <div>
          <div className="font-semibold text-[var(--tone-ink)]">Workspace Setup</div>
          <div className="font-mono text-[8px] text-[var(--tone-ink-faint)]">Step 2 of 3</div>
        </div>
      </div>
    ),
  },
  {
    slug: "knowledge-docs-block",
    name: "Knowledge Docs Block",
    nameZh: "知识库文档工作台区块",
    exportName: "ToneKnowledgeDocsBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["docs", "knowledge", "wiki", "toc", "callout", "annotation", "block", "知识库"],
    wideStage: true,
    code: `import { ToneKnowledgeDocsBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneKnowledgeDocsBlock locale="zh" />;
}`,
    props: [
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "知识库界面语言。",
        descriptionEn: "UI language.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "外容器自定义样式类。",
        descriptionEn: "Optional wrapper class name.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyKnowledgeDocsBlock locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="grid h-20 w-44 grid-cols-12 gap-1 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-left text-[8.5px] shadow-[var(--tone-shadow-xs)]">
        <div className="col-span-3 space-y-1 rounded bg-[var(--tone-bg-sidebar)] p-1">
          <FileText className="h-2.5 w-2.5 text-[var(--tone-ink-muted)]" />
          <div className="h-1 rounded bg-[var(--tone-border-strong)]" />
          <div className="h-1 rounded bg-[var(--tone-border)]" />
        </div>
        <div className="col-span-6 space-y-1 p-1">
          <div className="font-semibold text-[var(--tone-ink)]">Spec Docs</div>
          <div className="h-1.5 w-full rounded bg-[var(--tone-bg-subtle)]" />
          <div className="h-1.5 w-4/5 rounded bg-[var(--tone-bg-subtle)]" />
        </div>
        <div className="col-span-3 space-y-1 border-l border-[var(--tone-border-subtle)] p-1 font-mono text-[7.5px] text-[var(--tone-ink-faint)]">
          <div>TOC</div>
          <div className="text-[var(--tone-accent-ink)]">Notes</div>
        </div>
      </div>
    ),
  },
];
