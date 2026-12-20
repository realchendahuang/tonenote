import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ArrowDown,
  ArrowUpRight,
  GitPullRequest,
  LayoutGrid,
  Mail,
  MessageSquarePlus,
} from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentShell,
} from "@/components/site/content-shell";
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

const NEW_TAB_HINT = {
  en: "(opens in a new tab)",
  zh: "（新标签页打开）",
  "zh-tw": "（於新分頁開啟）",
  ja: "（新しいタブで開きます）",
  ko: "（새 탭에서 열림）",
  fr: "(s'ouvre dans un nouvel onglet)",
  de: "(öffnet in einem neuen Tab)",
  es: "(se abre en una pestaña nueva)",
  pt: "(abre em uma nova aba)",
  ar: "(يُفتح في علامة تبويب جديدة)",
} as const;

const COPY_EMAIL_LABEL = {
  en: "Copy email address",
  zh: "复制邮箱地址",
  "zh-tw": "複製電郵地址",
  ja: "メールアドレスをコピー",
  ko: "이메일 주소 복사",
  fr: "Copier l'adresse e-mail",
  de: "E-Mail-Adresse kopieren",
  es: "Copiar correo electrónico",
  pt: "Copiar endereço de e-mail",
  ar: "نسخ البريد الإلكتروني",
} as const;

const COPY_EMAIL_ERROR_LABEL = {
  en: "Copy failed — please copy manually",
  zh: "复制失败，请手动复制",
  "zh-tw": "複製失敗，請手動複製",
  ja: "コピーに失敗しました",
  ko: "복사에 실패했습니다",
  fr: "Échec de la copie",
  de: "Kopieren fehlgeschlagen",
  es: "Error al copiar",
  pt: "Falha ao copiar",
  ar: "فشل النسخ",
} as const;

function ShowcaseCard({
  project,
  locale,
  eager = false,
}: {
  project: ShowcaseProject;
  locale: ReturnType<typeof useGallery>["locale"];
  eager?: boolean;
}) {
  const hasDarkVariant = Boolean(project.preview.dark);
  const alt = pickLocalized(locale, project.preview.alt);
  const href = buildShowcaseOutboundUrl(project.url);
  const imgBaseCls =
    "h-full w-full object-cover object-top transition-transform duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

  return (
    <a
      id={`project-${project.slug}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      className="tone-focus tone-pressable group flex scroll-mt-[calc(4.5rem+var(--tone-safe-top))] flex-col overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-control)] hover:border-[var(--tone-border-strong)] hover:shadow-[var(--tone-shadow-card)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
        <img
          src={project.preview.light}
          alt={alt}
          width={1600}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={`${imgBaseCls} ${hasDarkVariant ? "dark:hidden" : "dark:brightness-[0.9]"}`}
        />
        {project.preview.dark ? (
          <img
            src={project.preview.dark}
            alt={alt}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className={`${imgBaseCls} hidden dark:block`}
          />
        ) : null}
      </div>

      <div className="flex flex-1 items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h2 className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {pickLocalized(locale, project.name)}
            </h2>
            <span
              dir="ltr"
              className="tone-tabular min-w-0 truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
            >
              {project.displayDomain}
            </span>
          </div>
          <p className="line-clamp-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.5] text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, project.summary)}
          </p>
        </div>

        <span className="sr-only">{pickLocalized(locale, NEW_TAB_HINT)}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-[transform,color] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 rtl:group-hover:-translate-x-0.5 rtl:motion-reduce:group-hover:translate-x-0"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </div>
    </a>
  );
}

export function ShowcasePage() {
  const { locale } = useGallery();

  React.useEffect(() => {
    document.title = pickLocalized(locale, {
      en: "Showcase — Tone UI",
      zh: "作品展 ｜ Tone UI",
      "zh-tw": "作品展 ｜ Tone UI",
      ja: "ショーケース ｜ Tone UI",
      ko: "쇼케이스 — Tone UI",
      fr: "Vitrine — Tone UI",
      de: "Showcase & Projekte — Tone UI",
      es: "Muestras — Tone UI",
      pt: "Vitrine — Tone UI",
      ar: "المعرض — Tone UI",
    });
  }, [locale]);

  const mailtoHref = React.useMemo(() => buildShowcaseMailtoHref(locale), [locale]);
  const newTabHint = pickLocalized(locale, NEW_TAB_HINT);
  const [activeAnchor, setActiveAnchor] = React.useState<string>("showcase-works");

  const showcaseTitle = pickLocalized(locale, {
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
  });
  const worksLabel = pickLocalized(locale, {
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
  });
  const submitLabel = pickLocalized(locale, {
    en: "Submission channels",
    zh: "投稿方式",
    "zh-tw": "投稿方式",
    ja: "応募方法",
    ko: "제출 방법",
    fr: "Canaux de soumission",
    de: "Einreichungswege",
    es: "Vías de envío",
    pt: "Canais de envio",
    ar: "طرق التقديم",
  });

  const sidebar = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <nav aria-label={showcaseTitle} className={CONTENT_SIDEBAR_NAV}>
        <a
          href="#showcase-works"
          onClick={() => setActiveAnchor("showcase-works")}
          aria-current={activeAnchor === "showcase-works" ? "location" : undefined}
          className={CONTENT_SIDEBAR_ROW(activeAnchor === "showcase-works")}
        >
          <LayoutGrid
            aria-hidden="true"
            className={[
              "size-3.5 shrink-0",
              activeAnchor === "showcase-works"
                ? "text-[var(--tone-accent)]"
                : "text-[var(--tone-ink-muted)]",
            ].join(" ")}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className="truncate">{worksLabel}</span>
        </a>

        <div className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
          {SHOWCASE_PROJECTS.map((project) => {
            const id = `project-${project.slug}`;
            const active = activeAnchor === id;
            return (
              <a
                key={project.slug}
                href={`#${id}`}
                onClick={() => setActiveAnchor(id)}
                aria-current={active ? "location" : undefined}
                className={CONTENT_SIDEBAR_ROW(active)}
              >
                <span className="min-w-0 flex-1 truncate">
                  {pickLocalized(locale, project.name)}
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-2 border-t border-[var(--tone-border-subtle)] pt-3">
          <a
            href="#submit"
            onClick={() => setActiveAnchor("submit")}
            aria-current={activeAnchor === "submit" ? "location" : undefined}
            className={CONTENT_SIDEBAR_ROW(activeAnchor === "submit")}
          >
            <MessageSquarePlus
              aria-hidden="true"
              className={[
                "size-3.5 shrink-0",
                activeAnchor === "submit"
                  ? "text-[var(--tone-accent)]"
                  : "text-[var(--tone-ink-muted)]",
              ].join(" ")}
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <span className="truncate">{submitLabel}</span>
          </a>
        </div>
      </nav>
    </div>
  );

  return (
    <ContentShell sidebar={sidebar}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader
          title={showcaseTitle}
          actions={
            <ToneButton
              variant="primary"
              size="sm"
              render={<a href="#submit" onClick={() => setActiveAnchor("submit")} />}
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
              <ArrowDown
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </ToneButton>
          }
        />

        {/* Quiet 2-Column Gallery */}
        <section
          id="showcase-works"
          aria-label={worksLabel}
          className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-5 pt-1"
        >
          <p className="text-[length:calc(14.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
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

          <div className="grid gap-5 md:grid-cols-2">
            {SHOWCASE_PROJECTS.map((project, index) => (
              <ShowcaseCard
                key={project.slug}
                project={project}
                locale={locale}
                eager={index < 2}
              />
            ))}
          </div>
        </section>

        {/* Compact 3-Channel Submission Bar */}
        <section
          id="submit"
          className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-4 pt-6 pb-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
              {submitLabel}
            </h2>
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {pickLocalized(locale, {
                en: "Any stack",
                zh: "不限技术栈",
                "zh-tw": "不限技術堆疊",
                ja: "技術スタック不問",
                ko: "기술 스택 무관",
                fr: "Toute stack",
                de: "Beliebiger Stack",
                es: "Cualquier stack",
                pt: "Qualquer stack",
                ar: "أي تقنية",
              })}
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-border-subtle)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.45fr)]">
            <a
              href={SHOWCASE_ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-touch-target tone-focus group flex min-h-[72px] items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <MessageSquarePlus
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  GitHub Issue
                </span>
              </div>
              <span className="sr-only">{newTabHint}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>

            <a
              href={SHOWCASE_PR_EDIT_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-touch-target tone-focus group flex min-h-[72px] items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <GitPullRequest
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  Pull Request
                </span>
              </div>
              <span className="sr-only">{newTabHint}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>

            <div className="flex min-h-[72px] items-center justify-between gap-2.5 bg-[var(--tone-bg-surface)] pe-3 transition-colors duration-[var(--tone-dur-micro)] has-[a:hover]:bg-[var(--tone-bg-hover)] sm:col-span-2 lg:col-span-1">
              <a
                href={mailtoHref}
                className="tone-touch-target tone-focus flex min-w-0 flex-1 items-center gap-3 self-stretch px-5 py-4"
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
                  <span
                    dir="ltr"
                    className="block truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                  >
                    {SHOWCASE_EMAIL}
                  </span>
                </div>
              </a>
              <SiteCopyButton
                text={SHOWCASE_EMAIL}
                locale={locale}
                ariaLabel={pickLocalized(locale, COPY_EMAIL_LABEL)}
                errorAriaLabel={pickLocalized(locale, COPY_EMAIL_ERROR_LABEL)}
                className="tone-press-icon size-8 shrink-0"
              />
            </div>
          </div>
        </section>
      </article>
    </ContentShell>
  );
}
