import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import { TONE_TOTAL_AUDIT_RULE_COUNT, type Locale } from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { SystemTopicIcon } from "@/components/system/system-shell";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type OverviewFilter = "all" | SystemGroupId;

const RADIUS_LABEL: Record<string, string> = {
  none: "0px · round",
  sm: "8 / 12px · G²",
  md: "16 / 22px · G²",
  lg: "20 / 28px · G²",
  full: "26 / 34px · G²",
};

function TopicOverviewItem({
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
      className="tone-focus tone-pressable tone-press-card group flex min-w-0 flex-col justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3.5 shadow-[var(--tone-shadow-card)] transition-[border-color,box-shadow,background-color] duration-[var(--tone-dur-control)] hover:border-[var(--tone-border-strong)] hover:shadow-[var(--tone-shadow-sm)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
    >
      <div className="flex min-w-0 items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <SystemTopicIcon
            name={topic.iconName}
            className="size-4 shrink-0 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
          />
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
      </div>

      <p className="tone-tabular truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {t(topic.specZh, topic.specEn)}
      </p>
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
  const { mode, themeConfig, derivedTheme } = useGallery();
  const [activeGroup, setActiveGroup] = React.useState<OverviewFilter>("all");

  // Always show all 5 groups when navigating to a `#group-*` anchor so deep links never miss.
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const syncHash = () => {
      if (window.location.hash.startsWith("#group-")) {
        setActiveGroup("all");
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const activeVars = mode === "dark" ? derivedTheme.darkVars : derivedTheme.lightVars;
  const groundHex = (
    activeVars["--tone-bg"] ?? (mode === "dark" ? "#0a0a0b" : "#ffffff")
  ).toUpperCase();
  const accentHex = (
    activeVars["--tone-accent"] ?? (mode === "dark" ? "#fafafa" : "#09090b")
  ).toUpperCase();

  const visibleGroups = React.useMemo(
    () =>
      activeGroup === "all"
        ? SYSTEM_GROUPS
        : SYSTEM_GROUPS.filter((group) => group.id === activeGroup),
    [activeGroup]
  );

  const filterOptions = React.useMemo(
    () => [
      { value: "all" as const, label: `${t("全部", "All")} ${SYSTEM_TOPICS.length}` },
      ...SYSTEM_GROUPS.map((group) => ({
        value: group.id as OverviewFilter,
        label: t(group.shortZh, group.shortEn),
      })),
    ],
    [t]
  );

  return (
    <div className="min-w-0 space-y-10">
      <header className="space-y-6">
        <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] leading-[1.12] text-[var(--tone-ink)] sm:text-[length:calc(40px*var(--tone-font-scale,1))]">
          {t("设计系统", "Design System")}
        </h1>

        {/* Live Computed System Parameters — Responds in Real Time to Mode & Theme Studio */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[var(--tone-border-subtle)] py-4 sm:grid-cols-4">
          <div className="min-w-0 space-y-1">
            <dt className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("当前底色 · 强调", "Ground · Accent")}
            </dt>
            <dd className="tone-tabular flex items-center gap-2 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              <span
                aria-hidden="true"
                className="inline-flex size-3.5 shrink-0 overflow-hidden rounded-[4px] border border-[var(--tone-border-strong)]"
              >
                <span className="h-full w-1/2 bg-[var(--tone-bg)]" />
                <span className="h-full w-1/2 bg-[var(--tone-accent)]" />
              </span>
              <span className="truncate">
                {groundHex} · {accentHex}
              </span>
            </dd>
          </div>

          <div className="min-w-0 space-y-1">
            <dt className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("曲率与圆角", "Geometry")}
            </dt>
            <dd className="tone-tabular truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {RADIUS_LABEL[themeConfig.radius] ?? "16 / 22px · G²"}
            </dd>
          </div>

          <div className="min-w-0 space-y-1">
            <dt className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("字阶与密度", "Scale · Density")}
            </dt>
            <dd className="tone-tabular truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {themeConfig.fontSize}px · {themeConfig.density}
            </dd>
          </div>

          <div className="min-w-0 space-y-1">
            <dt className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("自动化门禁", "Compliance Gate")}
            </dt>
            <dd className="tone-tabular truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("{count} 项规则 · ≤ 250ms", "{count} rules · ≤ 250ms", {
                count: TONE_TOTAL_AUDIT_RULE_COUNT,
              })}
            </dd>
          </div>
        </dl>

        <div className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto py-0.5 pe-6 md:[mask-image:none] md:pe-0">
          <ToneSegmentedControl<OverviewFilter>
            ariaLabel={t("筛选规范分组", "Filter specification groups")}
            size="sm"
            locale={locale}
            value={activeGroup}
            onChange={setActiveGroup}
            options={filterOptions}
          />
        </div>
      </header>

      <div className="divide-y divide-[var(--tone-border-subtle)]">
        {visibleGroups.map((group, idx) => {
          const topics = getTopicsByGroup(group.id);
          return (
            <section
              key={group.id}
              id={`group-${group.id}`}
              className={[
                "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-4 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]",
                idx === 0 ? "pb-9" : "py-9 last:pb-0",
              ].join(" ")}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {t(group.titleZh, group.titleEn)}
                </h2>
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {topics.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {topics.map((topic) => (
                  <TopicOverviewItem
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
