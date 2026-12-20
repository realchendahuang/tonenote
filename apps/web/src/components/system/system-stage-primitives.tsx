import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { AlertCircle, Check, ChevronDown, Copy, Link2 } from "lucide-react";
import * as React from "react";
import { copyTextWithFallback } from "@/lib/clipboard";
import { useCopySectionLink } from "@/lib/deep-link";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

export { copyTextWithFallback };

export function useCopyToken(): {
  copiedKey: string | null;
  copyErrorKey: string | null;
  copy: (key: string, value: string) => void;
} {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [copyErrorKey, setCopyErrorKey] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const copy = React.useCallback((key: string, value: string) => {
    void copyTextWithFallback(value).then((ok) => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (ok) {
        setCopyErrorKey(null);
        setCopiedKey(key);
      } else {
        setCopiedKey(null);
        setCopyErrorKey(key);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
        setCopyErrorKey(null);
      }, 1600);
    });
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { copiedKey, copyErrorKey, copy };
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
  const t = useLocaleCopy("system-meta");
  const { copiedId, copySectionLink } = useCopySectionLink();
  const isCopied = copiedId === resolvedId;

  return (
    <section
      id={resolvedId}
      data-system-toc={resolvedTocLabel || undefined}
      className="min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-3 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
    >
      {(label || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {label ? (
            <div className="group flex min-w-0 items-center gap-1.5">
              <h2 className="min-w-0 truncate text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {label}
              </h2>
              <ToneButton
                variant="ghost"
                size="icon-sm"
                onClick={() => copySectionLink(resolvedId, { updateHash: true })}
                aria-label={
                  isCopied
                    ? t("已复制 {label} 链接", "Copied link to {label}", { label })
                    : t("复制 {label} 直达链接", "Copy direct link to {label}", { label })
                }
                title={
                  isCopied
                    ? t("已复制", "Copied")
                    : t("复制链接 (#{id})", "Copy link (#{id})", { id: resolvedId })
                }
                data-section-permalink={resolvedId}
                className={[
                  "tone-touch-target size-6 shrink-0 rounded-[var(--tone-radius-sm)]",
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
              </ToneButton>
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
            "min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-5 sm:p-7",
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
  copyable?: boolean;
}

function isCssVariableToken(token: string): boolean {
  return /^--[a-z0-9-]+$/i.test(token.trim());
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
  const t = useLocaleCopy("system-meta");
  const { copiedKey, copyErrorKey, copy } = useCopyToken();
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

  const liveStatusMessage = React.useMemo(() => {
    if (copiedKey) {
      const hit = items.find((item, idx) => `${item.token}-${idx}` === copiedKey);
      return hit
        ? t("已复制变量名 {token}", "Copied variable name {token}", { token: hit.token })
        : "";
    }
    if (copyErrorKey) {
      const hit = items.find((item, idx) => `${item.token}-${idx}` === copyErrorKey);
      return hit ? t("复制失败：{token}", "Copy failed: {token}", { token: hit.token }) : "";
    }
    return "";
  }, [copiedKey, copyErrorKey, items, t]);

  return (
    <section
      id={id}
      data-system-toc={title}
      className="min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] border-t border-[var(--tone-border-subtle)] pt-5 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
    >
      <span className="sr-only" aria-live="polite">
        {liveStatusMessage}
      </span>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="tone-focus tone-touch-target group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] py-1.5 text-start"
      >
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
          {title}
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
            const canCopy = item.copyable ?? isCssVariableToken(item.token);
            const copied = copiedKey === itemKey;
            const copyFailed = copyErrorKey === itemKey;
            const rowContent = (
              <>
                <span className="flex min-w-0 items-center gap-2.5">
                  {item.swatch ? (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: item.swatch }}
                      className="size-3.5 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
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
                    {copyFailed ? t("复制失败", "Failed") : item.value}
                  </span>
                  {canCopy ? (
                    <span
                      aria-hidden="true"
                      className={[
                        "icon-swap inline-grid size-5 place-items-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                        copyFailed
                          ? "text-[var(--tone-danger-ink)]"
                          : copied
                            ? "text-[var(--tone-accent)]"
                            : "tone-hover-reveal text-[var(--tone-ink-faint)]",
                      ].join(" ")}
                    >
                      <Copy
                        className="size-3"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={!copied && !copyFailed}
                      />
                      <Check
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copied}
                      />
                      <AlertCircle
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copyFailed}
                      />
                    </span>
                  ) : null}
                </span>
              </>
            );
            if (!canCopy) {
              return (
                <div
                  key={itemKey}
                  className="flex min-h-[44px] w-full min-w-0 items-center justify-between gap-4 px-2 py-2.5 text-start"
                >
                  {rowContent}
                </div>
              );
            }
            const buttonLabel = copyFailed
              ? t("复制失败：{token}", "Copy failed: {token}", { token: item.token })
              : copied
                ? t("已复制变量名 {token}", "Copied variable name {token}", { token: item.token })
                : t(
                    "复制变量名 {token}（当前值 {value}）",
                    "Copy variable name {token} (value: {value})",
                    {
                      token: item.token,
                      value: item.value,
                    }
                  );
            return (
              <button
                key={itemKey}
                type="button"
                onClick={() => copy(itemKey, item.token)}
                aria-label={buttonLabel}
                title={buttonLabel}
                className="tone-focus group flex min-h-[44px] w-full min-w-0 cursor-pointer items-center justify-between gap-4 rounded-[var(--tone-radius-md)] px-2 py-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
              >
                {rowContent}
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
