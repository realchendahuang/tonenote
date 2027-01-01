import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { ArrowLeft, Check, Link2 } from "lucide-react";
import * as React from "react";
import { findComponentIndexEntry } from "@/components/docs/catalog-index";
import {
  CONTENT_DETAIL_COL,
  ContentDetailHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { PlainLink } from "@/components/site/plain-link";
import { SystemOverview } from "@/components/system/system-overview";
import { SystemShell } from "@/components/system/system-shell";
import {
  preloadSystemTopicScenes,
  SystemTopicShowcase,
} from "@/components/system/system-topic-showcase";
import {
  getAdjacentTopics,
  getSystemGroup,
  getSystemTopic,
  resolveSystemTopicSlug,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useCopySectionLink, useHashScrollSync } from "@/lib/deep-link";
import { getSiteMessages } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternDetailRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const SHOWCASE_AFTER_BODY = new Set<string>([
  "privacy",
  "modality",
  "platforms",
  "motion",
  "feedback",
]);

type SystemTopicComponent = React.ComponentType<{
  slug: string;
  locale: Locale;
  embedded?: boolean;
  children?: React.ReactNode;
}>;
type SystemChunkId = SystemTopic["chunk"];

const resolvedSystemChunks = new Map<SystemChunkId, SystemTopicComponent>();
const pendingSystemChunks = new Map<SystemChunkId, Promise<SystemTopicComponent>>();

async function importWithRetry<T>(loader: () => Promise<T>): Promise<T> {
  try {
    return await loader();
  } catch {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 180));
    return loader();
  }
}

function importSystemChunkRaw(chunk: SystemChunkId): Promise<SystemTopicComponent> {
  switch (chunk) {
    case "brand":
      return importWithRetry(() =>
        import("@/components/system/group-brand").then((m) => m.BrandGroupTopic)
      );
    case "foundations-core":
      return importWithRetry(() =>
        import("@/components/system/group-foundations-core").then(
          (m) => m.FoundationsCoreGroupTopic
        )
      );
    case "foundations-craft":
      return importWithRetry(() =>
        import("@/components/system/group-foundations-craft").then(
          (m) => m.FoundationsCraftGroupTopic
        )
      );
    case "interaction":
      return importWithRetry(() =>
        import("@/components/system/group-interaction").then((m) => m.InteractionGroupTopic)
      );
    case "guidelines-core":
      return importWithRetry(() =>
        import("@/components/system/group-guidelines-core").then((m) => m.GuidelinesCoreGroupTopic)
      );
    case "guidelines-flow":
      return importWithRetry(() =>
        import("@/components/system/group-guidelines-flow").then((m) => m.GuidelinesFlowGroupTopic)
      );
    case "resilience":
      return importWithRetry(() =>
        import("@/components/system/group-resilience").then((m) => m.ResilienceGroupTopic)
      );
    case "architecture":
      return importWithRetry(() =>
        import("@/components/system/group-architecture").then((m) => m.ArchitectureGroupTopic)
      );
  }
}

function loadSystemChunk(chunk: SystemChunkId): Promise<SystemTopicComponent> {
  const resolved = resolvedSystemChunks.get(chunk);
  if (resolved) return Promise.resolve(resolved);
  let pending = pendingSystemChunks.get(chunk);
  if (!pending) {
    pending = importSystemChunkRaw(chunk)
      .then((Comp) => {
        resolvedSystemChunks.set(chunk, Comp);
        pendingSystemChunks.delete(chunk);
        return Comp;
      })
      .catch((err) => {
        pendingSystemChunks.delete(chunk);
        throw err;
      });
    pendingSystemChunks.set(chunk, pending);
  }
  return pending;
}

function preloadSystemTopic(topic: SystemTopic): void {
  void loadSystemChunk(topic.chunk).catch(() => {});
  void preloadSystemTopicScenes(topic.slug).catch(() => {});
}

export async function preloadSystemPrerenderData(topicSlug?: string): Promise<void> {
  const resolvedSlug = resolveSystemTopicSlug(topicSlug);
  if (!resolvedSlug) return;
  const topic = getSystemTopic(resolvedSlug);
  if (!topic) return;
  await Promise.all([loadSystemChunk(topic.chunk), preloadSystemTopicScenes(topic.slug)]);
}

function TopicStageFallback() {
  return (
    <div role="status" aria-label="Loading specification" className="space-y-6">
      <div className="tone-skeleton h-[320px] rounded-[var(--tone-radius-lg)]" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="tone-skeleton h-[180px] rounded-[var(--tone-radius-lg)] lg:col-span-7" />
        <div className="tone-skeleton h-[180px] rounded-[var(--tone-radius-lg)] lg:col-span-5" />
      </div>
    </div>
  );
}

function TopicBody({ topic, locale }: { topic: SystemTopic; locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [, setChunkTick] = React.useState(0);
  const [loadError, setLoadError] = React.useState(false);

  const ResolvedComponent = resolvedSystemChunks.get(topic.chunk);
  const isReady = Boolean(ResolvedComponent);

  useHashScrollSync({
    ready: isReady,
    block: "start",
    highlight: true,
  });

  React.useEffect(() => {
    setLoadError(false);
    if (resolvedSystemChunks.has(topic.chunk)) return;
    let cancelled = false;
    void loadSystemChunk(topic.chunk)
      .then(() => {
        if (!cancelled) setChunkTick((tick) => tick + 1);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [topic.chunk]);

  if (ResolvedComponent) {
    return <ResolvedComponent slug={topic.slug} locale={locale} />;
  }

  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-6 py-16 text-center">
        <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("当前专题模块加载失败，请重试。", "Failed to load specification module.")}
        </p>
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => {
            setLoadError(false);
            void loadSystemChunk(topic.chunk)
              .then(() => setChunkTick((tick) => tick + 1))
              .catch(() => setLoadError(true));
          }}
          className="mt-4"
        >
          {t("重新加载", "Retry")}
        </ToneButton>
      </div>
    );
  }

  return <TopicStageFallback />;
}

function UnknownSystemTopic({ slug, locale }: { slug: string; locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-6 py-20 text-center">
      <p className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
        404
      </p>
      <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
        {t("页面不存在", "Page not found")}
      </h1>
      <p className="mt-2 font-mono text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        /system/{slug}
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <ToneButton
          variant="primary"
          size="md"
          render={<PlainLink to={getLocalizedSystemRoute(locale)} />}
        >
          {t("返回系统总览", "System Overview")}
        </ToneButton>
        <ToneButton
          variant="secondary"
          size="md"
          render={<PlainLink to={getLocalizedComponentsRoute(locale)} />}
        >
          {t("浏览组件", "Components")}
        </ToneButton>
      </div>
    </div>
  );
}

function toRouteTitleKey(raw: string): string {
  const url = new URL(raw, window.location.origin);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}|${url.searchParams.get("lang") ?? ""}`;
}

function shouldSyncDocumentTitle(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as Window & { __toneClientNavigated?: boolean };
  if (win.__toneClientNavigated) return true;
  try {
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    if (!navEntry?.name) return true;
    if (toRouteTitleKey(window.location.href) === toRouteTitleKey(navEntry.name)) return false;
    win.__toneClientNavigated = true;
    return true;
  } catch {
    return true;
  }
}

export function SystemPage({ topicSlug }: { topicSlug?: string }): React.ReactElement {
  const { locale } = useGallery();
  const t = useLocaleCopy("system-meta", locale);
  const tCatalog = useLocaleCopy("components-meta", locale);
  const messages = getSiteMessages(locale);
  const { copiedId, copySectionLink } = useCopySectionLink();

  const resolvedTopicSlug = resolveSystemTopicSlug(topicSlug);
  const topic = React.useMemo(
    () => (resolvedTopicSlug ? getSystemTopic(resolvedTopicSlug) : undefined),
    [resolvedTopicSlug]
  );
  const group = topic ? getSystemGroup(topic.group) : undefined;

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    if (!topicSlug) {
      document.title = t("设计系统 ｜ Tone UI", "Design System — Tone UI");
      return;
    }
    if (!topic) {
      document.title = t("未找到页面 ｜ Tone UI", "Not Found — Tone UI");
      return;
    }
    const localizedTitle = t(topic.titleZh, topic.titleEn);
    document.title = t("{titleZh} · 设计系统 ｜ Tone UI", "{titleEn} · Design System — Tone UI", {
      titleZh: localizedTitle,
      titleEn: localizedTitle,
    });
  }, [t, topic, topicSlug]);

  React.useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [topicSlug]);

  const adjacent = React.useMemo(
    () => (topic ? getAdjacentTopics(topic.slug) : { prev: null, next: null }),
    [topic]
  );

  React.useEffect(() => {
    if (!topic) return;
    if (adjacent.prev) preloadSystemTopic(adjacent.prev);
    if (adjacent.next) preloadSystemTopic(adjacent.next);
  }, [adjacent, topic]);

  if (!topicSlug) {
    return (
      <SystemShell onPreloadTopic={preloadSystemTopic}>
        <SystemOverview locale={locale} onPreloadTopic={preloadSystemTopic} />
      </SystemShell>
    );
  }

  if (!topic) {
    return (
      <SystemShell onPreloadTopic={preloadSystemTopic}>
        <div className={CONTENT_DETAIL_COL()}>
          <UnknownSystemTopic slug={topicSlug} locale={locale} />
        </div>
      </SystemShell>
    );
  }

  const systemRoute = getLocalizedSystemRoute(locale);
  const topicRoute = getLocalizedSystemTopicRoute(locale);
  const prevTopic = adjacent.prev;
  const nextTopic = adjacent.next;
  const fallbackCardCls =
    "tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

  return (
    <SystemShell activeTopic={topic} onPreloadTopic={preloadSystemTopic}>
      <div className={CONTENT_DETAIL_COL(true)}>
        <article className="min-w-0 space-y-10">
          <ContentDetailHeader
            breadcrumb={
              <PlainLink
                to={systemRoute}
                search={{ cat: topic.group } as never}
                className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="tone-rtl-flip size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span>{group ? t(group.titleZh, group.titleEn) : topic.group}</span>
              </PlainLink>
            }
            title={t(topic.titleZh, topic.titleEn)}
            actions={
              <ToneButton
                variant="ghost"
                size="sm"
                onClick={() => copySectionLink(undefined, { key: topic.slug })}
                data-topic-permalink={topic.slug}
                aria-label={t("复制本页直达链接", "Copy direct link to this spec")}
                className="tone-touch-target shrink-0 gap-1.5 px-2 sm:px-2.5"
              >
                <span
                  aria-hidden="true"
                  className="icon-swap inline-grid size-3.5 place-items-center"
                >
                  <Link2
                    className="size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={copiedId !== topic.slug}
                  />
                  <Check
                    className="size-3.5 text-[var(--tone-accent)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={copiedId === topic.slug}
                  />
                </span>
                <span className="hidden text-start sm:inline-grid">
                  <span
                    aria-hidden={copiedId === topic.slug || undefined}
                    className={
                      copiedId === topic.slug
                        ? "invisible col-start-1 row-start-1"
                        : "col-start-1 row-start-1"
                    }
                  >
                    {t("复制链接", "Copy link")}
                  </span>
                  <span
                    aria-hidden={copiedId !== topic.slug || undefined}
                    className={
                      copiedId === topic.slug
                        ? "col-start-1 row-start-1"
                        : "invisible col-start-1 row-start-1"
                    }
                  >
                    {t("已复制", "Copied")}
                  </span>
                </span>
              </ToneButton>
            }
          />

          {SHOWCASE_AFTER_BODY.has(topic.slug) ? (
            <>
              <TopicBody topic={topic} locale={locale} />
              <SystemTopicShowcase
                topicSlug={topic.slug}
                locale={locale}
                className="border-t border-[var(--tone-border-subtle)] pt-10"
              />
            </>
          ) : (
            <>
              <SystemTopicShowcase topicSlug={topic.slug} locale={locale} />
              <TopicBody topic={topic} locale={locale} />
            </>
          )}
        </article>

        {topic.related?.length ? (
          <nav
            aria-label={t("关联内容", "Related")}
            className="flex flex-wrap items-center gap-2 border-t border-[var(--tone-border-subtle)] pt-6"
          >
            <span className="me-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
              {t("关联", "Related")}
            </span>
            {topic.related.map((link) => {
              const linkCls =
                "tone-card tone-focus tone-touch-target inline-flex min-h-[34px] cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] transition-[transform,translate,scale,border-color,color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] hover:shadow-[var(--tone-shadow-sm)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";
              if (link.kind === "ai") {
                return (
                  <PlainLink key="ai" to={getLocalizedAiRoute(locale)} className={linkCls}>
                    {messages.nav.ai}
                  </PlainLink>
                );
              }
              const entry = findComponentIndexEntry(link.slug);
              const label = entry ? tCatalog(entry.nameZh, entry.name) : link.slug;
              if (link.kind === "pattern") {
                return (
                  <PlainLink
                    key={`pattern:${link.slug}`}
                    to={getLocalizedPatternDetailRoute(locale)}
                    params={{ name: link.slug }}
                    className={linkCls}
                  >
                    {label}
                  </PlainLink>
                );
              }
              return (
                <PlainLink
                  key={`component:${link.slug}`}
                  to={getLocalizedComponentsRoute(locale) + `/${link.slug}`}
                  className={linkCls}
                >
                  {label}
                </PlainLink>
              );
            })}
          </nav>
        ) : null}

        <ContentPrevNextNav
          ariaLabel={t("上下翻页", "Pagination")}
          prev={
            prevTopic
              ? {
                  label: t("上一篇", "Previous"),
                  title: t(prevTopic.titleZh, prevTopic.titleEn),
                  to: topicRoute,
                  params: { topic: prevTopic.slug },
                  onPointerEnter: () => preloadSystemTopic(prevTopic),
                  onFocus: () => preloadSystemTopic(prevTopic),
                }
              : undefined
          }
          next={
            nextTopic
              ? {
                  label: t("下一篇", "Next"),
                  title: t(nextTopic.titleZh, nextTopic.titleEn),
                  to: topicRoute,
                  params: { topic: nextTopic.slug },
                  onPointerEnter: () => preloadSystemTopic(nextTopic),
                  onFocus: () => preloadSystemTopic(nextTopic),
                }
              : undefined
          }
          prevFallback={
            <PlainLink to={systemRoute} className={`${fallbackCardCls} items-start text-start`}>
              <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                {t("返回", "Back")}
              </span>
              <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {t("总览", "Overview")}
              </span>
            </PlainLink>
          }
          nextFallback={
            <PlainLink to={systemRoute} className={`${fallbackCardCls} items-end text-end`}>
              <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                {t("完成", "Done")}
              </span>
              <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {t("返回总览", "Overview")}
              </span>
            </PlainLink>
          }
        />
      </div>
    </SystemShell>
  );
}
