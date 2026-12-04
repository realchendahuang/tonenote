import * as React from "react";

export const SLEEVE_SHELL_CLASS =
  "tone-sleeve-card relative aspect-square w-full overflow-hidden rounded-[var(--tone-radius-2xl)] p-6 flex flex-col justify-between shadow-[var(--tone-shadow-card)]";

export interface SystemCoverProps {
  catalogNo: string;
  shellClass: string;
}

export type SystemCoverComponent = React.ComponentType<SystemCoverProps>;

interface CoverModule {
  default: SystemCoverComponent;
}

const COVER_LOADERS = import.meta.glob<CoverModule>([
  "../../../../registry/systems/brands/*/cover.tsx",
  "../../../../registry/systems/themes/*/cover.tsx",
]);

const LAZY_COVER_BY_SLUG = new Map<string, React.LazyExoticComponent<SystemCoverComponent>>();

for (const [key, loader] of Object.entries(COVER_LOADERS)) {
  const match = key.match(/\/registry\/systems\/(?:brands|themes)\/([^/]+)\/cover\.tsx$/);
  if (match) {
    LAZY_COVER_BY_SLUG.set(match[1], React.lazy(loader));
  }
}

export function getLazySystemCoverComponent(
  slug: string
): React.LazyExoticComponent<SystemCoverComponent> | undefined {
  return LAZY_COVER_BY_SLUG.get(slug);
}

export function LazySystemCoverSlot({
  slug,
  catalogNo,
  shellClass,
  bgHint,
  accentHint,
  layoutKey,
  eager = false,
}: {
  slug: string;
  catalogNo: string;
  shellClass: string;
  bgHint: string;
  accentHint: string;
  layoutKey?: string;
  eager?: boolean;
}) {
  const LazyCover = LAZY_COVER_BY_SLUG.get(slug);
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(eager);
  const shouldRender = eager || visible;

  React.useEffect(() => {
    if (visible) return;
    if (eager) {
      setVisible(true);
      return;
    }
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 420 && rect.bottom > -420) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, visible, layoutKey]);

  const placeholder = (
    <div
      style={{ backgroundColor: bgHint }}
      className={`${shellClass} ring-1 ring-[var(--tone-border)] ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[10px] tracking-[0.14em] opacity-55 mix-blend-difference"
        >
          {catalogNo}
        </span>
        <span
          style={{ backgroundColor: accentHint }}
          className="h-2 w-2 rounded-full ring-1 ring-black/15"
        />
      </div>
      <div className="my-auto h-6 w-2/3 animate-pulse rounded-[var(--tone-radius-sm)] bg-black/8" />
      <div className="h-3 w-1/2 rounded-[var(--tone-radius-xs)] bg-black/6" />
    </div>
  );

  if (!LazyCover) return placeholder;

  return (
    <div ref={hostRef} className="w-full">
      {shouldRender ? (
        <React.Suspense fallback={placeholder}>
          <LazyCover catalogNo={catalogNo} shellClass={shellClass} />
        </React.Suspense>
      ) : (
        placeholder
      )}
    </div>
  );
}
