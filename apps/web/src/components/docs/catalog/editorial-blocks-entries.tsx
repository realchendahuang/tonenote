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
} from "@registry/systems/brands/tone/modules/editorial";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import {
  Activity,
  ArrowUpRight,
  Blocks,
  BookOpen,
  Code2,
  FileText,
  Heading2,
  Layers,
  ListChecks,
  MessageSquare,
  Table2,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { type LocaleCopyFn, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ArchitecturalOpticalBackdrop } from "../optical-demo-stage";
import {
  ALDER_BRAND,
  ALDER_DOCS,
  ALDER_FLEET_COUNTS,
  ALDER_MEMBERS,
  ALDER_TIMESTAMPS,
} from "./demo-universe";
import type { ComponentDocEntry } from "./types";

const LazyAuthGlassBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.AuthGlassBlockHeavyDemo }))
);
const LazySettingsWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.SettingsWorkspaceBlockHeavyDemo }))
);
const LazyAiWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.AiWorkspaceBlockHeavyDemo }))
);
const LazyAnalyticsDashboardBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.AnalyticsDashboardBlockHeavyDemo }))
);
const LazyEditorialPortalBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.EditorialPortalBlockHeavyDemo }))
);
const LazyAgentStudioBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.AgentStudioBlockHeavyDemo }))
);
const LazyIssueWorkspaceBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.IssueWorkspaceBlockHeavyDemo }))
);
const LazyBillingTeamBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.BillingTeamBlockHeavyDemo }))
);
const LazyOnboardingWizardBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.OnboardingWizardBlockHeavyDemo }))
);
const LazyKnowledgeDocsBlock = React.lazy(() =>
  import("./heavy-demos-blocks").then((m) => ({ default: m.KnowledgeDocsBlockHeavyDemo }))
);

function BlockFallback({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  return (
    <div className="flex h-64 w-full items-center justify-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
      {t("加载业务区块...", "Loading block...")}
    </div>
  );
}

function DirectoryBarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [cat, setCat] = React.useState("all");
  const [q, setQ] = React.useState("");
  return (
    <div className="w-full">
      <ToneDirectoryBar
        value={cat}
        onValueChange={setCat}
        query={q}
        onQueryChange={setQ}
        resultCount={ALDER_FLEET_COUNTS[cat] ?? ALDER_FLEET_COUNTS.all}
        searchPlaceholder={t("筛选场站目录...", "Filter stations...")}
        locale={locale}
        chips={[
          {
            value: "all",
            label: t("全部", "All"),
            count: ALDER_FLEET_COUNTS.all,
          },
          {
            value: "storage",
            label: t("储能", "Storage"),
            count: ALDER_FLEET_COUNTS.storage,
          },
          {
            value: "wind",
            label: t("风电", "Wind"),
            count: ALDER_FLEET_COUNTS.wind,
          },
          {
            value: "solar",
            label: t("光伏", "Solar"),
            count: ALDER_FLEET_COUNTS.solar,
          },
        ]}
      />
    </div>
  );
}

function ActionTileDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState<"cli" | "blocks">("cli");
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
      <ToneActionTile
        tone={active === "cli" ? "primary" : "surface"}
        title={t("遥测写入网关", "Telemetry Ingest")}
        icon={<Terminal className="h-4 w-4" />}
        meta="aldergrid.org/v1/ingest"
        onClick={() => setActive("cli")}
        locale={locale}
      />
      <ToneActionTile
        tone={active === "blocks" ? "primary" : "surface"}
        title={t("场站调度矩阵", "Fleet Dispatch")}
        icon={<Blocks className="h-4 w-4" />}
        meta={t("148 座场站", "148 stations")}
        onClick={() => setActive("blocks")}
        locale={locale}
      />
    </div>
  );
}

function SlashMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const items = React.useMemo<ToneSlashCommandItem[]>(
    () => [
      {
        id: "h2",
        label: t("二级标题", "Heading 2"),
        group: t("基础块", "Basic"),
        icon: <Heading2 className="h-3.5 w-3.5" />,
        shortcut: "##",
      },
      {
        id: "checklist",
        label: t("待办清单", "Checklist"),
        group: t("基础块", "Basic"),
        icon: <ListChecks className="h-3.5 w-3.5" />,
        shortcut: "[]",
      },
      {
        id: "code",
        label: t("代码块", "Code Block"),
        group: t("工程块", "Engineering"),
        icon: <Code2 className="h-3.5 w-3.5" />,
        shortcut: "```",
      },
      {
        id: "table",
        label: t("结构表格", "Data Table"),
        group: t("工程块", "Engineering"),
        icon: <Table2 className="h-3.5 w-3.5" />,
      },
      {
        id: "ai-draft",
        label: t("AI 续写", "AI Continue"),
        group: "AI",
        icon: <Terminal className="h-3.5 w-3.5" />,
        badge: "AI",
      },
    ],
    [t]
  );

  return (
    <div className="w-full max-w-xl">
      <ToneSlashMenu items={items} showPreview locale={locale} />
    </div>
  );
}

function createInitialAnnotationThreads(t: LocaleCopyFn): ToneAnnotationThreadItem[] {
  return [
    {
      id: "t-1",
      quote: t(
        "列表接口默认按创建时间倒序返回游标分页结果。",
        "List endpoints return keyset cursors sorted by created_at descending."
      ),
      status: "open",
      suggestion: t(
        "列表接口统一按创建时间倒序返回不透明游标，单页上限为 100 条。",
        "List endpoints return opaque keyset cursors sorted by created_at descending with a 100-item page cap."
      ),
      comments: [
        {
          id: "c-1",
          author: t("林栖", "Lin Qi"),
          body: t(
            "建议补充不透明游标格式与每页 100 条的上限说明，防止调用方依赖偏移量。",
            "Calling out the opaque cursor format and 100-item page cap avoids client offset assumptions."
          ),
          timestamp: "10:18",
        },
        {
          id: "c-2",
          author: "Doc Review",
          body: t("已生成补充上限说明的修订建议。", "Calibrated wording suggestion drafted."),
          timestamp: "10:19",
          isAi: true,
        },
      ],
    },
  ];
}

function AnnotationThreadDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [threads, setThreads] = React.useState<ToneAnnotationThreadItem[]>(() =>
    createInitialAnnotationThreads(t)
  );

  React.useEffect(() => {
    setThreads(createInitialAnnotationThreads(t));
  }, [t]);

  const handleReply = (threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              comments: [
                ...thread.comments,
                {
                  id: `c-${Date.now()}`,
                  author: t("我", "You"),
                  body: text,
                  timestamp: t("刚刚", "Just now"),
                },
              ],
            }
          : thread
      )
    );
  };

  const handleToggleResolve = (threadId: string, nextStatus: "open" | "resolved") => {
    setThreads((prev) =>
      prev.map((thread) => (thread.id === threadId ? { ...thread, status: nextStatus } : thread))
    );
  };

  const handleApplySuggestion = (threadId: string, suggestion: string) => {
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? { ...thread, quote: suggestion, suggestion: undefined, status: "resolved" }
          : thread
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
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const defaultTitle = tMeta(ALDER_DOCS.quarterlyReport.zh, ALDER_DOCS.quarterlyReport.en);
  const [title, setTitle] = React.useState<string>(defaultTitle);

  React.useEffect(() => {
    setTitle(defaultTitle);
  }, [defaultTitle]);

  const updatedTimestamp = tMeta(
    ALDER_TIMESTAMPS.todayMorning.zh,
    ALDER_TIMESTAMPS.todayMorning.en
  );

  return (
    <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <ToneDocumentHeader
        icon={<BookOpen className="h-4 w-4" />}
        title={title}
        onTitleChange={setTitle}
        status="verified"
        collaborators={[
          { name: tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en) },
          { name: tMeta(ALDER_MEMBERS[1].zh, ALDER_MEMBERS[1].en) },
          { name: tMeta(ALDER_MEMBERS[4].zh, ALDER_MEMBERS[4].en) },
        ]}
        updatedAt={t("{zh} 更新", "Updated {en}", {
          zh: updatedTimestamp,
          en: updatedTimestamp,
        })}
        readingMinutes={6}
        tags={[t("储能", "Storage"), t("峰谷电价", "Tariffs"), t("Q3 研报", "Q3 Report")]}
        actions={
          <ToneButton variant="secondary" size="sm">
            {t("导出 Markdown", "Export MD")}
          </ToneButton>
        }
        locale={locale}
      />
    </div>
  );
}

function BookmarkCardDemo({ locale }: { locale: Locale }) {
  const tMeta = useLocaleCopy("components-meta", locale);
  return (
    <div className="w-full max-w-xl space-y-3">
      <ToneBookmarkCard
        title={tMeta(ALDER_DOCS.quarterlyReport.zh, ALDER_DOCS.quarterlyReport.en)}
        url={ALDER_DOCS.quarterlyReport.url}
        domain={ALDER_BRAND.domain}
        meta={tMeta(ALDER_DOCS.quarterlyReport.metaZh, ALDER_DOCS.quarterlyReport.metaEn)}
      />
      <ToneBookmarkCard
        compact
        title={tMeta(ALDER_DOCS.telemetrySpec.zh, ALDER_DOCS.telemetrySpec.en)}
        url={ALDER_DOCS.telemetrySpec.url}
        domain={ALDER_BRAND.domain}
        meta={tMeta(ALDER_DOCS.telemetrySpec.metaZh, ALDER_DOCS.telemetrySpec.metaEn)}
      />
    </div>
  );
}

export const EDITORIAL_BLOCKS_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Editorial (7) ──
  {
    slug: "editorial-hero",
    name: "Editorial Hero",
    nameZh: "内容首屏",
    exportName: "ToneEditorialHero",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["hero", "landing", "masthead", "portal", "首屏"],
    wideStage: true,
    code: `import { ToneEditorialHero } from "@/components/tone/editorial";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneEditorialHero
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
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-blocks", zh, en);
      return (
        <div className="w-full">
          <ToneEditorialHero
            locale={locale}
            title={t("更干净的界面组件", "Cleaner UI components")}
            actions={
              <div className="flex flex-wrap gap-2">
                <ToneButton size="sm">{t("浏览组件", "Components")}</ToneButton>
                <ToneButton variant="secondary" size="sm">
                  {t("看样式", "Styles")}
                </ToneButton>
              </div>
            }
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-snug font-semibold text-[var(--tone-ink)]">
          Release v2.4 Notes
        </div>
        <div>
          <span className="inline-block rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)]">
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
    category: "navigation",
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
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-blocks", zh, en);
      return (
        <div className="w-full max-w-xl">
          <ToneIndexedList
            variant="bordered"
            locale={locale}
            items={[
              {
                id: "1",
                title: t("样式变量", "Style Tokens"),
                meta: "CSS",
              },
              {
                id: "2",
                title: t("基础组件", "Core Components"),
                meta: "79",
              },
              {
                id: "3",
                title: t("业务场景区块", "Blocks"),
                meta: "10",
              },
            ]}
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-44 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between py-1">
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            01
          </span>
          <span className="font-medium text-[var(--tone-ink)]">Tokens</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            CSS
          </span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            02
          </span>
          <span className="font-medium text-[var(--tone-ink)]">Core</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            79
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "feature-stage",
    name: "Feature Stage",
    nameZh: "特性切换舞台",
    exportName: "ToneFeatureStage",
    category: "navigation",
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
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-blocks", zh, en);
      return (
        <div className="w-full">
          <ToneFeatureStage
            locale={locale}
            canvasTitle={t("实时画布", "Live Canvas")}
            items={[
              {
                id: "tokens",
                label: "Design Tokens",
                stage: (
                  <div className="grid grid-cols-3 gap-2.5 p-4 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)]" />
                      <div className="font-medium text-[var(--tone-ink)]">--tone-bg</div>
                      <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        Sand
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent)]" />
                      <div className="font-medium text-[var(--tone-ink)]">--tone-accent</div>
                      <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        Terracotta
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3">
                      <div className="mb-2 h-6 w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]" />
                      <div className="font-medium text-[var(--tone-ink)]">--tone-primary</div>
                      <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        15.4:1 AA+
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                id: "registry",
                label: "Registry CLI",
                stage: (
                  <div className="p-4">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                      <div className="text-[var(--tone-ink-muted)]">
                        $ npx shadcn@latest add @tone/glass
                      </div>
                      <div className="mt-1.5 text-[var(--tone-success-ink)]">
                        ✓ src/components/ui/glass.tsx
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
      <div className="flex h-16 w-48 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="w-20 space-y-1 text-left">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            Tokens
          </div>
          <div className="px-1.5 text-[var(--tone-ink-muted)]">CLI</div>
        </div>
        <div className="flex flex-1 flex-col justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="flex gap-1">
            <span className="h-3.5 flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
            <span className="h-3.5 flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent)]" />
          </div>
          <div className="h-1.5 w-3/4 rounded-[var(--tone-radius-sm)] bg-[var(--tone-border-strong)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "directory-bar",
    name: "Directory Bar",
    nameZh: "目录筛选栏",
    exportName: "ToneDirectoryBar",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["filter", "chips", "search", "catalog", "分类筛选栏"],
    wideStage: true,
    code: `import * as React from "react";
import { ToneDirectoryBar } from "@/components/tone/editorial";

export function Example() {
  const [cat, setCat] = React.useState("all");
  return (
    <ToneDirectoryBar
      value={cat}
      onValueChange={setCat}
      chips={[
        { value: "all", label: "All", count: 148 },
        { value: "storage", label: "Storage", count: 46 },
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
      <div className="flex items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-medium text-[var(--tone-ink)]">
          All
        </span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">Storage</span>
        <span className="px-2 py-0.5 text-[var(--tone-ink-muted)]">Wind</span>
      </div>
    ),
  },
  {
    slug: "showcase-card",
    name: "Showcase Card",
    nameZh: "作品展示卡",
    exportName: "ToneShowcaseCard",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["gallery", "card", "media", "portfolio", "展示卡"],
    code: `import { ToneShowcaseCard } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneShowcaseCard
      index="01"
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
          title={resolveLocaleCopy(
            locale,
            "components-blocks",
            "格尔木 B3 储能调度台",
            "Golmud B3 Dispatch"
          )}
          badge={<ToneBadge tone="neutral">Live</ToneBadge>}
          meta="36 PCS · 48.6 MW"
          media={
            <div className="relative h-32 w-full overflow-hidden">
              <ArchitecturalOpticalBackdrop className="h-full w-full" />
              <div className="relative z-10 flex h-full items-center justify-center p-4">
                <ToneGlass
                  tier="floating"
                  rounded="md"
                  className="flex items-center gap-2 px-3 py-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                >
                  <Activity
                    className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]"
                    strokeWidth={1.5}
                  />
                  <span>B3 Array · 98.47%</span>
                </ToneGlass>
              </div>
            </div>
          }
          locale={locale}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left">
        <div className="relative flex h-11 w-full items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)]">
          <ArchitecturalOpticalBackdrop className="h-full w-full" />
          <ToneGlass
            tier="floating"
            rounded="md"
            className="relative z-10 px-2 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
          >
            Cycle 24
          </ToneGlass>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <span className="font-semibold text-[var(--tone-ink)]">Issue Tracker</span>
          <span className="font-mono text-[var(--tone-ink-muted)]">01</span>
        </div>
      </div>
    ),
  },
  {
    slug: "action-tile",
    name: "Action Tile",
    nameZh: "操作卡片",
    exportName: "ToneActionTile",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["cta", "tile", "card", "link", "入口卡"],
    code: `import { ToneActionTile } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneActionTile
      tone="primary"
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
      <div className="flex h-16 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
            <Terminal className="h-3 w-3" />
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
        </div>
        <span className="font-semibold">Registry CLI</span>
      </div>
    ),
  },
  {
    slug: "marquee",
    name: "Marquee",
    nameZh: "无缝滚动带",
    exportName: "ToneMarquee",
    category: "navigation",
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
                <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  {label}
                </span>
              ),
            })
          )}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex items-center gap-1.5 overflow-hidden font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5">
          React 19
        </span>
        <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5">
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
    category: "navigation",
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
        descriptionZh: "默认纯 CSS 径向磨砂浮层玻璃，支持无障碍实色降级。",
        descriptionEn: "T4 floating Overlay Glass by default, with accessible solid fallback.",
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
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] px-2 py-0.5 font-mono text-[var(--tone-ink-muted)]">
          / code
        </div>
        <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-0.5 font-medium text-[var(--tone-ink)]">
          <span>Code</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            ```
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "annotation-thread",
    name: "Annotation Thread",
    nameZh: "行内批注",
    exportName: "ToneAnnotationThread",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["comment", "review", "annotation", "thread", "批注", "审阅", "协作评论"],
    code: `import { ToneAnnotationThread } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneAnnotationThread
      threads={[
        {
          id: "t-1",
          quote: "List endpoints use keyset pagination.",
          status: "open",
          suggestion: "List endpoints return opaque keyset cursors capped at 100 rows.",
          comments: [{ id: "c-1", author: "Lin", body: "Note the 100-row cap.", timestamp: "10:18" }],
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
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="truncate border-l-2 border-[var(--tone-accent)] pl-2 text-[var(--tone-ink-muted)]">
          “Keyset cursor...”
        </div>
        <div className="flex items-center gap-1.5 text-[var(--tone-ink)]">
          <MessageSquare className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]" />
          <span className="font-medium">2 replies</span>
        </div>
      </div>
    ),
  },
  {
    slug: "document-header",
    name: "Document Header",
    nameZh: "文档元信息头",
    exportName: "ToneDocumentHeader",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["doc", "article", "header", "metadata", "wiki", "文档头", "知识库"],
    wideStage: true,
    code: `import { ToneDocumentHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDocumentHeader
      title="Spatial Craft & Bilingual Type"
      status="verified"
      readingMinutes={6}
      tags={["L0-L4", "Overlay Glass"]}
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
      <div className="w-48 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between gap-2">
          <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            Failover Spec
          </div>
          <span className="shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]">
            OK
          </span>
        </div>
        <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          6 min · 3 authors
        </div>
      </div>
    ),
  },
  {
    slug: "bookmark-card",
    name: "Bookmark Card",
    nameZh: "链接书签卡",
    exportName: "ToneBookmarkCard",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["bookmark", "link", "embed", "preview", "reference", "书签卡", "外链预览"],
    code: `import { ToneBookmarkCard } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneBookmarkCard
      title="2026 Q3 East China Microgrid Tariff Report"
      url="https://aldergrid.org/reports/2026-q3-tariff"
      meta="Quarterly Report · PDF / MD"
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
      <div className="flex w-44 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="min-w-0">
          <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            Q3 Tariff
          </div>
          <div className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            aldergrid.org
          </div>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
      </div>
    ),
  },
  {
    slug: "editorial-section",
    name: "Editorial Section",
    nameZh: "内容章节容器",
    exportName: "ToneEditorialSection",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["section", "rail", "layout", "swiss", "grid", "章节容器", "瑞士网格"],
    wideStage: true,
    code: `import { ToneEditorialSection } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneEditorialSection
      index="01"
      title="Glass on the controls, plain panels"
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
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-blocks", zh, en);
      return (
        <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5">
          <ToneEditorialSection
            index="01"
            title={t("路由与健康检查策略", "Routing & health checks")}
            spacing="compact"
            bordered={false}
            locale={locale}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
                <div className="font-semibold text-[var(--tone-ink)]">
                  {t("就近地域路由", "Geo-nearest routing")}
                </div>
              </div>
              <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
                <div className="font-semibold text-[var(--tone-ink)]">
                  {t("自动切流与降级", "Automatic regional drain")}
                </div>
              </div>
            </div>
          </ToneEditorialSection>
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-12 gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="col-span-4 space-y-1">
          <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
            01
          </div>
          <div className="h-1.5 w-8 rounded-[var(--tone-radius-sm)] bg-[var(--tone-ink)]/60" />
        </div>
        <div className="col-span-8 space-y-1.5">
          <div className="h-4 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
          <div className="h-4 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "directory-header",
    name: "Directory Header",
    nameZh: "目录页头统计栏",
    exportName: "ToneDirectoryHeader",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["directory", "header", "stats", "catalog", "portal", "目录页头", "统计栏"],
    wideStage: true,
    code: `import { ToneDirectoryHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDirectoryHeader
      title="Alder Grid Fleet Directory"
      stats={[
        { id: "storage", label: "Storage", value: 46 },
        { id: "wind", label: "Wind", value: 38 },
        { id: "solar", label: "Solar", value: 64 },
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
        descriptionZh: "等宽数字指标组。",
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
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-blocks", zh, en);
      return (
        <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
          <ToneDirectoryHeader
            title={t("桤木电网场站目录", "Alder Grid Fleet Directory")}
            avatars={ALDER_MEMBERS.slice(0, 4).map((m) => ({
              name: resolveLocaleCopy(locale, "components-meta", m.zh, m.en),
            }))}
            avatarLabel={t("并网值班团队", "Dispatch team")}
            stats={[
              {
                id: "storage",
                label: t("储能站", "Storage"),
                value: ALDER_FLEET_COUNTS.storage,
              },
              { id: "wind", label: t("风电场", "Wind"), value: ALDER_FLEET_COUNTS.wind },
              { id: "solar", label: t("光伏站", "Solar"), value: ALDER_FLEET_COUNTS.solar },
            ]}
            actions={
              <ToneButton variant="primary" size="sm">
                {t("新增场站", "Add Station")}
              </ToneButton>
            }
            bordered={false}
            locale={locale}
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-44 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Fleet
        </div>
        <div className="tone-tabular grid grid-cols-3 gap-1 text-[length:calc(13px*var(--tone-font-scale,1))]">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1 text-center font-semibold">
            46
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1 text-center font-semibold">
            38
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1 text-center font-semibold">
            64
          </div>
        </div>
      </div>
    ),
  },

  // ── Blocks (10, lazy loaded) ──
  {
    slug: "auth-glass-block",
    name: "Auth Glass Block",
    nameZh: "浮层玻璃认证区块",
    exportName: "ToneAuthGlassBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["login", "otp", "auth", "signup", "block", "登录认证"],
    wideStage: true,
    code: `import { ToneAuthGlassBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAuthGlassBlock brand="Alder Grid" defaultEmail="zhiyao@aldergrid.org" />;
}`,
    props: [
      { name: "brand", type: "string", descriptionZh: "品牌名称。", descriptionEn: "Brand label." },
      {
        name: "surface",
        type: '"solid" | "glass"',
        defaultValue: '"solid"',
        descriptionZh: "默认不透明纸面卡片，仅作为独立浮层悬浮于背景时可切换浮层玻璃。",
        descriptionEn:
          "Opaque paper card by default; optional floating glass only when elevated over a backdrop.",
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
          tier="floating"
          rounded="md"
          data-tone-mode="dark"
          className="relative z-10 w-40 p-2 text-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
        >
          <div className="font-semibold">Sign in</div>
          <div className="mt-1 truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            zhiyao@aldergrid.org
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
      <div className="flex h-20 w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="w-20 space-y-1 border-r border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-1.5 text-left">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            Profile
          </div>
          <div className="px-1.5 text-[var(--tone-ink-muted)]">Keys</div>
        </div>
        <div className="flex-1 p-2 text-left">
          <div className="font-semibold text-[var(--tone-ink)]">Settings</div>
          <div className="mt-1.5 h-2 w-4/5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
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
      <div className="flex h-20 w-44 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="font-medium text-[var(--tone-accent-ink)]">AI Agent</div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink-muted)]">
          Ask...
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
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="grid grid-cols-2 gap-1">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1 text-center font-semibold text-[var(--tone-ink)]">
            128k
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1 text-center text-[var(--tone-success-ink)]">
            99.9%
          </div>
        </div>
        <div className="flex h-6 items-end gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 pb-1">
          {[40, 75, 55, 90, 68, 95].map((h, i) => (
            <span
              key={i}
              style={{ height: `${Math.round((h / 100) * 16)}px` }}
              className="flex-1 rounded-t-[var(--tone-radius-sm)] bg-[var(--tone-accent)]"
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    slug: "editorial-portal-block",
    name: "Editorial Portal Block",
    nameZh: "内容门户区块",
    exportName: "ToneEditorialPortalBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["landing", "portal", "hero", "directory", "block", "官网门户"],
    wideStage: true,
    code: `import { ToneEditorialPortalBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneEditorialPortalBlock brandName="Alder Grid" />;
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
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center gap-1.5 font-semibold text-[var(--tone-ink)]">
          <Layers className="h-3.5 w-3.5 text-[var(--tone-accent)]" />
          <span>Docs Portal</span>
        </div>
        <div className="grid grid-cols-2 gap-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5">
            Docs
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5">
            API
          </div>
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
      <div className="grid min-h-[84px] w-48 grid-cols-12 gap-1.5 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="col-span-6 flex flex-col justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="font-semibold text-[var(--tone-accent-ink)]">Agent</div>
          <div className="font-mono text-[var(--tone-ink-muted)]">2/3</div>
        </div>
        <div className="col-span-6 flex flex-col justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1.5">
          <div className="font-semibold text-[var(--tone-ink)]">Artifact</div>
          <div className="font-mono text-[var(--tone-ink-muted)]">Diff</div>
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
      <div className="grid min-h-[84px] w-48 grid-cols-3 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1">
          <div className="truncate font-medium text-[var(--tone-ink-muted)]">Todo</div>
          <div className="h-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1">
          <div className="truncate font-medium text-[var(--tone-accent-ink)]">Run</div>
          <div className="h-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
          <div className="h-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
        </div>
        <div className="space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1">
          <div className="truncate font-medium text-[var(--tone-success-ink)]">Done</div>
          <div className="h-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)]" />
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
      <div className="flex min-h-[84px] w-48 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between font-semibold text-[var(--tone-ink)]">
          <span>Billing</span>
          <span className="font-mono text-[var(--tone-accent-ink)]">Pro</span>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center text-[var(--tone-ink-muted)]">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-0.5">
            Plan
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-0.5">
            RBAC
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-0.5">
            Keys
          </div>
        </div>
      </div>
    ),
  },
  {
    slug: "onboarding-wizard-block",
    name: "Onboarding Wizard Block",
    nameZh: "新手引导页",
    exportName: "ToneOnboardingWizardBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["onboarding", "wizard", "stepper", "setup", "block", "引导向导"],
    wideStage: true,
    code: `import { ToneOnboardingWizardBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneOnboardingWizardBlock locale="zh" />;
}`,
    props: [
      {
        name: "surface",
        type: '"solid" | "glass"',
        defaultValue: '"solid"',
        descriptionZh: "默认不透明纸面卡片，仅作为独立浮层悬浮于背景时可切换浮层玻璃。",
        descriptionEn:
          "Opaque paper card by default; optional floating glass only when elevated over a backdrop.",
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
      <div className="flex min-h-[84px] w-48 flex-col justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-primary)]" />
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-accent)]" />
          <span className="h-1.5 flex-1 rounded-full bg-[var(--tone-bg-muted)]" />
        </div>
        <div>
          <div className="font-semibold text-[var(--tone-ink)]">Setup</div>
          <div className="font-mono text-[var(--tone-ink-muted)]">Step 2 / 3</div>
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
      <div className="grid min-h-[84px] w-48 grid-cols-12 gap-1 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="col-span-3 space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-sidebar)] p-1">
          <FileText className="h-3 w-3 text-[var(--tone-ink-muted)]" />
          <div className="h-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-border-strong)]" />
          <div className="h-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-border)]" />
        </div>
        <div className="col-span-9 space-y-1.5 p-1">
          <div className="font-semibold text-[var(--tone-ink)]">Spec Docs</div>
          <div className="h-1.5 w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
          <div className="h-1.5 w-4/5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
        </div>
      </div>
    ),
  },
];
