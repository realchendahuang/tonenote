import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Link } from "@tanstack/react-router";
import {
  TONE_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  TONE_CANVAS_PRESETS,
  type Locale,
} from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { SiteCopyButton, SiteInstallCommand } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { getLocalizedAiRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const SITE_ORIGIN = TONE_BRAND_HOUSE.siteUrl;
const BASE_REGISTRY_URL = `${SITE_ORIGIN}/r/tone/base.json`;
const SKILL_INSTALL_CMD = `curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh`;

type ShowcaseDensity = "compact" | "default" | "spacious";
type AiSkillMethod = "curl" | "skills" | "cli";
type ApprovalState = "pending" | "approved" | "declined";

interface ChecklistItem {
  readonly id: string;
  readonly en: string;
  readonly zh: string;
  readonly initialChecked: boolean;
}

const RELEASE_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: "contrast",
    en: "Verify dark ink AA contrast",
    zh: "核验深色模式对比度",
    initialChecked: true,
  },
  {
    id: "pin-col",
    en: "Pin virtualized table ID column",
    zh: "固定数据表首列",
    initialChecked: true,
  },
  {
    id: "canary",
    en: "Publish hkg-01 canary build",
    zh: "发布 hkg-01 灰度版本",
    initialChecked: false,
  },
  {
    id: "skill",
    en: "Sync Agent Skill manifest",
    zh: "同步 Agent Skill 清单",
    initialChecked: false,
  },
] as const;

const AI_ENDPOINTS = [
  { zh: "Skill 说明", en: "Agent Skill", path: "/packs/tone/SKILL.md" },
  { zh: "组件索引", en: "Component Index", path: "/r/tone/llms.txt" },
  { zh: "设计规范", en: "Design Guide", path: "/packs/tone/DESIGN.md" },
] as const;

const LATENCY_POINTS = [84, 79, 72, 66, 58, 52, 47, 43, 41, 39] as const;

function MinimalLatencySparkline() {
  const width = 352;
  const height = 56;
  const padX = 4;
  const padY = 6;
  const min = 32;
  const max = 90;
  const stepX = (width - padX * 2) / (LATENCY_POINTS.length - 1);

  const coords = LATENCY_POINTS.map((v, i) => {
    const x = padX + i * stepX;
    const y = padY + ((max - v) / (max - min)) * (height - padY * 2);
    return { x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");
  const first = coords[0]!;
  const last = coords[coords.length - 1]!;
  const areaPath = `${linePath} L${last.x.toFixed(1)},${height} L${first.x.toFixed(1)},${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className="h-14 w-full overflow-visible"
    >
      <defs>
        <linearGradient id="tone-home-spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--tone-accent)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--tone-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#tone-home-spark)" />
      <path
        d={linePath}
        stroke="var(--tone-accent)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last.x} cy={last.y} r="3.5" fill="var(--tone-accent)" />
    </svg>
  );
}

function AiSkillCommandCard({ locale }: { locale: Locale }) {
  const [method, setMethod] = React.useState<AiSkillMethod>("curl");
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();

  const commands: Record<AiSkillMethod, string> = {
    curl: SKILL_INSTALL_CMD,
    skills: `npx skills add ${SITE_ORIGIN}`,
    cli: "npx @tonenote/cli skill install --global",
  };
  const activeCmd = commands[method];

  const tabs: readonly { id: AiSkillMethod; label: string }[] = [
    { id: "curl", label: "curl" },
    { id: "skills", label: "skills" },
    { id: "cli", label: "cli" },
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
      <div className="flex h-10 items-center gap-1 border-b border-[var(--tone-border)] pr-1.5 pl-2">
        <LayoutGroup id={`overview-ai-skill-${groupId}`}>
          <div
            role="tablist"
            aria-label={locale === "zh" ? "AI Skill 安装方式" : "AI skill install method"}
            className="inline-flex items-center gap-0.5"
          >
            {tabs.map((tab) => {
              const active = tab.id === method;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMethod(tab.id)}
                  className={`tone-focus tone-pressable relative h-7 cursor-pointer rounded-[var(--tone-radius-sm)] px-2 font-mono text-[length:var(--tone-text-sm)] ${
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="overview-ai-skill-pill"
                      transition={pillTransition}
                      style={{ borderRadius: 6 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-stage)]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <SiteCopyButton text={activeCmd} locale={locale} className="ml-auto" />
      </div>
      <div className="flex min-w-0 items-baseline gap-3 px-4 py-3">
        <span
          aria-hidden="true"
          className="font-mono text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] select-none"
        >
          $
        </span>
        <code className="min-w-0 flex-1 font-mono text-[length:var(--tone-text-caption)] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
          {activeCmd}
        </code>
      </div>
    </div>
  );
}

export function OverviewPage() {
  const { locale, mode, themeConfig, derivedTheme, updateThemeConfig, previewThemeConfig } =
    useGallery();
  const isZh = locale === "zh";
  const isDark = mode === "dark";

  const motionMode = useToneMotionMode();
  const [density, setDensity] = React.useState<ShowcaseDensity>("default");
  const [projectName, setProjectName] = React.useState("Tone Studio");
  const [rollout, setRollout] = React.useState(65);
  const [strictContrast, setStrictContrast] = React.useState(true);
  const [quietAlerts, setQuietAlerts] = React.useState(false);
  const [saveStatus, setSaveStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const [approval, setApproval] = React.useState<ApprovalState>("pending");
  const [checkedMap, setCheckedMap] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(RELEASE_CHECKLIST.map((item) => [item.id, item.initialChecked]))
  );

  const previewTimerRef = React.useRef<number | null>(null);
  const saveTimerRef = React.useRef<number | null>(null);
  const saveDoneTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "Tone UI — 简约不简单" : "Tone UI — Simple, Not Simplistic";
  }, [isZh]);

  React.useEffect(() => {
    return () => {
      if (previewTimerRef.current !== null) window.clearTimeout(previewTimerRef.current);
      if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
      if (saveDoneTimerRef.current !== null) window.clearTimeout(saveDoneTimerRef.current);
      previewThemeConfig(null);
    };
  }, [previewThemeConfig]);

  const scheduleAccentPreview = React.useCallback(
    (accentId: string) => {
      if (previewTimerRef.current !== null) window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = window.setTimeout(() => {
        previewThemeConfig({ accent: accentId });
        previewTimerRef.current = null;
      }, 40);
    },
    [previewThemeConfig]
  );

  const clearAccentPreview = React.useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    previewThemeConfig(null);
  }, [previewThemeConfig]);

  const handleSave = () => {
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    if (saveDoneTimerRef.current !== null) window.clearTimeout(saveDoneTimerRef.current);
    setSaveStatus("loading");
    saveTimerRef.current = window.setTimeout(() => {
      setSaveStatus("success");
      saveDoneTimerRef.current = window.setTimeout(() => setSaveStatus("idle"), 1800);
    }, 380);
  };

  const toggleChecklist = (id: string, next: boolean) => {
    setCheckedMap((prev) => ({ ...prev, [id]: next }));
  };

  const { themeRegistryUrl, customThemeCommand } = React.useMemo(() => {
    const staticPresets = new Set([
      "obsidian",
      "terracotta",
      "cobalt",
      "forest",
      "indigo",
      "crimson",
    ]);
    if (themeConfig.canvas === "sand" && staticPresets.has(themeConfig.accent)) {
      const url =
        themeConfig.accent === TONE_BRAND_HOUSE.defaultAccent
          ? `${SITE_ORIGIN}/r/tone/theme.json`
          : `${SITE_ORIGIN}/r/tone/themes/${themeConfig.accent}.json`;
      return { themeRegistryUrl: url, customThemeCommand: undefined };
    }
    const accentArg = themeConfig.accent.startsWith("#")
      ? `"${themeConfig.accent}"`
      : themeConfig.accent;
    const canvasFlag = themeConfig.canvas !== "sand" ? ` --canvas ${themeConfig.canvas}` : "";
    return {
      themeRegistryUrl: `${SITE_ORIGIN}/r/tone/theme.json`,
      customThemeCommand: `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent ${accentArg}${canvasFlag} --out src/styles/tone-theme.css`,
    };
  }, [themeConfig.accent, themeConfig.canvas]);

  const activeCanvasPreset =
    TONE_CANVAS_PRESETS.find((c) => c.id === themeConfig.canvas) ?? TONE_CANVAS_PRESETS[0];
  const activeAccentPreset = TONE_ACCENT_PRESETS.find((p) => p.id === derivedTheme.presetId);
  const activeContrast = isDark ? derivedTheme.wcag.darkInk : derivedTheme.wcag.lightInk;
  const activeContrastLevel = activeContrast.passesAAA ? "AAA" : "AA";
  const completedCount = RELEASE_CHECKLIST.filter((item) => checkedMap[item.id]).length;
  const edgeLatencyMs = Math.round(52 - rollout * 0.2);
  const subtleEnterTransition =
    motionMode === "instant"
      ? TONE_INSTANT_TRANSITION
      : motionMode === "reduced"
        ? TONE_REDUCED_TRANSITION
        : TONE_ENTER_TRANSITION;
  const subtleExitTransition =
    motionMode === "instant"
      ? TONE_INSTANT_TRANSITION
      : motionMode === "reduced"
        ? TONE_REDUCED_TRANSITION
        : TONE_EXIT_TRANSITION;

  return (
    <main className="tone-vt-main">
      {/* ── Section 1: Calm Hero + Serene 3-Column Interactive Showcase ── */}
      <section className="relative w-full">
        <div
          className={`${column} bg-[var(--tone-bg)] px-6 pt-14 pb-16 sm:px-10 sm:pt-18 sm:pb-20`}
        >
          {/* Centered Restrained Headline + Single Copyable Install Pill */}
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h1 className="tone-display-heading text-[34px] text-[var(--tone-ink)] sm:text-[46px]">
              {isZh ? "简约不简单" : "Simple, not simplistic."}
            </h1>

            <div className="mt-6 flex max-w-full items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-1.5 pr-1.5 pl-4">
              <span
                aria-hidden="true"
                className="font-mono text-[13.5px] text-[var(--tone-ink-muted)] select-none"
              >
                $
              </span>
              <code className="tone-no-scrollbar min-w-0 overflow-x-auto font-mono text-[13.5px] whitespace-nowrap text-[var(--tone-ink)]">
                {SKILL_INSTALL_CMD}
              </code>
              <SiteCopyButton text={SKILL_INSTALL_CMD} locale={locale} className="shrink-0" />
            </div>
          </div>

          {/* 3-Column Serene Product Grid (1 Border Depth · Zero Nested Toolbars · Zero Scrollbars) */}
          <div
            data-tone-density={density}
            className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-3 lg:items-stretch"
          >
            {/* Column 1: Workspace Controls (Live Density + Tactile Inputs) */}
            <div className="flex flex-col justify-between gap-6 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {isZh ? "工作区" : "Workspace"}
                  </span>
                  <span className="tone-tabular text-[13px] text-[var(--tone-ink-muted)]">
                    {density === "compact" ? "30px" : density === "spacious" ? "44px" : "36px"}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="home-project-name"
                    className="block text-[14px] font-medium text-[var(--tone-ink-secondary)]"
                  >
                    {isZh ? "项目名称" : "Project"}
                  </label>
                  <ToneInput
                    id="home-project-name"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[14px] font-medium text-[var(--tone-ink-secondary)]">
                    {isZh ? "信息密度" : "Density"}
                  </span>
                  <ToneSegmentedControl<ShowcaseDensity>
                    ariaLabel={isZh ? "信息密度" : "Information density"}
                    size="sm"
                    fullWidth
                    value={density}
                    onChange={setDensity}
                    options={[
                      { value: "compact", label: isZh ? "紧凑" : "Compact" },
                      { value: "default", label: isZh ? "标准" : "Default" },
                      { value: "spacious", label: isZh ? "舒展" : "Spacious" },
                    ]}
                  />
                </div>

                <ToneSlider
                  label={isZh ? "灰度比例" : "Canary"}
                  value={rollout}
                  onValueChange={setRollout}
                  formatValue={(v) => `${v}%`}
                />

                <div className="flex flex-col gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
                  <ToneSwitch
                    checked={strictContrast}
                    onCheckedChange={setStrictContrast}
                    label={isZh ? "强制 WCAG AA 校验" : "Enforce WCAG AA"}
                  />
                  <ToneSwitch
                    checked={quietAlerts}
                    onCheckedChange={setQuietAlerts}
                    label={isZh ? "非关键通知不打扰" : "Quiet non-critical alerts"}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
                <div className="min-h-[20px] text-[14px] text-[var(--tone-ink-muted)]">
                  <AnimatePresence mode="wait" initial={false}>
                    {saveStatus === "success" ? (
                      <motion.span
                        key="saved-status"
                        initial={motionMode === "normal" ? { opacity: 0, y: 3 } : { opacity: 0 }}
                        animate={{ opacity: 1, y: 0, transition: subtleEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, y: -3, transition: subtleExitTransition }
                            : { opacity: 0, transition: subtleExitTransition }
                        }
                        className="inline-block"
                      >
                        {isZh ? "已保存" : "Saved"}
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </div>
                <ToneStatefulButton
                  variant="primary"
                  size="sm"
                  locale={locale}
                  status={saveStatus}
                  idleLabel={isZh ? "保存变更" : "Save"}
                  loadingLabel={isZh ? "保存中" : "Saving"}
                  successLabel={isZh ? "已保存" : "Saved"}
                  onClick={handleSave}
                />
              </div>
            </div>

            {/* Column 2: Live 90/9/1 Accent Palette + Restrained AI Approval */}
            <div className="flex flex-col gap-5">
              {/* Brand Accent Card */}
              <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {isZh ? "品牌强调色" : "Accent"}
                  </span>
                  <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--tone-accent-ink)]">
                    {activeContrastLevel} {activeContrast.formatted}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={isZh ? "品牌强调色" : "Brand accent presets"}
                  className="mt-5 flex items-center justify-between gap-2"
                  onPointerLeave={clearAccentPreview}
                >
                  {TONE_ACCENT_PRESETS.map((preset) => {
                    const active = derivedTheme.presetId === preset.id;
                    const swatchColor =
                      isDark && preset.calibrated?.dark.accent
                        ? preset.calibrated.dark.accent
                        : preset.hex;
                    const presetLabel = isZh ? preset.labelZh : preset.labelEn;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-label={presetLabel}
                        aria-pressed={active}
                        title={presetLabel}
                        onPointerEnter={() => scheduleAccentPreview(preset.id)}
                        onFocus={() => previewThemeConfig({ accent: preset.id })}
                        onBlur={clearAccentPreview}
                        onClick={() => {
                          clearAccentPreview();
                          updateThemeConfig({ accent: preset.id });
                        }}
                        className="tone-touch-target tone-focus inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-transform duration-[var(--tone-dur-micro)] hover:scale-105 active:scale-95"
                      >
                        <span
                          className={`size-6 rounded-full transition-shadow duration-[var(--tone-dur-micro)] ${
                            active
                              ? "ring-2 ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-surface)]"
                              : "ring-1 ring-[var(--tone-border-strong)]"
                          }`}
                          style={{ backgroundColor: swatchColor }}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="tone-tabular mt-5 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3.5 text-[13px] text-[var(--tone-ink-muted)]">
                  <span>
                    {isZh ? activeCanvasPreset.labelZh : activeCanvasPreset.labelEn} ·{" "}
                    {activeAccentPreset
                      ? isZh
                        ? activeAccentPreset.labelZh
                        : activeAccentPreset.labelEn
                      : "OKLCH"}
                  </span>
                  <span className="font-mono">
                    {(
                      (isDark
                        ? derivedTheme.darkVars["--tone-accent"]
                        : derivedTheme.lightVars["--tone-accent"]) ?? derivedTheme.accentHex
                    ).toUpperCase()}
                  </span>
                </div>
              </div>

              {/* AI Action Approval Card */}
              <div className="flex flex-1 flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full transition-colors duration-[var(--tone-dur-control)]"
                        style={{
                          backgroundColor:
                            approval === "approved"
                              ? "var(--tone-success)"
                              : approval === "declined"
                                ? "var(--tone-ink-faint)"
                                : "var(--tone-accent)",
                        }}
                      />
                      <span>{isZh ? "灰度发布审批" : "Canary Approval"}</span>
                    </span>
                    <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
                      v2.4
                    </span>
                  </div>

                  <p className="text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    {isZh
                      ? "把 sqlite-wal 读写分离补丁推到 hkg-01 节点。"
                      : "Apply isolated WAL read-pool patch to hkg-01 edge node."}
                  </p>

                  <dl className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] text-[14px]">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[var(--tone-ink-muted)]">
                        {isZh ? "目标流量" : "Traffic"}
                      </dt>
                      <dd className="tone-tabular text-[13.5px] font-medium text-[var(--tone-ink)]">
                        {rollout}% · hkg-01
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[var(--tone-ink-muted)]">
                        {isZh ? "回归测试" : "Checks"}
                      </dt>
                      <dd className="tone-tabular text-[13.5px] font-medium text-[var(--tone-ink)]">
                        26 / 26
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="min-h-[32px] border-t border-[var(--tone-border-subtle)] pt-4">
                  <AnimatePresence mode="wait" initial={false}>
                    {approval === "pending" ? (
                      <motion.div
                        key="approval-pending"
                        initial={motionMode === "normal" ? { opacity: 0, y: 4 } : { opacity: 0 }}
                        animate={{ opacity: 1, y: 0, transition: subtleEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, y: -4, transition: subtleExitTransition }
                            : { opacity: 0, transition: subtleExitTransition }
                        }
                        className="flex items-center gap-2.5"
                      >
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={() => setApproval("approved")}
                        >
                          {isZh ? "批准" : "Approve"}
                        </ToneButton>
                        <ToneButton
                          variant="outline"
                          size="sm"
                          onClick={() => setApproval("declined")}
                        >
                          {isZh ? "拒绝" : "Decline"}
                        </ToneButton>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`approval-${approval}`}
                        initial={motionMode === "normal" ? { opacity: 0, y: 4 } : { opacity: 0 }}
                        animate={{ opacity: 1, y: 0, transition: subtleEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, y: -4, transition: subtleExitTransition }
                            : { opacity: 0, transition: subtleExitTransition }
                        }
                        className="flex items-center justify-between gap-3 pt-1 text-[14px]"
                      >
                        <span className="font-medium text-[var(--tone-ink)]">
                          {approval === "approved"
                            ? isZh
                              ? "已批准"
                              : "Approved"
                            : isZh
                              ? "已拒绝"
                              : "Declined"}
                        </span>
                        <button
                          type="button"
                          onClick={() => setApproval("pending")}
                          className="tone-touch-target tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          {isZh ? "撤销" : "Undo"}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Column 3: Latency Metric Sparkline + Release Checklist */}
            <div className="flex flex-col gap-5">
              {/* Minimal KPI Card */}
              <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {isZh ? "边缘 P95 延迟" : "Edge P95 Latency"}
                  </span>
                  <span className="tone-tabular text-[13px] font-medium text-[var(--tone-success-ink)]">
                    −53%
                  </span>
                </div>
                <div className="tone-tabular mt-2.5 font-display text-[32px] leading-none font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)]">
                  <ToneRollingNumber
                    value={edgeLatencyMs}
                    suffix=" ms"
                    suffixClassName="font-sans text-[16px] font-medium tracking-normal text-[var(--tone-ink-muted)]"
                    locale={locale}
                  />
                </div>
                <div className="mt-4">
                  <MinimalLatencySparkline />
                </div>
              </div>

              {/* Release Checklist Card */}
              <div className="flex flex-1 flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-6 shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {isZh ? "发布清单" : "Release"}
                    </span>
                    <span className="tone-tabular inline-flex items-baseline gap-0.5 text-[13px] text-[var(--tone-ink-muted)]">
                      <ToneRollingNumber value={completedCount} locale={locale} />
                      <span>/ {RELEASE_CHECKLIST.length}</span>
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-[var(--tone-border-subtle)]">
                    {RELEASE_CHECKLIST.map((item) => {
                      const checked = checkedMap[item.id] ?? false;
                      return (
                        <li key={item.id} className="py-[var(--tone-row-py)] first:pt-1 last:pb-0">
                          <ToneCheckbox
                            checked={checked}
                            onCheckedChange={(v) => toggleChecklist(item.id, v)}
                            label={isZh ? item.zh : item.en}
                            labelClassName={
                              checked
                                ? "text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-control)]"
                                : "transition-colors duration-[var(--tone-dur-control)]"
                            }
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--tone-bg-stage)]">
                    <div
                      className="h-full rounded-full bg-[var(--tone-accent)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
                      style={{
                        width: `${Math.round((completedCount / RELEASE_CHECKLIST.length) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="tone-tabular shrink-0 text-[13px] text-[var(--tone-ink-muted)]">
                    {completedCount === RELEASE_CHECKLIST.length
                      ? isZh
                        ? "全部就绪"
                        : "Ready"
                      : isZh
                        ? `剩余 ${RELEASE_CHECKLIST.length - completedCount} 项`
                        : `${RELEASE_CHECKLIST.length - completedCount} left`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: Dual-Track Start (Code Registry + AI Agents) ── */}
      <FrameSection id="start" className="scroll-mt-14" inner="px-6 py-14 sm:px-10 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="tone-display-heading text-[24px] text-[var(--tone-ink)] sm:text-[28px]">
            {isZh ? "开始使用" : "Start"}
          </h2>
          <Link
            to={getLocalizedAiRoute(locale)}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "更多给 AI 用的方式" : "More AI options"}</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </Link>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Track: Code via shadcn v3 Registry */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="space-y-2">
              <span className="block text-[14px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "样式变量" : "Base tokens"}
              </span>
              <SiteInstallCommand registryUrl={BASE_REGISTRY_URL} locale={locale} />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--tone-ink-secondary)]">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: "var(--tone-accent)" }}
                />
                <span>{isZh ? "当前主题" : "Active theme"}</span>
              </span>
              <SiteInstallCommand
                registryUrl={themeRegistryUrl}
                customCommand={customThemeCommand}
                locale={locale}
              />
            </div>
          </div>

          {/* Right Track: AI Agents via Live-Sync Skill + Machine Endpoints */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="space-y-2">
              <span className="block text-[14px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "AI Agent Skill" : "Agent Skill"}
              </span>
              <AiSkillCommandCard locale={locale} />
            </div>

            <div className="space-y-2">
              <span className="block text-[14px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "常用文档" : "Docs & index"}
              </span>
              <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
                {AI_ENDPOINTS.map((ep) => (
                  <a
                    key={ep.path}
                    href={ep.path}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus group flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <span className="text-[14px] font-medium text-[var(--tone-ink)]">
                      {isZh ? ep.zh : ep.en}
                    </span>
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                      <span className="truncate">{ep.path}</span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FrameSection>
    </main>
  );
}
