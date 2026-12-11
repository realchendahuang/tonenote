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
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";

function TopicOverviewCard({ topic, locale }: { topic: SystemTopic; locale: Locale }) {
  const isZh = locale === "zh";

  return (
    <Link
      to={getLocalizedSystemTopicRoute(locale)}
      params={{ topic: topic.slug }}
      className="tone-focus group flex min-w-0 items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-5 py-4 transition-colors duration-[var(--tone-dur-control)] hover:bg-[var(--tone-bg-subtle)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <SystemTopicIcon
          name={topic.iconName}
          className="size-[17px] shrink-0 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-control)] group-hover:text-[var(--tone-ink)]"
        />
        <h3 className="truncate text-[14.5px] font-medium tracking-[-0.012em] text-[var(--tone-ink)]">
          {isZh ? topic.titleZh : topic.titleEn}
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

export function SystemOverview({ locale }: { locale: Locale }): React.ReactElement {
  const isZh = locale === "zh";

  return (
    <div className="min-w-0 space-y-12">
      <header className="space-y-4">
        <h1 className="tone-display-heading text-[32px] leading-[1.12] tracking-[-0.026em] text-[var(--tone-ink)] sm:text-[40px]">
          {isZh ? "设计系统" : "Design System"}
        </h1>

        <nav
          aria-label={isZh ? "分组跳转" : "Jump to group"}
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {SYSTEM_GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#group-${group.id}`}
              className="tone-focus rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {isZh ? group.titleZh : group.titleEn}
            </a>
          ))}
        </nav>
      </header>

      <div className="space-y-12">
        {SYSTEM_GROUPS.map((group) => {
          const topics = getTopicsByGroup(group.id);
          return (
            <section
              key={group.id}
              id={`group-${group.id}`}
              className="min-w-0 scroll-mt-24 space-y-4"
            >
              <h2 className="text-[18px] font-semibold tracking-[-0.016em] text-[var(--tone-ink)]">
                {isZh ? group.titleZh : group.titleEn}
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {topics.map((topic) => (
                  <TopicOverviewCard key={topic.slug} topic={topic} locale={locale} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
