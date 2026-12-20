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
  Archive,
  BookOpen,
  Check,
  Code2,
  Copy,
  FileText,
  Heading2,
  ListChecks,
  Pause,
  Play,
  Table2,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { type LocaleCopyFn, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ArchitecturalOpticalBackdrop } from "../optical-demo-stage";
import { ALDER_BRAND, ALDER_DOCS, ALDER_MEMBERS, ALDER_TIMESTAMPS } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

const TONE_DOC_COUNTS: Record<string, number> = {
  all: 148,
  guides: 46,
  specs: 38,
  notes: 64,
};

type HeavyBlocksModule = typeof import("./heavy-demos-blocks");
type HeavyBlockKey = keyof HeavyBlocksModule;

let heavyBlocksPromise: Promise<HeavyBlocksModule> | null = null;
let resolvedHeavyBlocks: HeavyBlocksModule | null = null;

export function preloadHeavyDemosBlocks(): Promise<HeavyBlocksModule> {
  if (resolvedHeavyBlocks) return Promise.resolve(resolvedHeavyBlocks);
  if (!heavyBlocksPromise) {
    heavyBlocksPromise = import("./heavy-demos-blocks")
      .then((mod) => {
        resolvedHeavyBlocks = mod;
        return mod;
      })
      .catch((err) => {
        heavyBlocksPromise = null;
        throw err;
      });
  }
  return heavyBlocksPromise;
}

function createHeavyBlockDemo(exportName: HeavyBlockKey) {
  const LazyComp = React.lazy(() =>
    preloadHeavyDemosBlocks().then((m) => ({ default: m[exportName] }))
  );
  return function HeavyBlockDemo({ locale }: { locale: Locale }) {
    if (resolvedHeavyBlocks) {
      const Resolved = resolvedHeavyBlocks[exportName];
      return <Resolved locale={locale} />;
    }
    return (
      <React.Suspense fallback={<BlockFallback locale={locale} />}>
        <LazyComp locale={locale} />
      </React.Suspense>
    );
  };
}

const LazyAuthGlassBlock = createHeavyBlockDemo("AuthGlassBlockHeavyDemo");
const LazySettingsWorkspaceBlock = createHeavyBlockDemo("SettingsWorkspaceBlockHeavyDemo");
const LazyAiWorkspaceBlock = createHeavyBlockDemo("AiWorkspaceBlockHeavyDemo");
const LazyAnalyticsDashboardBlock = createHeavyBlockDemo("AnalyticsDashboardBlockHeavyDemo");
const LazyEditorialPortalBlock = createHeavyBlockDemo("EditorialPortalBlockHeavyDemo");
const LazyAgentStudioBlock = createHeavyBlockDemo("AgentStudioBlockHeavyDemo");
const LazyIssueWorkspaceBlock = createHeavyBlockDemo("IssueWorkspaceBlockHeavyDemo");
const LazyBillingTeamBlock = createHeavyBlockDemo("BillingTeamBlockHeavyDemo");
const LazyOnboardingWizardBlock = createHeavyBlockDemo("OnboardingWizardBlockHeavyDemo");
const LazyKnowledgeDocsBlock = createHeavyBlockDemo("KnowledgeDocsBlockHeavyDemo");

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
  const baseCount = TONE_DOC_COUNTS[cat] ?? TONE_DOC_COUNTS.all;
  const displayCount = q.trim() ? Math.max(1, Math.round(baseCount * 0.25)) : baseCount;
  return (
    <div className="w-full">
      <ToneDirectoryBar
        value={cat}
        onValueChange={setCat}
        query={q}
        onQueryChange={setQ}
        resultCount={displayCount}
        searchPlaceholder={t("筛选文档目录...", "Filter docs...")}
        locale={locale}
        chips={[
          {
            value: "all",
            label: t("全部", "All"),
            count: TONE_DOC_COUNTS.all,
          },
          {
            value: "guides",
            label: t("指南", "Guides"),
            count: TONE_DOC_COUNTS.guides,
          },
          {
            value: "specs",
            label: t("规范", "Specs"),
            count: TONE_DOC_COUNTS.specs,
          },
          {
            value: "notes",
            label: t("纪要", "Notes"),
            count: TONE_DOC_COUNTS.notes,
          },
        ]}
      />
    </div>
  );
}

function ActionTileDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState<"sync" | "archive">("sync");
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
      <ToneActionTile
        tone={active === "sync" ? "primary" : "surface"}
        title={t("同步网关", "Sync Gateway")}
        icon={<Terminal className="h-4 w-4" />}
        meta="api.tonenote.app/v1/sync"
        onClick={() => setActive("sync")}
        locale={locale}
      />
      <ToneActionTile
        tone={active === "archive" ? "primary" : "surface"}
        title={t("归档空间", "Archive Space")}
        icon={<Archive className="h-4 w-4" />}
        meta={t("148 份文档", "148 docs")}
        onClick={() => setActive("archive")}
        locale={locale}
      />
    </div>
  );
}

function ActionTileThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState<"sync" | "archive">("sync");
  return (
    <div className="grid w-full max-w-[272px] grid-cols-2 gap-2">
      {(
        [
          {
            id: "sync",
            label: t("同步网关", "Sync"),
            meta: "/v1/sync",
            icon: <Terminal className="size-3.5" strokeWidth={1.5} />,
          },
          {
            id: "archive",
            label: t("归档空间", "Archive"),
            meta: t("148 篇", "148 docs"),
            icon: <Archive className="size-3.5" strokeWidth={1.5} />,
          },
        ] as const
      ).map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActive(item.id)}
            className={
              isActive
                ? "tone-focus flex min-h-[76px] cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-primary)] p-2.5 text-start text-[var(--tone-ink-on-primary)]"
                : "tone-focus flex min-h-[76px] cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
            }
          >
            <div className="flex items-center justify-between gap-1.5">
              {item.icon}
              <span
                className={
                  isActive
                    ? "h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)]"
                    : "h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]"
                }
              />
            </div>
            <div className="min-w-0">
              <div className="truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] font-semibold">
                {item.label}
              </div>
              <div
                className={
                  isActive
                    ? "truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]"
                    : "truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                }
              >
                {item.meta}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function MarqueeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [paused, setPaused] = React.useState(false);
  const tags = React.useMemo(
    () => [
      t("需求评审", "Spec Review"),
      t("规范定稿", "Final Draft"),
      t("行内批注", "Annotations"),
      t("版本对比", "Diff View"),
      t("双语校对", "Bilingual QA"),
    ],
    [t]
  );

  return (
    <div className="flex w-full max-w-[276px] items-center gap-2">
      <button
        type="button"
        aria-label={paused ? t("继续滚动", "Resume marquee") : t("暂停滚动", "Pause marquee")}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="tone-focus flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
      >
        {paused ? (
          <Play className="size-3.5" strokeWidth={1.6} />
        ) : (
          <Pause className="size-3.5" strokeWidth={1.6} />
        )}
      </button>
      <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,#000_18px,#000_calc(100%-18px),transparent_100%)]">
        <ToneMarquee
          durationSec={18}
          staticFallback={false}
          className={paused ? "[&_.tone-marquee-track]:[animation-play-state:paused]" : undefined}
          items={tags.map((label) => ({
            id: label,
            content: (
              <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink)]">
                {label}
              </span>
            ),
          }))}
        />
      </div>
    </div>
  );
}

function MarqueeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [paused, setPaused] = React.useState(false);
  const tags = React.useMemo(
    () => [
      t("需求评审", "Spec Review"),
      t("规范定稿", "Final Draft"),
      t("行内批注", "Annotations"),
      t("版本对比", "Diff View"),
      t("双语校对", "Bilingual QA"),
      t("知识归档", "Doc Archive"),
    ],
    [t]
  );

  return (
    <div className="w-full max-w-xl space-y-2.5">
      <div className="flex justify-end">
        <ToneButton
          size="sm"
          variant="secondary"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <>
              <Play className="size-3.5" strokeWidth={1.6} />
              {t("继续", "Play")}
            </>
          ) : (
            <>
              <Pause className="size-3.5" strokeWidth={1.6} />
              {t("暂停", "Pause")}
            </>
          )}
        </ToneButton>
      </div>
      <ToneMarquee
        durationSec={22}
        className={paused ? "[&_.tone-marquee-track]:[animation-play-state:paused]" : undefined}
        items={tags.map((label) => ({
          id: label,
          content: (
            <span className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
              {label}
            </span>
          ),
        }))}
      />
    </div>
  );
}

function ShowcaseCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [live, setLive] = React.useState(true);
  return (
    <div className="w-full max-w-xs">
      <ToneShowcaseCard
        index="01"
        title={t("产品设计规范手册", "Design Handbook v3")}
        badge={
          <ToneBadge tone={live ? "success" : "neutral"}>
            {live ? t("同步中", "Live") : t("快照", "Snapshot")}
          </ToneBadge>
        }
        meta={live ? "v3.4.2 · 99.47%" : t("v3.4.1 · 148 份", "v3.4.1 · 148 docs")}
        onClick={() => setLive((v) => !v)}
        media={
          <div className="relative h-32 w-full overflow-hidden">
            <ArchitecturalOpticalBackdrop className="h-full w-full" />
            <div className="relative z-10 flex h-full items-center justify-center p-4">
              <ToneGlass
                tier="floating"
                rounded="md"
                className="flex items-center gap-2 px-3 py-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
              >
                <Activity className="h-3.5 w-3.5 text-[var(--tone-accent-ink)]" strokeWidth={1.5} />
                <span className="tone-tabular">
                  {live
                    ? t("实时同步 · 37 ms", "Sync Live · 37 ms")
                    : t("快照 · rev 7d3c9b4", "Snapshot · rev 7d3c9b4")}
                </span>
              </ToneGlass>
            </div>
          </div>
        }
        locale={locale}
      />
    </div>
  );
}

function ShowcaseCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [live, setLive] = React.useState(true);
  return (
    <button
      type="button"
      onClick={() => setLive((v) => !v)}
      aria-label={t("切换预览状态", "Cycle showcase state")}
      className="tone-focus w-full max-w-[236px] cursor-pointer overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start transition-colors hover:border-[var(--tone-border-hover)]"
    >
      <div className="relative h-[68px] w-full overflow-hidden">
        <ArchitecturalOpticalBackdrop className="h-full w-full" />
        <div className="relative z-10 flex h-full items-center justify-center p-2">
          <ToneGlass
            tier="floating"
            rounded="md"
            className="flex items-center gap-1.5 px-2.5 py-1 text-[length:calc(11.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
          >
            <Activity className="size-3 text-[var(--tone-accent-ink)]" strokeWidth={1.6} />
            <span className="tone-tabular">
              {live ? t("同步 · 37 ms", "Sync · 37 ms") : t("快照 · v3.4.2", "Snapshot · v3.4.2")}
            </span>
          </ToneGlass>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {t("设计规范手册", "Design Handbook")}
        </span>
        <span className="tone-tabular shrink-0 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {live ? t("实时", "Live") : t("已保存", "Saved")}
        </span>
      </div>
    </button>
  );
}

function SlashMenuDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [selected, setSelected] = React.useState<string | null>(null);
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
      },
    ],
    [t]
  );

  return (
    <div className="w-full max-w-xl space-y-2">
      <ToneSlashMenu
        items={items}
        surface="solid"
        showPreview
        locale={locale}
        onSelect={(item) => setSelected(item.label)}
      />
      {selected ? (
        <div className="text-end font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("已插入：", "Inserted: ")}
          {selected}
        </div>
      ) : null}
    </div>
  );
}

function SlashMenuThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [picked, setPicked] = React.useState<string | null>(null);
  const composingRef = React.useRef(false);

  const items = React.useMemo(
    () => [
      { id: "h2", label: t("二级标题", "Heading 2"), shortcut: "##" },
      { id: "code", label: t("代码块", "Code Block"), shortcut: "```" },
      { id: "table", label: t("结构表格", "Table"), shortcut: "|" },
    ],
    [t]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => it.label.toLowerCase().includes(q) || it.shortcut.includes(q));
  }, [items, query]);

  const safeIdx = filtered.length > 0 ? Math.min(activeIdx, filtered.length - 1) : 0;

  return (
    <div className="w-full max-w-[236px] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start">
      <div className="flex items-center gap-1.5 border-b border-[var(--tone-border-subtle)] px-2.5 py-1.5">
        <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
          /
        </span>
        <input
          type="text"
          value={query}
          aria-label={t("筛选斜杠命令", "Filter slash commands")}
          placeholder={t("筛选命令…", "Filter…")}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={() => {
            composingRef.current = false;
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (composingRef.current || e.nativeEvent.isComposing || filtered.length === 0) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % filtered.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              setPicked(filtered[safeIdx].label);
            }
          }}
          className="tone-focus min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
        />
        {picked ? (
          <span className="shrink-0 truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
            {picked}
          </span>
        ) : null}
      </div>
      <div role="listbox" className="p-1">
        {filtered.length === 0 ? (
          <div className="px-2 py-2 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
            {t("无匹配命令", "No match")}
          </div>
        ) : (
          filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={idx === safeIdx}
              onClick={() => {
                setActiveIdx(idx);
                setPicked(item.label);
              }}
              className={
                idx === safeIdx
                  ? "tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                  : "tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
              }
            >
              <span>{item.label}</span>
              <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
                {item.shortcut}
              </span>
            </button>
          ))
        )}
      </div>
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
          author: t("文档审校助手", "Doc Review"),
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
  const [exported, setExported] = React.useState(false);
  const exportTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    setTitle(defaultTitle);
  }, [defaultTitle]);

  React.useEffect(() => {
    return () => {
      if (exportTimerRef.current !== null) window.clearTimeout(exportTimerRef.current);
    };
  }, []);

  const updatedTimestamp = tMeta(
    ALDER_TIMESTAMPS.todayMorning.zh,
    ALDER_TIMESTAMPS.todayMorning.en
  );

  const handleExport = () => {
    if (exportTimerRef.current !== null) window.clearTimeout(exportTimerRef.current);
    setExported(true);
    exportTimerRef.current = window.setTimeout(() => {
      exportTimerRef.current = null;
      setExported(false);
    }, 2000);
  };

  return (
    <div className="w-full min-w-0 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 sm:p-5">
      <ToneDocumentHeader
        headingAs="h2"
        className="[&_h2_button]:min-w-0 [&_h2_button>span]:min-w-0 [&_h2_button>span]:break-words"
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
        tags={[t("协同规范", "Collaboration"), t("版本发布", "Release"), t("Q3 季报", "Q3 Report")]}
        actions={
          <ToneButton variant="secondary" size="sm" onClick={handleExport}>
            {exported ? (
              <>
                <Check className="size-3.5 text-[var(--tone-success-ink)]" strokeWidth={1.75} />
                {t("已导出", "Exported")}
              </>
            ) : (
              t("导出 Markdown", "Export MD")
            )}
          </ToneButton>
        }
        locale={locale}
      />
    </div>
  );
}

function BookmarkCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [compact, setCompact] = React.useState(false);
  const [lastOpened, setLastOpened] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-end gap-2">
        <ToneButton size="sm" variant="secondary" onClick={() => setCompact((v) => !v)}>
          {compact ? t("切换完整视图", "Show full") : t("切换紧凑视图", "Show compact")}
        </ToneButton>
      </div>
      <ToneBookmarkCard
        compact={compact}
        title={tMeta(ALDER_DOCS.quarterlyReport.zh, ALDER_DOCS.quarterlyReport.en)}
        description={
          compact
            ? undefined
            : t(
                "汇总 Q3 协作文档发布节奏、双语校对通过率与跨空间同步延迟指标。",
                "Summary of Q3 publishing cadence, bilingual review throughput, and sync latency."
              )
        }
        url={ALDER_DOCS.quarterlyReport.url}
        domain={ALDER_BRAND.domain}
        meta={tMeta(ALDER_DOCS.quarterlyReport.metaZh, ALDER_DOCS.quarterlyReport.metaEn)}
        thumbnail={
          compact ? undefined : (
            <div className="flex h-full min-h-[76px] w-24 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
              <FileText className="size-5" strokeWidth={1.5} />
            </div>
          )
        }
        onClick={() => setLastOpened(ALDER_DOCS.quarterlyReport.url)}
      />
      <ToneBookmarkCard
        compact
        title={tMeta(ALDER_DOCS.syncSpec.zh, ALDER_DOCS.syncSpec.en)}
        url={ALDER_DOCS.syncSpec.url}
        domain={ALDER_BRAND.domain}
        meta={tMeta(ALDER_DOCS.syncSpec.metaZh, ALDER_DOCS.syncSpec.metaEn)}
        onClick={() => setLastOpened(ALDER_DOCS.syncSpec.url)}
      />
      {lastOpened ? (
        <div className="truncate text-end font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("已选中：", "Opened: ")}
          {lastOpened}
        </div>
      ) : null}
    </div>
  );
}

function BookmarkCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [compact, setCompact] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(ALDER_DOCS.syncSpec.url).catch(() => {});
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-[268px] space-y-2 text-start">
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => setCompact((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {compact ? t("完整", "Full") : t("紧凑", "Compact")}
        </button>
        <button
          type="button"
          aria-label={t("复制链接", "Copy URL")}
          onClick={handleCopy}
          className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {copied ? (
            <Check className="size-3 text-[var(--tone-success-ink)]" strokeWidth={1.75} />
          ) : (
            <Copy className="size-3" strokeWidth={1.6} />
          )}
          <span>{copied ? t("已复制", "Copied") : t("复制", "Copy")}</span>
        </button>
      </div>
      <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("文档同步协议 v3.4", "Doc Sync Spec v3.4")}
            </div>
            {!compact ? (
              <div className="mt-0.5 line-clamp-1 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("游标分页与离线重连合并规范", "Keyset cursors & offline merge")}
              </div>
            ) : null}
            <div className="mt-1 truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
              tonenote.app/docs/sync-protocol
            </div>
          </div>
          {!compact ? (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
              <FileText className="size-4" strokeWidth={1.5} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function EditorialHeroDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [align, setAlign] = React.useState<"left" | "center">("left");
  const [feedback, setFeedback] = React.useState<string | null>(null);
  return (
    <div className="w-full space-y-2">
      <ToneEditorialHero
        headingAs="h2"
        locale={locale}
        align={align}
        title={t("更清晰的团队文档空间", "Clearer docs for calm teams")}
        actions={
          <div className="flex flex-wrap gap-2">
            <ToneButton
              size="sm"
              onClick={() =>
                setFeedback(t("已创建草稿：未命名指南", "Draft created: Untitled guide"))
              }
            >
              {t("新建文档", "New doc")}
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => {
                setAlign((a) => (a === "left" ? "center" : "left"));
                setFeedback(null);
              }}
            >
              {align === "left" ? t("居中排版", "Center align") : t("左对齐", "Left align")}
            </ToneButton>
          </div>
        }
      />
      {feedback ? (
        <div className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {feedback}
        </div>
      ) : null}
    </div>
  );
}

function IndexedListDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [selectedId, setSelectedId] = React.useState("1");
  const rows = React.useMemo(
    () => [
      {
        id: "1",
        title: t("产品设计规范手册", "Design Handbook v3"),
        meta: "v3.4",
        summary: t(
          "涵盖双语排版、明暗表面层级与空间动效约束。",
          "Bilingual type, surface hierarchy, and spatial motion."
        ),
      },
      {
        id: "2",
        title: t("文档同步与冲突合并协议", "Doc Sync & Merge Spec"),
        meta: "REST / WS",
        summary: t(
          "定义不透明游标分页与弱网 90 秒重连防抖。",
          "Opaque keyset cursors and 90s reconnect debounce."
        ),
      },
      {
        id: "3",
        title: t("Q4 版本发布说明", "Q4 Release Notes"),
        meta: "PDF / MD",
        summary: t(
          "本季度离线批注、导出配额与团队权限更新记录。",
          "Quarterly notes on annotations, exports, and permissions."
        ),
      },
    ],
    [t]
  );
  const active = rows.find((r) => r.id === selectedId) ?? rows[0];
  return (
    <div className="w-full max-w-xl space-y-2.5">
      <ToneIndexedList
        variant="bordered"
        locale={locale}
        items={rows.map((r) => ({
          id: r.id,
          title: r.title,
          meta: r.meta,
          onClick: () => setSelectedId(r.id),
        }))}
      />
      <div className="flex items-baseline justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2 text-[length:calc(13px*var(--tone-font-scale,1))]">
        <span className="truncate font-medium text-[var(--tone-ink)]">{active.title}</span>
        <span className="truncate text-[var(--tone-ink-muted)]">{active.summary}</span>
      </div>
    </div>
  );
}

function EditorialSectionDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [layout, setLayout] = React.useState<"rail" | "stacked">("rail");
  return (
    <div className="w-full space-y-2.5">
      <div className="flex justify-end">
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => setLayout((l) => (l === "rail" ? "stacked" : "rail"))}
        >
          {layout === "rail"
            ? t("切换堆叠布局", "Stacked layout")
            : t("切换左轨布局", "Rail layout")}
        </ToneButton>
      </div>
      <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5">
        <ToneEditorialSection
          index="01"
          layout={layout}
          title={t("同步与冲突合并规则", "Sync & merge policy")}
          spacing="compact"
          bordered={false}
          locale={locale}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
              <div className="font-semibold text-[var(--tone-ink)]">
                {t("不透明游标分页", "Opaque keyset cursors")}
              </div>
              <p className="mt-1 text-[var(--tone-ink-muted)]">
                {t(
                  "按更新时间倒序返回，单页上限 100 条。",
                  "Sorted by updated_at desc, capped at 100 rows."
                )}
              </p>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
              <div className="font-semibold text-[var(--tone-ink)]">
                {t("弱网静默重连", "Silent reconnect")}
              </div>
              <p className="mt-1 text-[var(--tone-ink-muted)]">
                {t(
                  "断线后先等待 90 秒重试，减少打断写作。",
                  "Waits 90s before showing the offline banner."
                )}
              </p>
            </div>
          </div>
        </ToneEditorialSection>
      </div>
    </div>
  );
}

function EditorialSectionThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [layout, setLayout] = React.useState<"rail" | "stacked">("rail");
  return (
    <div className="w-full max-w-[272px] space-y-2 text-start">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setLayout((l) => (l === "rail" ? "stacked" : "rail"))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {layout === "rail" ? t("左轨", "Rail") : t("堆叠", "Stacked")}
        </button>
      </div>
      <div
        className={
          layout === "rail"
            ? "grid grid-cols-[72px_1fr] gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
            : "flex flex-col gap-1.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
        }
      >
        <div className="min-w-0">
          <div className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
            01
          </div>
          <div className="truncate text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("同步规则", "Sync")}
          </div>
        </div>
        <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
          <div className="text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {t("游标分页规范", "Keyset pagination")}
          </div>
          <div className="line-clamp-1 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("单页上限 100 条记录", "Capped at 100 rows")}
          </div>
        </div>
      </div>
    </div>
  );
}

function DirectoryHeaderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [guidesCount, setGuidesCount] = React.useState(TONE_DOC_COUNTS.guides);
  return (
    <div className="w-full rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
      <ToneDirectoryHeader
        title={t("ToneNote 文档目录", "ToneNote Docs Directory")}
        avatars={ALDER_MEMBERS.slice(0, 4).map((m) => ({
          name: resolveLocaleCopy(locale, "components-meta", m.zh, m.en),
        }))}
        avatarLabel={t("文档维护团队", "Docs maintainers")}
        stats={[
          { id: "guides", label: t("指南", "Guides"), value: guidesCount },
          { id: "specs", label: t("规范", "Specs"), value: TONE_DOC_COUNTS.specs },
          { id: "notes", label: t("纪要", "Notes"), value: TONE_DOC_COUNTS.notes },
        ]}
        actions={
          <div className="flex items-center gap-2">
            {guidesCount > TONE_DOC_COUNTS.guides ? (
              <ToneButton
                variant="ghost"
                size="sm"
                onClick={() => setGuidesCount(TONE_DOC_COUNTS.guides)}
              >
                {t("重置", "Reset")}
              </ToneButton>
            ) : null}
            <ToneButton variant="primary" size="sm" onClick={() => setGuidesCount((c) => c + 1)}>
              {t("新增文档", "New Doc")}
            </ToneButton>
          </div>
        }
        bordered={false}
        locale={locale}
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
      title="Clearer docs for calm teams"
      actions={<ToneButton>New doc</ToneButton>}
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
    renderDemo: (locale) => <EditorialHeroDemo locale={locale} />,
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
        { id: "1", title: "Design Handbook v3", meta: "v3.4" },
        { id: "2", title: "Doc Sync & Merge Spec", meta: "REST / WS" },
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
    renderDemo: (locale) => <IndexedListDemo locale={locale} />,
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
        { id: "review", label: "Inline Review", stage: <div className="p-6">Review Canvas</div> },
        { id: "search", label: "Search Index", stage: <div className="p-6">Search Canvas</div> },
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
                id: "review",
                label: t("行内审阅", "Inline Review"),
                stage: (
                  <div className="grid grid-cols-1 gap-2.5 p-4 text-[length:calc(13px*var(--tone-font-scale,1))] sm:grid-cols-3">
                    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
                      <div className="mb-1.5 font-mono text-[var(--tone-ink-faint)]">v3.4.0</div>
                      <div className="font-medium text-[var(--tone-ink)]">
                        {t("初稿完成", "Drafted")}
                      </div>
                      <div className="mt-0.5 text-[var(--tone-ink-muted)]">
                        {t("林栖 · 10:12", "Lin Qi · 10:12")}
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
                      <div className="mb-1.5 font-mono text-[var(--tone-accent-ink)]">v3.4.1</div>
                      <div className="font-medium text-[var(--tone-ink)]">
                        {t("批注修订", "In review")}
                      </div>
                      <div className="mt-0.5 text-[var(--tone-ink-muted)]">
                        {t("游标上限 100", "100-row cap")}
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
                      <div className="mb-1.5 font-mono text-[var(--tone-success-ink)]">v3.4.2</div>
                      <div className="font-medium text-[var(--tone-ink)]">
                        {t("已发布", "Published")}
                      </div>
                      <div className="mt-0.5 text-[var(--tone-ink-muted)]">
                        {t("148 份同步", "148 synced")}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                id: "search",
                label: t("全文检索", "Search Index"),
                stage: (
                  <div className="p-4">
                    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] p-3.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                      <div className="text-[var(--tone-ink-muted)]">
                        $ tonenote search "keyset cursor"
                      </div>
                      <div className="mt-1.5 text-[var(--tone-success-ink)]">
                        ✓ docs/sync-protocol.md · 19 ms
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
        { value: "guides", label: "Guides", count: 46 },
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
      title="Design Handbook v3"
      meta="v3.4.2 · 99.47%"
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
    renderDemo: (locale) => <ShowcaseCardDemo locale={locale} />,
    renderThumbnail: (locale) => <ShowcaseCardThumb locale={locale} />,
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
      title="Sync Gateway"
      meta="api.tonenote.app/v1/sync"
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
    renderThumbnail: (locale) => <ActionTileThumb locale={locale} />,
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
        { id: "1", content: <span>Spec Review</span> },
        { id: "2", content: <span>Final Draft</span> },
        { id: "3", content: <span>Annotations</span> },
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
    renderDemo: (locale) => <MarqueeDemo locale={locale} />,
    renderThumbnail: (locale) => <MarqueeThumb locale={locale} />,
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
      surface="solid"
      showPreview
      items={[
        { id: "h2", label: "Heading 2", group: "Basic", shortcut: "##" },
        { id: "code", label: "Code Block", group: "Engineering", shortcut: "\`\`\`" },
      ]}
      onSelect={(item) => {
        if (item.id === "h2") return "Heading 2";
        return item.id;
      }}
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
    renderThumbnail: (locale) => <SlashMenuThumb locale={locale} />,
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
  },
  {
    slug: "document-header",
    name: "Document Header",
    nameZh: "文档页头",
    exportName: "ToneDocumentHeader",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["doc", "article", "header", "metadata", "wiki", "文档头", "知识库"],
    wideStage: true,
    code: `import { ToneDocumentHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDocumentHeader
      title="Doc Sync & Merge Spec"
      status="verified"
      readingMinutes={6}
      tags={["Sync", "v3.4"]}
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
      title="2026 Q3 Team Release Report"
      url="https://tonenote.app/reports/2026-q3-release"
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
    renderThumbnail: (locale) => <BookmarkCardThumb locale={locale} />,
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
      title="Sync & merge policy"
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
    renderDemo: (locale) => <EditorialSectionDemo locale={locale} />,
    renderThumbnail: (locale) => <EditorialSectionThumb locale={locale} />,
  },
  {
    slug: "directory-header",
    name: "Directory Header",
    nameZh: "目录页头",
    exportName: "ToneDirectoryHeader",
    category: "navigation",
    registryItem: "editorial",
    keywords: ["directory", "header", "stats", "catalog", "portal", "目录页头", "统计栏"],
    wideStage: true,
    code: `import { ToneDirectoryHeader } from "@/components/tone/editorial";

export function Example() {
  return (
    <ToneDirectoryHeader
      title="ToneNote Docs Directory"
      stats={[
        { id: "guides", label: "Guides", value: 46 },
        { id: "specs", label: "Specs", value: 38 },
        { id: "notes", label: "Notes", value: 64 },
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
    renderDemo: (locale) => <DirectoryHeaderDemo locale={locale} />,
  },

  // ── Blocks (10, lazy loaded) ──
  {
    slug: "auth-glass-block",
    name: "Auth Glass",
    nameZh: "登录验证",
    exportName: "ToneAuthGlassBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["login", "otp", "auth", "signup", "block", "登录认证", "毛玻璃"],
    wideStage: true,
    code: `import { ToneAuthGlassBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneAuthGlassBlock brand="ToneNote" defaultEmail="zhiyao@tonenote.app" />;
}`,
    props: [
      { name: "brand", type: "string", descriptionZh: "品牌名称。", descriptionEn: "Brand label." },
      {
        name: "surface",
        type: '"solid" | "glass"',
        defaultValue: '"solid"',
        descriptionZh: "默认不透明纸面卡片，仅独立悬浮于背景之上时切换为毛玻璃浮层。",
        descriptionEn:
          "Opaque paper card by default; optional floating glass only when elevated over a backdrop.",
      },
    ],
    renderDemo: (locale) => <LazyAuthGlassBlock locale={locale} />,
  },
  {
    slug: "settings-workspace-block",
    name: "Settings Workspace",
    nameZh: "设置中心",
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
    renderDemo: (locale) => <LazySettingsWorkspaceBlock locale={locale} />,
  },
  {
    slug: "ai-workspace-block",
    name: "AI Workspace",
    nameZh: "AI 协作工作台",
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
    renderDemo: (locale) => <LazyAiWorkspaceBlock locale={locale} />,
  },
  {
    slug: "analytics-dashboard-block",
    name: "Analytics Dashboard",
    nameZh: "数据分析仪表盘",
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
        descriptionZh: "模拟虚拟表格行数。",
        descriptionEn: "Simulated virtual grid rows.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "仪表盘界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => <LazyAnalyticsDashboardBlock locale={locale} />,
  },
  {
    slug: "editorial-portal-block",
    name: "Editorial Portal",
    nameZh: "内容门户",
    exportName: "ToneEditorialPortalBlock",
    category: "blocks",
    registryItem: "blocks",
    keywords: ["landing", "portal", "hero", "directory", "block", "官网门户"],
    wideStage: true,
    code: `import { ToneEditorialPortalBlock } from "@/components/tone/blocks";

export function Example() {
  return <ToneEditorialPortalBlock brandName="ToneNote" />;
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
    renderDemo: (locale) => <LazyEditorialPortalBlock locale={locale} />,
  },
  {
    slug: "agent-studio-block",
    name: "Agent Studio",
    nameZh: "智能体工作室",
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
        descriptionZh: "右侧产物画布默认展示模式。",
        descriptionEn: "Initial right-pane artifact view mode.",
      },
      {
        name: "locale",
        type: '"zh" | "en"',
        descriptionZh: "界面语言。",
        descriptionEn: "UI language.",
      },
    ],
    renderDemo: (locale) => <LazyAgentStudioBlock locale={locale} />,
  },
  {
    slug: "issue-workspace-block",
    name: "Issue Workspace",
    nameZh: "研发工单工作台",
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
        descriptionZh: "可选外部工单数据源，默认使用示例数据。",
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
    renderDemo: (locale) => <LazyIssueWorkspaceBlock locale={locale} />,
  },
  {
    slug: "billing-team-block",
    name: "Billing & Team",
    nameZh: "计费与团队权限",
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
        descriptionZh: "保存角色权限矩阵变更回调。",
        descriptionEn: "Called when RBAC permission policy changes are saved.",
      },
    ],
    renderDemo: (locale) => <LazyBillingTeamBlock locale={locale} />,
  },
  {
    slug: "onboarding-wizard-block",
    name: "Onboarding Wizard",
    nameZh: "初始化向导",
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
        descriptionZh: "默认不透明纸面卡片，仅独立悬浮于背景之上时切换为毛玻璃浮层。",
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
    renderDemo: (locale) => <LazyOnboardingWizardBlock locale={locale} />,
  },
  {
    slug: "knowledge-docs-block",
    name: "Knowledge Docs",
    nameZh: "知识库工作台",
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
    renderDemo: (locale) => <LazyKnowledgeDocsBlock locale={locale} />,
  },
];
