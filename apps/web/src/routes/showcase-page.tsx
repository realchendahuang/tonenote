import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentShell,
} from "@/components/site/content-shell";
import { ShowcaseChannelGraphic } from "@/components/site/editorial-illustrations";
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

const TACTILE_CARD_CLS =
  "tone-card tone-focus group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-3 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const TACTILE_STAGE_CLS =
  "w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none";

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
      title={project.displayDomain}
      className={`${TACTILE_CARD_CLS} scroll-mt-[calc(4.5rem+var(--tone-safe-top))]`}
    >
      <div className={`relative aspect-[16/10] ${TACTILE_STAGE_CLS}`}>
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

      <h2 className="min-w-0 truncate px-1.5 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
        {pickLocalized(locale, project.name)}
      </h2>
      <span className="sr-only">{pickLocalized(locale, NEW_TAB_HINT)}</span>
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
            </ToneButton>
          }
        />

        {/* Quiet 2-Column Gallery */}
        <section
          id="showcase-works"
          aria-label={worksLabel}
          className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] pt-1"
        >
          <div className="grid gap-4 md:grid-cols-2">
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

        {/* Compact 3-Channel Submission Cards */}
        <section
          id="submit"
          className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-4 pt-6 pb-12"
        >
          <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
            {submitLabel}
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={SHOWCASE_ISSUE_URL}
              target="_blank"
              rel="noreferrer"
              className={TACTILE_CARD_CLS}
            >
              <div className={TACTILE_STAGE_CLS}>
                <ShowcaseChannelGraphic id="issue" />
              </div>
              <span className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                GitHub Issue
              </span>
              <span className="sr-only">{newTabHint}</span>
            </a>

            <a
              href={SHOWCASE_PR_EDIT_URL}
              target="_blank"
              rel="noreferrer"
              className={TACTILE_CARD_CLS}
            >
              <div className={TACTILE_STAGE_CLS}>
                <ShowcaseChannelGraphic id="pr" />
              </div>
              <span className="min-w-0 truncate px-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                Pull Request
              </span>
              <span className="sr-only">{newTabHint}</span>
            </a>

            <div className="tone-card group relative flex min-w-0 flex-col rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] has-[>a:active]:translate-y-0 has-[>a:active]:scale-[var(--tone-press-scale-card)] has-[>a:active]:shadow-[var(--tone-shadow-xs)] has-[>a:active]:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:has-[>a:active]:scale-100">
              <a
                href={mailtoHref}
                title={SHOWCASE_EMAIL}
                className="tone-focus flex min-w-0 flex-1 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] p-2.5 pb-3 text-start"
              >
                <div className={TACTILE_STAGE_CLS}>
                  <ShowcaseChannelGraphic id="email" />
                </div>
                <span className="min-w-0 truncate px-1.5 pe-9 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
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
              </a>
              <SiteCopyButton
                text={SHOWCASE_EMAIL}
                locale={locale}
                ariaLabel={pickLocalized(locale, COPY_EMAIL_LABEL)}
                errorAriaLabel={pickLocalized(locale, COPY_EMAIL_ERROR_LABEL)}
                className="tone-press-icon absolute end-2 bottom-2 z-10 size-8 shrink-0"
              />
            </div>
          </div>
        </section>
      </article>
    </ContentShell>
  );
}
