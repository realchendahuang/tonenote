import { Link } from "@tanstack/react-router";
import { TONE_TOTAL_AUDIT_RULE_COUNT, TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import * as React from "react";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentShell,
  ContentStickyBar,
} from "@/components/site/content-shell";
import { ComparisonLayersGraphic } from "@/components/site/editorial-illustrations";
import { useLocaleKeyCopy } from "@/lib/i18n";
import {
  COMPARISONS_BASE_COPY,
  DESIGN_SYSTEM_AVOID,
  DESIGN_SYSTEM_CHOOSE,
  DESIGN_SYSTEM_LAYERS,
  DESIGN_SYSTEM_MATRIX,
  GENUI_AVOID,
  GENUI_CHOOSE,
  GENUI_LAYERS,
  GENUI_MATRIX,
} from "@/lib/i18n/content/comparisons-schema";
import { getLocalizedComparisonsGenuiRoute, getLocalizedComparisonsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/** Keeps short package names like `@radix-ui/*` unbroken inside mobile comparison copy. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("`") ? (
          <code
            key={idx}
            dir="ltr"
            className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1 py-px font-mono text-[length:max(12px,0.9em)] whitespace-nowrap text-[var(--tone-ink)]"
          >
            {part.slice(1, -1)}
          </code>
        ) : part.startsWith("**") ? (
          <strong key={idx} className="font-medium text-[var(--tone-ink)]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export type ComparisonTrack = "design-system" | "genui";

const VERIFIED_DATE = "2026-12-16";
const GITHUB_DESIGN_SYSTEM_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md";
const GITHUB_GENUI_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md";

interface OfficialLink {
  readonly label: string;
  readonly href: string;
}

const DESIGN_SYSTEM_REFS: readonly OfficialLink[] = [
  { label: "Base UI", href: "https://base-ui.com" },
  { label: "Radix UI", href: "https://www.radix-ui.com" },
  { label: "shadcn/ui", href: "https://ui.shadcn.com" },
  { label: "Oil UI", href: "https://github.com/oil-oil/oil-ui" },
  { label: "Impeccable", href: "https://impeccable.style" },
];

const GENUI_REFS: readonly OfficialLink[] = [
  { label: "OpenUI", href: "https://github.com/thesysdev/openui" },
  { label: "Vercel json-render", href: "https://github.com/vercel-labs/json-render" },
  { label: "Google A2UI", href: "https://github.com/google/A2UI" },
  { label: "AG-UI", href: "https://github.com/ag-ui-protocol/ag-ui" },
  { label: "Tone GenUI Guide", href: "/r/tone/guides/genui.md" },
];

export function ComparisonsPage({ track = "design-system" }: { track?: ComparisonTrack }) {
  const { locale } = useGallery();
  const t = useLocaleKeyCopy("comparisons", COMPARISONS_BASE_COPY, locale);
  const isGenui = track === "genui";

  React.useEffect(() => {
    document.title = isGenui ? t("u.docGenui") : t("u.docDs");
  }, [isGenui, t]);

  const layers = isGenui ? GENUI_LAYERS : DESIGN_SYSTEM_LAYERS;
  const chooseItems = isGenui ? GENUI_CHOOSE : DESIGN_SYSTEM_CHOOSE;
  const avoidItems = isGenui ? GENUI_AVOID : DESIGN_SYSTEM_AVOID;
  const officialRefs = isGenui ? GENUI_REFS : DESIGN_SYSTEM_REFS;
  const markdownHref = isGenui ? "/r/tone/comparisons-genui.md" : "/r/tone/comparisons.md";
  const githubHref = isGenui ? GITHUB_GENUI_URL : GITHUB_DESIGN_SYSTEM_URL;

  const designSystemLabel = t("u.tabDs");
  const genuiLabel = t("u.tabGenui");
  const [activeSection, setActiveSection] = React.useState<string>("layers");

  React.useEffect(() => {
    setActiveSection("layers");
    if (typeof IntersectionObserver === "undefined") return;
    const ids = ["layers", "matrix", "boundaries"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActiveSection(hit.target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" }
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [track]);

  const sectionAnchors = [
    { id: "layers", label: t("u.layers") },
    { id: "matrix", label: t("u.matrix") },
    { id: "boundaries", label: t("u.choose") },
  ] as const;

  const renderSectionAnchors = () => (
    <div className="ms-3.5 mt-0.5 mb-1 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
      {sectionAnchors.map((sec) => {
        const active = activeSection === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={() => setActiveSection(sec.id)}
            aria-current={active ? "location" : undefined}
            className={[
              "tone-focus flex h-8 min-h-[44px] w-full items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 text-start text-[length:calc(13px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] lg:min-h-0",
              active
                ? "font-medium text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <span className="min-w-0 flex-1 truncate">{sec.label}</span>
          </a>
        );
      })}
    </div>
  );

  const sidebar = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <nav aria-label={t("u.switchTrack")} className={CONTENT_SIDEBAR_NAV}>
        <div className="flex flex-col gap-0.5">
          <Link
            to={getLocalizedComparisonsRoute(locale)}
            activeOptions={{ exact: true }}
            aria-current={!isGenui ? "page" : undefined}
            className={CONTENT_SIDEBAR_ROW(!isGenui)}
          >
            <span className="min-w-0 flex-1 truncate">{designSystemLabel}</span>
          </Link>
          {!isGenui ? renderSectionAnchors() : null}

          <Link
            to={getLocalizedComparisonsGenuiRoute(locale)}
            activeOptions={{ exact: true }}
            aria-current={isGenui ? "page" : undefined}
            className={CONTENT_SIDEBAR_ROW(isGenui)}
          >
            <span className="min-w-0 flex-1 truncate">{genuiLabel}</span>
          </Link>
          {isGenui ? renderSectionAnchors() : null}
        </div>
      </nav>
    </div>
  );

  return (
    <ContentShell sidebar={sidebar}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader title={isGenui ? t("u.h1Genui") : t("u.h1Ds")} />

        <ContentStickyBar>
          <nav
            aria-label={t("u.switchTrack")}
            className="tone-no-scrollbar tone-scroll-fade-r -mx-2 -my-1 max-w-[calc(100%+1rem)] overflow-x-auto px-2 py-1 pe-6 sm:mx-0 sm:my-0 sm:max-w-full sm:overflow-visible sm:[mask-image:none] sm:p-0 sm:pe-0"
          >
            <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] p-1 ring-1 ring-[var(--tone-border-subtle)] select-none">
              <Link
                to={getLocalizedComparisonsRoute(locale)}
                activeOptions={{ exact: true }}
                aria-current={!isGenui ? "page" : undefined}
                className={`tone-touch-target tone-focus relative inline-flex h-[var(--tone-control-h-sm)] items-center justify-center rounded-[var(--tone-radius-pill)] px-3.5 text-[length:var(--tone-text-caption)] whitespace-nowrap transition-[color,background-color,box-shadow] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] ${
                  !isGenui
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border)]"
                    : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <span className="relative z-10 inline-grid">
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 font-semibold select-none"
                  >
                    {designSystemLabel}
                  </span>
                  <span
                    className={`col-start-1 row-start-1 ${!isGenui ? "font-semibold" : "font-medium"}`}
                  >
                    {designSystemLabel}
                  </span>
                </span>
              </Link>

              <Link
                to={getLocalizedComparisonsGenuiRoute(locale)}
                activeOptions={{ exact: true }}
                aria-current={isGenui ? "page" : undefined}
                className={`tone-touch-target tone-focus relative inline-flex h-[var(--tone-control-h-sm)] items-center justify-center rounded-[var(--tone-radius-pill)] px-3.5 text-[length:var(--tone-text-caption)] whitespace-nowrap transition-[color,background-color,box-shadow] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] ${
                  isGenui
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border)]"
                    : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <span className="relative z-10 inline-grid">
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 font-semibold select-none"
                  >
                    {genuiLabel}
                  </span>
                  <span
                    className={`col-start-1 row-start-1 ${isGenui ? "font-semibold" : "font-medium"}`}
                  >
                    {genuiLabel}
                  </span>
                </span>
              </Link>
            </div>
          </nav>
        </ContentStickyBar>

        {/* ── Four High-Signal Sections ── */}
        <div className="space-y-11 pt-1 pb-12">
          {/* 1. Architectural Layer Positioning */}
          <section
            id="layers"
            className="scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] space-y-4"
          >
            <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {t("u.layers")}
            </h2>
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
              <div className="w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
                <ComparisonLayersGraphic track={track} />
              </div>
            </div>
            <ul className="tone-tabular divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {layers.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5"
                >
                  <div className="flex shrink-0 items-baseline justify-between gap-2 sm:w-52 sm:flex-col sm:gap-0.5">
                    <span
                      className={`text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)] ${
                        item.highlight ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                    >
                      {item.license}
                    </span>
                  </div>
                  <span className="shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] sm:w-40">
                    {t(item.layerId)}
                  </span>
                  <p className="min-w-0 flex-1 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                    <InlineText text={t(item.positioningId)} />
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Core Capability Matrix (8 high-signal rows) */}
          <section
            id="matrix"
            className="scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] space-y-3"
          >
            <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {t("u.matrix")}
            </h2>
            <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
              <div className="tone-scrollbar overflow-x-auto">
                {isGenui ? (
                  <table className="tone-tabular w-full min-w-[820px] border-collapse text-start text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55]">
                    <caption className="sr-only">{t("u.matrix")}</caption>
                    <thead>
                      <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <th
                          scope="col"
                          className="sticky start-0 z-10 w-[14%] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 font-semibold"
                        >
                          {t("u.dim")}
                        </th>
                        <th scope="col" className="w-[20%] px-3.5 py-2.5 font-semibold">
                          Tone UI
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          OpenUI
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          json-render
                        </th>
                        <th scope="col" className="w-[13%] px-3.5 py-2.5 font-semibold">
                          Google A2UI
                        </th>
                        <th scope="col" className="w-[12%] px-3.5 py-2.5 font-semibold">
                          AG-UI
                        </th>
                        <th scope="col" className="w-[13%] px-3.5 py-2.5 font-semibold">
                          {t("u.stronger")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                      {GENUI_MATRIX.map((row) => (
                        <tr
                          key={row.key}
                          className="group/row align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                        >
                          <th
                            scope="row"
                            className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] group-hover/row:bg-[var(--tone-bg-subtle)]"
                          >
                            {t(row.dimensionId)}
                          </th>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.toneId, { TONE_UI_DISPLAY_VERSION })} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.openUiId)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.vercelId)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.a2uiId)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.agUiId)} />
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--tone-ink)]">
                            <InlineText text={t(row.strongerId)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <table className="tone-tabular w-full min-w-[780px] border-collapse text-start text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55]">
                    <caption className="sr-only">{t("u.matrix")}</caption>
                    <thead>
                      <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <th
                          scope="col"
                          className="sticky start-0 z-10 w-[15%] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 font-semibold"
                        >
                          {t("u.dim")}
                        </th>
                        <th scope="col" className="w-[21%] px-3.5 py-2.5 font-semibold">
                          Tone UI
                        </th>
                        <th scope="col" className="w-[17%] px-3.5 py-2.5 font-semibold">
                          Base UI / Radix
                        </th>
                        <th scope="col" className="w-[16%] px-3.5 py-2.5 font-semibold">
                          shadcn/ui
                        </th>
                        <th scope="col" className="w-[17%] px-3.5 py-2.5 font-semibold">
                          AI Skills
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          {t("u.stronger")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                      {DESIGN_SYSTEM_MATRIX.map((row) => (
                        <tr
                          key={row.key}
                          className="group/row align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                        >
                          <th
                            scope="row"
                            className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] group-hover/row:bg-[var(--tone-bg-subtle)]"
                          >
                            {t(row.dimensionId)}
                          </th>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.toneId, { TONE_TOTAL_AUDIT_RULE_COUNT })} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.primitivesId)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.shadcnId)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.skillsId)} />
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--tone-ink)]">
                            <InlineText text={t(row.strongerId)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </section>

          {/* 3. Clear Selection & Anti-Selection Boundaries */}
          <section
            id="boundaries"
            className="tone-tabular grid scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] gap-8 md:grid-cols-2"
          >
            <div className="space-y-3">
              <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {t("u.choose")}
              </h2>
              <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                {chooseItems.map((item) => (
                  <li key={item.key} className="space-y-1 py-3">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <InlineText text={t(item.titleId)} />
                    </p>
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detailId)} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {t("u.avoid")}
              </h2>
              <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                {avoidItems.map((item) => (
                  <li key={item.key} className="space-y-1 py-3">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <InlineText text={t(item.titleId)} />
                    </p>
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detailId)} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Quiet Footer: Verified Date, Disclosure, Official Refs & Markdown */}
          <footer className="tone-tabular space-y-2 border-t border-[var(--tone-border-subtle)] pt-5 text-[length:var(--tone-text-caption)] leading-[1.6] text-[var(--tone-ink-muted)]">
            <p>{t("u.footer", { VERIFIED_DATE })}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[length:calc(13px*var(--tone-font-scale,1))]">
              {officialRefs.map((ref) => (
                <a
                  key={ref.label}
                  href={ref.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
                >
                  {ref.label}
                </a>
              ))}
              <span aria-hidden="true" className="text-[var(--tone-border-strong)] select-none">
                ·
              </span>
              <a
                href={markdownHref}
                target="_blank"
                rel="noreferrer"
                title={markdownHref}
                className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
              >
                Markdown
              </a>
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
              >
                GitHub
              </a>
            </div>
          </footer>
        </div>
      </article>
    </ContentShell>
  );
}
