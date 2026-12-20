import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneToggleGroup } from "@registry/systems/brands/tone/modules/ui/toggle-group";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, ChevronDown, LayoutGrid } from "lucide-react";
import * as React from "react";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_GROUP_LABEL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentResetButton,
  ContentShell,
  ContentStickyBar,
} from "@/components/site/content-shell";
import {
  AI_FLAGSHIP_PROMPT,
  AI_MACHINE_LINKS,
  AI_PROMPT_GROUPS,
  AI_PROMPT_ITEMS,
  resolvePromptLocale,
  type AiPromptGroupId,
  type AiPromptItem,
} from "@/data/ai-prompts";
import { useLocaleCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

type PromptFilter = "all" | AiPromptGroupId;

interface PromptRowProps {
  readonly item: AiPromptItem;
  readonly locale: Locale;
  readonly toneCopyLocale: "zh" | "en";
  readonly selectedOptionId: string;
  readonly isExpanded: boolean;
  readonly onOptionChange: (optionId: string) => void;
  readonly onToggleExpand: () => void;
}

function PromptRow({
  item,
  locale,
  toneCopyLocale,
  selectedOptionId,
  isExpanded,
  onOptionChange,
  onToggleExpand,
}: PromptRowProps) {
  const t = useLocaleCopy("ai", locale);
  const title = t(item.zhTitle, item.enTitle);
  const isEnglishPrompt = resolvePromptLocale(locale) === "en";
  const promptDir = isEnglishPrompt ? "ltr" : undefined;
  const fullPrompt = item.buildPrompt(locale, selectedOptionId);
  const newlineIdx = fullPrompt.indexOf("\n");
  const firstLine = newlineIdx >= 0 ? fullPrompt.slice(0, newlineIdx) : fullPrompt;
  const restLines = newlineIdx >= 0 ? fullPrompt.slice(newlineIdx + 1) : "";
  const panelId = `ai-prompt-body-${item.id}`;
  const hasOptions = Boolean(item.options && item.options.length > 0);

  return (
    <li className="min-w-0 py-5">
      <div className="flex min-w-0 items-start justify-between gap-4">
        <h3 className="min-w-0 flex-1 pt-1 text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.4] font-medium text-[var(--tone-ink)]">
          {title}
        </h3>
        <ToneCopyButton
          value={fullPrompt}
          variant="secondary"
          size="sm"
          label={t("复制", "Copy")}
          copiedLabel={t("已复制", "Copied")}
          locale={toneCopyLocale}
          className="tone-touch-target shrink-0"
        />
      </div>

      {hasOptions && item.options ? (
        <div className="mt-2.5 min-w-0">
          {item.optionControl === "toggle-group" ? (
            <ToneToggleGroup
              ariaLabel={title}
              size="sm"
              multiple={false}
              locale={toneCopyLocale}
              value={[selectedOptionId]}
              onValueChange={(next) => {
                const picked = next[0];
                if (picked) onOptionChange(picked);
              }}
              className="flex flex-wrap items-center gap-1"
              items={item.options.map((opt) => ({
                value: opt.id,
                label: t(opt.zhLabel, opt.enLabel),
              }))}
            />
          ) : (
            <div className="tone-no-scrollbar tone-scroll-fade-r -mx-2 -my-1 max-w-[calc(100%+1rem)] overflow-x-auto px-2 py-1 pe-6 sm:mx-0 sm:my-0 sm:max-w-full sm:overflow-visible sm:[mask-image:none] sm:p-0">
              <ToneSegmentedControl<string>
                ariaLabel={title}
                size="sm"
                locale={toneCopyLocale}
                value={selectedOptionId}
                onChange={onOptionChange}
                className="sm:flex-wrap"
                options={item.options.map((opt) => ({
                  value: opt.id,
                  label: t(opt.zhLabel, opt.enLabel),
                }))}
              />
            </div>
          )}
        </div>
      ) : null}

      <div className="mt-2.5 flex min-w-0 items-start justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3">
        <div className="min-w-0 flex-1">
          <p
            dir={promptDir}
            className={`m-0 text-start text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.65] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)] [unicode-bidi:isolate] ${
              isExpanded ? "" : "line-clamp-2"
            }`}
          >
            {firstLine}
          </p>
          {restLines ? (
            <ToneCollapse id={panelId} open={isExpanded}>
              <pre
                dir={promptDir}
                className="m-0 pt-2 text-start font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.68] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] [unicode-bidi:isolate]"
              >
                {restLines}
              </pre>
            </ToneCollapse>
          ) : null}
        </div>

        {restLines ? (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={onToggleExpand}
            className="tone-focus tone-touch-target inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{isExpanded ? t("收起", "Collapse") : t("展开全文", "Show full")}</span>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              absoluteStrokeWidth
              className={`size-3.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        ) : null}
      </div>
    </li>
  );
}

export function AiPage() {
  const { locale } = useGallery();
  const t = useLocaleCopy("ai", locale);

  const [selectedGroup, setSelectedGroup] = React.useState<PromptFilter>("all");
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});
  const [expandedIds, setExpandedIds] = React.useState<ReadonlySet<string>>(() => new Set());

  const toneCopyLocale: "zh" | "en" = locale === "zh" || locale === "zh-tw" ? "zh" : "en";
  const isEnglishPrompt = resolvePromptLocale(locale) === "en";
  const promptDir = isEnglishPrompt ? "ltr" : undefined;

  React.useEffect(() => {
    document.title = t("给 AI 用 ｜ Tone UI", "For AI — Tone UI");
  }, [t]);

  const flagshipTitle = t(AI_FLAGSHIP_PROMPT.zhTitle, AI_FLAGSHIP_PROMPT.enTitle);
  const flagshipPrompt = AI_FLAGSHIP_PROMPT.buildPrompt(
    locale,
    AI_FLAGSHIP_PROMPT.defaultOptionId ?? ""
  );

  const visibleGroups =
    selectedGroup === "all"
      ? AI_PROMPT_GROUPS
      : AI_PROMPT_GROUPS.filter((group) => group.id === selectedGroup);

  const showFlagship = selectedGroup === "all" || selectedGroup === "start";

  const scrollStageTopIfPast = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("ai-stage");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 110) {
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant";
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const handleGroupChange = React.useCallback(
    (next: PromptFilter) => {
      setSelectedGroup(next);
      window.requestAnimationFrame(scrollStageTopIfPast);
    },
    [scrollStageTopIfPast]
  );

  const getOptionId = (item: AiPromptItem) =>
    selectedOptions[item.id] ?? item.defaultOptionId ?? item.options?.[0]?.id ?? "";

  const sidebar = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <nav aria-label={t("AI", "For AI")} className={CONTENT_SIDEBAR_NAV}>
        <button
          type="button"
          onClick={() => handleGroupChange("all")}
          aria-current={selectedGroup === "all" ? "true" : undefined}
          className={`${CONTENT_SIDEBAR_ROW(selectedGroup === "all")} cursor-pointer`}
        >
          <LayoutGrid
            aria-hidden="true"
            className={[
              "size-3.5 shrink-0",
              selectedGroup === "all"
                ? "text-[var(--tone-accent)]"
                : "text-[var(--tone-ink-muted)]",
            ].join(" ")}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className="truncate">{t("全部", "All")}</span>
        </button>

        <div className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
          {AI_PROMPT_GROUPS.map((group) => {
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleGroupChange(group.id)}
                aria-current={active ? "true" : undefined}
                className={`${CONTENT_SIDEBAR_ROW(active)} cursor-pointer`}
              >
                <span className="min-w-0 flex-1 truncate">{t(group.zhTitle, group.enTitle)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 border-t border-[var(--tone-border-subtle)] pt-3">
          <div className={CONTENT_SIDEBAR_GROUP_LABEL}>
            {t("机器可读端点", "Machine-readable endpoints")}
          </div>
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {AI_MACHINE_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={CONTENT_SIDEBAR_ROW(false)}
                >
                  <span
                    dir="ltr"
                    className="min-w-0 flex-1 truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]"
                  >
                    {link.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="tone-rtl-flip size-3 shrink-0 text-[var(--tone-ink-faint)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );

  return (
    <ContentShell sidebar={sidebar}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={t("AI", "For AI")} />

        <ContentStickyBar
          trailing={
            selectedGroup !== "all" ? (
              <ContentResetButton locale={locale} onClick={() => handleGroupChange("all")} />
            ) : null
          }
        >
          <ToneSegmentedControl<PromptFilter>
            ariaLabel={t("筛选指令分类", "Filter prompt category")}
            size="sm"
            locale={toneCopyLocale}
            value={selectedGroup}
            onChange={handleGroupChange}
            className="tone-no-scrollbar tone-scroll-fade-r -mx-2 -my-1 max-w-[calc(100%+1rem)] flex-nowrap overflow-x-auto px-2 py-1 pe-6 sm:mx-0 sm:my-0 sm:max-w-full sm:flex-wrap sm:overflow-visible sm:[mask-image:none] sm:p-0 sm:pe-0 max-sm:[&_button]:px-2.5"
            options={[
              { value: "all", label: t("全部", "All") },
              ...AI_PROMPT_GROUPS.map((group) => ({
                value: group.id,
                label: t(group.zhTitle, group.enTitle),
              })),
            ]}
          />
        </ContentStickyBar>

        {/* ── Active Stage ── */}
        <div
          id="ai-stage"
          className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] space-y-8 pb-12"
        >
          {/* 1. Flagship Hero Card — Single Primary CTA */}
          {showFlagship ? (
            <section
              aria-labelledby="ai-flagship-heading"
              className="min-w-0 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="ai-flagship-heading"
                  className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                >
                  {flagshipTitle}
                </h2>
                <ToneCopyButton
                  value={flagshipPrompt}
                  variant="primary"
                  size="sm"
                  label={t("复制 Prompt", "Copy Prompt")}
                  copiedLabel={t("已复制", "Copied")}
                  locale={toneCopyLocale}
                  className="tone-touch-target w-full shrink-0 sm:w-auto"
                />
              </div>

              <div className="mt-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
                <pre
                  dir={promptDir}
                  className="m-0 text-start font-sans text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.68] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] [unicode-bidi:isolate]"
                >
                  {flagshipPrompt}
                </pre>
              </div>
            </section>
          ) : null}

          {/* 2. Flat Editorial Prompt Sections */}
          <div className="min-w-0 space-y-10">
            {visibleGroups.map((group) => {
              const groupItems = AI_PROMPT_ITEMS.filter((item) => item.group === group.id);
              const headingId = `ai-group-${group.id}`;
              return (
                <section
                  key={group.id}
                  id={`ai-section-${group.id}`}
                  aria-labelledby={selectedGroup === "all" ? headingId : undefined}
                  aria-label={selectedGroup === "all" ? undefined : t(group.zhTitle, group.enTitle)}
                  className="min-w-0"
                >
                  {selectedGroup === "all" ? (
                    <h2
                      id={headingId}
                      className="mb-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                    >
                      {t(group.zhTitle, group.enTitle)}
                    </h2>
                  ) : null}

                  <ul
                    className={`m-0 list-none divide-y divide-[var(--tone-border-subtle)] p-0 ${
                      selectedGroup === "all" ? "border-t border-[var(--tone-border-subtle)]" : ""
                    }`}
                  >
                    {groupItems.map((item) => (
                      <PromptRow
                        key={item.id}
                        item={item}
                        locale={locale}
                        toneCopyLocale={toneCopyLocale}
                        selectedOptionId={getOptionId(item)}
                        isExpanded={expandedIds.has(item.id)}
                        onOptionChange={(optionId) =>
                          setSelectedOptions((prev) => ({ ...prev, [item.id]: optionId }))
                        }
                        onToggleExpand={() =>
                          setExpandedIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(item.id)) next.delete(item.id);
                            else next.add(item.id);
                            return next;
                          })
                        }
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* 3. Mobile Machine-Endpoints Strip (desktop displays these in left sidebar) */}
          <footer className="border-t border-[var(--tone-border)] pt-6 lg:hidden">
            <nav aria-label={t("机器可读端点", "Machine-readable endpoints")}>
              <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2 p-0">
                {AI_MACHINE_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{link.label}</span>
                      {link.external ? (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 shrink-0"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </footer>
        </div>
      </article>
    </ContentShell>
  );
}
