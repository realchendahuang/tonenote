import { ToneReasoningPanel, ToneToolCallCard } from "@registry/systems/brands/tone/modules/ai";
import { toneCn } from "@registry/systems/brands/tone/modules/cn";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
import { ToneApprovalCard } from "@registry/systems/brands/tone/modules/ui/approval-card";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCard,
  ToneCardAction,
  ToneCardContent,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneThinkingShimmer } from "@registry/systems/brands/tone/modules/ui/thinking-shimmer";
import { TONE_NEUTRAL_LADDER } from "@tone-ui/tokens";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  type Locale,
  TONE_PALETTE_FAMILIES,
  type TonePaletteFamilyId,
} from "@tonenote/core";
import {
  clampRgb,
  converter as culoriConverter,
  formatHex as culoriFormatHex,
  parse as culoriParse,
} from "culori";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import * as React from "react";
import { SiteInstallCommand } from "@/components/site/code";
import {
  copyTextWithFallback,
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
  useCopyToken,
} from "@/components/system/system-stage-primitives";
import { AI_SITE_STATS } from "@/data/ai-site-stats.generated";
import { isChineseLocale } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * 05 · Tokens & Theming (Token 与换肤)
 * ========================================================================== */

const toCuloriRgb = culoriConverter("rgb");

type TokenTier = "primitive" | "semantic" | "component";

function TokensTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-architecture", locale);
  const { mode, themeConfig, updateThemeConfig, resetThemeConfig, isThemeCustomized } =
    useGallery();
  const isDark = mode === "dark";
  const { copiedKey, copy } = useCopyToken();

  const [activeTier, setActiveTier] = React.useState<TokenTier>("semantic");
  const [projectName, setProjectName] = React.useState("Tone Workspace");
  const [rollout, setRollout] = React.useState(68);
  const [autoSync, setAutoSync] = React.useState(true);
  const [cjkGuard, setCjkGuard] = React.useState(true);
  const [cssCopyState, setCssCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const cssCopyTimerRef = React.useRef<number | null>(null);
  const [stageNotice, setStageNotice] = React.useState<string | null>(null);

  React.useEffect(
    () => () => {
      if (cssCopyTimerRef.current !== null) window.clearTimeout(cssCopyTimerRef.current);
    },
    []
  );

  const derived = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derived.presetId)
  );

  React.useEffect(() => {
    if (derived.presetId) {
      setActiveFamilyId(findPaletteFamilyForPreset(derived.presetId));
    }
  }, [derived.presetId]);

  const activeFamily = React.useMemo(
    () => TONE_PALETTE_FAMILIES.find((f) => f.id === activeFamilyId) ?? TONE_PALETTE_FAMILIES[0],
    [activeFamilyId]
  );

  const handleSelectFamily = (familyId: TonePaletteFamilyId) => {
    setActiveFamilyId(familyId);
    const fam = TONE_PALETTE_FAMILIES.find((f) => f.id === familyId);
    if (fam && fam.presets[0]) {
      updateThemeConfig({ accent: fam.presets[0].id });
    }
  };

  const activeVars = React.useMemo(
    () => (isDark ? { ...derived.lightVars, ...derived.darkVars } : derived.lightVars),
    [derived, isDark]
  );

  const activeWcag = isDark ? derived.wcag.darkSolid : derived.wcag.lightSolid;
  const activeInkWcag = isDark ? derived.wcag.darkInk : derived.wcag.lightInk;

  const { themeUrl, customThemeCommand } = React.useMemo(() => {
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
        themeConfig.accent === "obsidian"
          ? "https://tonenote.chendahuang.com/r/tone/theme.json"
          : `https://tonenote.chendahuang.com/r/tone/themes/${themeConfig.accent}.json`;
      return { themeUrl: url, customThemeCommand: undefined };
    }
    const accentArg = themeConfig.accent.startsWith("#")
      ? `"${themeConfig.accent}"`
      : themeConfig.accent;
    const canvasFlag = themeConfig.canvas !== "sand" ? ` --canvas ${themeConfig.canvas}` : "";
    return {
      themeUrl: "https://tonenote.chendahuang.com/r/tone/theme.json",
      customThemeCommand: `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent ${accentArg}${canvasFlag} --out src/styles/tone-theme.css`,
    };
  }, [themeConfig.accent, themeConfig.canvas]);

  const handleColorPickerChange = (nextColor: string) => {
    const parsed = culoriParse(nextColor.trim());
    const rgb = parsed ? clampRgb(toCuloriRgb(parsed)) : undefined;
    const nextHex = rgb ? culoriFormatHex(rgb) : undefined;
    if (nextHex && /^#[0-9a-f]{6}$/i.test(nextHex)) {
      updateThemeConfig({ accent: nextHex.toLowerCase() });
    }
  };

  const handleCopyCss = React.useCallback(async () => {
    const ok = await copyTextWithFallback(derived.css);
    setCssCopyState(ok ? "copied" : "error");
    if (cssCopyTimerRef.current !== null) window.clearTimeout(cssCopyTimerRef.current);
    cssCopyTimerRef.current = window.setTimeout(() => {
      cssCopyTimerRef.current = null;
      setCssCopyState("idle");
    }, 1600);
  }, [derived.css]);

  const chainTiers = [
    {
      id: "primitive" as const,
      titleZh: "原始色阶",
      titleEn: "Raw scale",
      rows: [
        {
          k: "--tone-neutral-50",
          v: TONE_NEUTRAL_LADDER[50].toUpperCase(),
          sw: TONE_NEUTRAL_LADDER[50],
        },
        {
          k: "--tone-neutral-900",
          v: TONE_NEUTRAL_LADDER[900].toUpperCase(),
          sw: TONE_NEUTRAL_LADDER[900],
        },
        {
          k: "seed (OKLCH)",
          v: `L${derived.oklch.l.toFixed(2)} C${derived.oklch.c.toFixed(2)} H${Math.round(derived.oklch.h)}°`,
          sw: derived.accentHex,
        },
      ],
    },
    {
      id: "semantic" as const,
      titleZh: "语义变量",
      titleEn: "Semantic",
      rows: [
        {
          k: "--tone-accent-solid",
          v: activeVars["--tone-accent-solid"].toUpperCase(),
          sw: activeVars["--tone-accent-solid"],
        },
        {
          k: "--tone-accent-ink",
          v: activeVars["--tone-accent-ink"].toUpperCase(),
          sw: activeVars["--tone-accent-ink"],
        },
        {
          k: "--tone-accent-soft",
          v: isDark ? "15% alpha" : activeVars["--tone-accent-soft"].toUpperCase(),
          sw: activeVars["--tone-accent-soft"],
        },
      ],
    },
    {
      id: "component" as const,
      titleZh: "组件覆盖",
      titleEn: "Component",
      rows: [
        {
          k: "--tone-control-accent",
          v: "var(--tone-accent)",
          sw: activeVars["--tone-accent"],
        },
        {
          k: "--tone-ring",
          v: isDark ? "36% halo" : "28% halo",
          sw: activeVars["--tone-accent"],
        },
        {
          k: "--accent (shadcn)",
          v: "var(--tone-secondary)",
          sw: "var(--tone-secondary)",
        },
      ],
    },
  ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-accent-solid",
      value: activeVars["--tone-accent-solid"].toUpperCase(),
      note: t("实心填充 · WCAG {grade} {formatted}", "Solid fill · WCAG {grade} {formatted}", {
        grade: activeWcag.grade,
        formatted: activeWcag.formatted,
      }),
      swatch: activeVars["--tone-accent-solid"],
    },
    {
      token: "--tone-accent-ink",
      value: activeVars["--tone-accent-ink"].toUpperCase(),
      note: t("文本对比度 {formatted}", "Ink contrast {formatted}", {
        formatted: activeInkWcag.formatted,
      }),
      swatch: activeVars["--tone-accent-ink"],
    },
    {
      token: "--tone-accent-soft",
      value: isDark ? "rgba(..., 0.15)" : activeVars["--tone-accent-soft"].toUpperCase(),
      note: t("柔和选中底色与浅徽章", "Soft selection & badge tint"),
      swatch: activeVars["--tone-accent-soft"],
    },
    {
      token: "--accent (shadcn bridge)",
      value: "var(--tone-secondary)",
      note: t("映射到中性悬浮底", "Maps to neutral hover, never accent"),
      swatch: "var(--tone-secondary)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex w-full flex-col gap-2 border-b border-[var(--tone-border)]/70 pb-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="tone-no-scrollbar tone-scroll-fade-r -mx-3 -my-3 max-w-[calc(100%+1.5rem)] min-w-0 overflow-x-auto px-3 py-3 pe-6 md:mx-0 md:my-0 md:max-w-full md:overflow-x-auto md:[mask-image:none] md:p-0 md:pe-0">
            <ToneSegmentedControl
              ariaLabel={t("配色来源", "Palette family")}
              size="sm"
              value={activeFamily.id}
              onChange={handleSelectFamily}
              className="flex-nowrap"
              options={TONE_PALETTE_FAMILIES.map((family) => ({
                value: family.id,
                label: t(family.nameZh, family.nameEn),
              }))}
            />
          </div>
          <span className="shrink-0 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
            {activeFamily.repo}
          </span>
        </div>

        <div
          className="flex w-full flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t("选择预设主题色", "Select accent preset")}
        >
          {activeFamily.presets.map((preset) => {
            const selected = (derived.presetId ?? "") === preset.id;
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => updateThemeConfig({ accent: preset.id })}
                className={[
                  "tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)]",
                  selected
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {preset.isMono ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-2.5 shrink-0 overflow-hidden rounded-full ring-1 ring-[var(--tone-border-strong)]"
                  >
                    <span
                      style={{ backgroundColor: preset.calibrated.light.accent }}
                      className="h-full w-1/2"
                    />
                    <span
                      style={{ backgroundColor: preset.calibrated.dark.accent }}
                      className="h-full w-1/2"
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: swatchHex }}
                    className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                  />
                )}
                <span>{t(preset.labelZh, preset.labelEn)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Custom OKLCH Live Deriver powered by ToneColorPicker */}
          <div
            className="inline-flex"
            title={
              isDark && derived.presetId === "obsidian"
                ? t(
                    "种子色 #09090B（深色模式下纯墨自动反转为 #FAFAFA）",
                    "Seed #09090B (Pure Ink auto-inverts to #FAFAFA in dark mode)"
                  )
                : undefined
            }
          >
            <ToneColorPicker
              size="sm"
              value={derived.accentHex.toUpperCase()}
              onChange={handleColorPickerChange}
              defaultFormat="hex"
              showAlpha={false}
              showCopy={false}
              swatches={[]}
              locale={locale}
              aria-label={t("自定义品牌色彩（种子色）", "Custom brand color (seed)")}
              className="w-full max-w-[168px] min-w-[140px]"
            />
          </div>

          <ToneBadge tone={activeInkWcag.passesAA ? "success" : "warning"}>
            WCAG {activeInkWcag.grade} {activeInkWcag.formatted}
          </ToneBadge>

          <ToneButton
            variant="secondary"
            size="xs"
            onClick={handleCopyCss}
            className="tone-touch-target min-w-[92px]"
          >
            {cssCopyState === "copied" ? (
              <>
                <Check className="size-3.5 text-[var(--tone-success-ink)]" />
                <span>{t("已复制", "Copied")}</span>
              </>
            ) : cssCopyState === "error" ? (
              <>
                <AlertCircle className="size-3.5 text-[var(--tone-danger-ink)]" />
                <span>{t("复制失败", "Copy failed")}</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>{t("复制 CSS", "Copy CSS")}</span>
              </>
            )}
          </ToneButton>

          {isThemeCustomized ? (
            <ToneButton
              variant="ghost"
              size="xs"
              onClick={resetThemeConfig}
              title={t("恢复纯墨默认", "Reset to graphite")}
              className="tone-touch-target"
            >
              <RotateCcw className="size-3" />
              <span>{t("重置", "Reset")}</span>
            </ToneButton>
          ) : null}
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="token-chain"
        label={t("三层变量与实时预览", "Token chain & live stage")}
      >
        <div className="space-y-5" style={activeVars as React.CSSProperties}>
          {/* 3-Tier Interactive Reference Chain */}
          <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
            {chainTiers.map((tier, idx) => {
              const selected = activeTier === tier.id;
              return (
                <div
                  key={tier.id}
                  className={[
                    "relative flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3 transition-shadow",
                    selected
                      ? "shadow-[var(--tone-shadow-sm)] ring-1 ring-[var(--tone-accent)]"
                      : "shadow-[var(--tone-shadow-xs)] hover:shadow-[var(--tone-shadow-sm)]",
                  ].join(" ")}
                >
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTier(tier.id)}
                    className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] text-left"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t(tier.titleZh, tier.titleEn)}
                      </span>
                    </span>
                    {idx < 2 ? (
                      <ArrowRight
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        className="hidden shrink-0 text-[var(--tone-ink-faint)] md:block"
                      />
                    ) : null}
                  </button>

                  <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1">
                    {tier.rows.map((row) => {
                      const key = `${tier.id}-${row.k}`;
                      const copied = copiedKey === key;
                      return (
                        <button
                          key={row.k}
                          type="button"
                          onClick={() => {
                            setActiveTier(tier.id);
                            copy(key, row.k.startsWith("--") ? `var(${row.k})` : row.v);
                          }}
                          className="tone-focus flex min-h-[44px] w-full min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span
                            style={{ backgroundColor: row.sw }}
                            className="size-3 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span className="min-w-0 flex-1">
                            <code className="block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                              {row.k}
                            </code>
                            <span className="tone-tabular block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {copied ? t("已复制", "Copied") : row.v}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Wired Real Tone Primitives Stage */}
          <div className="min-w-0">
            <ToneCard className="p-4">
              <ToneCardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <ToneCardTitle className="text-[length:calc(15px*var(--tone-font-scale,1))]">
                    {projectName || "Tone Workspace"}
                  </ToneCardTitle>
                  <ToneBadge tone="accent">
                    {derived.presetId ?? derived.accentHex.toUpperCase()}
                  </ToneBadge>
                </div>
              </ToneCardHeader>

              <ToneCardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <ToneInput
                    locale={locale}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder={t("输入工作区名称...", "Workspace name...")}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <ToneSwitch
                      checked={autoSync}
                      onCheckedChange={setAutoSync}
                      label={t("同步到原生端", "Sync to native apps")}
                    />
                    <ToneCheckbox
                      checked={cjkGuard}
                      onCheckedChange={setCjkGuard}
                      label={t("中英混排", "CJK spacing")}
                    />
                  </div>
                </div>

                <ToneSlider
                  label={t("发布进度", "Rollout progress")}
                  value={rollout}
                  onValueChange={setRollout}
                  formatValue={(v) => `${v}%`}
                />
                <ToneProgress value={rollout} tone="accent" />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                  <span
                    aria-live="polite"
                    className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                  >
                    {stageNotice ?? ""}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        void copyTextWithFallback(themeUrl).then((ok) => {
                          setStageNotice(
                            ok
                              ? t("已复制主题链接", "Theme URL copied")
                              : t("复制失败", "Copy failed")
                          );
                        });
                      }}
                    >
                      {t("复制链接", "Copy link")}
                    </ToneButton>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setStageNotice(t("已保存工作区配置", "Workspace settings saved"))
                      }
                    >
                      {t("保存更改", "Save changes")}
                    </ToneButton>
                  </div>
                </div>
              </ToneCardContent>
            </ToneCard>
          </div>

          {/* Static Preset or Offline OKLCH Theme CLI Install Command */}
          <SiteInstallCommand
            registryUrl={themeUrl}
            customCommand={customThemeCommand}
            locale={locale}
          />
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 27 · 组件架构 (Component Architecture — components.build × Tone UI)
 * ========================================================================== */

type ArchDensityValue = "compact" | "default" | "spacious";
type ArchPolymorphMode = "button" | "anchor" | "external";
type ArchOverrideClass = "none" | "pill" | "wide";
type ArchRegistryTab = "react" | "vue" | "contract";
type ArchDocsSectionId = "preview" | "install" | "anatomy" | "props" | "a11y" | "redlines";

function ArchDualStateDemo({
  value,
  defaultValue = "default",
  onValueChange,
  ariaLabel,
  locale,
}: {
  value?: ArchDensityValue;
  defaultValue?: ArchDensityValue;
  onValueChange?: (next: ArchDensityValue) => void;
  ariaLabel: string;
  locale: Locale;
}) {
  const t = useLocaleCopy("system-architecture", locale);

  return (
    <ToneSegmentedControl<ArchDensityValue>
      ariaLabel={ariaLabel}
      size="sm"
      locale={locale}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onChange={onValueChange}
      options={[
        { value: "compact", label: t("紧凑", "Compact") },
        { value: "default", label: t("默认", "Default") },
        { value: "spacious", label: t("宽松", "Spacious") },
      ]}
    />
  );
}

const ARCH_REGISTRY_SNIPPETS: Record<
  ArchRegistryTab,
  { fileName: string; endpoint: string; code: string }
> = {
  react: {
    fileName: "/r/tone/card.json",
    endpoint: "/r/tone/card.json",
    code: `{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "card",
  "type": "registry:ui",
  "dependencies": ["clsx", "tailwind-merge"],
  "registryDependencies": [
    "https://tonenote.chendahuang.com/r/tone/cn.json",
    "https://tonenote.chendahuang.com/r/tone/runtime.json"
  ],
  "files": [
    { "path": "components/ui/tone-card.tsx", "type": "registry:ui" }
  ]
}`,
  },
  vue: {
    fileName: "/r/tone-vue/button.json",
    endpoint: "/r/tone-vue/button.json",
    code: `{
  "$schema": "https://shadcn-vue.com/schema/registry-item.json",
  "name": "button",
  "type": "registry:ui",
  "dependencies": [],
  "registryDependencies": [
    "https://tonenote.chendahuang.com/r/tone-vue/base.json"
  ],
  "files": [
    {
      "path": "components/tone/ToneButton.vue",
      "type": "registry:ui"
    }
  ]
}`,
  },
  contract: {
    fileName: "/r/tone/contracts.json",
    endpoint: "/r/tone/contracts.json",
    code: `{
  "contractSpec": "tone-dom-contract/v1",
  "components": {
    "button": {
      "rootClass": ".tone-btn",
      "slots": ["label", "spinner"],
      "attributes": ["data-variant", "data-size", "data-loading", "data-disabled"]
    }
  }
}`,
  },
};

function ComponentArchitectureTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-architecture", locale);
  const { copiedKey, copy } = useCopyToken();

  // Pillar 1: Composition state
  const [showBadgeSlot, setShowBadgeSlot] = React.useState(true);
  const [showActionSlot, setShowActionSlot] = React.useState(true);
  const [showFooterSlot, setShowFooterSlot] = React.useState(true);
  const [cardPublished, setCardPublished] = React.useState(false);

  // Pillar 2: Data Attributes state
  const [panelOpen, setPanelOpen] = React.useState(true);
  const [attrLoading, setAttrLoading] = React.useState(false);
  const [attrDisabled, setAttrDisabled] = React.useState(false);
  const [attrInvalid, setAttrInvalid] = React.useState(false);

  // Pillar 3: Polymorphism (Base UI render prop)
  const [polymorphMode, setPolymorphMode] = React.useState<ArchPolymorphMode>("anchor");
  const polymorphRef = React.useRef<HTMLElement | null>(null);
  const [domTagInfo, setDomTagInfo] = React.useState<{
    tag: string;
    href: string | null;
    variant: string | null;
  }>({ tag: "A", href: "#polymorphism", variant: "secondary" });

  useIsomorphicLayoutEffect(() => {
    const el = polymorphRef.current;
    if (!el) return;
    setDomTagInfo({
      tag: el.tagName,
      href: el.getAttribute("href"),
      variant: el.getAttribute("data-variant"),
    });
  }, [polymorphMode]);

  // Pillar 4: Dual-Mode Controllable State
  const [uncontrolledLog, setUncontrolledLog] = React.useState<ArchDensityValue>("default");
  const [controlledValue, setControlledValue] = React.useState<ArchDensityValue>("compact");
  const [controlledChanges, setControlledChanges] = React.useState(0);

  // Pillar 5: Styling Precedence & toneCn
  const [styleVariant, setStyleVariant] = React.useState<"secondary" | "primary">("secondary");
  const [styleStateActive, setStyleStateActive] = React.useState(false);
  const [overrideChoice, setOverrideChoice] = React.useState<ArchOverrideClass>("none");

  const overrideClassValue =
    overrideChoice === "pill"
      ? "rounded-[var(--tone-radius-pill)]"
      : overrideChoice === "wide"
        ? "px-6"
        : "";
  const mergedOverridePreviewClass = toneCn(
    "tone-touch-target",
    styleStateActive && "border-[var(--tone-accent)]",
    overrideClassValue
  );

  // Pillar 7: CJK IME isComposing & Focus guard
  const [imeText, setImeText] = React.useState("");
  const [simulateComposing, setSimulateComposing] = React.useState(false);
  const [imeLog, setImeLog] = React.useState<{
    status: "idle" | "submitted" | "guarded";
    value: string;
  }>({ status: "idle", value: "" });

  // Pillar 8: Registry & Docs Anatomy
  const [registryTab, setRegistryTab] = React.useState<ArchRegistryTab>("react");
  const [docsSection, setDocsSection] = React.useState<ArchDocsSectionId>("anatomy");

  const activeRegistry = ARCH_REGISTRY_SNIPPETS[registryTab];

  const docsAnatomyItems: ReadonlyArray<{
    id: ArchDocsSectionId;
    titleZh: string;
    titleEn: string;
    detailZh: string;
    detailEn: string;
    artifact: string;
  }> = [
    {
      id: "preview",
      titleZh: "实时预览",
      titleEn: "Live Preview",
      detailZh: "明暗双模式可交互实例，覆盖核心状态与变体。",
      detailEn: "Interactive Light & Dark live stage covering core variants and states.",
      artifact: "apps/web/src/components/docs/catalog/",
    },
    {
      id: "install",
      titleZh: "安装与依赖",
      titleEn: "Install & Dependencies",
      detailZh: "单组件 CLI 命令，显式列出 npm dependencies 与 registryDependencies。",
      detailEn: "Single-component CLI command with explicit npm and registry dependencies.",
      artifact: "/r/tone/<slug>.json",
    },
    {
      id: "anatomy",
      titleZh: "结构解剖",
      titleEn: "Anatomy",
      detailZh: "展示组合子部件层级、语义 data-slot 与最小可用骨架。",
      detailEn: "Compound sub-part hierarchy, semantic data-slot map, and minimal JSX skeleton.",
      artifact: "data-slot + Root/Header/Content/Footer",
    },
    {
      id: "props",
      titleZh: "Props 与类型",
      titleEn: "Props & Types",
      detailZh: "从源码 AST 与 JSDoc 自动提取接口定义。",
      detailEn: "Auto-extracted from TypeScript AST and JSDoc.",
      artifact: "/r/tone/docs/<slug>.md",
    },
    {
      id: "a11y",
      titleZh: "无障碍与键盘",
      titleEn: "Accessibility",
      detailZh: "明确 ARIA 角色、快捷键映射、焦点管理与 CJK IME 保护。",
      detailEn: "Documents ARIA roles, keyboard maps, focus recovery, and CJK IME safety.",
      artifact: "WAI-ARIA + :focus-visible",
    },
    {
      id: "redlines",
      titleZh: "品质基准",
      titleEn: "Craft Standards",
      detailZh: "聚焦推荐组合模式、语义变量边界与跨端一致性规范。",
      detailEn:
        "Canonical composition patterns, semantic token boundaries, and cross-platform standards.",
      artifact: "/system/principles#craft-benchmarks",
    },
  ];

  const activeDocsItem =
    docsAnatomyItems.find((item) => item.id === docsSection) ?? docsAnatomyItems[0];

  const liveAttrList = [
    'data-slot="panel-root"',
    `data-state="${panelOpen ? "open" : "closed"}"`,
    attrLoading ? 'data-loading="true"' : null,
    attrDisabled ? 'data-disabled="true"' : null,
    attrInvalid ? 'data-invalid="true"' : null,
  ].filter(Boolean) as string[];

  const composedCodeSnippet = `<ToneCard data-slot="card">
  <ToneCardHeader data-slot="card-header">
    <ToneCardTitle data-slot="card-title">Release v1.0</ToneCardTitle>${
      showActionSlot
        ? `\n    <ToneCardAction data-slot="card-action">${
            showBadgeSlot ? `\n      <ToneBadge tone="success">Ready</ToneBadge>` : ""
          }\n      <ToneButton size="xs" variant="secondary">Edit</ToneButton>\n    </ToneCardAction>`
        : ""
    }
  </ToneCardHeader>
  <ToneCardContent data-slot="card-content">…</ToneCardContent>${
    showFooterSlot
      ? `\n  <ToneCardFooter data-slot="card-footer">\n    <ToneButton size="xs" variant="primary">Publish</ToneButton>\n  </ToneCardFooter>`
      : ""
  }
</ToneCard>`;

  const dataAttrSnippet = `<div
  data-slot="panel-root"
  data-state={open ? "open" : "closed"}
  data-invalid={invalid ? "true" : undefined}
  className="data-[state=open]:border-[var(--tone-border-strong)]"
/>`;

  const polymorphButtonSnippet = `// Polymorphic anchor via Base UI render
<ToneButton
  variant="secondary"
  render={<a href="/en/components" />}
>
  Components
</ToneButton>`;

  const polymorphTriggerSnippet = `// Headless trigger via Base UI render
<Menu.Trigger
  render={<ToneButton variant="ghost" />}
  nativeButton
/>`;

  const typesSnippet = `export interface ToneInputProps
  extends Omit<React.ComponentProps<"input">, "size"> {
  /** Control height tier (sm | md | lg). */
  size?: "sm" | "md" | "lg";
  /** Native HTML input character width (size attribute). */
  htmlSize?: number;
  /** Controlled error state reflected on aria-invalid. */
  error?: string | boolean | null;
}`;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: 'data-slot="<part>"',
      value: "Semantic Part ID",
      note: t("为复合子部件提供稳定的语义标识", "Identifies compound sub-parts cleanly"),
    },
    {
      token: 'data-state="open|closed|checked|active"',
      value: "State Hook",
      note: t(
        "用标准数据属性驱动状态样式，保持 API 简洁",
        "Drives state CSS cleanly via data attributes"
      ),
    },
    {
      token: 'render={<a href="..." />}',
      value: "@base-ui/react",
      note: t(
        "Base UI 原生 render 属性实现类型安全的多态宿主替换",
        "Type-safe Base UI polymorphic host swapping"
      ),
    },
    {
      token: "toneCn(base, variant, state, className)",
      value: "4-Layer Merge",
      note: t("单一 className 末位传入覆盖基线", "Single consumer className passed last"),
    },
    {
      token: 'React.ComponentProps<"button">',
      value: "Native Forwarding",
      note: t("透传原生属性并用 Omit 规避冲突", "Forwards native props; Omit on collisions"),
    },
    {
      token: "e.nativeEvent.isComposing",
      value: "CJK IME Guard",
      note: t("中文拼字期间按回车不误提交", "Blocks premature Enter during IME input"),
    },
    {
      token: "/r/tone/contracts.json",
      value: "Tone DOM Contract v1",
      note: t("跨框架统一类名与 data-* 机器契约", "Cross-framework class & data-* contract"),
    },
    {
      token: "/r/tone/manifest.json",
      value: "AST Docs SSOT",
      note: t("从源码 JSDoc 自动生成组件清单与文档", "AST-generated component docs & props"),
    },
  ];

  return (
    <div className="min-w-0 space-y-10">
      {/* ── Pillar 1: Composition over Prop Soup + Taxonomy ── */}
      <SystemStageFrame
        bare
        id="composition"
        label={t("组合优先", "Composition over Prop Soup")}
        actions={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ToneSwitch
              checked={showBadgeSlot}
              onCheckedChange={setShowBadgeSlot}
              label={t("徽标", "Badge")}
            />
            <ToneSwitch
              checked={showActionSlot}
              onCheckedChange={setShowActionSlot}
              label={t("操作", "Action")}
            />
            <ToneSwitch
              checked={showFooterSlot}
              onCheckedChange={setShowFooterSlot}
              label={t("页脚", "Footer")}
            />
          </div>
        }
      >
        <div className="space-y-4">
          {/* Live Composed ToneCard + Unified 4-Level Definitions Taxonomy */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <ToneCard data-slot="card" className="h-full shadow-[var(--tone-shadow-xs)]">
                <ToneCardHeader data-slot="card-header">
                  <ToneCardTitle data-slot="card-title">
                    {t("版本发布 · v1.0", "Release · v1.0")}
                  </ToneCardTitle>
                  {showActionSlot ? (
                    <ToneCardAction data-slot="card-action">
                      {showBadgeSlot ? (
                        <ToneBadge tone="success">{t("就绪", "Ready")}</ToneBadge>
                      ) : null}
                      <ToneButton
                        size="xs"
                        variant="secondary"
                        onClick={() => setCardPublished(false)}
                        className="tone-touch-target"
                      >
                        {t("编辑", "Edit")}
                      </ToneButton>
                    </ToneCardAction>
                  ) : null}
                </ToneCardHeader>
                <ToneCardContent data-slot="card-content" className="space-y-3">
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {t(
                      "每个子部件独立组合，增删插槽无需修改组件源码或堆叠布尔参数。",
                      "Each sub-part composes independently—adding or removing slots requires zero new boolean props."
                    )}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "card",
                      "card-header",
                      "card-title",
                      showActionSlot ? "card-action" : null,
                      "card-content",
                      showFooterSlot ? "card-footer" : null,
                    ]
                      .filter(Boolean)
                      .map((slot) => (
                        <code
                          key={slot}
                          className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]"
                        >
                          {slot}
                        </code>
                      ))}
                  </div>
                </ToneCardContent>
                {showFooterSlot ? (
                  <ToneCardFooter data-slot="card-footer" className="justify-end">
                    <ToneButton
                      size="xs"
                      variant={cardPublished ? "secondary" : "primary"}
                      onClick={() => setCardPublished((v) => !v)}
                      className="tone-touch-target"
                    >
                      <span className="inline-grid items-center justify-items-center">
                        <span
                          aria-hidden={cardPublished}
                          className={[
                            "col-start-1 row-start-1 whitespace-nowrap",
                            cardPublished ? "invisible" : "",
                          ].join(" ")}
                        >
                          {t("发布变更", "Publish")}
                        </span>
                        <span
                          aria-hidden={!cardPublished}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            !cardPublished ? "invisible" : "",
                          ].join(" ")}
                        >
                          <Check size={12} strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                          <span>{t("已发布", "Published")}</span>
                        </span>
                      </span>
                    </ToneButton>
                  </ToneCardFooter>
                ) : null}
              </ToneCard>
            </div>

            {/* Unified 4-Level Definitions Taxonomy (single bordered grid, zero mini-card fragmentation) */}
            <div className="grid min-w-0 grid-cols-1 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  tier: "Primitive",
                  zh: "无样式行为与 ARIA 原语",
                  en: "Headless behavior & ARIA",
                  ex: "@base-ui/react",
                },
                {
                  tier: "Component",
                  zh: "语义 Token + data-slot 部件",
                  en: "Styled + data-slot unit",
                  ex: "ToneCard",
                },
                {
                  tier: "Block",
                  zh: "组合多个组件的业务区块",
                  en: "Composed domain pattern",
                  ex: "ToneApprovalCard",
                },
                {
                  tier: "Template",
                  zh: "完整路由壳层与布局骨架",
                  en: "Full page layout shell",
                  ex: "WorkspaceShell",
                },
              ].map((item, idx) => (
                <div
                  key={item.tier}
                  className={[
                    "flex min-w-0 flex-col justify-between p-4",
                    idx > 0 ? "border-t border-[var(--tone-border-subtle)]" : "",
                    idx === 1 ? "sm:border-t-0" : "",
                    idx % 2 === 1 ? "sm:border-s sm:border-[var(--tone-border-subtle)]" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div>
                    <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {item.tier}
                    </div>
                    <p className="mt-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {t(item.zh, item.en)}
                    </p>
                  </div>
                  <code className="mt-2.5 block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {item.ex}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Canonical Compound Composition Code */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {t("复合子部件结构", "Compound Parts JSX")}
              </span>
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => copy("arch-composed", composedCodeSnippet)}
                className="tone-touch-target shrink-0"
              >
                <span className="inline-grid items-center justify-items-center">
                  <span
                    aria-hidden={copiedKey === "arch-composed"}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey === "arch-composed" ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                    <span>{t("复制", "Copy")}</span>
                  </span>
                  <span
                    aria-hidden={copiedKey !== "arch-composed"}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey !== "arch-composed" ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                    <span>{t("已复制", "Copied")}</span>
                  </span>
                </span>
              </ToneButton>
            </div>
            <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              <code>{composedCodeSnippet}</code>
            </pre>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 2: Data Attributes Contract ── */}
      <SystemStageFrame
        bare
        id="data-attributes"
        label={t("数据属性契约", "Data Attributes Contract")}
        actions={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ToneSwitch
              checked={panelOpen}
              onCheckedChange={setPanelOpen}
              label='data-state="open"'
            />
            <ToneSwitch
              checked={attrLoading}
              onCheckedChange={setAttrLoading}
              label="data-loading"
            />
            <ToneSwitch
              checked={attrDisabled}
              onCheckedChange={setAttrDisabled}
              label="data-disabled"
            />
            <ToneSwitch
              checked={attrInvalid}
              onCheckedChange={setAttrInvalid}
              label="data-invalid"
            />
          </div>
        }
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Live data-slot / data-state target + unified DOM readout */}
          <div
            data-slot="panel-root"
            data-state={panelOpen ? "open" : "closed"}
            data-loading={attrLoading ? "true" : undefined}
            data-disabled={attrDisabled ? "true" : undefined}
            data-invalid={attrInvalid ? "true" : undefined}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-control)] data-[disabled=true]:opacity-50 data-[invalid=true]:border-[var(--tone-danger)] data-[state=open]:border-[var(--tone-border-strong)] sm:p-5 lg:col-span-6"
          >
            <div>
              <button
                type="button"
                disabled={attrDisabled}
                aria-expanded={panelOpen}
                data-slot="panel-trigger"
                data-state={panelOpen ? "open" : "closed"}
                onClick={() => setPanelOpen((v) => !v)}
                className="tone-touch-target tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] text-left disabled:cursor-not-allowed"
              >
                <span className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("Webhook 签名校验", "Webhook Signature")}
                  </span>
                  {attrLoading ? (
                    <ToneBadge tone="neutral">{t("同步中", "Syncing")}</ToneBadge>
                  ) : null}
                  {attrInvalid ? (
                    <ToneBadge tone="destructive">{t("校验失败", "Invalid")}</ToneBadge>
                  ) : null}
                </span>
                <ChevronDown
                  size={15}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className={toneCn(
                    "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
                    panelOpen && "rotate-180"
                  )}
                />
              </button>

              <ToneCollapse open={panelOpen} innerClassName="pt-3">
                <p
                  data-slot="panel-content"
                  data-state={panelOpen ? "open" : "closed"}
                  className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {t(
                    "面板边框、禁用透明度与图标旋转完全由 data-state 与 data-invalid 驱动。",
                    "Border emphasis, disabled dimming, and chevron rotation are driven purely by data-state and data-invalid."
                  )}
                </p>
              </ToneCollapse>
            </div>

            {/* Live Reflected DOM Readout (hairline separated inside same surface) */}
            <div className="border-t border-[var(--tone-border-subtle)] pt-3.5">
              <div className="mb-2 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                {t("实时 DOM 属性", "Live DOM Attributes")}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {liveAttrList.map((attr) => (
                  <code
                    key={attr}
                    className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
                  >
                    {attr}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* Semantic Data Selector Code + DOM Contract v1 Reference (single unified surface) */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("data-slot + data-state 选择器", "Semantic Data Selectors")}
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  aria-label={
                    copiedKey === "arch-data-attr" ? t("已复制", "Copied") : t("复制代码", "Copy")
                  }
                  onClick={() => copy("arch-data-attr", dataAttrSnippet)}
                  className="tone-touch-target shrink-0"
                >
                  {copiedKey === "arch-data-attr" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                  ) : (
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </ToneButton>
              </div>
              <pre className="tone-scrollbar overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{dataAttrSnippet}</code>
              </pre>
            </div>

            <div className="border-t border-[var(--tone-border-subtle)] p-4">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("DOM Contract v1 契约", "DOM Contract v1 States")}
                </span>
                <code className="shrink-0 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  contracts.json
                </code>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                {[
                  { attr: "data-slot", descZh: "语义部件定位", descEn: "Semantic part ID" },
                  { attr: "data-state", descZh: "展开 / 选中态", descEn: "Open / active state" },
                  { attr: "data-loading", descZh: "异步加载锁定", descEn: "Async loading lock" },
                  { attr: "data-invalid", descZh: "表单校验态", descEn: "Validation state" },
                ].map((row) => (
                  <div key={row.attr} className="min-w-0">
                    <code className="block font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {row.attr}
                    </code>
                    <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(row.descZh, row.descEn)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 3: Polymorphism — Base UI render Prop (CRITICAL) ── */}
      <SystemStageFrame
        bare
        id="polymorphism"
        label={t("多态渲染：Base UI render", "Polymorphism: Base UI render")}
        actions={
          <ToneSegmentedControl
            locale={locale}
            ariaLabel={t("选择多态宿主元素", "Select polymorphic host element")}
            size="sm"
            value={polymorphMode}
            onChange={(val) => setPolymorphMode(val as ArchPolymorphMode)}
            options={[
              { value: "button", label: "<button>" },
              { value: "anchor", label: "render={<a />}" },
              { value: "external", label: "target=_blank" },
            ]}
          />
        }
      >
        <div className="space-y-4">
          {/* Live mounted polymorphic ToneButton + single concise DOM readout */}
          <div className="flex flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:flex-row sm:items-center sm:p-5">
            <div className="flex flex-wrap items-center gap-3">
              {polymorphMode === "button" ? (
                <ToneButton
                  key="button"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="secondary"
                  size="sm"
                  className="tone-touch-target"
                >
                  <span>{t("查看契约", "Open contract")}</span>
                </ToneButton>
              ) : polymorphMode === "anchor" ? (
                <ToneButton
                  key="anchor"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="secondary"
                  size="sm"
                  render={<a href="#polymorphism" />}
                  className="tone-touch-target"
                >
                  <span>{t("查看契约", "Open contract")}</span>
                </ToneButton>
              ) : (
                <ToneButton
                  key="external"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="secondary"
                  size="sm"
                  render={<a href="/r/tone/contracts.json" target="_blank" rel="noreferrer" />}
                  className="tone-touch-target"
                >
                  <span>{t("查看契约", "Open contract")}</span>
                  <ExternalLink
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </ToneButton>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              <span>tagName: {domTagInfo.tag}</span>
              <span>data-variant: {domTagInfo.variant ?? "secondary"}</span>
              {domTagInfo.href ? (
                <span className="max-w-[220px] truncate">href: {domTagInfo.href}</span>
              ) : null}
            </div>
          </div>

          {/* Two Canonical Base UI render Prop Patterns */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("按钮多态为链接", "Polymorphic link host")}
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  aria-label={
                    copiedKey === "arch-poly-btn" ? t("已复制", "Copied") : t("复制代码", "Copy")
                  }
                  onClick={() => copy("arch-poly-btn", polymorphButtonSnippet)}
                  className="tone-touch-target shrink-0"
                >
                  {copiedKey === "arch-poly-btn" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                  ) : (
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </ToneButton>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{polymorphButtonSnippet}</code>
              </pre>
            </div>

            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("原语触发器组合", "Headless trigger composition")}
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  aria-label={
                    copiedKey === "arch-poly-trig" ? t("已复制", "Copied") : t("复制代码", "Copy")
                  }
                  onClick={() => copy("arch-poly-trig", polymorphTriggerSnippet)}
                  className="tone-touch-target shrink-0"
                >
                  {copiedKey === "arch-poly-trig" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                  ) : (
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </ToneButton>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{polymorphTriggerSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 4 & 5: Dual-Mode State + Styling Precedence ── */}
      <SystemStageFrame
        bare
        id="state-styling"
        label={t("双模状态与样式优先级", "State & Styling Precedence")}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Dual-Mode Controllable State (hairline-separated, zero nested boxes) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("受控与非受控双模式", "Controllable State")}
                </span>
                <code className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  value / defaultValue
                </code>
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
                {/* Uncontrolled */}
                <div className="space-y-2.5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("非受控（组件自治）", "Uncontrolled")}
                    </span>
                    <code className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      defaultValue=&quot;default&quot; → {uncontrolledLog}
                    </code>
                  </div>
                  <ArchDualStateDemo
                    defaultValue="default"
                    onValueChange={setUncontrolledLog}
                    ariaLabel={t("非受控密度选择", "Uncontrolled density picker")}
                    locale={locale}
                  />
                </div>

                {/* Controlled */}
                <div className="space-y-2.5 pt-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("受控（父级真源）", "Controlled")}
                    </span>
                    <code className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      value=&quot;{controlledValue}&quot; · #{controlledChanges}
                    </code>
                  </div>
                  <ArchDualStateDemo
                    value={controlledValue}
                    onValueChange={(next) => {
                      setControlledValue(next);
                      setControlledChanges((c) => c + 1);
                    }}
                    ariaLabel={t("受控密度选择", "Controlled density picker")}
                    locale={locale}
                  />
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => {
                        setControlledValue("compact");
                        setControlledChanges((c) => c + 1);
                      }}
                      className="tone-touch-target"
                    >
                      {t("外部设为紧凑", "Force compact")}
                    </ToneButton>
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => {
                        setControlledValue("spacious");
                        setControlledChanges((c) => c + 1);
                      }}
                      className="tone-touch-target"
                    >
                      {t("外部设为宽松", "Force spacious")}
                    </ToneButton>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--tone-border-subtle)] pt-3 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span>value + onValueChange + defaultValue</span>
              <span>·</span>
              <span>open + onOpenChange + defaultOpen</span>
            </div>
          </div>

          {/* Styling Precedence & toneCn (teaches G2 continuous --tone-radius-pill, zero rounded-full) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-4">
              <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("四层样式合并（toneCn）", "4-Layer Styling Precedence")}
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <ToneSegmentedControl
                    locale={locale}
                    ariaLabel={t("切换变体", "Toggle variant")}
                    size="sm"
                    value={styleVariant}
                    onChange={(val) => setStyleVariant(val as "secondary" | "primary")}
                    options={[
                      { value: "secondary", label: "secondary" },
                      { value: "primary", label: "primary" },
                    ]}
                  />
                  <ToneSwitch
                    checked={styleStateActive}
                    onCheckedChange={setStyleStateActive}
                    label='data-state="active"'
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                    className:
                  </span>
                  <ToneSegmentedControl
                    locale={locale}
                    ariaLabel={t("切换 className 覆盖", "Select className override")}
                    size="sm"
                    value={overrideChoice}
                    onChange={(val) => setOverrideChoice(val as ArchOverrideClass)}
                    options={[
                      { value: "none", label: t("默认", "None") },
                      { value: "pill", label: "--tone-radius-pill" },
                      { value: "wide", label: "px-6" },
                    ]}
                  />
                </div>
              </div>

              {/* Live rendered button receiving consumer className last */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
                <ToneButton
                  variant={styleVariant}
                  size="sm"
                  data-state={styleStateActive ? "active" : "inactive"}
                  className={toneCn(
                    "tone-touch-target",
                    styleStateActive && "border-[var(--tone-accent)]",
                    overrideClassValue
                  )}
                >
                  {t("保存变更", "Save changes")}
                </ToneButton>
                <code className="max-w-full truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {mergedOverridePreviewClass}
                </code>
              </div>
            </div>

            {/* 4-Layer Order Strip (plain typographic order, zero nested boxes) */}
            <ol className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13px*var(--tone-font-scale,1))]">
              {[
                { step: "1", label: t("Base 基础", "Base") },
                { step: "2", label: t("Variant 变体", "Variant") },
                { step: "3", label: "data-* State" },
                { step: "4", label: "className (Last)" },
              ].map((layer) => (
                <li
                  key={layer.step}
                  className="flex items-center gap-2 font-medium text-[var(--tone-ink-secondary)]"
                >
                  <span className="tone-tabular text-[var(--tone-accent-ink)]">{layer.step}</span>
                  <span className="truncate">{layer.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 6 & 7: Types, Forwarding & Accessibility Defaults ── */}
      <SystemStageFrame
        bare
        id="types-a11y"
        label={t("类型透传与无障碍默认态", "Types, Forwarding & A11y")}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Types & Native Forwarding */}
          <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("原生属性透传与 JSDoc", "Native Props & JSDoc AST")}
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  aria-label={
                    copiedKey === "arch-types" ? t("已复制", "Copied") : t("复制代码", "Copy")
                  }
                  onClick={() => copy("arch-types", typesSnippet)}
                  className="tone-touch-target shrink-0"
                >
                  {copiedKey === "arch-types" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                  ) : (
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                </ToneButton>
              </div>

              <pre className="tone-scrollbar overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{typesSnippet}</code>
              </pre>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                { from: "HTML title", to: "heading" },
                { from: "HTML size", to: "htmlSize" },
                { from: "onChange", to: "onValueChange" },
              ].map((pair) => (
                <div
                  key={pair.from}
                  className="px-4 py-2.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]"
                >
                  <div className="truncate text-[var(--tone-ink-muted)]">{pair.from}</div>
                  <div className="mt-0.5 truncate font-medium text-[var(--tone-ink)]">
                    → {pair.to}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive CJK IME Guard & Focus-Visible Defaults */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("IME 防误提交与焦点环", "IME Guard & Focus Defaults")}
                </span>
                <ToneSwitch
                  checked={simulateComposing}
                  onCheckedChange={setSimulateComposing}
                  label={t("模拟拼字中", "Simulate IME")}
                />
              </div>

              <div className="space-y-2">
                <ToneInput
                  locale={locale}
                  value={imeText}
                  onChange={(e) => setImeText(e.target.value)}
                  placeholder={t("输入后按 Enter 测试 isComposing", "Type & press Enter to test")}
                  aria-label={t("IME 提交保护测试输入框", "IME submission guard test input")}
                  className="min-h-[44px] sm:min-h-0"
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    if (e.nativeEvent.isComposing || simulateComposing) {
                      e.preventDefault();
                      setImeLog({
                        status: "guarded",
                        value: imeText.trim() || t("拼音候选", "composing"),
                      });
                      return;
                    }
                    e.preventDefault();
                    setImeLog({
                      status: "submitted",
                      value: imeText.trim() || t("已提交", "Submitted"),
                    });
                  }}
                />
                <div
                  aria-live="polite"
                  className={[
                    "min-h-[20px] text-[length:calc(13px*var(--tone-font-scale,1))]",
                    imeLog.status === "guarded"
                      ? "text-[var(--tone-warning-ink)]"
                      : imeLog.status === "submitted"
                        ? "text-[var(--tone-success-ink)]"
                        : "text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                >
                  {imeLog.status === "guarded"
                    ? t(
                        "已拦截拼字回车（isComposing = true）：{value}",
                        "Blocked Enter during composition: {value}",
                        { value: imeLog.value }
                      )
                    : imeLog.status === "submitted"
                      ? t("安全提交：{value}", "Submitted cleanly: {value}", {
                          value: imeLog.value,
                        })
                      : t("按 Enter 验证提交保护", "Press Enter to verify guard")}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[var(--tone-border-subtle)] pt-3.5">
              {[
                {
                  k: "Esc / Arrow",
                  v: t("完整键盘导航", "Full keyboard map"),
                },
                {
                  k: ":focus-visible",
                  v: t("双环焦点轮廓", "Double-ring focus"),
                },
                {
                  k: "aria-* parity",
                  v: t("与 data-* 同步", "Synced with data-*"),
                },
                {
                  k: "44px / 16px",
                  v: t("触控热区与防缩放", "Touch & iOS floor"),
                },
              ].map((row) => (
                <div key={row.k} className="min-w-0">
                  <code className="block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {row.k}
                  </code>
                  <span className="mt-0.5 block truncate text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 8: Registry Ownership & Component Docs Anatomy ── */}
      <SystemStageFrame
        bare
        id="registry-docs"
        label={t("源码归属与文档解剖", "Registry & Docs Anatomy")}
        actions={
          <ToneSegmentedControl
            locale={locale}
            ariaLabel={t("切换清单格式", "Switch registry manifest")}
            size="sm"
            value={registryTab}
            onChange={(val) => setRegistryTab(val as ArchRegistryTab)}
            options={[
              { value: "react", label: "React" },
              { value: "vue", label: "Vue 3" },
              { value: "contract", label: "DOM Contract" },
            ]}
          />
        }
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Registry JSON Manifest */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="min-w-0 truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {activeRegistry.fileName}
              </span>
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => copy(`arch-reg-${registryTab}`, activeRegistry.code)}
                className="tone-touch-target shrink-0"
              >
                <span className="inline-grid items-center justify-items-center">
                  <span
                    aria-hidden={copiedKey === `arch-reg-${registryTab}`}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey === `arch-reg-${registryTab}` ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                    <span>{t("复制", "Copy")}</span>
                  </span>
                  <span
                    aria-hidden={copiedKey !== `arch-reg-${registryTab}`}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey !== `arch-reg-${registryTab}` ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                    <span>{t("已复制", "Copied")}</span>
                  </span>
                </span>
              </ToneButton>
            </div>
            <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              <code>{activeRegistry.code}</code>
            </pre>
          </div>

          {/* 6-Part Component Docs Anatomy (zero numbered tabs, clean hairline detail) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-3.5">
              <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("组件文档六段式解剖", "Component Docs Anatomy")}
              </div>
              <ToneSegmentedControl<ArchDocsSectionId>
                locale={locale}
                ariaLabel={t("组件文档结构", "Component docs sections")}
                size="sm"
                value={docsSection}
                onChange={setDocsSection}
                className="flex-wrap"
                options={docsAnatomyItems.map((item) => ({
                  value: item.id,
                  label: t(item.titleZh, item.titleEn),
                }))}
              />

              <div className="border-t border-[var(--tone-border-subtle)] pt-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t(activeDocsItem.titleZh, activeDocsItem.titleEn)}
                  </span>
                  <code className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {activeDocsItem.artifact}
                  </code>
                </div>
                <p className="mt-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {t(activeDocsItem.detailZh, activeDocsItem.detailEn)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
              {[
                { label: "/r/tone/llms.txt", href: "/r/tone/llms.txt" },
                { label: "/r/tone/contracts.json", href: "/r/tone/contracts.json" },
                { label: "/packs/tone/DESIGN.md", href: "/packs/tone/DESIGN.md" },
              ].map((ep) => (
                <a
                  key={ep.href}
                  href={ep.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-accent-ink)]"
                >
                  <span>{ep.label}</span>
                  <ExternalLink
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考契约", "Reference Contracts")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 38 · 跨端原生与交付 (Platforms & Cross-Platform Delivery)
 * ========================================================================== */

type PlatformId = "web" | "ios" | "android" | "miniprogram" | "dtcg-mcp";

interface PlatformSpec {
  id: PlatformId;
  tabZh: string;
  tabEn: string;
  fileName: string;
  rulesZh: readonly string[];
  rulesEn: readonly string[];
  endpoints: ReadonlyArray<{ labelZh: string; labelEn: string; href: string }>;
  snippet: string;
}

const PLATFORM_SPECS: ReadonlyArray<PlatformSpec> = [
  {
    id: "web",
    tabZh: "Web · Tailwind",
    tabEn: "Web · Tailwind",
    fileName: "shadcn CLI + tokens.css",
    rulesZh: [
      "base.json 注入中性色阶（#ffffff / #0a0a0b）、三档密度与 G² 圆角",
      "L1–L4 按需源码安装进 src/components/ui/",
      "静态预设 themes/<preset>.json 与离线 tone.mjs theme 派生双模主题",
      "基于 @base-ui/react，内置键盘导航与 ARIA 语义",
    ],
    rulesEn: [
      "base.json installs neutral tokens (#ffffff / #0a0a0b), 3-tier density & G² radii",
      "L1–L4 copy clean source directly into src/components/ui/",
      "Static themes/<preset>.json or offline tone.mjs theme derives AA pairs",
      "Built on @base-ui/react with keyboard & ARIA semantics",
    ],
    endpoints: [
      { labelZh: "Registry 清单", labelEn: "Registry Index", href: "/r/tone/registry.json" },
      { labelZh: "基础 Token 包", labelEn: "Base Tokens", href: "/r/tone/base.json" },
      {
        labelZh: "预设主题包",
        labelEn: "Theme Preset",
        href: "/r/tone/themes/terracotta.json",
      },
    ],
    snippet: `# 1. Install L0 architectural tokens + Tailwind v4 bridge
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. Optional curated OKLCH preset (or custom hex via tone.mjs theme)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/cobalt.json

# 3. Install atomic primitives on demand
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json`,
  },
  {
    id: "ios",
    tabZh: "iOS 26 · SwiftUI",
    tabEn: "iOS 26 · SwiftUI",
    fileName: "ToneTokens.swift · packages/native-swift",
    rulesZh: [
      "UIColor / NSColor 动态 trait 自动切换明暗 sRGB",
      "容器圆角统一 .continuous 超椭圆曲率，浮层桥接 .glassEffect()",
      "独立 SwiftPM 原生 GenUI 包（packages/native-swift）内置 59 个 SwiftUI 组件与 Flat Element Map 渲染器",
      "微声反馈 1:1 映射 UIFeedbackGenerator，明暗语义与 Web 零漂移",
    ],
    rulesEn: [
      "Dynamic UIColor/NSColor traits switch light/dark sRGB",
      "Surfaces use .continuous corners; floating chrome bridges .glassEffect()",
      "Standalone SwiftPM GenUI package (packages/native-swift) ships 59 SwiftUI components & Flat Element Map renderer",
      "Acoustic cues map 1:1 to UIFeedbackGenerator with zero-drift Web token parity",
    ],
    endpoints: [
      {
        labelZh: "SwiftUI Token 文件",
        labelEn: "SwiftUI Tokens",
        href: "/r/tone/native/ToneTokens.swift",
      },
      {
        labelZh: "SwiftPM GenUI 包",
        labelEn: "SwiftPM GenUI Package",
        href: "https://github.com/realchendahuang/tonenote/tree/main/packages/native-swift",
      },
    ],
    snippet: `import SwiftUI
import ToneGenUI // packages/native-swift

// ToneTokens.swift — Generated from packages/tokens schema
VStack(alignment: .leading, spacing: ToneTokens.Spacing.space3) {
    Text("Tone UI")
        .foregroundStyle(ToneTokens.Colors.ink)
    ToneSpecView(spec: releaseSpec)
}
.padding(ToneTokens.Spacing.space4)
.background(ToneTokens.Colors.bgSurface)
.clipShape(.rect(cornerRadius: ToneTokens.Radius.lg, style: .continuous))`,
  },
  {
    id: "android",
    tabZh: "Android · Compose",
    tabEn: "Android · Compose",
    fileName: "ToneTheme.kt · packages/native-kotlin",
    rulesZh: [
      "导出 Material 3 light/dark ColorScheme 与 ToneTokens.Radius.concentricRadius()",
      "API 31+ 启用 RenderEffect 浮层模糊，低版本退回实色",
      "独立 Gradle Compose GenUI 包（packages/native-kotlin），经 Skiko 浅暗渲染测试",
      "触觉反馈桥接 Compose HapticFeedbackType，与 Web 语义状态保持一致",
    ],
    rulesEn: [
      "Exports M3 light/dark ColorScheme & concentricRadius() helper",
      "RenderEffect blur on API 31+; solid opaque fallback below",
      "Standalone Gradle Compose GenUI package (packages/native-kotlin) verified under Light/Dark Skiko rendering",
      "Tactile cues map directly to Compose HapticFeedbackType",
    ],
    endpoints: [
      {
        labelZh: "Compose 主题文件",
        labelEn: "Compose Theme",
        href: "/r/tone/native/ToneTheme.kt",
      },
      {
        labelZh: "Compose GenUI 包",
        labelEn: "Compose GenUI Package",
        href: "https://github.com/realchendahuang/tonenote/tree/main/packages/native-kotlin",
      },
    ],
    snippet: `package com.tone.ui.tokens

import com.tone.ui.genui.compose.ToneSpecView // packages/native-kotlin

@Composable
fun ToneActionCard(spec: ToneSpec) {
    Surface(
        color = ToneTokens.Colors.bgSurface,
        shape = RoundedCornerShape(ToneTokens.Radius.lg),
        border = BorderStroke(1.dp, ToneTokens.Colors.border),
    ) {
        ToneSpecView(spec = spec)
    }
}`,
  },
  {
    id: "miniprogram",
    tabZh: "微信小程序 · WXSS",
    tabEn: "WeChat Mini Program",
    fileName: "tone.wxss · packages/native-miniprogram",
    rulesZh: [
      "page 节点注入 --tone-*，自动响应深色媒体查询并内置 .tone-dark 手动切换",
      "提供 .tone-card、.tone-optical-grid 与安全区变量，app.wxss 首行 @import 生效",
      "独立微信小程序 GenUI 包（packages/native-miniprogram），支持原生组件与双向数据绑定",
      "零构建插件依赖，可直接消费同一份 ToneSpec JSON 驱动动态卡片",
    ],
    rulesEn: [
      "Declares --tone-* on page with dark-mode media & .tone-dark toggle",
      "Ships .tone-card, .tone-optical-grid & safe-area tokens via single @import",
      "Standalone Mini Program GenUI package (packages/native-miniprogram) with native components & state binding",
      "Zero build plugin required; renders the same declarative ToneSpec JSON",
    ],
    endpoints: [
      { labelZh: "小程序样式表", labelEn: "WXSS Styles", href: "/r/tone/native/tone.wxss" },
      {
        labelZh: "小程序 GenUI 包",
        labelEn: "MiniProgram GenUI Package",
        href: "https://github.com/realchendahuang/tonenote/tree/main/packages/native-miniprogram",
      },
    ],
    snippet: `/* app.wxss */
@import "./styles/tone.wxss";

/* page.wxml — packages/native-miniprogram */
/* <tone-spec-renderer spec="{{spec}}" bind:action="onToneAction" /> */
.summary-card {
  background-color: var(--tone-bg-card);
  color: var(--tone-ink);
  border: 1px solid var(--tone-border);
  border-radius: var(--tone-radius-xl);
  padding: var(--tone-card-p);
}`,
  },
  {
    id: "dtcg-mcp",
    tabZh: "DTCG · Figma + AI",
    tabEn: "DTCG · Figma + AI",
    fileName: "tokens.json · GenUI Catalogs & Channels",
    rulesZh: [
      "遵循 W3C DTCG 2025.10 与 Figma Variables 双模式导出，支持 Style Dictionary 流水线",
      "纯静态导出 OpenUI 组件清单（openui-library.json）、Google A2UI 1.0 目录（a2ui-catalog.json）与 L2 GenUI 指南",
      "内置 8 路 Anti-LCD IM/Email 渠道编译引擎（飞书/钉钉/企微/Slack/Discord/Teams/Telegram/Email 原地更新）",
      "零服务器直读 llms.txt + 静态/视觉/动效三层门禁零 Playwright CDP CLI（tone.mjs verify --motion / compare / spring）+ W3C WebMCP 桥接",
    ],
    rulesEn: [
      "Exports W3C DTCG 2025.10 & Light/Dark Figma Variables for Style Dictionary pipelines",
      "Publishes pure-static OpenUI library (openui-library.json), Google A2UI 1.0 catalog (a2ui-catalog.json) & L2 GenUI guide",
      "Includes 8-channel Anti-LCD IM/Email compiler engine (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email)",
      "Zero-server llms.txt + static/visual/motion CLI (zero-Playwright CDP) + W3C WebMCP bridge",
    ],
    endpoints: [
      { labelZh: "GenUI L2 指南", labelEn: "GenUI Guide", href: "/r/tone/guides/genui.md" },
      { labelZh: "OpenUI 清单", labelEn: "OpenUI Library", href: "/r/tone/openui-library.json" },
      { labelZh: "A2UI 1.0 目录", labelEn: "A2UI 1.0 Catalog", href: "/r/tone/a2ui-catalog.json" },
      {
        labelZh: "8 渠道编译包",
        labelEn: "8 IM/Email Channels",
        href: "/r/tone/json-render-channels.json",
      },
      { labelZh: "W3C DTCG 变量", labelEn: "W3C DTCG JSON", href: "/packs/tone/tokens.json" },
      {
        labelZh: "Figma 变量文件",
        labelEn: "Figma Variables",
        href: "/packs/tone/figma-variables.json",
      },
      { labelZh: "审计规则目录", labelEn: "Audit Rule Catalog", href: "/r/tone/audit-rules.json" },
    ],
    snippet: `{
  "$schema": "https://www.designtokens.org/schemas/2025.10/format.json",
  "color": {
    "bg": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#ffffff" } },
    "accent": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#09090b" } }
  },
  "ai": {
    "genuiGuide": "https://tonenote.chendahuang.com/r/tone/guides/genui.md",
    "openuiLibrary": "https://tonenote.chendahuang.com/r/tone/openui-library.json",
    "a2uiCatalog": "https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json",
    "channelsRegistry": "https://tonenote.chendahuang.com/r/tone/json-render-channels.json"
  }
}`,
  },
];

function PlatformsDeliveryTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-architecture", locale);
  const [activeId, setActiveId] = React.useState<PlatformId>("web");
  const { copiedKey, copy } = useCopyToken();

  const current = PLATFORM_SPECS.find((p) => p.id === activeId) ?? PLATFORM_SPECS[0];

  const tokens: SystemTokenItem[] = [
    {
      token: "/r/tone/native/ToneTokens.swift",
      value: "SwiftUI · 59 GenUI Comps",
      note: t(
        "packages/native-swift + 自适应 sRGB / .continuous / .glassEffect",
        "packages/native-swift + adaptive sRGB / .continuous / .glassEffect"
      ),
    },
    {
      token: "/r/tone/native/ToneTheme.kt",
      value: "Compose · 59 GenUI Comps",
      note: t(
        "packages/native-kotlin + M3 ColorScheme + 同心圆角",
        "packages/native-kotlin + M3 ColorScheme + concentricRadius"
      ),
    },
    {
      token: "/r/tone/native/ToneTokens.dart · ToneTokens.rn.ts · ToneTokens.ets",
      value: "Flutter · RN · ArkUI",
      note: t(
        "Flutter M3、React Native / NativeWind 与鸿蒙 ArkTS 同源令牌桥接",
        "Single-source Flutter M3, React Native / NativeWind & HarmonyOS ArkTS bridges"
      ),
    },
    {
      token: "/packs/tone/bridges/{vitepress,starlight,fumadocs}.css",
      value: "Docs Theme Bridges",
      note: t(
        "VitePress / Astro Starlight / Fumadocs 零硬编码语义主题桥接",
        "Zero-hex semantic CSS bridges for VitePress, Starlight & Fumadocs"
      ),
    },
    {
      token: "/r/tone/native/tone.wxss",
      value: "Mini Program · 59 Comps",
      note: t(
        "packages/native-miniprogram + page 变量与 .tone-dark",
        "packages/native-miniprogram + page vars & .tone-dark"
      ),
    },
    {
      token: "/r/tone/openui-library.json · a2ui-catalog.json",
      value: "OpenUI & A2UI 1.0",
      note: t("单一真源静态清单，零强依赖互通", "Single-source OpenUI & Google A2UI 1.0 manifests"),
    },
    {
      token: "/r/tone/guides/genui.md · json-render-channels.json",
      value: "GenUI Guide & 8 Channels",
      note: t(
        "飞书/钉钉/企微/Slack/Discord/Teams/Telegram/Email 原地更新",
        "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram & Email"
      ),
    },
    {
      token: "/packs/tone/tokens.json · figma-variables.json",
      value: "W3C DTCG & Figma",
      note: t(
        "2025.10 交换标准 + Light/Dark Mode 与 codeSyntax",
        "2025.10 exchange standard + Light/Dark modes & codeSyntax"
      ),
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl
            locale={locale}
            ariaLabel={t("选择目标平台", "Select target platform")}
            size="sm"
            value={activeId}
            onChange={(val) => setActiveId(val as PlatformId)}
            options={PLATFORM_SPECS.map((spec) => ({
              value: spec.id,
              label: t(spec.tabZh, spec.tabEn),
            }))}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame bare id="platform-delivery" label={t("跨端接入", "Delivery")}>
        <div className="grid min-w-0 grid-cols-1 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {/* Top: Platform Native Adaptation Rules + Direct Endpoint Links */}
          <div className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5">
            <div className="space-y-2.5">
              <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("平台适配要点", "Platform notes")}
              </div>
              <ul className="space-y-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {current.rulesZh.map((ruleZh, idx) => {
                  const ruleEn = current.rulesEn[idx] ?? ruleZh;
                  return (
                    <li key={ruleEn} className="flex items-start gap-2">
                      <Check
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[var(--tone-ink-muted)]"
                      />
                      <span className="min-w-0">{t(ruleZh, ruleEn)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3">
              <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                {t("直接访问", "Resources")}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {current.endpoints.map((ep) => (
                  <a
                    key={ep.href}
                    href={ep.href}
                    target="_blank"
                    rel="noreferrer"
                    title={ep.href}
                    className="tone-touch-target tone-focus inline-flex max-w-full items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-accent-border)] hover:bg-[var(--tone-accent-soft)] hover:text-[var(--tone-accent-ink)]"
                  >
                    <span className="truncate">{t(ep.labelZh, ep.labelEn)}</span>
                    <ExternalLink
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom: Real Tone Token Output Snippet (full-width so install URLs stay readable) */}
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="min-w-0 truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {current.fileName}
              </span>
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => copy(`snippet-${current.id}`, current.snippet)}
                className="tone-touch-target shrink-0"
              >
                <span className="inline-grid items-center justify-items-center">
                  <span
                    aria-hidden={copiedKey === `snippet-${current.id}`}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey === `snippet-${current.id}` ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Copy
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                    <span>{t("复制代码", "Copy")}</span>
                  </span>
                  <span
                    aria-hidden={copiedKey !== `snippet-${current.id}`}
                    className={[
                      "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                      copiedKey !== `snippet-${current.id}` ? "invisible" : "",
                    ].join(" ")}
                  >
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-success-ink)]"
                    />
                    <span>{t("已复制", "Copied")}</span>
                  </span>
                </span>
              </ToneButton>
            </div>
            <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              <code>{current.snippet}</code>
            </pre>
          </div>
        </div>
      </SystemStageFrame>

      <SystemStageFrame id="coverage-matrix" label={t("各端真实覆盖度", "Platform coverage")}>
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {[
            {
              name: "React 19 + Tailwind v4",
              tier: t("完整", "Full"),
              scope: t(
                "116 个原子组件 + 全套 L3/L4 区块与 59 项 GenUI",
                "116 atomic primitives + full L3/L4 blocks & 59 GenUI"
              ),
            },
            {
              name: "Vue 3 / Nuxt",
              tier: t("核心", "Core"),
              scope: t("38 个 SFC + SDK 与 GenUI 注册表", "38 SFCs + SDK & GenUI registry"),
            },
            {
              name: "Vanilla CSS / JS",
              tier: t("核心", "Core"),
              scope: t(
                "11 个纯 CSS 核心件 + tone-vanilla 运行时",
                "11 core CSS files + tone-vanilla runtime"
              ),
            },
            {
              name: "SwiftUI / Compose / 小程序",
              tier: "GenUI",
              scope: t("59 个原生声明式 GenUI 组件与令牌", "59 native GenUI components & tokens"),
            },
            {
              name: "Flutter / RN / ArkUI",
              tier: t("令牌", "Tokens"),
              scope: t("仅导出语义令牌与主题文件", "Token bridges & theme files only"),
            },
            {
              name: "Svelte 5",
              tier: t("契约", "Contract"),
              scope: t("CSS 与 DOM 契约蓝图，无官方组件包", "CSS & DOM contract blueprint"),
            },
          ].map((row) => (
            <div
              key={row.name}
              className="flex min-h-[48px] flex-wrap items-center justify-between gap-2 px-4 py-3 sm:flex-nowrap"
            >
              <span className="min-w-0 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {row.name}
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {row.scope}
                </span>
                <ToneBadge tone={row.tier === t("完整", "Full") ? "success" : "neutral"}>
                  {row.tier}
                </ToneBadge>
              </span>
            </div>
          ))}
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 33 · Generative AI Experience (生成式 AI 体验)
 * ========================================================================== */

type AiStreamPhase = "thinking" | "tool" | "streaming" | "approval";
type GenUiSpecTab = "protocol" | "hitl-webmcp" | "ecosystem";

const FULL_STREAM_ZH =
  "审计发现深色模式下 --tone-ai-ink 对比度为 4.2:1，略低于 WCAG AA (4.5:1)。建议仅将暗色墨迹校准至 #b1a9ff，保持零霓虹克制紫靛色相。";
const FULL_STREAM_EN =
  "Audit found dark-mode --tone-ai-ink at 4.2:1, slightly below WCAG AA (4.5:1). Proposing a calibrated shift to #b1a9ff while preserving calm indigo restraint.";

const DIFF_LINES = [
  { kind: "ctx" as const, text: ".dark {" },
  { kind: "del" as const, text: "  --tone-ai-ink: #8f82c4; /* 4.2:1 */" },
  { kind: "add" as const, text: "  --tone-ai-ink: #b1a9ff; /* AA+ */" },
  { kind: "ctx" as const, text: "}" },
] as const;

function GenerativeAiTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-architecture", locale);
  const [phase, setPhase] = React.useState<AiStreamPhase>("approval");
  const [streamLen, setStreamLen] = React.useState(999);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [reasoningOpen, setReasoningOpen] = React.useState(false);
  const [genUiTab, setGenUiTab] = React.useState<GenUiSpecTab>("protocol");
  const [promptInput, setPromptInput] = React.useState("");
  const [submittedPrompt, setSubmittedPrompt] = React.useState<string | null>(null);
  const timersRef = React.useRef<number[]>([]);

  const fullText = t(FULL_STREAM_ZH, FULL_STREAM_EN);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleReplay = () => {
    clearTimers();
    setApprovalStatus("pending");
    setPhase("thinking");
    setReasoningOpen(true);
    setStreamLen(0);

    const t1 = window.setTimeout(() => {
      setPhase("tool");
      setReasoningOpen(false);
    }, 1050);

    const t2 = window.setTimeout(() => {
      setPhase("streaming");
      let count = 0;
      const step = () => {
        count += isChineseLocale(locale) ? 5 : 9;
        setStreamLen(count);
        if (count < fullText.length) {
          const nextId = window.setTimeout(step, 42);
          timersRef.current.push(nextId);
        } else {
          const doneId = window.setTimeout(() => setPhase("approval"), 240);
          timersRef.current.push(doneId);
        }
      };
      step();
    }, 2050);

    timersRef.current.push(t1, t2);
  };

  const visibleSummary =
    phase === "thinking" || phase === "tool" ? "" : fullText.slice(0, streamLen);

  const phaseText =
    phase === "thinking"
      ? t("正在思考…", "Thinking…")
      : phase === "tool"
        ? t("正在检查…", "Checking…")
        : phase === "streaming"
          ? t("正在整理结论…", "Writing summary…")
          : approvalStatus === "approved"
            ? t("已批准", "Approved")
            : approvalStatus === "rejected"
              ? t("已拒绝", "Rejected")
              : t("等你确认改动", "Waiting for your approval");

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-ai",
      value: "#5b5bd6 / #6262d5",
      note: t("克制紫靛 AI 语义色", "Calm semantic indigo for AI"),
      swatch: "var(--tone-ai)",
    },
    {
      token: "--tone-ai-soft / border",
      value: "Tinted Surface",
      note: t("AI 徽标与推理块底色", "Subtle AI badges & reasoning chrome"),
      swatch: "var(--tone-ai-soft)",
    },
    {
      token: "ToneReasoningPanel",
      value: "Collapsible + Shimmer",
      note: t("可折叠的思考过程与耗时", "Collapsible thinking trace with duration"),
    },
    {
      token: "ToneApprovalCard",
      value: "Human-in-the-Loop",
      note: t("高风险改动前先做 Diff 确认", "Structured Diff approval gate"),
    },
    {
      token: "@tone-ui/json-render",
      value: `${AI_SITE_STATS.reactCatalogCount} Comps · GenUI 2.0`,
      note: t(
        "受约束 Flat Element Map + OpenUI / AG-UI / A2UI / 8 渠道",
        "Constrained Flat Element Map + OpenUI / AG-UI / A2UI / 8 channels"
      ),
    },
    {
      token: "/r/tone/guides/genui.md",
      value: "L2 GenUI Guide",
      note: t(
        "紧凑目录 Prompt、模块化安装与安全护栏速查",
        "Compact prompt budget, modular registry & guardrails"
      ),
    },
  ];

  const genUiSpecPanels: Record<
    GenUiSpecTab,
    {
      badge: string;
      items: ReadonlyArray<{ title: string; spec: string; detail: string }>;
      contractCmd: string;
    }
  > = {
    protocol: {
      badge: t("59 组件白名单 · RFC 6902 JSONL", "59-Comp Allowlist · RFC 6902 JSONL"),
      items: [
        {
          title: t("紧凑目录与分组 Prompt", "Compact Grouped Prompt"),
          spec: "toneCatalog.prompt({ includeGroups })",
          detail: t(
            "8 大分组 59 组件单一真源；Core 26 组件仅 ~2.2K tokens，比完整 JSON Schema 省 ~68%。",
            "59 components across 8 groups from one source; Core-26 prompts take ~2.2K tokens (~68% smaller than full JSON Schema)."
          ),
        },
        {
          title: t("流式防闪烁与自愈", "Anti-Flicker & Self-Healing"),
          spec: "lastValidChildren · createToneRepairStream",
          detail: t(
            "单节点错误边界隔离并保留最近合法子树，遇截断或非法字段自动增量修补，不闪白屏。",
            "Per-node error boundaries keep last valid children while repair streams patch malformed chunks without blank flashes."
          ),
        },
        {
          title: t("用户输入防覆写", "User-Input Preservation"),
          spec: "dirtyPaths · resetDirtyPaths()",
          detail: t(
            "用户已编辑的表单路径记入 dirtyPaths，后续流式状态补丁自动跳过该分支，直至显式重置。",
            "Paths modified by users are tracked in dirtyPaths so incoming stream state patches never clobber in-progress input."
          ),
        },
        {
          title: t("安全硬拦截", "Zero-Trust Guardrails"),
          spec: "isForbiddenObjectKey · isSafeCatalogUrl",
          detail: t(
            "统一阻断 __proto__/constructor、javascript:/data: URL、inline on* 与模型可控正则 ReDoS。",
            "Blocks __proto__/constructor pollution, javascript:/data: URLs, inline on* handlers, and model-authored ReDoS patterns."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-core.json",
    },
    "hitl-webmcp": {
      badge: t("Fail-Closed 审批 · 100% 离线 DevTools", "Fail-Closed HITL · Offline DevTools"),
      items: [
        {
          title: t("对话内嵌 HITL 闭环", "In-Chat HITL Loop"),
          spec: "ToneGenUIMessage · present / prompt",
          detail: t(
            "present 展示卡片、prompt 收集表单并回传结构化回执。",
            "present renders cards; prompt collects structured receipts."
          ),
        },
        {
          title: t("高危动作强制人工审批", "Fail-Closed Destructive Gate"),
          spec: "risk: destructive · ticketOnlyApprovalGate",
          detail: t(
            "高危动作按 action + 参数绑定一次性审批票据，并发调用绝不静默放行。",
            "Destructive actions require a single-use approval ticket bound to action and params — zero silent auto-approval."
          ),
        },
        {
          title: t("W3C WebMCP 表面桥接", "W3C WebMCP Surface Bridge"),
          spec: "agent={toneAgent} · setField / validateForm",
          detail: t(
            "向浏览器 Agent 暴露结构化绑定字段、表单校验与动作清单，与人类操作共享同一状态源。",
            "Exposes bound fields, form validation, and declared actions to browser agents on the same state store as humans."
          ),
        },
        {
          title: t("100% 离线零遥测 DevTools", "100% Offline DevTools"),
          spec: "ToneGenUIDevtools · 0 CDN · 0 Telemetry",
          detail: t(
            "实时回放流式补丁、审查状态树与事件总线，零外部 CDN 与零 postinstall 遥测。",
            "Inspects live specs, stream patches, state trees, and event bus fully offline with zero CDN or postinstall scripts."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-devtools.json",
    },
    ecosystem: {
      badge: t("多协议互通 · 8 渠道 · 三端原生", "Multi-Protocol · 8 Channels · Native"),
      items: [
        {
          title: t("OpenUI 4 层零强依赖兼容", "OpenUI 4-Layer Compatibility"),
          spec: "createToneOpenUILibrary · fromOpenUIParseResult",
          detail: t(
            "3 行把 59 React 或 38 Vue SFC 注入 @openuidev/{react,vue}-lang，或零改 Prompt 迁移存量 OpenUI 应用。",
            "Inject 59 React or 38 Vue SFCs into @openuidev/{react,vue}-lang in 3 lines, or migrate ParseResult with zero prompt edits."
          ),
        },
        {
          title: t("AG-UI 零依赖 SSE 适配", "AG-UI Zero-Dep SSE"),
          spec: "createToneAgUiAdapter · STATE_DELTA",
          detail: t(
            "直连 LangGraph、CopilotKit、Mastra、ADK 事件流，内置工具参数前缀去重与断帧容错。",
            "Consumes LangGraph, CopilotKit, Mastra, and ADK SSE streams with tool-arg dedup and split-frame recovery."
          ),
        },
        {
          title: t("Google A2UI 1.0 双向桥", "Google A2UI 1.0 Bridge"),
          spec: "createToneA2UIAdapter · a2ui-catalog.json",
          detail: t(
            "支持多 Surface 隔离渲染（createSurface / updateComponents / updateDataModel）并回传标准 userAction。",
            "Multi-surface isolated rendering (createSurface / updateComponents / updateDataModel) with standard userAction output."
          ),
        },
        {
          title: t("8 路 IM/Email 与三端原生", "8 IM/Email Channels & Native"),
          spec: "createToneChannelEngine · Swift / Kotlin / MP",
          detail: t(
            "同一 ToneSpec 编译飞书/钉钉/企微/Slack/Discord/Teams/Telegram/Email 原地更新卡片及三端 59 原生组件。",
            "Compiles one ToneSpec to 8 IM/Email channels (zero-LLM in-place updates) plus 59-comp SwiftUI, Compose & Mini Program."
          ),
        },
      ],
      contractCmd:
        "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json",
    },
  };
  const activeGenUiPanel = genUiSpecPanels[genUiTab];

  const handleRunPrompt = () => {
    const trimmed = promptInput.trim();
    if (trimmed) {
      setSubmittedPrompt(trimmed);
      setPromptInput("");
    }
    handleReplay();
  };

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneBadge
          tone={
            phase === "approval" && approvalStatus === "approved"
              ? "success"
              : phase === "approval" && approvalStatus === "rejected"
                ? "neutral"
                : "ai"
          }
        >
          {phaseText}
        </ToneBadge>
        <ToneButton size="xs" variant="secondary" onClick={handleReplay}>
          <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          <span>{t("重播", "Replay")}</span>
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame
        id="generative-ai-stream"
        label={t("生成式 AI 流式与审阅", "Generative AI stream & review")}
      >
        <div className="space-y-3.5">
          {/* AI Prompt Input with CJK IME isComposing Protection */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="min-w-0 flex-1">
              <ToneInput
                value={promptInput}
                locale={locale}
                placeholder={t(
                  "输入审计指令，按 Enter 运行（支持中文输入法）…",
                  "Ask AI to audit a token, press Enter…"
                )}
                aria-label={t("AI 审计指令", "AI audit prompt")}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (isImeComposing(e)) return;
                    e.preventDefault();
                    handleRunPrompt();
                  }
                }}
              />
            </div>
            <ToneButton
              size="sm"
              variant="secondary"
              onClick={handleRunPrompt}
              className="shrink-0"
            >
              {t("运行审计", "Run audit")}
            </ToneButton>
          </div>

          {/* AI Trigger Header + Shimmer while Thinking */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {submittedPrompt ?? t("AI 对比度审计", "AI Contrast Audit")}
              </span>
              {phase === "thinking" && (
                <ToneThinkingShimmer
                  text={t("正在检查暗色模式 Token 对比度…", "Checking dark-mode WCAG contrast…")}
                />
              )}
            </div>
            <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("深色模式 · WCAG AA", "Dark mode · WCAG AA")}
            </span>
          </div>

          {/* 1. Collapsible Reasoning / Thinking Panel */}
          <ToneReasoningPanel
            status={phase === "thinking" ? "thinking" : "done"}
            durationSec={phase === "thinking" ? undefined : 1.4}
            open={reasoningOpen}
            onOpenChange={setReasoningOpen}
            locale={locale}
            steps={[
              t(
                "读取 registry/systems/brands/tone/tokens.css 暗色语义段",
                "Read dark-mode semantic block in registry/systems/brands/tone/tokens.css"
              ),
              t(
                "核算 --tone-ai-ink 在深色画布与卡片表面的对比度",
                "Compute --tone-ai-ink contrast over dark canvas and card surfaces"
              ),
              t(
                "仅提亮墨迹到 6.4:1，保持克制紫靛色相不变",
                "Lift lightness to 6.4:1 while locking calm indigo hue"
              ),
            ]}
          />

          {/* 2. Structured Tool Call Card (running -> success + expandable payload) */}
          {phase !== "thinking" && (
            <ToneToolCallCard
              kind="terminal"
              toolName="audit_token_contrast"
              title={t("校验暗色模式语义对比度", "Audit dark-mode semantic contrast")}
              status={phase === "tool" ? "running" : "success"}
              durationMs={phase === "tool" ? undefined : 340}
              command="node ~/.agents/skills/tone-ui/scripts/tone.mjs audit registry/systems/brands/tone/tokens.css"
              logs={
                phase === "tool"
                  ? ["[1/2] scanning semantic tokens..."]
                  : [
                      "[1/2] scanned 42 dark-mode pairs in 340ms",
                      "[2/2] 1 warning: --tone-ai-ink (4.2:1 < 4.5:1)",
                    ]
              }
              output={
                phase === "tool"
                  ? undefined
                  : {
                      token: "--tone-ai-ink",
                      current: "4.2:1",
                      proposed: "#b1a9ff (AA+)",
                    }
              }
              locale={locale}
            />
          )}

          {/* 3. Streaming Assistant Summary */}
          {visibleSummary && (
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              <span>{visibleSummary}</span>
              {phase === "streaming" && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-1.5 bg-[var(--tone-ai)] align-middle"
                />
              )}
            </div>
          )}

          {/* 4. Structured Diff Preview + Human-in-the-Loop Approval Card */}
          {phase === "approval" && (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-3.5 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>tokens.css · L794</span>
                  <span className="tone-tabular">−1 / +1</span>
                </div>
                <div
                  role="region"
                  aria-label={t("代码变更对比", "Code diff preview")}
                  className="tone-scrollbar overflow-x-auto p-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-6 whitespace-pre"
                >
                  {DIFF_LINES.map((line, i) => (
                    <div
                      key={`${line.kind}-${i}`}
                      className={
                        line.kind === "add"
                          ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 text-[var(--tone-success-ink)]"
                          : line.kind === "del"
                            ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 text-[var(--tone-danger-ink)]"
                            : "px-2 text-[var(--tone-ink-muted)]"
                      }
                    >
                      {line.kind === "add" ? "+ " : line.kind === "del" ? "− " : "  "}
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>

              <ToneApprovalCard
                title={t(
                  "应用暗色 --tone-ai-ink 对比度补丁",
                  "Apply dark-mode --tone-ai-ink contrast patch"
                )}
                riskLevel="medium"
                scope={["registry/systems/brands/tone/tokens.css", "WCAG AA+"]}
                parameters={[
                  { key: "token", value: "--tone-ai-ink" },
                  { key: "dark", value: "#8f82c4 → #b1a9ff" },
                ]}
                status={approvalStatus}
                locale={locale}
                approveLabel={t("批准写入", "Approve patch")}
                rejectLabel={t("拒绝变更", "Reject")}
                onApprove={() => setApprovalStatus("approved")}
                onReject={() => setApprovalStatus("rejected")}
              />
            </div>
          )}
        </div>
      </SystemStageFrame>

      <SystemStageFrame
        id="generative-ai-constrained-ui"
        label={t("受约束生成式 UI 规范", "Constrained GenUI architecture")}
        actions={
          <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
            <ToneSegmentedControl<GenUiSpecTab>
              ariaLabel={t("切换受约束生成式 UI 规范维度", "Switch constrained GenUI spec view")}
              size="sm"
              value={genUiTab}
              onChange={setGenUiTab}
              options={[
                {
                  value: "protocol",
                  label: t("协议与容错", "Protocol & Resilience"),
                },
                {
                  value: "hitl-webmcp",
                  label: t("HITL 与 WebMCP", "HITL & WebMCP"),
                },
                {
                  value: "ecosystem",
                  label: t("OpenUI · AG-UI · A2UI · 渠道", "OpenUI · AG-UI · A2UI · Channels"),
                },
              ]}
            />
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              {activeGenUiPanel.badge}
            </span>
            <a
              href="/r/tone/guides/genui.md"
              target="_blank"
              rel="noreferrer"
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>/r/tone/guides/genui.md</span>
            </a>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {activeGenUiPanel.items.map((item) => (
              <div
                key={item.title}
                className="flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
              >
                <div className="space-y-1.5">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {item.title}
                  </div>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    {item.detail}
                  </p>
                </div>
                <code className="block truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {item.spec}
                </code>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
            <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[length:calc(13px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
              {activeGenUiPanel.contractCmd}
            </code>
            <ToneCopyButton
              value={activeGenUiPanel.contractCmd}
              size="xs"
              variant="secondary"
              locale={locale}
              label={t("复制命令", "Copy")}
              copiedLabel={t("已复制", "Copied")}
            />
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Entrypoint
 * ========================================================================== */

export function ArchitectureGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "tokens":
      return <TokensTopic locale={locale} />;
    case "component-architecture":
      return <ComponentArchitectureTopic locale={locale} />;
    case "platforms":
      return <PlatformsDeliveryTopic locale={locale} />;
    case "generative-ai":
      return <GenerativeAiTopic locale={locale} />;
    default:
      return null;
  }
}
