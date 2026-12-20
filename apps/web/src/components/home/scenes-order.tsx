import { type ToneSoundKind, triggerToneSound } from "@registry/systems/brands/tone/modules/format";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  resolveToneTransition,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge, type ToneBadgeTone } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  TonePageTransition,
  type TonePageTransitionKind,
} from "@registry/systems/brands/tone/modules/ui/page-transition";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSkeleton } from "@registry/systems/brands/tone/modules/ui/skeleton";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  Archive,
  ArrowLeft,
  Check,
  ChevronRight,
  FileText,
  Inbox,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
  Undo2,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { type HomeSceneProps } from "@/components/home/scene-kit";
import { useLocaleCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Scene 06 — Dark Optics & 3-Tier Information Density
 * ========================================================================== */

type SpecimenPolarity = "dark" | "light";
type DensityTier = "compact" | "default" | "spacious";

const DENSITY_ROW_HEIGHT_PX: Record<DensityTier, number> = {
  compact: 32,
  default: 40,
  spacious: 48,
};

interface WorkspaceItem {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly tone: ToneBadgeTone;
  readonly statusZh: string;
  readonly statusEn: string;
  readonly timeZh: string;
  readonly timeEn: string;
}

const WORKSPACE_ITEMS: ReadonlyArray<WorkspaceItem> = [
  {
    id: "weekly",
    titleZh: "产品周报",
    titleEn: "Weekly update",
    tone: "success",
    statusZh: "已完成",
    statusEn: "Done",
    timeZh: "14:20",
    timeEn: "14:20",
  },
  {
    id: "budget",
    titleZh: "季度预算",
    titleEn: "Q4 budget",
    tone: "info",
    statusZh: "进行中",
    statusEn: "Active",
    timeZh: "11:05",
    timeEn: "11:05",
  },
  {
    id: "notes",
    titleZh: "客户回访",
    titleEn: "Customer notes",
    tone: "warning",
    statusZh: "待审核",
    statusEn: "Review",
    timeZh: "昨天",
    timeEn: "Yesterday",
  },
  {
    id: "release",
    titleZh: "版本发布",
    titleEn: "Release checklist",
    tone: "info",
    statusZh: "进行中",
    statusEn: "Active",
    timeZh: "周一",
    timeEn: "Mon",
  },
];

/**
 * Pure semantic CSS variable overrides so switching the specimen to Light works
 * cleanly even when the host page is in Dark mode (zero hardcoded hex/rgb literals).
 */
const LIGHT_SCOPE_SEMANTIC_FALLBACK: Record<string, string> = {
  "--tone-bg-hover": "color-mix(in srgb, var(--tone-ink) 4.5%, transparent)",
  "--tone-bg-muted": "color-mix(in srgb, var(--tone-ink) 5%, transparent)",
  "--tone-bg-active": "color-mix(in srgb, var(--tone-ink) 8%, transparent)",
  "--tone-border-subtle": "color-mix(in srgb, var(--tone-ink) 6%, transparent)",
  "--tone-secondary": "var(--tone-bg-subtle)",
  "--tone-secondary-hover": "var(--tone-bg-stage)",
  "--tone-ink-on-secondary": "var(--tone-ink)",
  "--tone-switch-track": "var(--tone-border-strong)",
  "--tone-control-track": "color-mix(in srgb, var(--tone-ink) 5.5%, transparent)",
  "--tone-control-thumb": "var(--tone-bg-surface)",
  "--tone-control-thumb-border": "color-mix(in srgb, var(--tone-ink) 8%, transparent)",
  "--tone-control-thumb-shadow": "0 1px 2.5px color-mix(in srgb, var(--tone-ink) 9%, transparent)",
  "--tone-specular-top": "none",
  "--tone-shadow-border": "0 0 0 1px color-mix(in srgb, var(--tone-ink) 7%, transparent)",
  "--tone-shadow-xs": "0 1px 2px color-mix(in srgb, var(--tone-ink) 3.5%, transparent)",
  "--tone-shadow-sm":
    "0 2px 8px -2px color-mix(in srgb, var(--tone-ink) 6%, transparent), 0 1px 2px -1px color-mix(in srgb, var(--tone-ink) 3.5%, transparent)",
  "--tone-shadow-card":
    "0 1px 2px color-mix(in srgb, var(--tone-ink) 4.5%, transparent), 0 4px 12px -2px color-mix(in srgb, var(--tone-ink) 3%, transparent)",
  "--tone-bevel-primary": "0 1px 2px color-mix(in srgb, var(--tone-ink) 8%, transparent)",
  "--tone-bevel-solid": "0 1px 2px color-mix(in srgb, var(--tone-ink) 8%, transparent)",
  "--tone-glass-pill-active-bg": "color-mix(in srgb, var(--tone-bg-surface) 90%, transparent)",
  "--tone-glass-pill-active-shadow":
    "0 4px 12px -4px color-mix(in srgb, var(--tone-ink) 8%, transparent), inset 0 1px 0 var(--tone-bg-surface)",
};

export function DarkDensityScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  void direction;
  const t = useLocaleCopy("home", locale);
  const { derivedTheme } = useGallery();
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [polarity, setPolarity] = React.useState<SpecimenPolarity>(() =>
    beat === 1 ? "light" : "dark"
  );
  const [density, setDensity] = React.useState<DensityTier>(() =>
    beat === 1 ? "compact" : "default"
  );
  const [selectedRowId, setSelectedRowId] = React.useState<string>("weekly");
  const [doneIds, setDoneIds] = React.useState<ReadonlySet<string>>(() => new Set(["weekly"]));

  React.useEffect(() => {
    setPolarity(beat === 1 ? "light" : "dark");
    setDensity(beat === 1 ? "compact" : "default");
  }, [beat]);

  const isSpecimenDark = polarity === "dark";
  const rowHeightPx = DENSITY_ROW_HEIGHT_PX[density];
  const selectedRow = WORKSPACE_ITEMS.find((r) => r.id === selectedRowId) ?? WORKSPACE_ITEMS[0]!;
  const isSelectedDone = doneIds.has(selectedRow.id);

  // Keep selected-row highlight strictly quiet neutral (never accented wash) across all accent presets.
  const scopedStageStyle = React.useMemo<React.CSSProperties>(() => {
    if (isSpecimenDark) {
      return {
        ...derivedTheme.darkVars,
        "--tone-bg-selected": "color-mix(in srgb, var(--tone-ink) 8%, transparent)",
        colorScheme: "dark",
      } as React.CSSProperties;
    }
    return {
      ...LIGHT_SCOPE_SEMANTIC_FALLBACK,
      ...derivedTheme.lightVars,
      "--tone-bg-selected": "color-mix(in srgb, var(--tone-ink) 5.5%, transparent)",
      colorScheme: "light",
    } as React.CSSProperties;
  }, [derivedTheme.darkVars, derivedTheme.lightVars, isSpecimenDark]);

  const toggleDoneSelected = () => {
    setDoneIds((prev) => {
      const next = new Set(prev);
      if (next.has(selectedRow.id)) next.delete(selectedRow.id);
      else next.add(selectedRow.id);
      return next;
    });
  };

  const surfaceCardShadow = isSpecimenDark
    ? "var(--tone-specular-top), var(--tone-shadow-card)"
    : "var(--tone-shadow-card)";

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-6">
      {/* Polarity & Density Scoped Workspace Stage */}
      <div
        data-tone-mode={polarity}
        data-theme={polarity}
        data-tone-density={density}
        style={scopedStageStyle}
        className={`${
          isSpecimenDark ? "dark " : ""
        }min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-card)] transition-colors duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)]`}
      >
        <div
          style={{ padding: "var(--tone-card-p)" }}
          className="transition-[padding] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
        >
          <div
            style={{ boxShadow: surfaceCardShadow }}
            className="min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)]"
          >
            {/* Card Header */}
            <div
              style={{ padding: "var(--tone-row-py) var(--tone-card-p)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] transition-[padding] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
            >
              <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("本周事项", "This week")}
              </span>

              <ToneButton size="sm" variant="secondary" sound={false} onClick={toggleDoneSelected}>
                <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span className="inline-grid text-start">
                  <span
                    aria-hidden={!isSelectedDone || undefined}
                    className={
                      isSelectedDone
                        ? "col-start-1 row-start-1"
                        : "invisible col-start-1 row-start-1"
                    }
                  >
                    {t("已完成", "Done")}
                  </span>
                  <span
                    aria-hidden={isSelectedDone || undefined}
                    className={
                      isSelectedDone
                        ? "invisible col-start-1 row-start-1"
                        : "col-start-1 row-start-1"
                    }
                  >
                    {t("标记完成", "Mark done")}
                  </span>
                </span>
              </ToneButton>
            </div>

            {/* Interactive Workspace Rows (32px / 40px / 48px) */}
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              {WORKSPACE_ITEMS.map((row) => {
                const isSelected = row.id === selectedRow.id;
                const isRowDone = doneIds.has(row.id);
                const resolvedTone: ToneBadgeTone = isRowDone
                  ? "success"
                  : row.tone === "success"
                    ? "info"
                    : row.tone;
                const resolvedStatus = isRowDone
                  ? t("已完成", "Done")
                  : row.tone === "success"
                    ? t("进行中", "Active")
                    : t(row.statusZh, row.statusEn);

                return (
                  <button
                    key={row.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedRowId(row.id)}
                    style={{
                      minHeight: `${rowHeightPx}px`,
                      paddingTop: "var(--tone-row-py)",
                      paddingBottom: "var(--tone-row-py)",
                      paddingLeft: "var(--tone-card-p)",
                      paddingRight: "var(--tone-card-p)",
                    }}
                    className={`tone-focus tone-pressable flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 text-start transition-[transform,min-height,padding,background-color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] ${
                      isSelected
                        ? "bg-[var(--tone-bg-selected)]"
                        : "bg-transparent hover:bg-[var(--tone-bg-hover)]"
                    }`}
                  >
                    <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t(row.titleZh, row.titleEn)}
                    </span>

                    <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                      <ToneBadge tone={resolvedTone}>{resolvedStatus}</ToneBadge>
                      <span className="tone-tabular w-[56px] text-end text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(row.timeZh, row.timeEn)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Control Bar: Scoped Polarity + 3-Tier Density */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl<SpecimenPolarity>
            ariaLabel={t("明暗模式", "Appearance")}
            size="sm"
            value={polarity}
            onChange={(next) => {
              if (!reduced) triggerToneSound("tick");
              setPolarity(next);
            }}
            options={[
              {
                value: "dark",
                label: t("深色", "Dark"),
                icon: <Moon size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "light",
                label: t("浅色", "Light"),
                icon: <Sun size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
            ]}
          />
        </div>

        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl<DensityTier>
            ariaLabel={t("信息密度", "Density")}
            size="sm"
            value={density}
            onChange={(next) => {
              if (!reduced) triggerToneSound("tick");
              setDensity(next);
            }}
            options={[
              { value: "compact", label: t("紧凑", "Compact") },
              { value: "default", label: t("默认", "Default") },
              { value: "spacious", label: t("宽松", "Spacious") },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 16 — Spatial Page Transitions & Zero-CLS Width-Locked Loading
 * ========================================================================== */

type MiniRouteId = "inbox" | "docs" | "team";
type SpatialModeKey = "sibling" | "forward" | "back" | "none";

interface MiniInboxItem {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly senderZh: string;
  readonly senderEn: string;
  readonly noteZh: string;
  readonly noteEn: string;
  readonly timeZh: string;
  readonly timeEn: string;
  readonly unread: boolean;
}

const MINI_INBOX_ITEMS: ReadonlyArray<MiniInboxItem> = [
  {
    id: "review",
    titleZh: "设计评审",
    titleEn: "Design review",
    senderZh: "林溪",
    senderEn: "Lin",
    noteZh: "首页视觉稿已更新，周四下午一起过一遍细节。",
    noteEn: "Updated the homepage mockups for Thursday's walkthrough.",
    timeZh: "14:20",
    timeEn: "14:20",
    unread: true,
  },
  {
    id: "plan",
    titleZh: "季度计划",
    titleEn: "Q4 plan",
    senderZh: "陈默",
    senderEn: "Chen",
    noteZh: "第四季度排期表已同步到共享目录，请确认负责项。",
    noteEn: "Q4 schedule is in the shared folder—please confirm owners.",
    timeZh: "11:05",
    timeEn: "11:05",
    unread: true,
  },
  {
    id: "launch",
    titleZh: "发布清单",
    titleEn: "Launch list",
    senderZh: "周安",
    senderEn: "Zhou",
    noteZh: "上线前检查项全部勾选完毕，随时可以切换流量。",
    noteEn: "All pre-launch checks are signed off and ready to roll out.",
    timeZh: "昨天",
    timeEn: "Yesterday",
    unread: false,
  },
];

const MINI_DOCS = [
  {
    id: "handbook",
    titleZh: "产品手册",
    titleEn: "Product handbook",
    timeZh: "今天",
    timeEn: "Today",
  },
  {
    id: "roadmap",
    titleZh: "季度路线图",
    titleEn: "Q4 roadmap",
    timeZh: "昨天",
    timeEn: "Yesterday",
  },
  { id: "notes", titleZh: "会议纪要", titleEn: "Meeting notes", timeZh: "周一", timeEn: "Mon" },
] as const;

const MINI_TEAM = [
  { id: "lin", nameZh: "林溪", nameEn: "Lin Xi", roleZh: "设计", roleEn: "Design" },
  { id: "chen", nameZh: "陈默", nameEn: "Chen Mo", roleZh: "工程", roleEn: "Engineering" },
  { id: "zhou", nameZh: "周安", nameEn: "Zhou An", roleZh: "产品", roleEn: "Product" },
] as const;

export function TransitionsLoadingScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  void direction;
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const sidebarIndicatorTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const navGroupId = React.useId();

  const [route, setRoute] = React.useState<MiniRouteId>("inbox");
  const [detailId, setDetailId] = React.useState<string | null>(() =>
    beat === 1 ? "review" : null
  );
  const [unreadOnly, setUnreadOnly] = React.useState(false);
  const [spatialMode, setSpatialMode] = React.useState<SpatialModeKey>(() =>
    beat === 1 ? "forward" : "sibling"
  );
  const [isLoading, setIsLoading] = React.useState(false);

  const loadTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (loadTimerRef.current !== null) {
        window.clearTimeout(loadTimerRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (beat === 1) {
      setRoute("inbox");
      setDetailId("review");
      setSpatialMode("forward");
    } else {
      setRoute("inbox");
      setDetailId(null);
      setSpatialMode("sibling");
    }
  }, [beat]);

  const effectiveKind: TonePageTransitionKind = React.useMemo(() => {
    if (motionMode === "instant" || spatialMode === "none") return "none";
    if (motionMode === "reduced") return "fade";
    return spatialMode;
  }, [motionMode, spatialMode]);

  const handleSelectSidebarRoute = (nextRoute: MiniRouteId) => {
    if (detailId) {
      setSpatialMode("back");
      setDetailId(null);
      setRoute(nextRoute);
      return;
    }
    if (nextRoute !== route) {
      setSpatialMode("sibling");
      setRoute(nextRoute);
    }
  };

  const handleDrillIn = (itemId: string) => {
    setSpatialMode("forward");
    setRoute("inbox");
    setDetailId(itemId);
  };

  const handlePopBack = () => {
    setSpatialMode("back");
    setDetailId(null);
  };

  const handleToggleFilter = () => {
    setSpatialMode("none");
    setUnreadOnly((prev) => !prev);
  };

  const handleSpatialModeControl = (next: SpatialModeKey) => {
    setSpatialMode(next);
    if (next === "sibling") {
      setDetailId(null);
      setRoute((prev) => (prev === "inbox" ? "docs" : prev === "docs" ? "team" : "inbox"));
    } else if (next === "forward") {
      setRoute("inbox");
      setDetailId((prev) => (prev === "review" ? "plan" : "review"));
    } else if (next === "back") {
      setRoute("inbox");
      setDetailId(null);
    } else {
      setRoute("inbox");
      setDetailId(null);
      setUnreadOnly((prev) => !prev);
    }
  };

  const handleReload = () => {
    if (isLoading) return;
    setIsLoading(true);
    if (loadTimerRef.current !== null) window.clearTimeout(loadTimerRef.current);
    loadTimerRef.current = window.setTimeout(
      () => {
        loadTimerRef.current = null;
        setIsLoading(false);
      },
      reduced ? 360 : 900
    );
  };

  const activeItem = MINI_INBOX_ITEMS.find((p) => p.id === detailId) ?? MINI_INBOX_ITEMS[0]!;
  const visibleInbox = unreadOnly ? MINI_INBOX_ITEMS.filter((p) => p.unread) : MINI_INBOX_ITEMS;

  const transitionKey = detailId ? `detail:${detailId}` : `route:${route}`;

  const navItems: ReadonlyArray<{
    id: MiniRouteId;
    labelZh: string;
    labelEn: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "inbox",
      labelZh: "收件箱",
      labelEn: "Inbox",
      icon: <Inbox size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
    {
      id: "docs",
      labelZh: "文档",
      labelEn: "Docs",
      icon: <FileText size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
    {
      id: "team",
      labelZh: "成员",
      labelEn: "Team",
      icon: <Users size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
    },
  ];

  const routeTitle =
    route === "inbox"
      ? t("收件箱", "Inbox")
      : route === "docs"
        ? t("文档", "Docs")
        : t("成员", "Team");

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-6">
      {/* Miniature Anchored-Chrome Workspace Frame */}
      <div className="min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        {/* Anchored Persistent Top Bar (Never Moves or Fades) */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <span className="truncate font-semibold text-[var(--tone-ink)]">{routeTitle}</span>
            {detailId ? (
              <>
                <span className="text-[var(--tone-ink-muted)]">/</span>
                <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
                  {t(activeItem.titleZh, activeItem.titleEn)}
                </span>
              </>
            ) : null}
          </div>

          <ToneButton
            size="sm"
            variant="secondary"
            loading={isLoading}
            sound={false}
            onClick={handleReload}
            className="shrink-0"
          >
            <RefreshCw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{t("刷新", "Reload")}</span>
          </ToneButton>
        </div>

        {/* App Body: Persistent Mini Sidebar + Transitioning Main Well */}
        <div className="grid min-w-0 grid-cols-1 sm:grid-cols-[164px_1fr]">
          {/* Anchored Persistent Mini Sidebar */}
          <LayoutGroup id={navGroupId}>
            <div className="flex flex-row gap-1 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2 sm:flex-col sm:border-e sm:border-b-0 sm:p-3">
              {navItems.map((item) => {
                const isActive = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive && !detailId ? "page" : undefined}
                    onClick={() => handleSelectSidebarRoute(item.id)}
                    className={`tone-focus tone-nav-item relative flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:h-9 sm:min-h-0 sm:flex-initial sm:justify-start ${
                      isActive
                        ? "font-semibold text-[var(--tone-ink)]"
                        : "font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={`${navGroupId}-active`}
                        transition={sidebarIndicatorTx}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex shrink-0">{item.icon}</span>
                    <span className="relative z-10 truncate">{t(item.labelZh, item.labelEn)}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Main Content Well — Exact Locked Height for Zero-CLS Skeleton Swap */}
          <div className="relative min-w-0 overflow-hidden bg-[var(--tone-bg)] p-4 sm:p-5">
            {isLoading ? (
              <div
                aria-busy="true"
                aria-label={t("加载中", "Loading")}
                className="flex h-[228px] flex-col justify-between"
              >
                <div className="flex h-[32px] items-center justify-between gap-3">
                  <ToneSkeleton className="h-4 w-24" rounded="sm" />
                  <ToneSkeleton className="h-7 w-16" rounded="md" />
                </div>
                <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                  {[0, 1, 2].map((idx) => (
                    <div
                      key={idx}
                      className="flex h-[60px] items-center justify-between gap-4 px-4"
                    >
                      <div className="min-w-0 flex-1 space-y-2">
                        <ToneSkeleton className="h-3.5 w-28" rounded="sm" />
                        <ToneSkeleton className="h-3 w-44 max-w-full" rounded="sm" />
                      </div>
                      <ToneSkeleton className="h-3.5 w-12 shrink-0" rounded="sm" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <TonePageTransition
                transitionKey={transitionKey}
                kind={effectiveKind}
                mode="presence"
                className="flex h-[228px] flex-col justify-between"
              >
                {detailId ? (
                  <>
                    <div className="flex h-[32px] items-center justify-between gap-2">
                      <ToneButton
                        size="xs"
                        variant="secondary"
                        sound={false}
                        onClick={handlePopBack}
                        className="tone-touch-target"
                      >
                        <ArrowLeft
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="tone-rtl-flip"
                        />
                        <span>{t("返回", "Back")}</span>
                      </ToneButton>
                      <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(activeItem.timeZh, activeItem.timeEn)}
                      </span>
                    </div>

                    <div className="flex h-[180px] flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                      <div className="space-y-2">
                        <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {t(activeItem.titleZh, activeItem.titleEn)}
                        </div>
                        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                          {t(activeItem.noteZh, activeItem.noteEn)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        <span>{t(activeItem.senderZh, activeItem.senderEn)}</span>
                        <ToneBadge tone={activeItem.unread ? "info" : "success"}>
                          {activeItem.unread ? t("待处理", "Open") : t("已确认", "Confirmed")}
                        </ToneBadge>
                      </div>
                    </div>
                  </>
                ) : route === "inbox" ? (
                  <>
                    <div className="flex h-[32px] items-center justify-between gap-2">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("收件箱", "Inbox")}
                      </span>
                      <ToneButton
                        size="xs"
                        variant={unreadOnly ? "primary" : "secondary"}
                        sound={false}
                        onClick={handleToggleFilter}
                        className="tone-touch-target"
                      >
                        <span className="inline-grid text-center">
                          <span
                            aria-hidden={!unreadOnly || undefined}
                            className={
                              unreadOnly
                                ? "col-start-1 row-start-1"
                                : "invisible col-start-1 row-start-1"
                            }
                          >
                            {t("全部", "All")}
                          </span>
                          <span
                            aria-hidden={unreadOnly || undefined}
                            className={
                              unreadOnly
                                ? "invisible col-start-1 row-start-1"
                                : "col-start-1 row-start-1"
                            }
                          >
                            {t("仅看未读", "Unread")}
                          </span>
                        </span>
                      </ToneButton>
                    </div>

                    <div className="h-[180px] divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                      {visibleInbox.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleDrillIn(item.id)}
                          className="tone-focus tone-pressable flex h-[60px] w-full min-w-0 cursor-pointer items-center justify-between gap-3 px-4 text-start hover:bg-[var(--tone-bg-hover)]"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                              {t(item.titleZh, item.titleEn)}
                            </div>
                            <div className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {t(item.senderZh, item.senderEn)}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            <span className="tone-tabular">{t(item.timeZh, item.timeEn)}</span>
                            <ChevronRight
                              size={14}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="tone-rtl-flip"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                ) : route === "docs" ? (
                  <>
                    <div className="flex h-[32px] items-center justify-between gap-2">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("文档", "Docs")}
                      </span>
                    </div>
                    <div className="h-[180px] divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                      {MINI_DOCS.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex h-[60px] items-center justify-between gap-3 px-4"
                        >
                          <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {t(doc.titleZh, doc.titleEn)}
                          </span>
                          <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            {t(doc.timeZh, doc.timeEn)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex h-[32px] items-center justify-between gap-2">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("成员", "Team")}
                      </span>
                    </div>
                    <div className="h-[180px] divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                      {MINI_TEAM.map((member) => (
                        <div
                          key={member.id}
                          className="flex h-[60px] items-center justify-between gap-3 px-4"
                        >
                          <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {t(member.nameZh, member.nameEn)}
                          </span>
                          <span className="shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            {t(member.roleZh, member.roleEn)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </TonePageTransition>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Control Bar: Spatial Route Transition Modes */}
      <div className="flex flex-wrap items-center justify-start gap-3">
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl<SpatialModeKey>
            ariaLabel={t("转场方式", "Transition")}
            size="sm"
            value={spatialMode}
            onChange={handleSpatialModeControl}
            options={[
              { value: "sibling", label: t("平级", "Peer") },
              { value: "forward", label: t("进入", "Forward") },
              { value: "back", label: t("返回", "Back") },
              { value: "none", label: t("筛选", "Filter") },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 17 — Quiet Semantic Feedback, Undo Safety & Micro-Acoustics
 * ========================================================================== */

interface ArchiveItem {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly tone: ToneBadgeTone;
  readonly statusZh: string;
  readonly statusEn: string;
}

const INITIAL_ARCHIVE_ITEMS: ReadonlyArray<ArchiveItem> = [
  {
    id: "notes",
    titleZh: "周会纪要",
    titleEn: "Meeting notes",
    tone: "success",
    statusZh: "已同步",
    statusEn: "Synced",
  },
  {
    id: "draft",
    titleZh: "项目草稿",
    titleEn: "Project draft",
    tone: "warning",
    statusZh: "待修改",
    statusEn: "Draft",
  },
  {
    id: "backup",
    titleZh: "旧版备份",
    titleEn: "Old backup",
    tone: "info",
    statusZh: "已存档",
    statusEn: "Stored",
  },
];

type AcousticTriggerId = "tick" | "switch" | "confirm" | "detent";

interface AcousticPadSpec {
  readonly id: AcousticTriggerId;
  readonly kind: ToneSoundKind;
  readonly labelZh: string;
  readonly labelEn: string;
  /** 13 normalized envelope offsets (-1..1) across a uniform horizontal grid for silky SVG morphing. */
  readonly samples: readonly number[];
}

const ACOUSTIC_PADS: ReadonlyArray<AcousticPadSpec> = [
  {
    id: "tick",
    kind: "tick",
    labelZh: "轻触",
    labelEn: "Tick",
    samples: [0, 0, 0, 0.08, -0.18, 0.92, -0.82, 0.28, -0.08, 0, 0, 0, 0],
  },
  {
    id: "switch",
    kind: "toggle-on",
    labelZh: "开关",
    labelEn: "Toggle",
    samples: [0, 0, -0.12, 0.42, 0.78, 0.34, -0.24, -0.78, -0.42, 0.14, 0, 0, 0],
  },
  {
    id: "confirm",
    kind: "confirm",
    labelZh: "确认",
    labelEn: "Confirm",
    samples: [0, 0.12, -0.34, 0.62, -0.74, 0.96, -0.88, 0.68, -0.44, 0.22, -0.08, 0, 0],
  },
  {
    id: "detent",
    kind: "pop",
    labelZh: "拨轮",
    labelEn: "Detent",
    samples: [0, 0, 0, 0.18, 0.84, 0.56, -0.48, -0.64, -0.22, 0.08, 0, 0, 0],
  },
];

function buildAcousticWavePath(samples: readonly number[], amplitudeScale: number): string {
  const startX = 16;
  const endX = 304;
  const midY = 48;
  const maxAmp = 32 * amplitudeScale;
  const stepX = (endX - startX) / (samples.length - 1);

  const pts = samples.map((s, idx) => ({
    x: startX + idx * stepX,
    y: midY - s * maxAmp,
  }));

  let d = `M ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const curr = pts[i]!;
    const next = pts[i + 1]!;
    const cx = ((curr.x + next.x) / 2).toFixed(1);
    d += ` C ${cx} ${curr.y.toFixed(1)} ${cx} ${next.y.toFixed(1)} ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  return d;
}

const UNDO_WINDOW_MS = 6000;

interface UndoBannerState {
  readonly item: ArchiveItem;
  readonly index: number;
  readonly remainingMs: number;
}

export function FeedbackAcousticsScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  void beat;
  void direction;
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const toastSpringTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const toastExitTx = useToneMotionTransition(TONE_EXIT_TRANSITION);
  const waveTx = resolveToneTransition(TONE_SPRING_GENTLE, motionMode);

  const [items, setItems] = React.useState<ReadonlyArray<ArchiveItem>>(() => INITIAL_ARCHIVE_ITEMS);
  const [undoBanner, setUndoBanner] = React.useState<UndoBannerState | null>(null);

  const [soundEnabled, setSoundEnabled] = React.useState(true);
  const [switchToggleHigh, setSwitchToggleHigh] = React.useState(true);
  const [activePadId, setActivePadId] = React.useState<AcousticTriggerId>("tick");
  const [isPulsing, setIsPulsing] = React.useState(false);

  const undoIntervalRef = React.useRef<number | null>(null);
  const pulseTimerRef = React.useRef<number | null>(null);

  const clearUndoTimer = React.useCallback(() => {
    if (undoIntervalRef.current !== null) {
      window.clearInterval(undoIntervalRef.current);
      undoIntervalRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      clearUndoTimer();
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, [clearUndoTimer]);

  const pulseWaveform = React.useCallback(() => {
    setIsPulsing(true);
    if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = window.setTimeout(
      () => {
        pulseTimerRef.current = null;
        setIsPulsing(false);
      },
      reduced ? 180 : 520
    );
  }, [reduced]);

  const fireAcoustic = React.useCallback(
    (padId: AcousticTriggerId, kindOverride?: ToneSoundKind) => {
      setActivePadId(padId);
      pulseWaveform();
      if (!soundEnabled) return;
      const spec = ACOUSTIC_PADS.find((p) => p.id === padId) ?? ACOUSTIC_PADS[0]!;
      triggerToneSound(kindOverride ?? spec.kind, { allowGlobal: true });
    },
    [pulseWaveform, soundEnabled]
  );

  const handleArchiveItem = (item: ArchiveItem, idx: number) => {
    clearUndoTimer();
    setItems((prev) => prev.filter((entry) => entry.id !== item.id));
    setUndoBanner({ item, index: idx, remainingMs: UNDO_WINDOW_MS });
    fireAcoustic("detent", "pop");

    undoIntervalRef.current = window.setInterval(() => {
      setUndoBanner((prev) => {
        if (!prev) {
          clearUndoTimer();
          return null;
        }
        const nextMs = prev.remainingMs - 100;
        if (nextMs <= 0) {
          clearUndoTimer();
          return null;
        }
        return { ...prev, remainingMs: nextMs };
      });
    }, 100);
  };

  const handleUndoArchive = () => {
    if (!undoBanner) return;
    clearUndoTimer();
    const { item, index } = undoBanner;
    setItems((prev) => {
      if (prev.some((entry) => entry.id === item.id)) return prev;
      const next = [...prev];
      next.splice(Math.min(index, next.length), 0, item);
      return next;
    });
    setUndoBanner(null);
    fireAcoustic("confirm", "confirm");
  };

  const handleRestoreAll = () => {
    clearUndoTimer();
    setItems(INITIAL_ARCHIVE_ITEMS);
    setUndoBanner(null);
    fireAcoustic("confirm", "confirm");
  };

  const handleTriggerPad = (pad: AcousticPadSpec) => {
    if (pad.id === "switch") {
      const nextHigh = !switchToggleHigh;
      setSwitchToggleHigh(nextHigh);
      fireAcoustic("switch", nextHigh ? "toggle-on" : "toggle-off");
      return;
    }
    fireAcoustic(pad.id, pad.kind);
  };

  const activePad = ACOUSTIC_PADS.find((p) => p.id === activePadId) ?? ACOUSTIC_PADS[0]!;
  const waveAmplitude = !soundEnabled ? 0.08 : isPulsing ? 1 : 0.34;
  const activeWavePath = React.useMemo(() => {
    const samples =
      activePad.id === "switch" && !switchToggleHigh
        ? activePad.samples.map((s) => -s)
        : activePad.samples;
    return buildAcousticWavePath(samples, waveAmplitude);
  }, [activePad, switchToggleHigh, waveAmplitude]);

  const undoRatio = undoBanner
    ? Math.max(0, Math.min(1, undoBanner.remainingMs / UNDO_WINDOW_MS))
    : 0;

  return (
    <div className="grid w-full min-w-0 grid-cols-1 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] lg:grid-cols-[1.12fr_0.88fr] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
      {/* Left / Top Panel — Quiet 1.5px Status List & Floating Undo Toast */}
      <div className="relative flex min-h-[268px] min-w-0 flex-col justify-center p-5 sm:p-8">
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
          {items.length === 0 ? (
            <div className="flex h-[180px] flex-col items-center justify-center gap-3 px-4 text-center">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("已全部归档", "All archived")}
              </span>
              <ToneButton size="sm" variant="secondary" sound={false} onClick={handleRestoreAll}>
                <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("恢复全部", "Restore all")}</span>
              </ToneButton>
            </div>
          ) : (
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <AnimatePresence initial={false}>
                {items.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
                    transition={reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY}
                    className="flex min-h-[60px] items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t(item.titleZh, item.titleEn)}
                      </span>
                      <ToneBadge tone={item.tone} className="shrink-0">
                        {t(item.statusZh, item.statusEn)}
                      </ToneBadge>
                    </div>

                    <ToneButton
                      size="xs"
                      variant="secondary"
                      sound={false}
                      onClick={() => handleArchiveItem(item, idx)}
                      className="tone-touch-target shrink-0"
                    >
                      <Archive size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("归档", "Archive")}</span>
                    </ToneButton>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Floating Overlay Glass Undo Toast (Appears Only After Archiving) */}
        <AnimatePresence mode="wait" initial={false}>
          {undoBanner ? (
            <motion.div
              key={undoBanner.item.id}
              role="status"
              aria-live="polite"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
              transition={reduced ? TONE_INSTANT_TRANSITION : toastSpringTx}
              className="tone-glass-floating absolute inset-x-4 bottom-4 z-10 overflow-hidden rounded-[var(--tone-radius-lg)] px-3.5 py-2.5 sm:inset-x-6 sm:bottom-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  <span className="truncate font-medium">
                    {t("已归档「{titleZh}」", 'Archived "{titleEn}"', {
                      titleZh: t(undoBanner.item.titleZh, undoBanner.item.titleEn),
                      titleEn: t(undoBanner.item.titleZh, undoBanner.item.titleEn),
                    })}
                  </span>
                  <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {(undoBanner.remainingMs / 1000).toFixed(1)}s
                  </span>
                </div>

                <ToneButton
                  size="xs"
                  variant="primary"
                  sound={false}
                  onClick={handleUndoArchive}
                  className="tone-touch-target"
                >
                  <Undo2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("撤销", "Undo")}</span>
                </ToneButton>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--tone-border-subtle)]"
              >
                <motion.div
                  style={{ scaleX: undoRatio, transformOrigin: "left center" }}
                  transition={toastExitTx}
                  className="h-full w-full bg-[var(--tone-accent)]"
                />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Right / Bottom Panel — Minimalist Micro-Acoustics Bench */}
      <div className="tone-precision-grid flex min-w-0 flex-col justify-between gap-5 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-5 sm:p-8 lg:border-s lg:border-t-0">
        {/* Oscilloscope Card + Corner Mute Switch */}
        <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 pt-3.5 pb-4 shadow-[var(--tone-shadow-xs)]">
          <div className="mb-1 flex items-center justify-end gap-2">
            {soundEnabled ? (
              <Volume2
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="text-[var(--tone-ink-secondary)]"
              />
            ) : (
              <VolumeX
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="text-[var(--tone-ink-muted)]"
              />
            )}
            <ToneSwitch
              checked={soundEnabled}
              sound={false}
              tone="accent"
              aria-label={t("提示音开关", "Sound")}
              onCheckedChange={(next) => {
                setSoundEnabled(next);
                if (next) {
                  setActivePadId("switch");
                  setSwitchToggleHigh(true);
                  pulseWaveform();
                  triggerToneSound("toggle-on", { allowGlobal: true });
                }
              }}
            />
          </div>

          <svg
            viewBox="0 0 320 96"
            role="img"
            aria-label={t(activePad.labelZh, activePad.labelEn)}
            className="block h-[88px] w-full select-none"
          >
            <line
              x1="16"
              y1="48"
              x2="304"
              y2="48"
              stroke="var(--tone-border)"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            {[64, 112, 160, 208, 256].map((xPos) => (
              <line
                key={xPos}
                x1={xPos}
                y1="42"
                x2={xPos}
                y2="54"
                stroke="var(--tone-border-strong)"
                strokeWidth="1"
              />
            ))}

            <motion.path
              initial={false}
              animate={{ d: activeWavePath }}
              transition={waveTx}
              fill="none"
              stroke={
                soundEnabled && isPulsing
                  ? "var(--tone-accent)"
                  : soundEnabled
                    ? "var(--tone-ink-secondary)"
                    : "var(--tone-border-strong)"
              }
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-[stroke] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
            />

            <motion.circle
              cx="160"
              cy="48"
              initial={false}
              animate={{ r: isPulsing && soundEnabled ? 3.5 : 2 }}
              transition={waveTx}
              fill={isPulsing && soundEnabled ? "var(--tone-accent)" : "var(--tone-border-strong)"}
              className="transition-[fill] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
            />
          </svg>
        </div>

        {/* 4 Crisp Tactile Sound Triggers */}
        <div className="grid grid-cols-2 gap-2.5">
          {ACOUSTIC_PADS.map((pad) => {
            const isSelected = activePadId === pad.id;
            return (
              <ToneButton
                key={pad.id}
                variant={isSelected ? "primary" : "secondary"}
                size="md"
                sound={false}
                onClick={() => handleTriggerPad(pad)}
              >
                {t(pad.labelZh, pad.labelEn)}
              </ToneButton>
            );
          })}
        </div>
      </div>
    </div>
  );
}
