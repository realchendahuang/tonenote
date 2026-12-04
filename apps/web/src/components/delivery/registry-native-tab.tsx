import { Check, Copy, Download, ExternalLink, Terminal } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";
import { TONE_REGISTRY_PACKAGES, type NativeExportTarget, type ToneRegistryPackage } from "./types";

export function NativeExportsCard({
  targets,
  copiedKey,
  onCopy,
  copy,
  compact = false,
}: {
  targets: readonly NativeExportTarget[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
  compact?: boolean;
}) {
  return (
    <div
      className={[
        "space-y-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]",
        compact ? "p-3.5" : "p-4",
      ].join(" ")}
    >
      <div className="space-y-0.5">
        <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
          {copy.delivery.nativeExportsTitle}
        </div>
        {!compact ? (
          <div className="text-[11px] text-[var(--tone-ink-muted)]">
            {copy.delivery.nativeExportsHint}
          </div>
        ) : null}
      </div>
      <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        {targets.map((target) => {
          const curlCmd = `curl -fsSL "${target.url}" -o ${target.file}`;
          const curlCopyId = `native-curl-${target.id}`;
          const isCurlCopied = copiedKey === curlCopyId;
          return (
            <div
              key={target.id}
              className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-secondary)]">
                  {target.label}
                </span>
                <code
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate text-xs text-[var(--tone-ink)]"
                >
                  {target.file}
                </code>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onCopy(curlCopyId, curlCmd)}
                  title={curlCmd}
                  className="tone-surface tone-pressable tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                >
                  {isCurlCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span style={{ fontFamily: "var(--tone-font-mono)" }}>
                    {isCurlCopied ? copy.actions.copied : copy.delivery.copyCurl}
                  </span>
                </button>
                <a
                  href={target.url}
                  download={target.file}
                  aria-label={target.file}
                  title={target.file}
                  className="tone-surface tone-pressable tone-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-md)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
                <a
                  href={target.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.delivery.openFile} ${target.file}`}
                  title={target.url}
                  className="tone-surface tone-pressable tone-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-md)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DeliveryRegistryNativeTab({
  isTone,
  slug,
  origin,
  cjkQuery,
  selectedRegistryPkg,
  onSelectRegistryPkg,
  nativeTargets,
  copiedKey,
  onCopy,
  copy,
}: {
  isTone: boolean;
  slug: string;
  origin: string;
  cjkQuery: string;
  selectedRegistryPkg: ToneRegistryPackage;
  onSelectRegistryPkg: (pkg: ToneRegistryPackage) => void;
  nativeTargets: readonly NativeExportTarget[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const toneLlmsUrl = `${origin}/r/tone/llms.txt`;
  const toneRegistryIndexUrl = `${origin}/r/tone/registry.json`;
  const toneRegistryCmd = `npx shadcn@latest add ${origin}/r/tone/${selectedRegistryPkg}.json`;
  const universalThemeUrl = `${origin}/r/${slug}/theme.json${cjkQuery}`;
  const universalThemeCmd = `npx shadcn@latest add ${universalThemeUrl}`;
  const toneComponentsJson = JSON.stringify(
    {
      registries: {
        "@tone": `${origin}/r/tone/{name}.json`,
      },
    },
    null,
    2
  );

  return (
    <div className="space-y-3">
      {isTone ? (
        <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
              {copy.delivery.registryTitle}
            </span>
            <div
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="flex items-center gap-3 text-[11px]"
            >
              <a
                href={toneRegistryIndexUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>registry.json</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={toneLlmsUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>llms.txt</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div
            role="group"
            aria-label={copy.delivery.registryPackagesLabel}
            className="flex flex-wrap items-center gap-1.5"
          >
            {TONE_REGISTRY_PACKAGES.map((pkg) => {
              const active = selectedRegistryPkg === pkg;
              return (
                <button
                  key={pkg}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectRegistryPkg(pkg)}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className={[
                    "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {pkg}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink)]" />
              <code
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-xs text-[var(--tone-ink)]"
              >
                {toneRegistryCmd}
              </code>
            </div>
            <button
              type="button"
              onClick={() => onCopy(`registry-${selectedRegistryPkg}`, toneRegistryCmd)}
              className="tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {copiedKey === `registry-${selectedRegistryPkg}` ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>
                {copiedKey === `registry-${selectedRegistryPkg}`
                  ? copy.actions.copied
                  : copy.actions.copy}
              </span>
            </button>
          </div>

          <div className="border-t border-[var(--tone-border)] pt-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[11px] text-[var(--tone-ink-muted)]"
              >
                {copy.delivery.registryComponentsJsonTitle}
              </span>
              <button
                type="button"
                onClick={() => onCopy("tone-components-json", toneComponentsJson)}
                className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[11px] font-medium text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-75"
              >
                {copiedKey === "tone-components-json" ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>
                  {copiedKey === "tone-components-json"
                    ? copy.actions.copied
                    : copy.delivery.copyComponentsJson}
                </span>
              </button>
            </div>
            <pre
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-code-surface overflow-x-auto p-3 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
            >
              {toneComponentsJson}
            </pre>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                {copy.delivery.registryUniversalTitle}
              </div>
              <div className="text-[11px] text-[var(--tone-ink-muted)]">
                {copy.delivery.registryUniversalHint}
              </div>
            </div>
            <a
              href={universalThemeUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] text-[11px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>theme.json</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink)]" />
              <code
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-xs text-[var(--tone-ink)]"
              >
                {universalThemeCmd}
              </code>
            </div>
            <button
              type="button"
              onClick={() => onCopy("registry-universal", universalThemeCmd)}
              className="tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {copiedKey === "registry-universal" ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>
                {copiedKey === "registry-universal" ? copy.actions.copied : copy.actions.copy}
              </span>
            </button>
          </div>
        </div>
      )}

      <NativeExportsCard
        targets={nativeTargets}
        copiedKey={copiedKey}
        onCopy={onCopy}
        copy={copy}
      />
    </div>
  );
}
