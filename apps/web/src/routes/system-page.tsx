import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { SystemOverview } from "@/components/system/system-overview";
import { SystemShell } from "@/components/system/system-shell";
import {
  getAdjacentTopics,
  getSystemGroup,
  getSystemTopic,
  type SystemTopic,
} from "@/components/system/system-topics";
import { isChineseLocale } from "@/lib/i18n";
import { getLocalizedComponentsRoute, getLocalizedSystemRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type SystemTopicComponent = React.ComponentType<{ slug: string; locale: Locale }>;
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

function preloadSystemTopic(topic: SystemTopic): void {
  void loadSystemChunk(topic.chunk).catch(() => {});
}

function resolveSystemTopicSlug(topicSlug?: string): string | undefined {
  if (!topicSlug) return undefined;
  return topicSlug === "inputs" ? "states" : topicSlug;
}

export async function preloadSystemPrerenderData(topicSlug?: string): Promise<void> {
  const resolvedSlug = resolveSystemTopicSlug(topicSlug);
  if (!resolvedSlug) return;
  const topic = getSystemTopic(resolvedSlug);
  if (!topic) return;
  await loadSystemChunk(topic.chunk);
}

function TopicStageFallback() {
  return (
    <div role="status" aria-label="Loading specification" className="space-y-6">
      <div className="tone-skeleton h-[320px] rounded-[var(--tone-radius-xl)]" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="tone-skeleton h-[180px] rounded-[var(--tone-radius-xl)] lg:col-span-7" />
        <div className="tone-skeleton h-[180px] rounded-[var(--tone-radius-xl)] lg:col-span-5" />
      </div>
    </div>
  );
}

function TopicBody({ topic, locale }: { topic: SystemTopic; locale: Locale }) {
  const [, setChunkTick] = React.useState(0);
  const [loadError, setLoadError] = React.useState(false);
  const ResolvedComponent = resolvedSystemChunks.get(topic.chunk);

  React.useEffect(() => {
    setLoadError(false);
    if (resolvedSystemChunks.has(topic.chunk)) return;
    let cancelled = false;
    void loadSystemChunk(topic.chunk)
      .then(() => {
        if (!cancelled) setChunkTick((t) => t + 1);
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
    const isZh = isChineseLocale(locale);
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-6 py-16 text-center">
        <p className="text-[14px] text-[var(--tone-ink-muted)]">
          {isZh ? "当前专题模块加载失败，请重试。" : "Failed to load specification module."}
        </p>
        <ToneButton
          size="sm"
          variant="secondary"
          onClick={() => {
            setLoadError(false);
            void loadSystemChunk(topic.chunk)
              .then(() => setChunkTick((t) => t + 1))
              .catch(() => setLoadError(true));
          }}
          className="mt-4"
        >
          {isZh ? "重新加载" : "Retry"}
        </ToneButton>
      </div>
    );
  }

  return <TopicStageFallback />;
}

function UnknownSystemTopic({ slug, locale }: { slug: string; locale: Locale }) {
  const isZh = isChineseLocale(locale);
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-6 py-20 text-center">
      <p className="tone-tabular text-[14px] font-medium text-[var(--tone-ink-muted)]">404</p>
      <h1 className="tone-display-heading mt-2 text-[28px] leading-[1.15] text-[var(--tone-ink)] sm:text-[34px]">
        {isZh ? "页面不存在" : "Page not found"}
      </h1>
      <p className="mt-2 font-mono text-[14px] text-[var(--tone-ink-muted)]">/system/{slug}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to={getLocalizedSystemRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
        >
          {isZh ? "返回系统总览" : "System Overview"}
        </Link>
        <Link
          to={getLocalizedComponentsRoute(locale)}
          className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {isZh ? "浏览组件" : "Components"}
        </Link>
      </div>
    </div>
  );
}

export function SystemPage({ topicSlug }: { topicSlug?: string }): React.ReactElement {
  const { locale } = useGallery();
  const isZh = isChineseLocale(locale);

  const resolvedTopicSlug = resolveSystemTopicSlug(topicSlug);
  const topic = React.useMemo(
    () => (resolvedTopicSlug ? getSystemTopic(resolvedTopicSlug) : undefined),
    [resolvedTopicSlug]
  );
  const group = topic ? getSystemGroup(topic.group) : undefined;

  React.useEffect(() => {
    if (!topicSlug) {
      document.title = isZh ? "设计系统 ｜ Tone UI" : "Design System — Tone UI";
      return;
    }
    if (!topic) {
      document.title = isZh ? "未找到页面 ｜ Tone UI" : "Not Found — Tone UI";
      return;
    }
    document.title = isZh
      ? `${topic.titleZh} · 设计系统 ｜ Tone UI`
      : `${topic.titleEn} · Design System — Tone UI`;
  }, [isZh, topic, topicSlug]);

  React.useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [topicSlug]);

  React.useEffect(() => {
    if (!topic) return;
    const { prev, next } = getAdjacentTopics(topic.slug);
    if (prev) preloadSystemTopic(prev);
    if (next) preloadSystemTopic(next);
  }, [topic]);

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
        <UnknownSystemTopic slug={topicSlug} locale={locale} />
      </SystemShell>
    );
  }

  return (
    <SystemShell activeTopic={topic} onPreloadTopic={preloadSystemTopic}>
      <article className="min-w-0 space-y-10">
        <header className="space-y-2.5">
          <Link
            to={getLocalizedSystemRoute(locale)}
            hash={`group-${topic.group}`}
            className="tone-focus inline-flex items-center text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
          >
            {group ? (isZh ? group.titleZh : group.titleEn) : topic.group}
          </Link>

          <h1 className="tone-display-heading text-[32px] text-[var(--tone-ink)] sm:text-[40px]">
            {isZh ? topic.titleZh : topic.titleEn}
          </h1>
        </header>

        <TopicBody topic={topic} locale={locale} />
      </article>
    </SystemShell>
  );
}
