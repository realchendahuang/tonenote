import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { SystemOverview } from "@/components/system/system-overview";
import { SystemShell } from "@/components/system/system-shell";
import {
  getSystemGroup,
  getSystemTopic,
  type SystemTopic,
} from "@/components/system/system-topics";
import { getLocalizedComponentsRoute, getLocalizedSystemRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const BrandGroupTopic = React.lazy(() =>
  import("@/components/system/group-brand").then((m) => ({ default: m.BrandGroupTopic }))
);
const FoundationsCoreGroupTopic = React.lazy(() =>
  import("@/components/system/group-foundations-core").then((m) => ({
    default: m.FoundationsCoreGroupTopic,
  }))
);
const FoundationsCraftGroupTopic = React.lazy(() =>
  import("@/components/system/group-foundations-craft").then((m) => ({
    default: m.FoundationsCraftGroupTopic,
  }))
);
const InputsGroupTopic = React.lazy(() =>
  import("@/components/system/group-inputs").then((m) => ({ default: m.InputsGroupTopic }))
);
const PatternsCoreGroupTopic = React.lazy(() =>
  import("@/components/system/group-patterns-core").then((m) => ({
    default: m.PatternsCoreGroupTopic,
  }))
);
const PatternsFlowGroupTopic = React.lazy(() =>
  import("@/components/system/group-patterns-flow").then((m) => ({
    default: m.PatternsFlowGroupTopic,
  }))
);
const ResilienceGroupTopic = React.lazy(() =>
  import("@/components/system/group-resilience").then((m) => ({ default: m.ResilienceGroupTopic }))
);
const PrimitivesLocaleProvider = React.lazy(() =>
  import("@registry/systems/brands/tone/primitives").then((m) => ({
    default: m.ToneLocaleProvider,
  }))
);

function TopicStageFallback() {
  return (
    <div role="status" aria-label="Loading specification" className="space-y-6">
      <div className="h-[320px] animate-pulse rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="h-[180px] animate-pulse rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] lg:col-span-7" />
        <div className="h-[180px] animate-pulse rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] lg:col-span-5" />
      </div>
    </div>
  );
}

function TopicBody({ topic, locale }: { topic: SystemTopic; locale: Locale }) {
  switch (topic.chunk) {
    case "brand":
      return <BrandGroupTopic slug={topic.slug} locale={locale} />;
    case "foundations-core":
      return <FoundationsCoreGroupTopic slug={topic.slug} locale={locale} />;
    case "foundations-craft":
      return <FoundationsCraftGroupTopic slug={topic.slug} locale={locale} />;
    case "inputs":
      return <InputsGroupTopic slug={topic.slug} locale={locale} />;
    case "patterns-core":
      return <PatternsCoreGroupTopic slug={topic.slug} locale={locale} />;
    case "patterns-flow":
      return <PatternsFlowGroupTopic slug={topic.slug} locale={locale} />;
    case "resilience":
      return <ResilienceGroupTopic slug={topic.slug} locale={locale} />;
  }
}

function UnknownSystemTopic({ slug, locale }: { slug: string; locale: Locale }) {
  const isZh = locale === "zh";
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-6 py-20 text-center">
      <p className="text-[13px] font-medium text-[var(--tone-ink-faint)]">404</p>
      <h1 className="site-display mt-2 text-[28px] leading-[1.15] text-[var(--site-fg)] sm:text-[34px]">
        {isZh ? "没有找到这一页" : "Page not found"}
      </h1>
      <p className="mt-2 font-mono text-[13px] text-[var(--tone-ink-muted)]">/system/{slug}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to={getLocalizedSystemRoute(locale)}
          className="inline-flex h-9 press items-center rounded-[var(--tone-radius-md)] bg-[var(--site-fg)] px-4 text-[length:var(--text-ui)] font-medium text-[var(--site-bg)] hover:opacity-90"
        >
          {isZh ? "返回系统总览" : "System Overview"}
        </Link>
        <Link
          to={getLocalizedComponentsRoute(locale)}
          className="inline-flex h-9 press items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--text-ui)] font-medium text-[var(--site-fg)] hover:bg-[var(--site-muted)]"
        >
          {isZh ? "浏览组件" : "Components"}
        </Link>
      </div>
    </div>
  );
}

export function SystemPage({ topicSlug }: { topicSlug?: string }): React.ReactElement {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const topic = React.useMemo(
    () => (topicSlug ? getSystemTopic(topicSlug) : undefined),
    [topicSlug]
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
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [topicSlug]);

  if (!topicSlug) {
    return (
      <SystemShell>
        <SystemOverview locale={locale} />
      </SystemShell>
    );
  }

  if (!topic) {
    return (
      <SystemShell>
        <UnknownSystemTopic slug={topicSlug} locale={locale} />
      </SystemShell>
    );
  }

  return (
    <SystemShell activeTopic={topic}>
      <article className="min-w-0 space-y-10">
        <header className="space-y-2.5">
          <Link
            to={getLocalizedSystemRoute(locale)}
            hash={`group-${topic.group}`}
            className="tone-focus inline-flex items-center text-[13px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
          >
            {group ? (isZh ? group.titleZh : group.titleEn) : topic.group}
          </Link>

          <h1 className="site-display text-[32px] leading-[1.12] tracking-[-0.028em] text-[var(--site-fg)] sm:text-[40px]">
            {isZh ? topic.titleZh : topic.titleEn}
          </h1>
        </header>

        <React.Suspense fallback={<TopicStageFallback />}>
          <PrimitivesLocaleProvider locale={locale}>
            <TopicBody topic={topic} locale={locale} />
          </PrimitivesLocaleProvider>
        </React.Suspense>
      </article>
    </SystemShell>
  );
}
