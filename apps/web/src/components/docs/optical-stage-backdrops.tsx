import * as React from "react";

/**
 * Restrained architectural backdrops for live component preview stages.
 *
 * Uses pure Radix Sand semantic surface tokens and hairline geometry — zero
 * rainbow color strips, zero neon pills, and zero hardcoded saturated hex.
 */

const GRID_COLS = 13;
const GRID_ROWS = 7;
const GRID_CELL = 40;

/** 1 at the center of the grid, fading cleanly to 0 at its outer edge. */
function gridFade(col: number, row: number): number {
  const distance = Math.hypot(
    (col - (GRID_COLS - 1) / 2) / (GRID_COLS / 2),
    (row - (GRID_ROWS - 1) / 2) / (GRID_ROWS / 2)
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.5));
}

/**
 * Subtle radial-faded hairline grid centered on the preview stage.
 */
export function OpticalGridBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, ${GRID_CELL}px)`,
          gridTemplateRows: `repeat(${GRID_ROWS}, ${GRID_CELL}px)`,
        }}
      >
        {Array.from({ length: GRID_COLS * GRID_ROWS }, (_, index) => {
          const col = index % GRID_COLS;
          const row = Math.floor(index / GRID_COLS);
          return (
            <span
              key={index}
              className="relative block"
              style={{ width: GRID_CELL, height: GRID_CELL, opacity: gridFade(col, row) }}
            >
              <span className="absolute inset-x-0 top-0 block h-px bg-[var(--tone-optical-grid-line)]" />
              <span className="absolute inset-y-0 left-0 block w-px bg-[var(--tone-optical-grid-line)]" />
            </span>
          );
        })}
      </div>
    </div>
  );
}

const ARCHITECTURAL_BANDS = [
  { width: 112, surface: "var(--tone-bg-surface)", accent: false },
  { width: 136, surface: "var(--tone-bg-subtle)", accent: false },
  { width: 96, surface: "var(--tone-bg-surface)", accent: true },
  { width: 124, surface: "var(--tone-bg-subtle)", accent: false },
  { width: 108, surface: "var(--tone-bg-surface)", accent: false },
] as const;

/**
 * Restrained Radix Sand neutral architectural canvas bands.
 * Keeps backward-compatible export name while eliminating rainbow neon pills.
 */
export function SlidingColorPillsBackdrop({
  animated = false,
  compact = false,
  className = "",
}: {
  animated?: boolean;
  compact?: boolean;
  className?: string;
}) {
  void animated;
  const bandHeight = compact ? 28 : 40;
  const gapPx = compact ? 10 : 14;

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden opacity-65",
        compact ? "gap-2.5" : "gap-3.5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {[0, 1].map((rowIdx) => (
        <div
          key={rowIdx}
          className="flex items-center"
          style={{
            gap: `${gapPx}px`,
            transform: rowIdx === 0 ? "translateX(-12px)" : "translateX(12px)",
          }}
        >
          {ARCHITECTURAL_BANDS.map((band, index) => (
            <div
              key={`${rowIdx}-${index}`}
              style={{
                width: `${compact ? Math.round(band.width * 0.68) : band.width}px`,
                height: `${bandHeight}px`,
                backgroundColor: band.surface,
              }}
              className={[
                "shrink-0 rounded-[var(--tone-radius-md)] border",
                band.accent && rowIdx === 0
                  ? "border-[var(--tone-accent-border)]"
                  : "border-[var(--tone-border-subtle)]",
              ].join(" ")}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

const VERTICAL_BAR_TOKENS = [
  "var(--tone-bg-surface)",
  "var(--tone-bg-muted)",
  "var(--tone-bg-subtle)",
  "var(--tone-accent-soft)",
  "var(--tone-bg-muted)",
  "var(--tone-bg-surface)",
  "var(--tone-bg-subtle)",
  "var(--tone-bg-muted)",
] as const;

/**
 * Neutral vertical architectural columns using Radix Sand surface tokens.
 */
export function VerticalBarBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex h-full items-stretch gap-[18px]">
        {VERTICAL_BAR_TOKENS.map((token, index) => (
          <span
            key={index}
            className="block w-[16px] shrink-0 border-x border-[var(--tone-border-subtle)]"
            style={{ backgroundColor: token }}
          />
        ))}
      </div>
    </div>
  );
}

const FLAT_BLOCKS = [
  { color: "var(--tone-bg-surface)", width: "26%", height: "52%", top: "14%", left: "8%" },
  { color: "var(--tone-bg-muted)", width: "18%", height: "36%", top: "48%", left: "36%" },
  { color: "var(--tone-accent-soft)", width: "14%", height: "24%", top: "24%", left: "58%" },
  { color: "var(--tone-bg-surface)", width: "22%", height: "44%", top: "30%", left: "72%" },
  { color: "var(--tone-bg-subtle)", width: "12%", height: "22%", top: "66%", left: "20%" },
] as const;

/**
 * Neutral off-center architectural blocks with continuous Apple G² radius.
 */
export function FlatBlockBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
    >
      {FLAT_BLOCKS.map((block, index) => (
        <span
          key={index}
          className="absolute block rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)]"
          style={{
            backgroundColor: block.color,
            width: block.width,
            height: block.height,
            top: block.top,
            left: block.left,
          }}
        />
      ))}
    </div>
  );
}

const TYPE_LINES = [
  { text: "Workspace Overview", width: "38%" },
  { text: "Production deployments synced across edge regions.", width: "72%" },
  { text: "Neutral surfaces keep focus on content and controls.", width: "56%" },
  { text: "Consistent radius ladder across cards, inputs, and dialogs.", width: "64%" },
  { text: "Calibrated contrast verified in light and dark themes.", width: "60%" },
] as const;

/**
 * Dimmed typographic specimen lines for subtle foreground/background contrast.
 */
export function TypeLineBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden px-6 opacity-30",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {TYPE_LINES.map((line, index) => (
        <span
          key={index}
          className="block truncate text-[13px] leading-[1.6] text-[var(--tone-ink-muted)]"
          style={{ width: line.width }}
        >
          {line.text}
        </span>
      ))}
    </div>
  );
}

const RULE_WIDTHS = ["92%", "76%", "84%", "58%", "88%", "70%", "80%", "48%"] as const;

/**
 * Horizontal hairline rules for quiet architectural alignment.
 */
export function RuleLineBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col justify-center gap-5 overflow-hidden px-6 opacity-70",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {RULE_WIDTHS.map((width, index) => (
        <span key={index} className="block h-px bg-[var(--tone-border-subtle)]" style={{ width }} />
      ))}
    </div>
  );
}
