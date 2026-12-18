import type { Locale } from "@tonenote/core";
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
  type ShowcaseProject,
} from "@/data/showcase";
import { pickLocalized } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

function ShowcaseCard({
  project,
  mode,
  locale,
  eager = false,
}: {
  project: ShowcaseProject;
  mode: "light" | "dark";
  locale: Locale;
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
          alt={pickLocalized(locale, project.preview.alt)}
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
            <h2 className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {pickLocalized(locale, project.name)}
            </h2>
            <span className="shrink-0 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {project.displayDomain}
            </span>
          </div>
          <p className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, project.summary)}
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

function ComingSoonCard({ locale }: { locale: Locale }) {
  return (
    <a
      href="#submit"
      className="tone-focus group flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] transition-[border-color,background-color] duration-[var(--tone-dur-control)] hover:border-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
    >
      <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-dashed border-[var(--tone-border)] px-6">
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {pickLocalized(locale, {
            en: "Coming soon",
            zh: "敬请期待",
            "zh-tw": "敬請期待",
            ja: "Coming soon",
            ko: "준비 중",
            fr: "Bientôt disponible",
            de: "Demnächst",
            es: "Próximamente",
            pt: "Em breve",
            ar: "قريباً",
          })}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0 space-y-0.5">
          <div className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {pickLocalized(locale, {
              en: "Submit your project",
              zh: "虚位以待",
              "zh-tw": "虛位以待",
              ja: "作品を募集中",
              ko: "프로젝트 제출하기",
              fr: "Soumettre votre projet",
              de: "Projekt einreichen",
              es: "Envía tu proyecto",
              pt: "Envie seu projeto",
              ar: "قدّم مشروعك",
            })}
          </div>
          <p className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              en: "Any project inspired by Tone is welcome",
              zh: "借鉴 Tone 风格的作品均欢迎提交",
              "zh-tw": "借鏡 Tone 風格的作品均歡迎提交",
              ja: "Tone スタイル着想の作品を歓迎します",
              ko: "Tone 스타일에서 영감을 받은 모든 프로젝트를 환영합니다",
              fr: "Tout projet inspiré par Tone est le bienvenu",
              de: "Jedes von Tone inspirierte Projekt ist willkommen",
              es: "Cualquier proyecto inspirado en Tone es bienvenido",
              pt: "Qualquer projeto inspirado no Tone é bem-vindo",
              ar: "نرحّب بكل مشروع مستوحى من أسلوب Tone",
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
  const { locale, mode } = useGallery();

  React.useEffect(() => {
    document.title = pickLocalized(locale, {
      en: "Showcase — Tone UI",
      zh: "作品展 ｜ Tone UI",
      "zh-tw": "作品展 ｜ Tone UI",
      ja: "ショーケース ｜ Tone UI",
      ko: "쇼케이스 — Tone UI",
      fr: "Vitrine — Tone UI",
      de: "Showcase — Tone UI",
      es: "Muestras — Tone UI",
      pt: "Vitrine — Tone UI",
      ar: "المعرض — Tone UI",
    });
  }, [locale]);

  const mailtoHref = React.useMemo(() => buildShowcaseMailtoHref(locale), [locale]);

  return (
    <main className={`${column} tone-vt-main flex-1 px-6 py-10 sm:px-10 md:py-14`}>
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Clean Two-Column Header (Aligned with AboutPage) */}
        <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--tone-border)] pb-7">
          <div className="space-y-2">
            <h1 className="tone-display-heading text-[length:calc(36px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(42px*var(--tone-font-scale,1))]">
              {pickLocalized(locale, {
                en: "Showcase",
                zh: "作品展",
                "zh-tw": "作品展",
                ja: "ショーケース",
                ko: "쇼케이스",
                fr: "Vitrine",
                de: "Showcase",
                es: "Muestras",
                pt: "Vitrine",
                ar: "المعرض",
              })}
            </h1>
            <p className="text-[length:calc(15px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {pickLocalized(locale, {
                en: "Sites and apps inspired by Tone.",
                zh: "使用或借鉴 Tone 风格的作品。",
                "zh-tw": "使用或借鏡 Tone 風格的作品。",
                ja: "Tone スタイルを取り入れたサイトとアプリ。",
                ko: "Tone 스타일을 적용하거나 영감을 받은 사이트와 앱.",
                fr: "Sites et applications inspirés par Tone.",
                de: "Websites und Apps, inspiriert von Tone.",
                es: "Sitios y aplicaciones inspirados en Tone.",
                pt: "Sites e aplicativos inspirados no Tone.",
                ar: "مواقع وتطبيقات مستوحاة من Tone.",
              })}
            </p>
          </div>

          <a
            href={SHOWCASE_ISSUE_URL}
            target="_blank"
            rel="noreferrer"
            className="tone-focus tone-pressable inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary),var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-primary-hover)]"
          >
            <span>
              {pickLocalized(locale, {
                en: "Submit",
                zh: "提交作品",
                "zh-tw": "提交作品",
                ja: "応募する",
                ko: "제출하기",
                fr: "Soumettre",
                de: "Einreichen",
                es: "Enviar",
                pt: "Enviar",
                ar: "تقديم مشروع",
              })}
            </span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </a>
        </section>

        {/* Quiet 2-Column Gallery */}
        <section
          aria-label={pickLocalized(locale, {
            en: "Featured works",
            zh: "作品列表",
            "zh-tw": "精選作品",
            ja: "掲載作品",
            ko: "선정 작품",
            fr: "Projets présentés",
            de: "Ausgewählte Projekte",
            es: "Proyectos destacados",
            pt: "Projetos em destaque",
            ar: "المشاريع المختارة",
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
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
              {pickLocalized(locale, {
                en: "Submit",
                zh: "提交作品",
                "zh-tw": "提交作品",
                ja: "応募",
                ko: "작품 제출",
                fr: "Soumettre un projet",
                de: "Projekt einreichen",
                es: "Enviar proyecto",
                pt: "Enviar projeto",
                ar: "تقديم مشروع",
              })}
            </h2>
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {pickLocalized(locale, {
                en: "Any stack · Attributed ?ref=tonenote links",
                zh: "不限技术栈 · 附带 ?ref=tonenote 导流",
                "zh-tw": "不限技術堆疊 · 附帶 ?ref=tonenote 導流連結",
                ja: "技術スタック不問 · ?ref=tonenote 付きリンク",
                ko: "기술 스택 무관 · ?ref=tonenote 유입 링크 지원",
                fr: "Toute stack · Liens attribués avec ?ref=tonenote",
                de: "Beliebiger Stack · Links mit ?ref=tonenote-Zuordnung",
                es: "Cualquier stack · Enlaces con ?ref=tonenote",
                pt: "Qualquer stack · Links atribuídos com ?ref=tonenote",
                ar: "أي تقنية · روابط منسوبة عبر ‎?ref=tonenote",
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
                  <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    GitHub Issue
                  </span>
                  <span className="block truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {pickLocalized(locale, {
                      en: "Issue form",
                      zh: "填表提交",
                      "zh-tw": "填表提交",
                      ja: "フォーム応募",
                      ko: "이슈 양식",
                      fr: "Formulaire d'issue",
                      de: "Issue-Formular",
                      es: "Formulario de issue",
                      pt: "Formulário de issue",
                      ar: "نموذج Issue",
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
                  <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    Pull Request
                  </span>
                  <span className="block truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
                  <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {pickLocalized(locale, {
                      en: "Email",
                      zh: "邮箱投稿",
                      "zh-tw": "電郵投稿",
                      ja: "メール",
                      ko: "이메일",
                      fr: "E-mail",
                      de: "E-Mail",
                      es: "Correo",
                      pt: "E-mail",
                      ar: "البريد الإلكتروني",
                    })}
                  </span>
                  <span className="block truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {SHOWCASE_EMAIL}
                  </span>
                </div>
              </a>
              <SiteCopyButton text={SHOWCASE_EMAIL} locale={locale} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
