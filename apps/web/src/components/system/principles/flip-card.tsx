import { triggerToneSound } from "@registry/systems/brands/tone/modules/format";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { triggerToneHaptic } from "@registry/systems/brands/tone/modules/runtime";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { RotateCcw, RotateCw } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

/* ==========================================================================
 * 4D Tactile Double-Sided Flip Card
 *
 * - Front face: Recommended design (clean solid paper card)
 * - Back face:  Counterexample (matte recessed card, 180deg rotated)
 * - Click anywhere outside inner controls (or the corner flip button) to flip
 * - Subtle pointer-driven 3D micro-tilt + specular sheen on fine desktop pointers
 * - Instant non-spatial swap under prefers-reduced-motion / instant mode
 * ========================================================================== */

const INTERACTIVE_SELECTOR =
  "button, a, input, textarea, select, label, [role='switch'], [role='button'], [role='tab'], [role='tablist'], [role='checkbox'], [role='slider'], [data-no-flip]";

const FLIP_SPRING = {
  type: "spring" as const,
  stiffness: 220,
  damping: 24,
  mass: 0.9,
};

const TILT_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 28,
  mass: 0.6,
};

export const FlipButtonModeContext = React.createContext<"labeled" | "peel" | "stage">("labeled");
export const FlipCardTitleContext = React.createContext<string>("");

function PaperPeelCornerButton({
  side,
  label,
  hintLabel,
  title,
  instantLike,
  onClick,
}: {
  side: "front" | "back";
  label: string;
  hintLabel: string;
  title: string;
  instantLike: boolean;
  onClick: () => void;
}) {
  const reactId = React.useId();
  const safeId = reactId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `tone-peel-${side}-${safeId}`;
  const isFront = side === "front";

  // Subtle folded corner pinned cleanly inside the intact G2 outer card radius
  // (no corner cutout punching through the border, zero CSS filter so preserve-3d stays crisp).
  const flapPath = "M 6 32 L 6 11 Q 6 6 11 6 L 32 6 Z";
  const flapEdgePath = "M 6 32 L 6 11 Q 6 6 11 6 L 32 6";
  const shadowOuterPath = "M 5.8 31.8 L 3.4 3.4 L 31.8 5.8 Z";
  const shadowInnerPath = "M 5.9 31.9 L 4.8 4.8 L 31.9 5.9 Z";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={title}
      data-flip-peel={side}
      className="group/peel tone-focus absolute end-0 bottom-0 z-10 inline-flex h-11 min-w-11 cursor-pointer items-end justify-end rounded-ss-[var(--tone-radius-md)] bg-transparent ps-3 focus-visible:outline-offset-[-3px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none inline-flex items-center gap-1 pe-10 pb-2.5 text-[length:calc(12px*var(--tone-font-scale,1))] leading-none font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] group-hover/peel:text-[var(--tone-ink)] group-focus-visible/peel:text-[var(--tone-ink)]"
      >
        {isFront ? (
          <RotateCw
            size={11}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className="shrink-0 opacity-80 transition-opacity duration-[var(--tone-dur-micro)] group-hover/peel:opacity-100"
          />
        ) : (
          <RotateCcw
            size={11}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className="shrink-0 opacity-80 transition-opacity duration-[var(--tone-dur-micro)] group-hover/peel:opacity-100"
          />
        )}
        <span>{hintLabel}</span>
      </span>
      {/* Mirror around the 34x34 box center in RTL so the SVG stays pinned inside the card edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute end-0 bottom-0 block size-[34px] rtl:-scale-x-100"
      >
        <svg
          viewBox="0 0 32 32"
          width={34}
          height={34}
          className={[
            "block size-[34px] origin-bottom-right",
            instantLike
              ? "scale-[0.95]"
              : "scale-[0.95] transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover/peel:scale-[1.12] group-focus-visible/peel:scale-[1.12]",
          ].join(" ")}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "var(--tone-bg-surface)" }} />
              <stop
                offset="52%"
                style={{
                  stopColor: isFront ? "var(--tone-bg-stage)" : "var(--tone-bg-surface)",
                }}
              />
              <stop
                offset="100%"
                style={{
                  stopColor: "var(--tone-border-strong)",
                  stopOpacity: isFront ? 0.95 : 0.85,
                }}
              />
            </linearGradient>
          </defs>

          {/* Ambient crease shadow beneath the curled tab (solid scrim + fillOpacity for WebKit safety) */}
          <path d={shadowOuterPath} style={{ fill: "var(--tone-scrim)" }} fillOpacity={0.14} />
          <path d={shadowInnerPath} style={{ fill: "var(--tone-scrim)" }} fillOpacity={0.28} />

          {/* Curled paper back flap */}
          <path d={flapPath} style={{ fill: `url(#${gradId})` }} />

          {/* Crisp 1px physical paper edge */}
          <path
            d={flapEdgePath}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1}
            strokeLinejoin="round"
            style={{
              stroke: "var(--tone-border-strong)",
            }}
          />
        </svg>
      </span>
    </button>
  );
}

export function TactileFlipCard({
  locale,
  frontLabel,
  backLabel,
  extraControl,
  frontContent,
  backContent,
  minHeightClass = "min-h-[124px]",
  align = "center",
}: {
  locale: Locale;
  frontLabel: string;
  backLabel: string;
  extraControl?: React.ReactNode;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  minHeightClass?: string;
  align?: "center" | "start";
}) {
  const flipButtonMode = React.useContext(FlipButtonModeContext);
  const contextTitle = React.useContext(FlipCardTitleContext);
  const isPeel = flipButtonMode === "peel";
  const isStage = flipButtonMode === "stage";
  const showLabeledButton = flipButtonMode === "labeled";
  const t = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const instantLike = motionMode === "instant" || motionMode === "reduced";
  const [flipped, setFlipped] = React.useState(false);
  const [isFlipping, setIsFlipping] = React.useState(false);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const handleFlip = React.useCallback(() => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (!instantLike) setIsFlipping(true);
    setFlipped((prev) => !prev);
  }, [instantLike]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) return;
    handleFlip();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (instantLike || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--flip-gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--flip-gy", `${(py * 100).toFixed(1)}%`);
    const target = e.target as HTMLElement | null;
    if (target?.closest(INTERACTIVE_SELECTOR)) {
      setTilt((prev) => (prev.rx === 0 && prev.ry === 0 ? prev : { rx: 0, ry: 0 }));
      return;
    }
    setTilt({
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const showFront = !flipped || isFlipping;
  const showBack = flipped || isFlipping;

  const frontAriaLabel = contextTitle
    ? `${contextTitle} · ${backLabel}: ${t("翻到反面", "Flip to back")}`
    : `${backLabel}: ${t("翻到反面", "Flip to back")}`;
  const backAriaLabel = contextTitle
    ? `${contextTitle} · ${frontLabel}: ${t("翻回正面", "Flip back to front")}`
    : `${frontLabel}: ${t("翻回正面", "Flip back to front")}`;

  const frontPeelButton = isPeel ? (
    <PaperPeelCornerButton
      side="front"
      label={frontAriaLabel}
      hintLabel={backLabel}
      title={t("翻到反面查看反例", "Flip to counterexample")}
      instantLike={instantLike}
      onClick={handleFlip}
    />
  ) : null;

  const backPeelButton = isPeel ? (
    <PaperPeelCornerButton
      side="back"
      label={backAriaLabel}
      hintLabel={frontLabel}
      title={t("翻回正面查看推荐", "Flip back to recommended")}
      instantLike={instantLike}
      onClick={handleFlip}
    />
  ) : null;

  if (isStage) {
    const stageSwitch = (
      <div
        role="group"
        aria-label={t("切换推荐与反例", "Switch recommended and avoid")}
        data-no-flip=""
        className="inline-flex items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)] p-0.5"
      >
        <button
          type="button"
          aria-pressed={!flipped}
          aria-label={contextTitle ? `${contextTitle} · ${frontLabel}` : frontLabel}
          onClick={() => {
            if (flipped) handleFlip();
          }}
          className={[
            "tone-focus tone-touch-target inline-flex min-h-7 cursor-pointer items-center rounded-[var(--tone-radius-pill)] px-3 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)]",
            !flipped
              ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
              : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
          ].join(" ")}
        >
          {frontLabel}
        </button>
        <button
          type="button"
          aria-pressed={flipped}
          aria-label={contextTitle ? `${contextTitle} · ${backLabel}` : backLabel}
          onClick={() => {
            if (!flipped) handleFlip();
          }}
          className={[
            "tone-focus tone-touch-target inline-flex min-h-7 cursor-pointer items-center rounded-[var(--tone-radius-pill)] px-3 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)]",
            flipped
              ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
              : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
          ].join(" ")}
        >
          {backLabel}
        </button>
      </div>
    );

    const stageFrontFace = (
      <div
        aria-hidden={flipped}
        inert={flipped}
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          visibility: showFront ? "visible" : "hidden",
        }}
        className={[
          "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-center",
          minHeightClass,
          flipped ? "pointer-events-none" : "pointer-events-auto",
        ].join(" ")}
      >
        <div
          className={`min-w-0 cursor-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-subtle)] select-text sm:p-6 ${align === "start" ? "mb-auto" : "my-auto"}`}
        >
          {frontContent}
        </div>
      </div>
    );

    const stageBackFace = (
      <div
        aria-hidden={!flipped}
        inert={!flipped}
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: instantLike ? undefined : "rotateY(180deg)",
          visibility: showBack ? "visible" : "hidden",
        }}
        className={[
          "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-center",
          minHeightClass,
          !flipped ? "pointer-events-none" : "pointer-events-auto",
        ].join(" ")}
      >
        <div
          className={`min-w-0 cursor-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-strong)] select-text sm:p-6 ${align === "start" ? "mb-auto" : "my-auto"}`}
        >
          {backContent}
        </div>
      </div>
    );

    return (
      <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4 sm:p-6">
        <div className="mb-3.5 flex items-center justify-end gap-2">
          {extraControl}
          {stageSwitch}
        </div>
        {instantLike ? (
          <div
            ref={cardRef}
            onClick={handleCardClick}
            className="grid min-w-0 cursor-pointer select-none"
          >
            {stageFrontFace}
            {stageBackFace}
          </div>
        ) : (
          <div
            ref={cardRef}
            style={{ perspective: "1400px" }}
            onClick={handleCardClick}
            className="min-w-0 cursor-pointer select-none"
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={FLIP_SPRING}
              onAnimationComplete={() => setIsFlipping(false)}
              style={{ transformStyle: "preserve-3d" }}
              className="relative grid min-w-0"
            >
              {stageFrontFace}
              {stageBackFace}
            </motion.div>
          </div>
        )}
      </div>
    );
  }

  const frontFace = (
    <div
      aria-hidden={flipped}
      inert={flipped}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        visibility: showFront ? "visible" : "hidden",
      }}
      className={[
        "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] transition-shadow duration-[var(--tone-dur-micro)]",
        isPeel ? "px-5 pt-5 pb-11 sm:px-6 sm:pt-6 sm:pb-11" : "p-5 sm:p-6",
        minHeightClass,
        hovered ? "shadow-[var(--tone-shadow-md)]" : "shadow-[var(--tone-shadow-sm)]",
        flipped ? "pointer-events-none" : "pointer-events-auto",
      ].join(" ")}
    >
      {!instantLike ? (
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(460px circle at var(--flip-gx, 50%) var(--flip-gy, 20%), color-mix(in srgb, var(--tone-ink) 4.5%, transparent), transparent 65%)",
          }}
          className={[
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-[var(--tone-dur-micro)]",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ) : null}

      {extraControl || showLabeledButton ? (
        <div className="relative z-10 flex items-center justify-end gap-2">
          {extraControl}
          {showLabeledButton ? (
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={handleFlip}
              aria-label={frontAriaLabel}
              className="tone-touch-target gap-1.5 rounded-[var(--tone-radius-pill)]"
            >
              <span>{backLabel}</span>
              <RotateCw
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0"
              />
            </ToneButton>
          ) : null}
        </div>
      ) : null}

      <div
        className={`relative z-10 min-w-0 cursor-auto select-text ${
          align === "start" ? "mb-auto" : "my-auto"
        } ${extraControl || showLabeledButton ? "pt-4" : ""}`}
      >
        {frontContent}
      </div>

      {frontPeelButton}
    </div>
  );

  const backFace = (
    <div
      aria-hidden={!flipped}
      inert={!flipped}
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: instantLike ? undefined : "rotateY(180deg)",
        visibility: showBack ? "visible" : "hidden",
      }}
      className={[
        "relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] transition-shadow duration-[var(--tone-dur-micro)]",
        isPeel ? "px-5 pt-5 pb-11 sm:px-6 sm:pt-6 sm:pb-11" : "p-5 sm:p-6",
        minHeightClass,
        hovered ? "shadow-[var(--tone-shadow-md)]" : "shadow-[var(--tone-shadow-sm)]",
        !flipped ? "pointer-events-none" : "pointer-events-auto",
      ].join(" ")}
    >
      {!instantLike ? (
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(460px circle at var(--flip-gx, 50%) var(--flip-gy, 20%), color-mix(in srgb, var(--tone-ink) 4%, transparent), transparent 65%)",
          }}
          className={[
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-[var(--tone-dur-micro)]",
            hovered ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      ) : null}

      {extraControl || showLabeledButton ? (
        <div className="relative z-10 flex items-center justify-end gap-2">
          {extraControl}
          {showLabeledButton ? (
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={handleFlip}
              aria-label={backAriaLabel}
              className="tone-touch-target gap-1.5 rounded-[var(--tone-radius-pill)]"
            >
              <RotateCcw
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0"
              />
              <span>{frontLabel}</span>
            </ToneButton>
          ) : null}
        </div>
      ) : null}

      <div
        className={`relative z-10 min-w-0 cursor-auto select-text ${
          align === "start" ? "mb-auto" : "my-auto"
        } ${extraControl || showLabeledButton ? "pt-4" : ""}`}
      >
        {backContent}
      </div>

      {backPeelButton}
    </div>
  );

  if (instantLike) {
    return (
      <div
        ref={cardRef}
        onClick={handleCardClick}
        className="group grid min-w-0 cursor-pointer select-none"
      >
        {frontFace}
        {backFace}
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      style={{ perspective: "1400px" }}
      onClick={handleCardClick}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group min-w-0 cursor-pointer select-none"
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={TILT_SPRING}
        style={{ transformStyle: "preserve-3d" }}
        className="min-w-0"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={FLIP_SPRING}
          onAnimationComplete={() => setIsFlipping(false)}
          style={{ transformStyle: "preserve-3d" }}
          className="relative grid min-w-0"
        >
          {frontFace}
          {backFace}
        </motion.div>
      </motion.div>
    </div>
  );
}
