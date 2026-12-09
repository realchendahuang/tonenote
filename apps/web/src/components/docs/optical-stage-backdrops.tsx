import * as React from "react";

/**
 * Backdrops for the live overlay glass demos.
 *
 * The glass bends whatever the DOM snapshot engine can read: flat colour and plain
 * DOM (shapes, lines, text). A gradient, a mask, an image or an SVG is invisible to
 * the snapshot, so glass over one bends nothing. Every subject here is drawn with
 * boxes, hairlines and text.
 */

const GRID_COLS = 13;
const GRID_ROWS = 7;
const GRID_CELL = 40;

/** 1 at the middle of the grid, falling to 0 at its edge. */
function gridFade(col: number, row: number): number {
  const distance = Math.hypot(
    (col - (GRID_COLS - 1) / 2) / (GRID_COLS / 2),
    (row - (GRID_ROWS - 1) / 2) / (GRID_ROWS / 2)
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
}

/**
 * A crisp hairline grid, centred on the glass so its lines pass under the rim.
 * Each cell draws its own top and left line as a 1px box: the snapshot reads
 * boxes, and the fade is per-cell opacity rather than a mask over the whole stage.
 */
export function OpticalGridBackdrop({ className = "" }: { className?: string }) {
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

const TOP_ROW_PILLS = [
  { color: "#0a84ff", width: 108 },
  { color: "#ff6b3d", width: 118 },
  { color: "#30d158", width: 96 },
  { color: "#ff375f", width: 112 },
  { color: "#ffd60a", width: 102 },
  { color: "#bf5af2", width: 114 },
] as const;

const BOTTOM_ROW_PILLS = [
  { color: "#30d158", width: 104 },
  { color: "#ff375f", width: 116 },
  { color: "#ffd60a", width: 98 },
  { color: "#bf5af2", width: 112 },
  { color: "#0a84ff", width: 108 },
  { color: "#ff6b3d", width: 104 },
] as const;

/**
 * Two staggered rows of solid colour pills gliding behind frosted glass. The rows
 * run past the edges of the stage: the glass pulls the colour inward at its rim.
 */
export function SlidingColorPillsBackdrop({
  animated = true,
  compact = false,
  className = "",
}: {
  animated?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const pillHeight = compact ? 34 : 52;
  const gapPx = compact ? 10 : 14;

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden",
        compact ? "gap-2.5" : "gap-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex w-max items-center">
        <div
          className={[
            "flex shrink-0 items-center",
            animated ? "tone-pill-track-left" : "-translate-x-10",
          ].join(" ")}
          style={{ gap: `${gapPx}px`, paddingRight: `${gapPx}px` }}
        >
          {[0, 1].map((dup) =>
            TOP_ROW_PILLS.map((pill, index) => (
              <div
                key={`t-${dup}-${index}`}
                style={{
                  width: `${compact ? Math.round(pill.width * 0.65) : pill.width}px`,
                  height: `${pillHeight}px`,
                  backgroundColor: pill.color,
                }}
                className="shrink-0 rounded-full"
              />
            ))
          )}
        </div>
      </div>

      <div className="flex w-max items-center">
        <div
          className={[
            "flex shrink-0 items-center",
            animated ? "tone-pill-track-right" : "-translate-x-24",
          ].join(" ")}
          style={{ gap: `${gapPx}px`, paddingRight: `${gapPx}px` }}
        >
          {[0, 1].map((dup) =>
            BOTTOM_ROW_PILLS.map((pill, index) => (
              <div
                key={`b-${dup}-${index}`}
                style={{
                  width: `${compact ? Math.round(pill.width * 0.65) : pill.width}px`,
                  height: `${pillHeight}px`,
                  backgroundColor: pill.color,
                }}
                className="shrink-0 rounded-full"
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const VERTICAL_BAR_COLORS = [
  "#d4d4d8",
  "#a1a1aa",
  "#71717a",
  "var(--tone-accent)",
  "#52525b",
  "#e4e4e7",
  "#8b8b93",
  "#3f3f46",
] as const;

/**
 * A row of flat vertical bars, centred on the glass. Straight edges are the
 * clearest subject for an edge or bezel bend: the rim pulls each bar sideways.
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
        {VERTICAL_BAR_COLORS.map((color, index) => (
          <span
            key={index}
            className="block w-[16px] shrink-0"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}

const FLAT_BLOCKS = [
  { color: "#e4e4e7", width: "26%", height: "54%", top: "12%", left: "8%" },
  { color: "#71717a", width: "18%", height: "38%", top: "46%", left: "36%" },
  { color: "var(--tone-accent)", width: "14%", height: "26%", top: "22%", left: "58%" },
  { color: "#a1a1aa", width: "22%", height: "46%", top: "30%", left: "72%" },
  { color: "#52525b", width: "12%", height: "22%", top: "66%", left: "20%" },
] as const;

/**
 * Flat rectangles of one colour each, laid out off-centre. A lens over this
 * magnifies real edges, so the swell of the thumb reads at a glance.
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
          className="absolute block rounded-[6px]"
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
  { text: "Tone Pavilion", width: "38%" },
  { text: "Optical notes on glass, light and the page behind it.", width: "72%" },
  { text: "Every surface bends what it stands on.", width: "56%" },
  { text: "Colour is flat; the rim is where it turns.", width: "64%" },
  { text: "Read through a 38px dialog, the letters travel.", width: "60%" },
] as const;

/**
 * Real lines of type, dimmed. A dialog over this refracts the words along its
 * edge, which is the one thing a flat colour field cannot show.
 */
export function TypeLineBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden px-6 opacity-45",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {TYPE_LINES.map((line, index) => (
        <span
          key={index}
          className="block truncate text-[13px] leading-[1.6] text-[var(--tone-ink)]"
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
 * Horizontal hairlines, the reading of a ruled sheet. Controls over this show
 * their edges sliding, which flat colour cannot.
 */
export function RuleLineBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute inset-0 flex flex-col justify-center gap-5 overflow-hidden px-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {RULE_WIDTHS.map((width, index) => (
        <span
          key={index}
          className="block h-px bg-[var(--tone-optical-grid-line)]"
          style={{ width }}
        />
      ))}
    </div>
  );
}
