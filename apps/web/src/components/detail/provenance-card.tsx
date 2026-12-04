import type {
  SystemKind,
  SystemManifest,
  SystemOpenSourceProvenance,
  SystemReferenceKind,
  SystemReferenceLink,
} from "@tonenote/core";
import {
  BookOpen,
  ExternalLink,
  FileText,
  GitBranch,
  Landmark,
  Layers,
  Package,
  Scale,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import type { getGalleryCopy } from "@/lib/i18n";
import { isGenericAggregatorUrl } from "@/lib/preview-utils";

const DESIGN_DOC_PATH_RE =
  /design|hig|guidelines|primer|polaris|carbon|fluent|material|spectrum|orbit|skapa|dsfr|codex|gel|brand|tokens|docs|style/i;

function normalizeUrlKey(url: string): string {
  return url.trim().replace(/\/+$/, "").toLowerCase();
}

function formatCompactUrlLabel(hostname: string, cleanPath: string, maxPathLen = 32): string {
  if (!cleanPath) return hostname;
  if (cleanPath.length <= maxPathLen) return `${hostname}/${cleanPath}`;
  const segments = cleanPath.split("/").filter(Boolean);
  if (segments.length >= 2) {
    const lastTwo = `${segments[segments.length - 2]}/${segments[segments.length - 1]}`;
    if (lastTwo.length <= 24) {
      return `${hostname}/…/${lastTwo}`;
    }
  }
  const last = segments[segments.length - 1] ?? cleanPath;
  const compactLast = last.length > 24 ? `${last.slice(0, 23)}…` : last;
  return `${hostname}/…/${compactLast}`;
}

function parseRepoDisplay(url: string): {
  host: "GitHub" | "GitLab" | "Bitbucket" | null;
  label: string;
} {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const path = parsed.pathname.replace(/^\/+|\/+$/g, "");
    if (hostname === "github.com") {
      return { host: "GitHub", label: path || hostname };
    }
    if (hostname === "gitlab.com") {
      return { host: "GitLab", label: path || hostname };
    }
    if (hostname === "bitbucket.org") {
      return { host: "Bitbucket", label: path || hostname };
    }
    return { host: null, label: formatCompactUrlLabel(hostname, path, 36) };
  } catch {
    return { host: null, label: url };
  }
}

function inferFallbackReference(url: string): {
  url: string;
  label: string;
  kind: SystemReferenceKind;
} {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, "");

    if (hostname === "github.com" || hostname === "gitlab.com" || hostname === "bitbucket.org") {
      return {
        url,
        label: cleanPath || hostname,
        kind: "github-repo",
      };
    }
    if (
      hostname === "npmjs.com" ||
      hostname === "unpkg.com" ||
      hostname.includes("designtokens.org")
    ) {
      return {
        url,
        label: formatCompactUrlLabel(hostname, cleanPath, 36),
        kind: "token-package",
      };
    }
    if (
      hostname.endsWith("wikipedia.org") ||
      hostname === "archive.org" ||
      hostname.includes("moma.org") ||
      hostname.includes("tate.org.uk") ||
      hostname.includes("si.edu")
    ) {
      return {
        url,
        label: formatCompactUrlLabel(hostname, cleanPath, 36),
        kind: "historical-archive",
      };
    }
    return {
      url,
      label: formatCompactUrlLabel(hostname, cleanPath, 32),
      kind: "official-docs",
    };
  } catch {
    return { url, label: url, kind: "official-docs" };
  }
}

export interface PrimaryOfficialLink {
  url: string;
  badge: string;
  display: string;
  kind: "docs" | "site" | "repo";
}

export function extractPrimaryOfficialLinks(
  manifest: SystemManifest,
  copy: ReturnType<typeof getGalleryCopy>
): PrimaryOfficialLink[] {
  const isTheme = manifest.kind === "theme";
  const seen = new Set<string>();
  const links: PrimaryOfficialLink[] = [];

  const pushLink = (
    url: string | undefined,
    kind: PrimaryOfficialLink["kind"],
    badge: string,
    customDisplay?: string
  ) => {
    if (!url) return;
    const key = normalizeUrlKey(url);
    if (!key || seen.has(key)) return;
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, "");
      const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, "");
      seen.add(key);
      links.push({
        url,
        kind,
        badge,
        display: customDisplay ?? formatCompactUrlLabel(host, cleanPath, 24),
      });
    } catch {
      // ignore invalid URL
    }
  };

  if (manifest.openSource?.docsUrl) {
    pushLink(
      manifest.openSource.docsUrl,
      "docs",
      isTheme ? copy.detail.provenanceOfficialDocs : copy.actions.officialDesignSystem
    );
  }

  if (manifest.references) {
    for (const ref of manifest.references) {
      if (ref.kind === "official-docs") {
        pushLink(
          ref.url,
          "docs",
          isTheme ? copy.detail.provenanceOfficialDocs : copy.actions.officialDesignSystem,
          ref.label.length <= 30 ? ref.label : undefined
        );
      }
    }
  }

  if (!isTheme) {
    for (const url of manifest.attribution.referenceUrls) {
      if (links.length >= 3) break;
      if (isGenericAggregatorUrl(url)) continue;
      const inferred = inferFallbackReference(url);
      if (inferred.kind === "github-repo") {
        pushLink(url, "repo", "GitHub", inferred.label);
      } else {
        const isDesignDoc = DESIGN_DOC_PATH_RE.test(url);
        pushLink(
          url,
          isDesignDoc ? "docs" : "site",
          isDesignDoc ? copy.actions.officialDesignSystem : copy.actions.officialSite
        );
      }
    }
  }

  if (manifest.openSource?.repoUrl && links.length < 3) {
    const repoInfo = parseRepoDisplay(manifest.openSource.repoUrl);
    pushLink(
      manifest.openSource.repoUrl,
      "repo",
      repoInfo.host ?? copy.detail.provenanceUpstreamRepo,
      repoInfo.label
    );
  }

  return links.slice(0, isTheme ? 2 : 3);
}

function ReferenceKindIcon({ kind }: { kind: SystemReferenceKind }) {
  switch (kind) {
    case "github-repo":
      return <GitBranch className="h-3 w-3 shrink-0" />;
    case "token-package":
      return <Package className="h-3 w-3 shrink-0" />;
    case "design-md":
      return <FileText className="h-3 w-3 shrink-0" />;
    case "css-framework":
      return <Layers className="h-3 w-3 shrink-0" />;
    case "historical-archive":
      return <Landmark className="h-3 w-3 shrink-0" />;
    default:
      return <BookOpen className="h-3 w-3 shrink-0" />;
  }
}

export function SystemProvenanceCard({
  kind,
  openSource,
  references,
  referenceUrls,
  copy,
}: {
  kind: SystemKind;
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  referenceUrls?: string[];
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const hasStructuredRefs = Boolean(references && references.length > 0);
  const extraFallbackRefs = React.useMemo(() => {
    if (!referenceUrls || referenceUrls.length === 0) return [];
    const seen = new Set<string>();
    if (openSource?.repoUrl) seen.add(normalizeUrlKey(openSource.repoUrl));
    if (openSource?.docsUrl) seen.add(normalizeUrlKey(openSource.docsUrl));
    if (references) {
      for (const ref of references) {
        seen.add(normalizeUrlKey(ref.url));
      }
    }
    return referenceUrls
      .filter((u) => {
        const normalized = normalizeUrlKey(u);
        if (!normalized || seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
      })
      .map(inferFallbackReference);
  }, [openSource?.docsUrl, openSource?.repoUrl, referenceUrls, references]);

  if (!openSource && !hasStructuredRefs && extraFallbackRefs.length === 0) {
    return null;
  }

  const isTheme = kind === "theme";
  const repoInfo = openSource ? parseRepoDisplay(openSource.repoUrl) : null;

  const heading = isTheme
    ? openSource
      ? copy.detail.themeProvenanceTitle
      : copy.detail.themeInspirationTitle
    : copy.detail.provenanceTitle;

  return (
    <section
      aria-labelledby="provenance-heading"
      className="space-y-4 border-t border-[var(--tone-border)] pt-12"
    >
      <div className="tone-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="provenance-heading"
            className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
          >
            {heading}
          </h2>

          {openSource ? (
            <div className="flex flex-wrap items-center gap-2">
              <span
                title={copy.detail.provenanceSpdxLabel}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink)]"
              >
                <Scale className="h-3 w-3 text-[var(--tone-ink-muted)]" />
                <span>{openSource.spdx}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink-secondary)]">
                <ShieldCheck className="h-3 w-3 text-[var(--tone-ink-muted)]" />
                <span>{copy.detail.provenanceRelationships[openSource.relationship]}</span>
              </span>

              {openSource.tokenSource ? (
                <span
                  title={copy.detail.provenanceTokenSourceLabel}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)]"
                >
                  {copy.detail.provenanceTokenSources[openSource.tokenSource]}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {openSource && repoInfo ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
                {copy.detail.provenanceUpstreamRepo}
              </span>
              <a
                href={openSource.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-surface tone-hover-card tone-focus group inline-flex max-w-full items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 py-1 text-xs font-medium"
              >
                <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                {repoInfo.host ? (
                  <span className="shrink-0 text-[11px] text-[var(--tone-ink-muted)]">
                    {repoInfo.host}
                  </span>
                ) : null}
                {repoInfo.host ? <span className="text-[var(--tone-border-strong)]">/</span> : null}
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate text-[11px]"
                >
                  {repoInfo.label}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            </div>

            {openSource.docsUrl ? (
              <a
                href={openSource.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-surface tone-pressable tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 py-1 text-xs font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
              >
                <BookOpen className="h-3 w-3" />
                <span>{copy.detail.provenanceOfficialDocs}</span>
                <ExternalLink className="h-3 w-3 text-[var(--tone-ink-faint)]" />
              </a>
            ) : null}
          </div>
        ) : null}

        {hasStructuredRefs && references ? (
          <div className="flex flex-wrap gap-2">
            {references.map((ref) => (
              <a
                key={`${ref.kind}:${ref.url}`}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                title={ref.url}
                className="tone-hover-card tone-focus group inline-flex max-w-full items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-xs hover:bg-[var(--tone-bg-hover)]"
              >
                <span className="inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-muted)]">
                  <ReferenceKindIcon kind={ref.kind} />
                  <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                </span>
                <span className="truncate font-medium text-[var(--tone-ink)]">{ref.label}</span>
                {ref.spdx ? (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
                  >
                    {ref.spdx}
                  </span>
                ) : null}
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            ))}
          </div>
        ) : null}

        {extraFallbackRefs.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {extraFallbackRefs.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                title={ref.url}
                className="tone-hover-card tone-focus group inline-flex max-w-full items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-xs hover:bg-[var(--tone-bg-hover)]"
              >
                <span className="inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-muted)]">
                  <ReferenceKindIcon kind={ref.kind} />
                  <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate text-[11px] text-[var(--tone-ink)]"
                >
                  {ref.label}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
