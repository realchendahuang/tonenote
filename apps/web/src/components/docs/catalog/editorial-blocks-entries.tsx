import {
  ToneActionTile,
  ToneDirectoryBar,
  ToneEditorialHero,
  ToneFeatureStage,
  ToneIndexedList,
  ToneMarquee,
  ToneShowcaseCard,
} from "@registry/systems/brands/tone/extensions";
import { ToneBadge, ToneButton, ToneGlass } from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, Blocks, Layers, Terminal } from "lucide-react";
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
  const counts: Record<string, number> = { all: 127, ui: 67, ai: 12, charts: 6 };
  return (
    <div className="w-full">
      <ToneDirectoryBar
        value={cat}
        onValueChange={setCat}
        query={q}
        onQueryChange={setQ}
        resultCount={counts[cat] ?? 127}
        searchPlaceholder={locale === "zh" ? "筛选目录..." : "Filter directory..."}
        locale={locale}
        chips={[
          { value: "all", label: locale === "zh" ? "全部" : "All", count: 127 },
          { value: "ui", label: "UI", count: 67 },
          { value: "ai", label: "AI", count: 12 },
          { value: "charts", label: "Charts", count: 6 },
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
          meta="5 presets"
          onClick={() => setPicked("Blocks → 5 full-page presets")}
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
          title={locale === "zh" ? "克制、精准的界面原语" : "Restrained interface primitives"}
          lead={
            locale === "zh"
              ? "零运行时负担，直接落盘至你的代码仓库。"
              : "Zero runtime lock-in. Owned directly in your repo."
          }
          actions={
            <div className="flex flex-wrap gap-2">
              <ToneButton size="sm">{locale === "zh" ? "浏览组件" : "Components"}</ToneButton>
              <ToneButton variant="outline" size="sm">
                {locale === "zh" ? "设计变量" : "Tokens"}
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
        { id: "2", title: "Primitives", meta: "67 files" },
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
              title: locale === "zh" ? "设计系统变量" : "Design Tokens",
              description: "styles/tone-tokens.css",
              meta: "CSS",
            },
            {
              id: "2",
              title: locale === "zh" ? "基础原语组件" : "UI Primitives",
              description: "components/ui/*.tsx",
              meta: "67",
            },
            {
              id: "3",
              title: locale === "zh" ? "业务场景区块" : "Blocks",
              description: "components/tone/blocks.tsx",
              meta: "5",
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
          <span className="text-[var(--tone-ink-muted)]">67</span>
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="text-[var(--tone-ink-faint)]">03</span>
          <span className="font-medium text-[var(--tone-ink)]">Blocks</span>
          <span className="text-[var(--tone-ink-muted)]">5</span>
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
                summary: isZh ? "双极语义色阶与玻璃变量" : "Bipolar semantic & optical tokens",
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
        { value: "all", label: "All", count: 127 },
        { value: "ui", label: "UI", count: 67 },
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
          All 127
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

  // ── Blocks (5, lazy loaded) ──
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
];
