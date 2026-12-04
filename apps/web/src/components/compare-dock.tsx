import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Columns2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { TONE_EASE_OUT, TONE_SPRING_SNAPPY, ToneGlass } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

const GALLERY_SYSTEM_BY_SLUG = new Map(
  tonenoteGalleryIndex.systems.map((sys) => [sys.slug, sys] as const)
);

export function CompareFloatingDock() {
  const {
    locale,
    pinnedCompareSlugs,
    unpinCompare,
    clearPinnedCompare,
    compareDrawerOpen,
    openCompareDrawer,
  } = useGallery();
  const copy = getGalleryCopy(locale);

  const visible = pinnedCompareSlugs.length > 0 && !compareDrawerOpen;
  const pinnedSystems = React.useMemo(
    () =>
      pinnedCompareSlugs
        .map((slug) => GALLERY_SYSTEM_BY_SLUG.get(slug))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [pinnedCompareSlugs]
  );
  const canCompare = pinnedSystems.length === 2;

  return (
    <AnimatePresence>
      {visible && pinnedSystems.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{
            opacity: 0,
            y: 12,
            scale: 0.96,
            transition: { duration: 0.14, ease: TONE_EASE_OUT },
          }}
          transition={TONE_SPRING_SNAPPY}
          className="pointer-events-none fixed inset-x-3 bottom-[max(1rem,var(--tone-safe-bottom))] z-50 flex justify-center"
        >
          <ToneGlass
            as="aside"
            variant="regular"
            rounded="pill"
            interactive
            dispersion={1.6}
            aria-label={copy.compare.drawerTitle}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className="pointer-events-auto flex max-w-full items-center gap-2 px-2.5 py-1.5 text-[length:var(--tone-text-sm)]"
          >
            <div className="tone-no-scrollbar relative z-10 flex min-w-0 items-center gap-1.5 overflow-x-auto">
              {/* Slot 1 */}
              {pinnedSystems[0] ? (
                <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-1 pl-2 text-[11px] font-medium text-[var(--tone-ink)]">
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor:
                        pinnedSystems[0].swatches[2]?.hex ??
                        pinnedSystems[0].swatches[0]?.hex ??
                        "#09090b",
                    }}
                    className="h-2 w-2 shrink-0 rounded-full border border-black/15"
                  />
                  <span className="max-w-[108px] truncate">{pinnedSystems[0].name[locale]}</span>
                  <button
                    type="button"
                    onClick={() => unpinCompare(pinnedSystems[0].slug)}
                    aria-label={`${copy.compare.unpinAction}: ${pinnedSystems[0].name[locale]}`}
                    className="tone-focus inline-flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : null}

              <span
                aria-hidden="true"
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
              >
                vs
              </span>

              {/* Slot 2 or Placeholder */}
              {pinnedSystems[1] ? (
                <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-1 pl-2 text-[11px] font-medium text-[var(--tone-ink)]">
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor:
                        pinnedSystems[1].swatches[2]?.hex ??
                        pinnedSystems[1].swatches[0]?.hex ??
                        "#09090b",
                    }}
                    className="h-2 w-2 shrink-0 rounded-full border border-black/15"
                  />
                  <span className="max-w-[108px] truncate">{pinnedSystems[1].name[locale]}</span>
                  <button
                    type="button"
                    onClick={() => unpinCompare(pinnedSystems[1].slug)}
                    aria-label={`${copy.compare.unpinAction}: ${pinnedSystems[1].name[locale]}`}
                    className="tone-focus inline-flex h-4.5 w-4.5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ) : (
                <span className="inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-pill)] border border-dashed border-[var(--tone-border-strong)] px-2.5 text-[11px] whitespace-nowrap text-[var(--tone-ink-faint)]">
                  {copy.compare.dockPickSecond}
                </span>
              )}
            </div>

            <span className="relative z-10 h-3.5 w-px shrink-0 bg-[var(--tone-border-strong)]" />

            <button
              type="button"
              disabled={!canCompare}
              onClick={openCompareDrawer}
              className={[
                "tone-pressable tone-focus tone-tabular relative z-10 inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                canCompare
                  ? "cursor-pointer bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
                  : "cursor-not-allowed bg-[var(--tone-bg-muted)] text-[var(--tone-ink-faint)]",
              ].join(" ")}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>{copy.compare.dockCompareCta(pinnedSystems.length)}</span>
            </button>

            <button
              type="button"
              onClick={clearPinnedCompare}
              aria-label={copy.compare.dockClear}
              title={copy.compare.dockClear}
              className="tone-pressable tone-focus relative z-10 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </ToneGlass>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
