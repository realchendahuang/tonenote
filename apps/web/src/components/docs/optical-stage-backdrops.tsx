import * as React from "react";

/**
 * Crisp 40px hairline grid with smooth radial fade into the neutral stage ground.
 * Uses tokens.css `.tone-optical-grid` (4-stop explicit linear gradients) so both the
 * human eye and the WebGL2 DOM snapshot engine capture straight lines for clear glass bezels to bend.
 */
export function OpticalGridBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={["tone-optical-grid pointer-events-none absolute inset-0", className]
        .filter(Boolean)
        .join(" ")}
    />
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
 * Two staggered rows of crisp solid rounded-full color pills gliding behind frosted
 * WebGL2 radial glass cards so the curved rim visibly pulls vibrant color inward.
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
      {/* Row 1 */}
      <div className="flex w-max items-center">
        <div
          className={[
            "flex shrink-0 items-center",
            animated ? "tone-pill-track-left" : "-translate-x-10",
          ].join(" ")}
          style={{ gap: `${gapPx}px`, paddingRight: `${gapPx}px` }}
        >
          {[0, 1].map((dup) =>
            TOP_ROW_PILLS.map((pill, idx) => (
              <div
                key={`t-${dup}-${idx}`}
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

      {/* Row 2 */}
      <div className="flex w-max items-center">
        <div
          className={[
            "flex shrink-0 items-center",
            animated ? "tone-pill-track-right" : "-translate-x-24",
          ].join(" ")}
          style={{ gap: `${gapPx}px`, paddingRight: `${gapPx}px` }}
        >
          {[0, 1].map((dup) =>
            BOTTOM_ROW_PILLS.map((pill, idx) => (
              <div
                key={`b-${dup}-${idx}`}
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

      {/* Left & right stage perimeter edge fades (narrow 10% fade keeps vivid pills visible beside cards) */}
      <div
        style={{
          background:
            "linear-gradient(to right, var(--tone-bg-stage, var(--tone-bg-recessed)) 0%, transparent 10%, transparent 90%, var(--tone-bg-stage, var(--tone-bg-recessed)) 100%)",
        }}
        className="absolute inset-0"
      />
    </div>
  );
}
