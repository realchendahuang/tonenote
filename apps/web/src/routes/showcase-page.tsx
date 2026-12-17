import { ArrowUpRight, GitPullRequest, Mail, MessageSquarePlus } from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import { column } from "@/components/site/frame";
import {
  buildShowcaseMailtoHref,
  buildShowcaseOutboundUrl,
  SHOWCASE_EMAIL,
  SHOWCASE_ISSUE_URL,
  SHOWCASE_PR_EDIT_URL,
  SHOWCASE_PROJECTS,
  type ShowcaseLocalizedText,
  type ShowcaseProject,
} from "@/data/showcase";
import { isChineseLocale, pickLocalized } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

type ShowcaseLocale = "zh" | "en" | "ja";

function toShowcaseLocale(locale: string): ShowcaseLocale {
  if (isChineseLocale(locale)) return "zh";
  if (locale === "ja") return "ja";
  return "en";
}

function readText(locale: ShowcaseLocale, text: ShowcaseLocalizedText): string {
  if (locale === "zh") return text.zh;
  if (locale === "ja") return text.ja ?? text.en;
  return text.en;
}

function ShowcaseCard({
  project,
  mode,
  locale,
  eager = false,
}: {
  project: ShowcaseProject;
  mode: "light" | "dark";
  locale: ShowcaseLocale;
  eager?: boolean;
}) {
  const hasDarkVariant = Boolean(project.preview.dark);
  const src =
    mode === "dark" && project.preview.dark ? project.preview.dark : project.preview.light;
  const href = buildShowcaseOutboundUrl(project.url);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="tone-focus tone-pressable group flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-control)] hover:border-[var(--tone-border-strong)] hover:shadow-[var(--tone-shadow-card)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
        <img
          src={src}
          alt={readText(locale, project.preview.alt)}
          width={1600}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover object-top transition-transform duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] group-hover:scale-[1.015] ${
            !hasDarkVariant ? "dark:brightness-[0.9]" : ""
          }`}
        />
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-baseline gap-2">
            <h2 className="truncate text-[15px] font-semibold text-[var(--tone-ink)]">
              {readText(locale, project.name)}
            </h2>
            <span className="shrink-0 font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
              {project.displayDomain}
            </span>
          </div>
          <p className="truncate text-[14px] text-[var(--tone-ink-muted)]">
            {readText(locale, project.summary)}
          </p>
        </div>

        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-[var(--tone-ink-faint)] transition-[transform,color] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </a>
  );
}

function ComingSoonCard({ locale }: { locale: ShowcaseLocale }) {
  return (
    <a
      href="#submit"
      className="tone-focus group flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] transition-[border-color,background-color] duration-[var(--tone-dur-control)] hover:border-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
    >
      <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-dashed border-[var(--tone-border)] px-6">
        <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
          {pickLocalized(locale, {
            zh: "敬请期待",
            en: "Coming soon",
            ja: "Coming soon",
          })}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0 space-y-0.5">
          <div className="truncate text-[15px] font-medium text-[var(--tone-ink)]">
            {pickLocalized(locale, {
              zh: "虚位以待",
              en: "Submit your project",
              ja: "作品を募集中",
            })}
          </div>
          <p className="truncate text-[14px] text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              zh: "借鉴 Tone 风格的作品均欢迎提交",
              en: "Any project inspired by Tone is welcome",
              ja: "Tone スタイル着想の作品を歓迎",
            })}
          </p>
        </div>

        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </a>
  );
}

export function ShowcasePage() {
  const { locale: rawLocale, mode } = useGallery();
  const locale = toShowcaseLocale(rawLocale);

  React.useEffect(() => {
    document.title = pickLocalized(locale, {
      zh: "作品展 ｜ Tone UI",
      en: "Showcase — Tone UI",
      ja: "ショーケース ｜ Tone UI",
    });
  }, [locale]);

  const mailtoHref = React.useMemo(() => buildShowcaseMailtoHref(locale), [locale]);

  return (
    <main className={`${column} tone-vt-main flex-1 px-6 py-10 sm:px-10 md:py-14`}>
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Clean Two-Column Header (Aligned with AboutPage) */}
        <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--tone-border)] pb-7">
          <div className="space-y-2">
            <h1 className="tone-display-heading text-[36px] text-[var(--tone-ink)] sm:text-[42px]">
              {pickLocalized(locale, {
                zh: "作品展",
                en: "Showcase",
                ja: "ショーケース",
              })}
            </h1>
            <p className="text-[15px] text-[var(--tone-ink-secondary)]">
              {pickLocalized(locale, {
                zh: "使用或借鉴 Tone 风格的作品。",
                en: "Sites and apps inspired by Tone.",
                ja: "Tone スタイルを取り入れた作品集。",
              })}
            </p>
          </div>

          <a
            href={SHOWCASE_ISSUE_URL}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-pressable inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[13.5px] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary),var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-primary-hover)]"
          >
            <span>
              {pickLocalized(locale, {
                zh: "提交作品",
                en: "Submit",
                ja: "応募する",
              })}
            </span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </a>
        </section>

        {/* Quiet 2-Column Gallery */}
        <section
          aria-label={pickLocalized(locale, {
            zh: "作品列表",
            en: "Featured works",
            ja: "掲載作品",
          })}
          className="grid gap-5 md:grid-cols-2"
        >
          {SHOWCASE_PROJECTS.map((project, index) => (
            <ShowcaseCard
              key={project.slug}
              project={project}
              mode={mode}
              locale={locale}
              eager={index < 4}
            />
          ))}
          <ComingSoonCard locale={locale} />
        </section>

        {/* Compact Hairline Submission Channels (Aligned with AboutPage Links) */}
        <section id="submit" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
              {pickLocalized(locale, {
                zh: "提交作品",
                en: "Submit",
                ja: "応募",
              })}
            </h2>
            <p className="text-[14px] text-[var(--tone-ink-muted)]">
              {pickLocalized(locale, {
                zh: "不限技术栈 · 附带 ?ref=tonenote 导流",
                en: "Any stack · Attributed ?ref=tonenote links",
                ja: "技術スタック不問 · ?ref=tonenote 付き",
              })}
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border-subtle)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:grid-cols-3">
            <a
              href={SHOWCASE_ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <MessageSquarePlus
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                    GitHub Issue
                  </span>
                  <span className="block truncate text-[13px] text-[var(--tone-ink-muted)]">
                    {pickLocalized(locale, {
                      zh: "填表提交",
                      en: "Issue form",
                      ja: "フォーム応募",
                    })}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>

            <a
              href={SHOWCASE_PR_EDIT_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <GitPullRequest
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                    Pull Request
                  </span>
                  <span className="block truncate font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
                    data/showcase.ts
                  </span>
                </div>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>

            <div className="flex items-center justify-between gap-2 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]">
              <a
                href={mailtoHref}
                className="tone-focus flex min-w-0 flex-1 items-center gap-3 rounded-[var(--tone-radius-sm)]"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                    {pickLocalized(locale, { zh: "邮箱投稿", en: "Email", ja: "メール" })}
                  </span>
                  <span className="block truncate font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
                    {SHOWCASE_EMAIL}
                  </span>
                </div>
              </a>
              <SiteCopyButton text={SHOWCASE_EMAIL} locale={rawLocale} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
