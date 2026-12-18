import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { Check, ChevronDown, Copy, Link2 } from "lucide-react";
import * as React from "react";
import { useCopySectionLink } from "@/lib/deep-link";

export function useCopyToken(): {
  copiedKey: string | null;
  copy: (key: string, value: string) => void;
} {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const copy = React.useCallback((key: string, value: string) => {
    try {
      void navigator.clipboard?.writeText(value);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
    setCopiedKey(key);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedKey(null), 1400);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { copiedKey, copy };
}

function slugifyAnchor(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function SystemStageFrame({
  id,
  label,
  tocLabel,
  actions,
  children,
  className,
  bare = false,
}: {
  id?: string;
  label?: string;
  tocLabel?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bare?: boolean;
}): React.ReactElement {
  const fallbackId = React.useId().replace(/:/g, "");
  const resolvedId =
    id ?? (label ? slugifyAnchor(label) || `stage-${fallbackId}` : `stage-${fallbackId}`);
  const resolvedTocLabel = tocLabel ?? label;
  const { copiedId, copySectionLink } = useCopySectionLink();
  const isCopied = copiedId === resolvedId;

  return (
    <section
      id={resolvedId}
      data-system-toc={resolvedTocLabel || undefined}
      className="min-w-0 scroll-mt-24 space-y-3"
    >
      {(label || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {label ? (
            <div className="group flex min-w-0 items-center gap-1.5">
              <h2 className="min-w-0 truncate text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {label}
              </h2>
              <button
                type="button"
                onClick={() => copySectionLink(resolvedId, { updateHash: true })}
                aria-label={isCopied ? `Copied link to ${label}` : `Copy direct link to ${label}`}
                title={isCopied ? "Link copied" : `Copy link (#${resolvedId})`}
                data-section-permalink={resolvedId}
                className={[
                  "tone-focus tone-touch-target inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  isCopied
                    ? "text-[var(--tone-accent)]"
                    : "tone-hover-reveal text-[var(--tone-ink-faint)]",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className="icon-swap inline-grid size-3.5 place-items-center"
                >
                  <Link2
                    className="size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={!isCopied}
                  />
                  <Check
                    className="size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={isCopied}
                  />
                </span>
              </button>
            </div>
          ) : (
            <span />
          )}
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      )}
      {bare ? (
        <div className={["min-w-0", className ?? ""].filter(Boolean).join(" ")}>{children}</div>
      ) : (
        <div
          className={[
            "min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-5 ring-1 ring-[var(--tone-border-subtle)] ring-inset sm:p-7",
            className ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      )}
    </section>
  );
}

export function SystemControlBar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <div
      data-system-control-bar=""
      className={["flex min-w-0 flex-wrap items-center justify-between gap-3 py-1", className ?? ""]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export interface SystemTokenItem {
  token: string;
  value: string;
  note?: string;
  swatch?: string;
}

export function SystemTokenGrid({
  id = "reference-tokens",
  title,
  items,
  defaultOpen = false,
}: {
  id?: string;
  title: string;
  items: readonly SystemTokenItem[];
  defaultOpen?: boolean;
}): React.ReactElement {
  const { copiedKey, copy } = useCopyToken();
  const [open, setOpen] = React.useState(() => {
    if (defaultOpen) return true;
    if (typeof window !== "undefined" && window.location.hash === `#${id}`) return true;
    return false;
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const checkHash = () => {
      if (window.location.hash === `#${id}`) {
        setOpen(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [id]);

  return (
    <section
      id={id}
      data-system-toc={title}
      className="min-w-0 scroll-mt-24 border-t border-[var(--tone-border-subtle)] pt-5"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="tone-focus group flex w-full cursor-pointer items-center justify-between gap-3 py-1 text-left"
      >
        <span className="flex items-center gap-2">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
            {title}
          </span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {items.length}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={[
            "size-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] group-hover:text-[var(--tone-ink)]",
            open ? "rotate-180" : "",
          ].join(" ")}
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </button>

      <ToneCollapse open={open} innerClassName="pt-3">
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {items.map((item, idx) => {
            const itemKey = `${item.token}-${idx}`;
            const copied = copiedKey === itemKey;
            return (
              <button
                key={itemKey}
                type="button"
                onClick={() => copy(itemKey, item.token)}
                className="tone-focus group flex w-full min-w-0 cursor-pointer items-center justify-between gap-4 rounded-[var(--tone-radius-md)] px-2 py-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  {item.swatch ? (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: item.swatch }}
                      className="size-3.5 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                    />
                  ) : null}
                  <span className="min-w-0">
                    <code className="block truncate font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {item.token}
                    </code>
                    {item.note ? (
                      <span className="block truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {item.note}
                      </span>
                    ) : null}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-2">
                  <span className="tone-tabular max-w-[170px] truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:max-w-[240px]">
                    {item.value}
                  </span>
                  <span
                    aria-hidden="true"
                    className={[
                      "icon-swap inline-grid size-5 place-items-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                      copied
                        ? "text-[var(--tone-accent)]"
                        : "tone-hover-reveal text-[var(--tone-ink-faint)]",
                    ].join(" ")}
                  >
                    <Copy
                      className="size-3"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                      data-shown={!copied}
                    />
                    <Check
                      className="size-3.5"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                      data-shown={copied}
                    />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </ToneCollapse>
    </section>
  );
}

export function SystemSpecFooter({
  id,
  tokensTitle,
  tokens,
}: {
  id?: string;
  tokensTitle: string;
  tokens: readonly SystemTokenItem[];
}): React.ReactElement {
  return <SystemTokenGrid id={id} title={tokensTitle} items={tokens} />;
}
