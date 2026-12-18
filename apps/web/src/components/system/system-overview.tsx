import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { SystemTopicIcon } from "@/components/system/system-shell";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";

function TopicOverviewCard({
  topic,
  locale,
  onPreloadTopic,
}: {
  topic: SystemTopic;
  locale: Locale;
  onPreloadTopic?: (topic: SystemTopic) => void;
}) {
  const t = useLocaleCopy("system-meta", locale);

  return (
    <Link
      to={getLocalizedSystemTopicRoute(locale)}
      params={{ topic: topic.slug }}
      onPointerEnter={() => onPreloadTopic?.(topic)}
      onFocus={() => onPreloadTopic?.(topic)}
      className="tone-focus tone-pressable tone-press-card group flex min-w-0 items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] px-4 py-3.5 shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-subtle)] transition-[box-shadow,background-color] duration-[var(--tone-dur-control)] hover:shadow-[var(--tone-shadow-card)] hover:ring-[var(--tone-border-strong)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-control)] group-hover:bg-[var(--tone-bg-stage)] group-hover:text-[var(--tone-ink)]">
          <SystemTopicIcon name={topic.iconName} className="size-4 shrink-0" />
        </span>
        <h3 className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t(topic.titleZh, topic.titleEn)}
        </h3>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="tone-hover-reveal size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-[translate,transform,opacity,color] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]"
        strokeWidth={1.5}
        absoluteStrokeWidth
      />
    </Link>
  );
}

export function SystemOverview({
  locale,
  onPreloadTopic,
}: {
  locale: Locale;
  onPreloadTopic?: (topic: SystemTopic) => void;
}): React.ReactElement {
  const t = useLocaleCopy("system-meta", locale);

  return (
    <div className="min-w-0 space-y-11">
      <header className="space-y-5">
        <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] leading-[1.12] text-[var(--tone-ink)] sm:text-[length:calc(40px*var(--tone-font-scale,1))]">
          {t("设计系统", "Design System")}
        </h1>

        <nav
          aria-label={t("分组跳转", "Jump to group")}
          className="flex flex-wrap items-center gap-2"
        >
          {SYSTEM_GROUPS.map((group) => {
            const count = getTopicsByGroup(group.id).length;
            return (
              <a
                key={group.id}
                href={`#group-${group.id}`}
                className="tone-focus tone-pressable inline-flex h-8 items-center gap-2 rounded-full bg-[var(--tone-bg-surface)] px-3.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-subtle)] transition-[color,box-shadow,background-color] duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:ring-[var(--tone-border-strong)]"
              >
                <span>{t(group.titleZh, group.titleEn)}</span>
                <span className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {count}
                </span>
              </a>
            );
          })}
        </nav>
      </header>

      <div className="divide-y divide-[var(--tone-border-subtle)]">
        {SYSTEM_GROUPS.map((group, idx) => {
          const topics = getTopicsByGroup(group.id);
          return (
            <section
              key={group.id}
              id={`group-${group.id}`}
              className={[
                "min-w-0 scroll-mt-24 space-y-4",
                idx === 0 ? "pb-9" : "py-9 last:pb-0",
              ].join(" ")}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {t(group.titleZh, group.titleEn)}
                </h2>
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {String(topics.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {topics.map((topic) => (
                  <TopicOverviewCard
                    key={topic.slug}
                    topic={topic}
                    locale={locale}
                    onPreloadTopic={onPreloadTopic}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
