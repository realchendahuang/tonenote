import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { ArrowLeft, ArrowRight, Check, Link2 } from "lucide-react";
import * as React from "react";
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
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import {
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const SHOWCASE_AFTER_BODY = new Set<string>([
  "settings",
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
    case "inputs":
      return importWithRetry(() =>
        import("@/components/system/group-inputs").then((m) => m.InputsGroupTopic)
      );
    case "patterns-core":
      return importWithRetry(() =>
        import("@/components/system/group-patterns-core").then((m) => m.PatternsCoreGroupTopic)
      );
    case "patterns-flow":
      return importWithRetry(() =>
        import("@/components/system/group-patterns-flow").then((m) => m.PatternsFlowGroupTopic)
      );
    case "resilience":
      return importWithRetry(() =>
        import("@/components/system/group-resilience").then((m) => m.ResilienceGroupTopic)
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

function getTopicChunkIds(topic: SystemTopic): SystemChunkId[] {
  const chunks = new Set<SystemChunkId>([topic.chunk]);
  if (topic.extraSections) {
    for (const sec of topic.extraSections) {
      chunks.add(sec.chunk);
    }
  }
  return Array.from(chunks);
}

function preloadSystemTopic(topic: SystemTopic): void {
  for (const chunk of getTopicChunkIds(topic)) {
    void loadSystemChunk(chunk).catch(() => {});
  }
  void preloadSystemTopicScenes(topic.slug).catch(() => {});
}

export async function preloadSystemPrerenderData(topicSlug?: string): Promise<void> {
  const resolvedSlug = resolveSystemTopicSlug(topicSlug);
  if (!resolvedSlug) return;
  const topic = getSystemTopic(resolvedSlug);
  if (!topic) return;
  await Promise.all([
    ...getTopicChunkIds(topic).map((chunk) => loadSystemChunk(chunk)),
    preloadSystemTopicScenes(topic.slug),
  ]);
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

  const requiredChunks = React.useMemo(() => getTopicChunkIds(topic), [topic]);
  const allReady = requiredChunks.every((chunk) => resolvedSystemChunks.has(chunk));
  const ResolvedComponent = resolvedSystemChunks.get(topic.chunk);

  useHashScrollSync({
    ready: allReady,
    block: "start",
    highlight: true,
  });

  React.useEffect(() => {
    setLoadError(false);
    const missing = requiredChunks.filter((chunk) => !resolvedSystemChunks.has(chunk));
    if (missing.length === 0) return;
    let cancelled = false;
    void Promise.all(missing.map((chunk) => loadSystemChunk(chunk)))
      .then(() => {
        if (!cancelled) setChunkTick((tick) => tick + 1);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [requiredChunks]);

  if (allReady && ResolvedComponent) {
    if (!topic.extraSections?.length) {
      return <ResolvedComponent slug={topic.slug} locale={locale} />;
    }
    const extraNodes = topic.extraSections.map((sec) => {
      const ExtraComp = resolvedSystemChunks.get(sec.chunk);
      return ExtraComp ? (
        <ExtraComp key={`${sec.chunk}:${sec.slug}`} slug={sec.slug} locale={locale} embedded />
      ) : null;
    });
    return (
      <ResolvedComponent slug={topic.slug} locale={locale}>
        {extraNodes}
      </ResolvedComponent>
    );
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
            const missing = requiredChunks.filter((chunk) => !resolvedSystemChunks.has(chunk));
            void Promise.all(missing.map((chunk) => loadSystemChunk(chunk)))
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
    "tone-focus tone-hover-card group flex min-h-[44px] min-w-0 flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-subtle)]";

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
              <span className="flex items-center gap-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                <ArrowLeft
                  aria-hidden="true"
                  className="tone-rtl-flip size-3.5 transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span>{t("返回", "Back")}</span>
              </span>
              <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {t("总览", "Overview")}
              </span>
            </PlainLink>
          }
          nextFallback={
            <PlainLink to={systemRoute} className={`${fallbackCardCls} items-end text-end`}>
              <span className="flex items-center gap-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                <span>{t("完成", "Done")}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="tone-rtl-flip size-3.5 transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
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
