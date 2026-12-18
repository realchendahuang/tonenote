import {
  ToneDynamicPill,
  ToneFluidTray,
  type ToneDynamicPillStatus,
} from "@registry/systems/brands/tone/modules/fluid";
import { ToneIconCheck } from "@registry/systems/brands/tone/modules/icons";
import {
  ToneFloatingDock,
  ToneSwipeRow,
  type ToneFloatingDockItem,
} from "@registry/systems/brands/tone/modules/mobile";
import {
  TONE_EXIT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { ToneSplitPane } from "@registry/systems/brands/tone/modules/patterns";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCalendar,
  type ToneCalendarRange,
} from "@registry/systems/brands/tone/modules/ui/calendar";
import { ToneMorphCard } from "@registry/systems/brands/tone/modules/ui/morph-card";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  ToneStepper,
  type ToneStepperStep,
} from "@registry/systems/brands/tone/modules/ui/stepper";
import {
  Archive,
  ChevronRight,
  Compass,
  Folder,
  Home,
  Layers,
  Pin,
  RotateCw,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import {
  type HomeSceneProps,
  useIsCompactViewport,
  useKineticNumber,
} from "@/components/home/scene-kit";
import { SYSTEM_TOPICS } from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n";

/* ==========================================================================
 * Scene 11 — 4-Beat Liquid Glass Dock & Dynamic Island
 * ========================================================================== */

type FluidViewId = "home" | "explore" | "layers" | "files" | "tune";

const FLUID_VIEW_ORDER: ReadonlyArray<FluidViewId> = ["home", "explore", "layers", "files", "tune"];

const FLUID_PILL_META: Record<
  FluidViewId,
  {
    status: ToneDynamicPillStatus;
    label: string;
    detail?: string;
    progress?: number;
    metrics: readonly [string, string, string];
  }
> = {
  home: { status: "idle", label: "01 · Tone 1.0", detail: "G²", metrics: ["90%", "9%", "1%"] },
  explore: {
    status: "loading",
    label: "02 · OKLCH",
    progress: 68,
    metrics: [String(COMPONENT_CATALOG_INDEX.length), String(SYSTEM_TOPICS.length), "AAA"],
  },
  layers: {
    status: "success",
    label: "03 · Glass",
    detail: "135°",
    metrics: ["18px", "140%", "3×"],
  },
  files: { status: "loading", label: "04 · Sync", progress: 92, metrics: ["24/24", "0ms", "OK"] },
  tune: { status: "idle", label: "05 · Spring", detail: "ζ 0.9", metrics: ["320", "34", "1.0"] },
};

const EQUALIZER_BARS = [42, 74, 58, 92, 66, 84, 50, 96, 72, 60, 86, 48] as const;

const FLUID_BEAT_TARGETS: ReadonlyArray<{
  view: FluidViewId;
  pillExpanded: boolean;
  searchOpen: boolean;
}> = [
  { view: "explore", pillExpanded: false, searchOpen: false },
  { view: "layers", pillExpanded: true, searchOpen: false },
  { view: "files", pillExpanded: false, searchOpen: true },
  { view: "tune", pillExpanded: false, searchOpen: false },
];

export function FluidDockScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const stageTx = useToneMotionTransition(TONE_SPRING_GENTLE);
  const stageExitTx = useToneMotionTransition(TONE_EXIT_TRANSITION);
  const barSpringTx = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const initialView: FluidViewId = reduced
    ? (FLUID_BEAT_TARGETS[beat]?.view ?? "explore")
    : direction > 0
      ? "home"
      : "files";

  const [viewState, setViewState] = React.useState<{ id: FluidViewId; dir: 1 | -1 }>({
    id: initialView,
    dir: direction,
  });
  const [pillExpanded, setPillExpanded] = React.useState(() => (reduced ? beat === 1 : false));
  const [searchOpen, setSearchOpen] = React.useState(() => (reduced ? beat === 2 : false));
  const [searchQuery, setSearchQuery] = React.useState("");

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  const dockItems: ReadonlyArray<ToneFloatingDockItem> = React.useMemo(
    () => [
      {
        id: "home",
        label: t("首页", "Home"),
        icon: <Home className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
      },
      {
        id: "explore",
        label: t("色彩", "Color"),
        icon: <Compass className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
      },
      {
        id: "layers",
        label: t("图层", "Layers"),
        icon: <Layers className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
        badge: 3,
      },
      {
        id: "files",
        label: t("网格", "Grid"),
        icon: <Folder className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
      },
      {
        id: "tune",
        label: t("调校", "Tune"),
        icon: <SlidersHorizontal className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
      },
    ],
    [t]
  );

  const transitionToView = React.useCallback((nextId: FluidViewId) => {
    setViewState((prev) => {
      if (prev.id === nextId) return prev;
      const prevIdx = FLUID_VIEW_ORDER.indexOf(prev.id);
      const nextIdx = FLUID_VIEW_ORDER.indexOf(nextId);
      return { id: nextId, dir: nextIdx >= prevIdx ? 1 : -1 };
    });
  }, []);

  React.useEffect(() => {
    cancelEntry();
    const target = FLUID_BEAT_TARGETS[beat] ?? FLUID_BEAT_TARGETS[0]!;

    const applyBeat = () => {
      transitionToView(target.view);
      setPillExpanded(target.pillExpanded);
      setSearchOpen(target.searchOpen);
      if (!target.searchOpen) setSearchQuery("");
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        applyBeat();
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 170);
      return;
    }

    applyBeat();
  }, [beat, reduced, cancelEntry, transitionToView]);

  const handleDockChange = React.useCallback(
    (nextRaw: string) => {
      cancelEntry();
      transitionToView(nextRaw as FluidViewId);
    },
    [cancelEntry, transitionToView]
  );

  const handleSearchChange = React.useCallback(
    (val: string) => {
      cancelEntry();
      setSearchQuery(val);
      const q = val.trim().toLowerCase();
      if (!q) return;
      const numIdx = Number.parseInt(q, 10);
      if (numIdx >= 1 && numIdx <= FLUID_VIEW_ORDER.length) {
        transitionToView(FLUID_VIEW_ORDER[numIdx - 1]!);
        return;
      }
      const match = dockItems.find(
        (item) => item.id.includes(q) || item.label.toLowerCase().includes(q)
      );
      if (match) {
        transitionToView(match.id as FluidViewId);
      }
    },
    [cancelEntry, dockItems, transitionToView]
  );

  const activePill = FLUID_PILL_META[viewState.id];

  return (
    <div className="w-full">
      <div className="relative h-[400px] w-full overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-card)] sm:h-[480px] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        {/* Live Full-Bleed Architectural Backdrop (Directly Refracted Behind Pill & Liquid Dock) */}
        <AnimatePresence initial={false} custom={viewState.dir}>
          <motion.div
            key={viewState.id}
            custom={viewState.dir}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, x: viewState.dir > 0 ? 64 : -64, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: stageExitTx }
                : {
                    opacity: 0,
                    x: viewState.dir > 0 ? -52 : 52,
                    scale: 0.985,
                    transition: stageExitTx,
                  }
            }
            transition={stageTx}
            className="absolute inset-0"
          >
            {viewState.id === "home" && (
              <div className="grid h-full w-full grid-cols-[1.15fr_0.85fr]">
                <div className="tone-precision-grid relative flex flex-col justify-between bg-[var(--tone-bg-surface)] px-6 pt-18 pb-6 sm:p-12">
                  <span className="tone-display-heading tone-tabular text-[length:calc(72px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(132px*var(--tone-font-scale,1))]">
                    01
                  </span>
                  <div className="flex flex-col gap-3 pb-16">
                    <div className="h-3.5 w-3/4 rounded-full bg-[var(--tone-primary)]" />
                    <div className="h-3.5 w-1/2 rounded-full bg-[var(--tone-border-strong)]" />
                  </div>
                </div>
                <div className="relative flex flex-col justify-between bg-[var(--tone-primary)] px-6 pt-18 pb-6 text-[var(--tone-ink-on-primary)] sm:p-12">
                  <div className="ml-auto size-14 rounded-[var(--tone-radius-xl)] bg-[var(--tone-accent)] sm:size-24" />
                  <div className="grid grid-cols-2 gap-3 pb-16">
                    <div className="h-20 rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent)] sm:h-24" />
                    <div className="h-20 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] sm:h-24" />
                  </div>
                </div>
              </div>
            )}

            {viewState.id === "explore" && (
              <div className="relative grid h-full w-full grid-cols-1 grid-rows-[auto_1fr] bg-[var(--tone-bg-surface)] sm:grid-cols-[0.42fr_0.58fr] sm:grid-rows-none">
                <div className="flex flex-row items-center justify-between gap-4 bg-[var(--tone-accent)] px-5 pt-16 pb-3.5 text-[var(--tone-ink-on-accent)] sm:flex-col sm:items-stretch sm:p-12">
                  <span className="tone-display-heading tone-tabular text-[length:calc(44px*var(--tone-font-scale,1))] leading-none sm:text-[length:calc(132px*var(--tone-font-scale,1))]">
                    02
                  </span>
                  <div className="h-8 w-28 rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] opacity-85 sm:h-20 sm:w-full sm:rounded-[var(--tone-radius-xl)]" />
                </div>
                <div className="tone-precision-grid flex flex-col justify-between gap-2.5 bg-[var(--tone-bg-subtle)] p-4 sm:gap-0 sm:p-12">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 sm:pt-10">
                    <div className="h-14 rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] sm:h-28 sm:rounded-[var(--tone-radius-xl)]" />
                    <div className="h-14 rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent)] sm:h-28 sm:rounded-[var(--tone-radius-xl)]" />
                    <div className="h-14 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] sm:h-28 sm:rounded-[var(--tone-radius-xl)]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 pb-16 sm:gap-3 sm:pb-14">
                    <div className="h-12 rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent-soft)] sm:h-24 sm:rounded-[var(--tone-radius-xl)]" />
                    <div className="h-12 rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] sm:h-24 sm:rounded-[var(--tone-radius-xl)]" />
                  </div>
                </div>
              </div>
            )}

            {viewState.id === "layers" && (
              <div className="tone-precision-grid relative flex h-full w-full items-center justify-center bg-[var(--tone-bg-recessed)] px-6 pt-16 pb-8 sm:p-12">
                <div className="relative h-full w-full max-w-3xl">
                  <motion.div
                    initial={reduced ? false : { x: -16, y: 12, opacity: 0.7 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={stageTx}
                    className="absolute top-6 left-0 h-[62%] w-[56%] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] sm:p-7"
                  >
                    <span className="tone-display-heading tone-tabular text-[length:calc(64px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(108px*var(--tone-font-scale,1))]">
                      03
                    </span>
                  </motion.div>
                  <motion.div
                    initial={reduced ? false : { x: 12, y: 20, opacity: 0.7 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={stageTx}
                    className="absolute top-[22%] left-[24%] h-[64%] w-[54%] rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] p-5 shadow-[var(--tone-shadow-md)] sm:p-7"
                  />
                  <motion.div
                    initial={reduced ? false : { x: 24, y: -12, opacity: 0.7 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={stageTx}
                    className="absolute right-0 bottom-4 h-[56%] w-[46%] rounded-[var(--tone-radius-xl)] bg-[var(--tone-accent)] p-5 shadow-[var(--tone-shadow-md)] sm:p-7"
                  />
                </div>
              </div>
            )}

            {viewState.id === "files" && (
              <div className="grid h-full w-full grid-cols-[1.7fr_1fr_1fr_1fr_1fr_0.8fr] sm:grid-cols-6">
                <div className="flex items-start bg-[var(--tone-bg-surface)] px-3 pt-18 pb-6 sm:p-6 sm:pt-8">
                  <span className="tone-display-heading tone-tabular text-[length:calc(44px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(84px*var(--tone-font-scale,1))]">
                    04
                  </span>
                </div>
                <div className="bg-[var(--tone-primary)]" />
                <div className="tone-precision-grid bg-[var(--tone-bg-subtle)]" />
                <div className="bg-[var(--tone-accent)]" />
                <div className="bg-[var(--tone-primary)]" />
                <div className="bg-[var(--tone-bg-surface)]" />
              </div>
            )}

            {viewState.id === "tune" && (
              <div className="tone-precision-grid relative flex h-full w-full flex-col justify-between bg-[var(--tone-bg-surface)] px-6 pt-18 pb-4 sm:px-12 sm:pt-8">
                <span className="tone-display-heading tone-tabular text-[length:calc(72px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(120px*var(--tone-font-scale,1))]">
                  05
                </span>
                <div className="grid h-[58%] w-full grid-cols-12 items-end gap-1.5 sm:gap-3">
                  {EQUALIZER_BARS.map((pct, idx) => (
                    <motion.div
                      key={idx}
                      initial={reduced ? false : { scaleY: 0.18 }}
                      animate={{ scaleY: 1 }}
                      transition={
                        reduced ? barSpringTx : { ...TONE_SPRING_SNAPPY, delay: idx * 0.022 }
                      }
                      style={{ height: `${pct}%`, transformOrigin: "bottom" }}
                      className={`w-full rounded-t-[var(--tone-radius-md)] ${
                        idx === 3 || idx === 7
                          ? "bg-[var(--tone-accent)]"
                          : idx % 2 === 0
                            ? "bg-[var(--tone-primary)]"
                            : "bg-[var(--tone-bg-stage)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Top Floating Overlay: Morphing Dynamic Island Pill */}
        <div className="pointer-events-none absolute inset-x-0 top-5 z-10 flex justify-center px-3 sm:top-8 sm:px-4">
          <div className="pointer-events-auto flex max-w-full justify-center">
            <ToneDynamicPill
              status={activePill.status}
              label={activePill.label}
              detail={activePill.detail}
              progress={activePill.progress}
              expanded={pillExpanded}
              onExpandedChange={(next) => {
                cancelEntry();
                setPillExpanded(next);
              }}
              icon={<Layers className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
              expandedContent={
                <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {activePill.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-center"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              }
              locale={locale}
            />
          </div>
        </div>

        {/* Bottom Floating Overlay: Drag-to-Scrub Liquid Glass Capsule Dock + Expanding Search */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-2 sm:bottom-8 sm:px-4">
          <div className="pointer-events-auto flex max-w-full justify-center">
            <ToneFloatingDock
              items={dockItems}
              activeId={viewState.id}
              onChange={handleDockChange}
              searchable
              searchOpen={searchOpen}
              onSearchOpenChange={(next) => {
                cancelEntry();
                setSearchOpen(next);
              }}
              searchValue={searchQuery}
              onSearchChange={handleSearchChange}
              showLabels={false}
              locale={locale}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 12 — Single-Surface Height-Morphing Fluid Tray
 * ========================================================================== */

type TrayViewId = "preset" | "inspect" | "confirmed";
type TrayPresetId = "sand" | "slate" | "paper";

const TRAY_BEAT_VIEWS: ReadonlyArray<TrayViewId> = ["preset", "inspect", "confirmed"];

const TRAY_PRESETS: ReadonlyArray<{
  id: TrayPresetId;
  labelZh: string;
  labelEn: string;
  chip: string;
  radius: number;
  blur: number;
  stiffness: number;
  damping: number;
  contrast: number;
  swatchClass: string;
}> = [
  {
    id: "sand",
    labelZh: "砂纸",
    labelEn: "Sand",
    chip: "L97",
    radius: 22,
    blur: 18,
    stiffness: 420,
    damping: 34,
    contrast: 16.4,
    swatchClass: "bg-[var(--tone-primary)]",
  },
  {
    id: "slate",
    labelZh: "岩灰",
    labelEn: "Slate",
    chip: "L95",
    radius: 16,
    blur: 20,
    stiffness: 520,
    damping: 38,
    contrast: 15.8,
    swatchClass: "bg-[var(--tone-accent)]",
  },
  {
    id: "paper",
    labelZh: "纯纸",
    labelEn: "Paper",
    chip: "L99",
    radius: 10,
    blur: 14,
    stiffness: 320,
    damping: 34,
    contrast: 17.2,
    swatchClass: "bg-[var(--tone-ink-secondary)]",
  },
];

export function FluidTrayScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tileSpringTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const presetGroupId = React.useId();

  const initialView: TrayViewId = reduced
    ? (TRAY_BEAT_VIEWS[beat] ?? "preset")
    : beat === 2 && direction < 0
      ? "inspect"
      : beat === 1
        ? "preset"
        : (TRAY_BEAT_VIEWS[beat] ?? "preset");

  const [view, setView] = React.useState<TrayViewId>(initialView);
  const [presetId, setPresetId] = React.useState<TrayPresetId>(() =>
    reduced ? "sand" : beat === 0 && direction > 0 ? "slate" : "sand"
  );

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  React.useEffect(() => {
    cancelEntry();
    const targetView = TRAY_BEAT_VIEWS[beat] ?? "preset";

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setView(targetView);
        setPresetId("sand");
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setView(targetView);
        if (beat === 0) setPresetId("sand");
      }, 160);
      return;
    }

    setView(targetView);
  }, [beat, reduced, cancelEntry]);

  const activePreset = TRAY_PRESETS.find((p) => p.id === presetId) ?? TRAY_PRESETS[0]!;
  const activePresetLabel = t(activePreset.labelZh, activePreset.labelEn);

  const trayTitle =
    view === "preset"
      ? t("Token 预设", "Token Preset")
      : view === "inspect"
        ? activePresetLabel
        : undefined;

  return (
    <div className="flex w-full flex-col items-center gap-4 sm:gap-6">
      {/* Precision-Grid Architectural Stage Holding the Single Height-Morphing Surface */}
      <div className="tone-precision-grid relative flex min-h-[400px] w-full items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-4 shadow-[var(--tone-shadow-xs)] sm:min-h-[456px] sm:p-10 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
        <div className="w-full max-w-[440px]">
          <ToneFluidTray
            open
            placement="inline"
            maxWidth={440}
            viewKey={view}
            title={trayTitle}
            onBack={
              view === "inspect"
                ? () => {
                    cancelEntry();
                    setView("preset");
                  }
                : undefined
            }
            locale={locale}
          >
            {view === "preset" && (
              <LayoutGroup id={presetGroupId}>
                <div className="grid grid-cols-3 gap-2">
                  {TRAY_PRESETS.map((preset) => {
                    const selected = preset.id === presetId;
                    const label = t(preset.labelZh, preset.labelEn);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          cancelEntry();
                          setPresetId(preset.id);
                          setView("inspect");
                        }}
                        className="tone-focus tone-pressable relative flex cursor-pointer flex-col items-start gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:p-3"
                      >
                        {selected && (
                          <motion.span
                            layoutId={`${presetGroupId}-ring`}
                            transition={tileSpringTx}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-lg)] ring-1 ring-[var(--tone-ink)] ring-inset"
                          />
                        )}
                        <div className="flex w-full items-center justify-between gap-1">
                          <span
                            className={`size-3.5 rounded-full border border-[var(--tone-border-strong)] ${preset.swatchClass}`}
                          />
                          <ChevronRight
                            className="size-3.5 text-[var(--tone-ink-muted)]"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                          />
                        </div>
                        <div className="flex w-full flex-col gap-0.5">
                          <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {label}
                          </span>
                          <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            {preset.chip}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            )}

            {view === "inspect" && (
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3">
                    <div className="tone-display-heading tone-tabular text-[length:calc(26px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(30px*var(--tone-font-scale,1))]">
                      <ToneRollingNumber
                        value={activePreset.contrast}
                        decimals={1}
                        suffix=":1"
                        suffixClassName="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]"
                        locale={locale}
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      WCAG AAA
                    </div>
                  </div>

                  <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3">
                    <div className="tone-display-heading tone-tabular text-[length:calc(26px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(30px*var(--tone-font-scale,1))]">
                      <ToneRollingNumber
                        value={activePreset.stiffness}
                        prefix="k "
                        prefixClassName="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]"
                        locale={locale}
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      ζ 0.90
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3.5">
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      --tone-radius
                    </span>
                    <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <ToneRollingNumber value={activePreset.radius} suffix="px" locale={locale} />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      --tone-glass-blur
                    </span>
                    <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <ToneRollingNumber value={activePreset.blur} suffix="px" locale={locale} />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      --tone-spring
                    </span>
                    <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <ToneRollingNumber value={activePreset.stiffness} locale={locale} />
                      <span className="mx-1 text-[var(--tone-ink-muted)]">/</span>
                      <ToneRollingNumber value={activePreset.damping} locale={locale} />
                    </span>
                  </div>
                </div>

                <ToneButton
                  variant="primary"
                  size="sm"
                  className="w-full justify-center"
                  onClick={() => {
                    cancelEntry();
                    setView("confirmed");
                  }}
                >
                  {t("应用校验", "Verify & Apply")}
                </ToneButton>
              </div>
            )}

            {view === "confirmed" && (
              <div className="flex flex-col items-center gap-4 py-1 text-center">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]">
                    <ToneIconCheck size={18} strokeWidth={1.75} active />
                  </span>
                  <span className="tone-display-heading tone-tabular text-[length:calc(30px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)]">
                    17 / 17
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <ToneBadge tone="success" size="sm">
                    AAA
                  </ToneBadge>
                  <ToneBadge tone="neutral" size="sm">
                    0ms
                  </ToneBadge>
                  <ToneBadge tone="neutral" size="sm">
                    {activePresetLabel} · {activePreset.chip}
                  </ToneBadge>
                </div>

                <ToneButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    cancelEntry();
                    setView("preset");
                  }}
                >
                  <RotateCw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  {t("重播", "Replay")}
                </ToneButton>
              </div>
            )}
          </ToneFluidTray>
        </div>
      </div>

      {/* Minimal View Switcher Synced With Scroll Beats */}
      <ToneSegmentedControl<TrayViewId>
        ariaLabel={t("托盘视图", "Tray view")}
        size="sm"
        value={view}
        onChange={(next) => {
          cancelEntry();
          setView(next);
        }}
        options={[
          { value: "preset", label: "01" },
          { value: "inspect", label: "02" },
          { value: "confirmed", label: "03" },
        ]}
      />
    </div>
  );
}

/* ==========================================================================
 * Scene 13 — Temporal Range Calendar, Smooth SplitPane & Shared-Element Morph
 * ========================================================================== */

export function SpatialScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const startRatio = reduced ? (beat === 1 ? 0.68 : 0.52) : direction > 0 ? 0.34 : 0.7;
  const split = useKineticNumber(startRatio, reduced, {
    stiffness: 130,
    damping: 22,
    mass: 0.95,
  });
  const [range, setRange] = React.useState<ToneCalendarRange>(() =>
    beat === 1 ? { from: "2026-12-12", to: "2026-12-23" } : { from: "2026-12-10", to: "2026-12-18" }
  );

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  const { setImmediate: setSplitImmediate, setSmooth: setSplitSmooth } = split;

  React.useEffect(() => {
    cancelEntry();
    const targetRatio = beat === 1 ? 0.68 : 0.52;
    const targetRange: ToneCalendarRange =
      beat === 1
        ? { from: "2026-12-12", to: "2026-12-23" }
        : { from: "2026-12-10", to: "2026-12-18" };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setSplitImmediate(targetRatio);
        setRange(targetRange);
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setSplitSmooth(targetRatio);
        setRange(targetRange);
      }, 160);
      return;
    }

    setSplitSmooth(targetRatio);
    setRange(targetRange);
  }, [beat, reduced, cancelEntry, setSplitImmediate, setSplitSmooth]);

  const animRatio = Math.max(0.24, Math.min(0.76, split.animated));
  const displayPct = Math.round(split.target * 100);

  return (
    <div className="grid w-full grid-cols-1 items-center gap-3 sm:gap-6 lg:grid-cols-[auto_1fr] lg:gap-8">
      <div className="mx-auto w-full max-w-[350px] lg:mx-0">
        <ToneCalendar
          mode="range"
          rangeValue={range}
          onRangeChange={(next) => {
            cancelEntry();
            setRange(next);
          }}
          showTodayButton={false}
          locale={locale}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-3 sm:gap-5">
        <div className="h-[168px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] sm:h-[192px] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
          <ToneSplitPane
            ratio={animRatio}
            onRatioChange={(next) => {
              cancelEntry();
              split.setImmediate(next);
            }}
            stackBelow={420}
            minFirstPx={64}
            minSecondPx={64}
            locale={locale}
            className="h-full"
            first={
              <div className="flex h-full flex-row items-center justify-between gap-2 bg-[var(--tone-bg-surface)] px-4 py-3 sm:flex-col sm:items-start sm:p-5">
                <span className="tone-display-heading tone-tabular text-[length:calc(26px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(38px*var(--tone-font-scale,1))]">
                  <ToneRollingNumber value={displayPct} suffix="%" locale={locale} />
                </span>
                <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
                  {range.from ?? "—"}
                </span>
              </div>
            }
            second={
              <div className="tone-precision-grid flex h-full flex-row items-center justify-between gap-2 bg-[var(--tone-bg-subtle)] px-4 py-3 sm:flex-col sm:items-start sm:p-5">
                <span className="tone-display-heading tone-tabular text-[length:calc(26px*var(--tone-font-scale,1))] leading-none text-[var(--tone-accent)] sm:text-[length:calc(38px*var(--tone-font-scale,1))]">
                  <ToneRollingNumber value={100 - displayPct} suffix="%" locale={locale} />
                </span>
                <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
                  {range.to ?? "—"}
                </span>
              </div>
            }
          />
        </div>

        <ToneMorphCard
          id="home-morph-specimen"
          title="TN-BRAND-111"
          meta="v1.0"
          locale={locale}
          badge={
            <ToneBadge tone="neutral" size="sm">
              layoutId
            </ToneBadge>
          }
          summary={
            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-[var(--tone-primary)]" />
                <span className="size-3 rounded-full bg-[var(--tone-accent)]" />
                <span className="size-3 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]" />
              </div>
              <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {COMPONENT_CATALOG_INDEX.length} · {SYSTEM_TOPICS.length}
              </span>
            </div>
          }
          detail={
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4">
                  <div className="tone-display-heading tone-tabular text-[length:calc(32px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)]">
                    {COMPONENT_CATALOG_INDEX.length}
                  </div>
                  <div className="mt-2 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    r/tone/*.json
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4">
                  <div className="tone-display-heading tone-tabular text-[length:calc(32px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)]">
                    {SYSTEM_TOPICS.length}
                  </div>
                  <div className="mt-2 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    specs
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {["React 19", "Vue 3", "Svelte 5", "Vanilla", "SwiftUI", "Compose"].map((item) => (
                  <ToneBadge key={item} tone="neutral" size="sm">
                    {item}
                  </ToneBadge>
                ))}
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 14 — Swipe Gesture Rows & Workflow Stepper
 * ========================================================================== */

const GESTURE_ROWS = [
  { id: "a", code: "tokens.css", tag: "v1.0" },
  { id: "b", code: "squircle.ts", tag: "G²" },
  { id: "c", code: "audit-rules.json", tag: "17" },
] as const;

export function GesturesScene({ locale, beat = 0 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const isCompact = useIsCompactViewport();
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [stepIndex, setStepIndex] = React.useState<number>(() =>
    reduced ? (beat === 1 ? 2 : 1) : beat === 1 ? 1 : 0
  );
  const [pinned, setPinned] = React.useState<Partial<Record<string, boolean>>>(() =>
    beat === 1 ? { a: true } : {}
  );
  const [archived, setArchived] = React.useState<Partial<Record<string, boolean>>>({});
  const [rowOpened, setRowOpened] = React.useState<
    Partial<Record<string, "left" | "right" | null>>
  >(() => (reduced && beat === 1 ? { a: null, b: "right", c: null } : {}));

  const timersRef = React.useRef<number[]>([]);
  const didMountRef = React.useRef(false);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  React.useEffect(() => {
    clearTimers();
    setArchived({});

    if (beat === 1) {
      setPinned({ a: true });
      if (reduced) {
        setStepIndex(2);
        setRowOpened({ a: null, b: "right", c: null });
        didMountRef.current = true;
        return;
      }
      const isInitialMount = !didMountRef.current;
      didMountRef.current = true;
      const stepDelay = isInitialMount ? 150 : 0;
      if (stepDelay > 0) {
        const tStep = window.setTimeout(() => setStepIndex(2), stepDelay);
        timersRef.current.push(tStep);
      } else {
        setStepIndex(2);
      }
      const tOpen = window.setTimeout(() => {
        setRowOpened({ a: null, b: "right", c: null });
      }, 170);
      timersRef.current.push(tOpen);
      return;
    }

    setPinned({});
    setRowOpened({});
    if (reduced) {
      setStepIndex(1);
      didMountRef.current = true;
      return;
    }

    const isInitialMount = !didMountRef.current;
    didMountRef.current = true;
    if (isInitialMount) {
      const tStep = window.setTimeout(() => setStepIndex(1), 150);
      timersRef.current.push(tStep);
    } else {
      setStepIndex(1);
    }

    const tPeek = window.setTimeout(() => {
      setRowOpened({ a: "right", b: null, c: null });
    }, 240);
    const tSettle = window.setTimeout(() => {
      setRowOpened({ a: null, b: null, c: null });
    }, 1020);
    timersRef.current.push(tPeek, tSettle);
  }, [beat, reduced, clearTimers]);

  const steps: ReadonlyArray<ToneStepperStep> = React.useMemo(
    () => [
      { id: "tokens", label: isCompact ? t("令牌", "Token") : "01 · Tokens" },
      { id: "build", label: isCompact ? t("构建", "Build") : "02 · Build" },
      { id: "edge", label: isCompact ? t("边缘", "Edge") : "03 · Edge" },
    ],
    [isCompact, t]
  );

  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col gap-4 sm:gap-6">
      {/* Top: Sleek Horizontal Workflow Stepper */}
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-3.5 shadow-[var(--tone-shadow-card)] sm:px-6 sm:py-5 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <ToneStepper
          steps={steps}
          currentIndex={stepIndex}
          orientation="horizontal"
          onStepClick={(next) => {
            clearTimers();
            setStepIndex(next);
          }}
        />
      </div>

      {/* Main: 3 Interactive Spring-Drawer Swipe Rows */}
      <div className="flex flex-col gap-3">
        {GESTURE_ROWS.map((row) => {
          const isPinned = Boolean(pinned[row.id]);
          const isArchived = Boolean(archived[row.id]);
          return (
            <ToneSwipeRow
              key={row.id}
              openedSide={rowOpened[row.id] ?? null}
              onOpenedSideChange={(side) => {
                clearTimers();
                setRowOpened((prev) => ({ ...prev, [row.id]: side }));
              }}
              leadingActions={[
                {
                  id: "pin",
                  label: t("置顶", "Pin"),
                  icon: <Pin className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
                  tone: "accent",
                  onClick: () => {
                    clearTimers();
                    setPinned((p) => ({ ...p, [row.id]: !p[row.id] }));
                  },
                },
              ]}
              actions={[
                {
                  id: "archive",
                  label: t("归档", "Archive"),
                  icon: <Archive className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
                  tone: "neutral",
                  onClick: () => {
                    clearTimers();
                    setArchived((a) => ({ ...a, [row.id]: !a[row.id] }));
                  },
                },
                {
                  id: "delete",
                  label: t("删除", "Delete"),
                  icon: <Trash2 className="size-4" strokeWidth={1.5} absoluteStrokeWidth />,
                  tone: "destructive",
                  onClick: () => {
                    clearTimers();
                    setArchived((a) => ({ ...a, [row.id]: true }));
                  },
                },
              ]}
              className="shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`h-4 w-[3px] shrink-0 rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                      isPinned ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                    }`}
                  />
                  <span
                    className={`truncate font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium ${
                      isArchived
                        ? "text-[var(--tone-ink-muted)] line-through"
                        : "text-[var(--tone-ink)]"
                    }`}
                  >
                    {row.code}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {isPinned && (
                    <Pin
                      className="size-3.5 text-[var(--tone-accent-ink)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  )}
                  <span className="tone-tabular">{row.tag}</span>
                </div>
              </div>
            </ToneSwipeRow>
          );
        })}
      </div>
    </div>
  );
}
