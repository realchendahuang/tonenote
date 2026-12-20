import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ICON_SIZES,
  TONE_ICON_STROKE,
  TONE_NATIVE_ICON_MAP,
  ToneIcon,
  type ToneIconSize,
  type ToneIconWeight,
} from "@registry/systems/brands/tone/modules/icons";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCard } from "@registry/systems/brands/tone/modules/ui/card";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { TONE_DEFAULT_CANVAS_SCHEMA, TONE_ELEVATION_SCHEMA } from "@tone-ui/tokens";
import {
  computeConcentricRadius,
  deriveToneOklchTheme,
  getAppleSquirclePath,
  type Locale,
} from "@tonenote/core";
import {
  Bell,
  Bookmark,
  Check,
  ChevronDown,
  Command,
  Copy,
  Download,
  FileText,
  Folder,
  Heart,
  Home,
  Inbox,
  Layers,
  Lock,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Terminal,
  Trash2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  useCopyToken,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { useStageAutoplay } from "@/lib/use-stage-autoplay";

/* -------------------------------------------------------------------------- */
/* 11. Shape & Borders ("shape")                                              */
/* -------------------------------------------------------------------------- */

type ShapeLayerId = "xl" | "lg" | "md" | "sm" | "pill";

const SHAPE_LAYERS: ReadonlyArray<{
  id: ShapeLayerId;
  token: string;
  px: number | "9999px";
  previewPx?: number;
  roleZh: string;
  roleEn: string;
}> = [
  {
    id: "xl",
    token: "--tone-radius-xl",
    px: 22,
    previewPx: 6,
    roleZh: "弹窗外壳",
    roleEn: "Dialog shell",
  },
  {
    id: "lg",
    token: "--tone-radius-lg",
    px: 16,
    previewPx: 4.5,
    roleZh: "内嵌卡片",
    roleEn: "Nested card",
  },
  {
    id: "md",
    token: "--tone-radius-md",
    px: 10,
    previewPx: 3,
    roleZh: "输入与按钮",
    roleEn: "Inputs & buttons",
  },
  {
    id: "sm",
    token: "--tone-radius-sm",
    px: 6,
    previewPx: 1.5,
    roleZh: "徽章与快捷键",
    roleEn: "Badges & kbd",
  },
  {
    id: "pill",
    token: "--tone-radius-pill",
    px: "9999px",
    roleZh: "连续胶囊",
    roleEn: "Continuous capsule",
  },
];

const BORDER_STEPS = [
  {
    token: "--tone-border-subtle",
    labelZh: "极细分隔",
    labelEn: "Subtle",
    value: "6% ink α",
    useZh: "列表行、卡片内分隔线",
    useEn: "Table rows & internal dividers",
  },
  {
    token: "--tone-border",
    labelZh: "默认描边",
    labelEn: "Default",
    value: `${TONE_DEFAULT_CANVAS_SCHEMA.light.border.toUpperCase()} / ${TONE_DEFAULT_CANVAS_SCHEMA.dark.border.toUpperCase()}`,
    useZh: "常规面板与结构轨道线",
    useEn: "Standard panels & layout rails",
  },
  {
    token: "--tone-border-strong",
    labelZh: "强化描边",
    labelEn: "Strong",
    value: `${TONE_DEFAULT_CANVAS_SCHEMA.light.borderStrong.toUpperCase()} / ${TONE_DEFAULT_CANVAS_SCHEMA.dark.borderStrong.toUpperCase()}`,
    useZh: "次级按钮与面板悬停边界",
    useEn: "Secondary buttons & panel edges",
  },
  {
    token: "--tone-border-control",
    labelZh: "控件描边",
    labelEn: "Control (≥3:1)",
    value: `${TONE_DEFAULT_CANVAS_SCHEMA.light.borderControl.toUpperCase()} / ${TONE_DEFAULT_CANVAS_SCHEMA.dark.borderControl.toUpperCase()}`,
    useZh: "复选框、单选框与表单控件边界",
    useEn: "Checkboxes, radios & form controls",
  },
] as const;

const SHAPE_DEMO_SEQUENCE: ReadonlyArray<{
  curve: "g2" | "g1";
  layer: ShapeLayerId;
}> = [
  { curve: "g2", layer: "xl" },
  { curve: "g1", layer: "xl" },
  { curve: "g2", layer: "lg" },
  { curve: "g2", layer: "md" },
  { curve: "g2", layer: "sm" },
  { curve: "g2", layer: "lg" },
];

function readInitialShapeParams(): { curve: "g2" | "g1"; layer: ShapeLayerId } {
  if (typeof window === "undefined") return { curve: "g2", layer: "lg" };
  try {
    const params = new URLSearchParams(window.location.search);
    const rawCurve = params.get("curve")?.toLowerCase();
    const rawLayer = params.get("layer")?.toLowerCase();
    const curve: "g2" | "g1" = rawCurve === "g1" ? "g1" : "g2";
    const layer: ShapeLayerId =
      rawLayer === "xl" ||
      rawLayer === "lg" ||
      rawLayer === "md" ||
      rawLayer === "sm" ||
      rawLayer === "pill"
        ? rawLayer
        : "lg";
    return { curve, layer };
  } catch {
    return { curve: "g2", layer: "lg" };
  }
}

function ShapeTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const defaultDraftName = t("生产环境密钥", "Production API key");
  const initialParams = React.useMemo(() => readInitialShapeParams(), []);
  const [curveMode, setCurveMode] = React.useState<"g2" | "g1">(initialParams.curve);
  const [activeLayer, setActiveLayer] = React.useState<ShapeLayerId>(initialParams.layer);
  const [draftName, setDraftName] = React.useState(defaultDraftName);
  const [autoRotate, setAutoRotate] = React.useState(true);

  const autoplay = useStageAutoplay({
    demoId: "nested-radii",
    stepCount: SHAPE_DEMO_SEQUENCE.length,
    intervalMs: 1550,
    initialDelayMs: 550,
    containerRef: stageRef,
    onStep: (idx) => {
      const frame = SHAPE_DEMO_SEQUENCE[idx];
      if (!frame) return;
      setCurveMode(frame.curve);
      setActiveLayer(frame.layer);
    },
  });

  React.useEffect(() => {
    setDraftName((prev) =>
      prev === "生产环境密钥" || prev === "Production API key" ? defaultDraftName : prev
    );
  }, [defaultDraftName]);

  const activeSpec = SHAPE_LAYERS.find((item) => item.id === activeLayer) ?? SHAPE_LAYERS[1]!;
  const smoothing = curveMode === "g2" ? 0.6 : 0;

  const boxW = 164;
  const boxH = 112;
  const pad = 10;
  const outerR = 22;
  const innerR = computeConcentricRadius(outerR, pad, 2);
  const outerPath = getAppleSquirclePath({
    width: boxW,
    height: boxH,
    cornerRadius: outerR,
    cornerSmoothing: smoothing,
  });
  const roundRefPath = getAppleSquirclePath({
    width: boxW,
    height: boxH,
    cornerRadius: outerR,
    cornerSmoothing: 0,
  });
  const innerPath = getAppleSquirclePath({
    width: boxW - pad * 2,
    height: boxH - pad * 2,
    cornerRadius: innerR,
    cornerSmoothing: smoothing,
  });

  const ringFor = (layer: ShapeLayerId) =>
    activeLayer === layer
      ? "ring-2 ring-[var(--tone-accent)] ring-offset-1 ring-offset-[var(--tone-bg)]"
      : "";

  const tokens: SystemTokenItem[] = [
    {
      token: "--tone-corner-shape",
      value: "superellipse(1.75)",
      note: t(
        "矩形面板与控件默认 G² 连续曲率",
        "Default Apple G² superellipse on rects & controls"
      ),
    },
    {
      token: "--tone-radius-xl",
      value: "22px",
      note: t("弹窗、抽屉与大面板", "Dialogs, sheets & stage frames"),
    },
    {
      token: "--tone-radius-lg",
      value: "16px",
      note: t("卡片、面板、浮层菜单", "Cards, panels & floating menus"),
    },
    {
      token: "--tone-radius-md",
      value: "10px",
      note: t("按钮、输入框、分段控件", "Buttons, inputs & controls"),
    },
    {
      token: "--tone-radius-sm",
      value: "6px",
      note: t("徽章、快捷键、内嵌标签", "Badges, kbd caps & inset tags"),
    },
    {
      token: "--tone-radius-pill",
      value: "9999px · superellipse(1.06)",
      note: t(
        "水平胶囊、标签与开关轨道（1:1 头像/圆点保持 round）",
        "Horizontal capsules, tags & tracks (1:1 avatars/dots stay round)"
      ),
    },
    {
      token: "--tone-border-control",
      value: `${TONE_DEFAULT_CANVAS_SCHEMA.light.borderControl.toUpperCase()} / ${TONE_DEFAULT_CANVAS_SCHEMA.dark.borderControl.toUpperCase()}`,
      note: t("交互控件 ≥3:1 边界", "WCAG 1.4.11 ≥3:1 control border"),
    },
  ];

  const rectCornerClass = curveMode === "g2" ? "tone-corner-apple" : "tone-corner-round";
  const capsuleCornerClass = curveMode === "g2" ? "tone-corner-capsule" : "tone-corner-round";
  const activeCornerExpr =
    curveMode === "g1"
      ? "round"
      : activeLayer === "pill"
        ? "superellipse(1.06)"
        : "superellipse(1.75)";

  return (
    <div ref={stageRef} className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl
            size="sm"
            value={curveMode}
            onChange={(next) => {
              autoplay.stop();
              setCurveMode(next);
            }}
            ariaLabel={t("角曲率模式", "Corner curvature mode")}
            options={[
              {
                value: "g2",
                label: t("Apple G² 连续曲率", "Apple G² Superellipse"),
              },
              {
                value: "g1",
                label: t("标准 G¹ 圆弧", "Standard G¹ Round"),
              },
            ]}
          />
          {autoplay.canAutoplay ? (
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={autoplay.toggle}
              aria-pressed={autoplay.playing}
              aria-label={
                autoplay.playing
                  ? t("暂停圆角对比演示", "Pause corner comparison demo")
                  : t("自动演示圆角对比", "Play corner comparison demo")
              }
              data-stage-demo-toggle="nested-radii"
              className="tone-touch-target min-w-[68px]"
            >
              {autoplay.playing ? (
                <Pause
                  className="size-3.5 text-[var(--tone-accent)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              ) : (
                <Play className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              )}
              <span>{autoplay.playing ? t("暂停", "Pause") : t("演示", "Demo")}</span>
            </ToneButton>
          ) : null}
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="tone-tabular truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
            {activeSpec.token} · {typeof activeSpec.px === "number" ? `${activeSpec.px}px` : "pill"}{" "}
            · {activeCornerExpr}
          </span>
        </div>
      </SystemControlBar>

      <SystemStageFrame id="nested-radii" label={t("四层圆角", "Nested radii")}>
        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 4-Layer Real Nested Component Composition */}
          <div
            className="min-w-0 lg:col-span-8"
            style={
              {
                "--tone-corner-shape": curveMode === "g2" ? "superellipse(1.75)" : "round",
              } as React.CSSProperties
            }
          >
            <div
              role="group"
              tabIndex={0}
              aria-label={t("弹窗外框圆角层级", "Dialog outer radius layer")}
              onMouseEnter={() => {
                autoplay.stop();
                setActiveLayer("xl");
              }}
              onClick={() => {
                autoplay.stop();
                setActiveLayer("xl");
              }}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  autoplay.stop();
                  setActiveLayer("xl");
                }
              }}
              className={[
                "tone-focus relative cursor-pointer rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-sm)] transition-shadow sm:p-4",
                rectCornerClass,
                ringFor("xl"),
              ].join(" ")}
            >
              {/* Layer 1 Header: Dialog xl (22px) */}
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
                    22px
                  </span>
                  <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("新建密钥弹窗", "Create Access Key")}
                  </span>
                </div>
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
                  <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
              </div>

              {/* Layer 2: Inner Panel lg (16px) */}
              <div
                role="group"
                tabIndex={0}
                aria-label={t("内嵌面板圆角层级", "Inner panel radius layer")}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  autoplay.stop();
                  setActiveLayer("lg");
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  autoplay.stop();
                  setActiveLayer("lg");
                }}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    autoplay.stop();
                    setActiveLayer("lg");
                  }
                }}
                className={[
                  "tone-focus space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-xs)] transition-shadow sm:p-3.5",
                  rectCornerClass,
                  ringFor("lg"),
                ].join(" ")}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                    16px
                  </span>
                  {/* Layer 4 (Continuous Capsule): Avatar (true circle) + Switch + live state */}
                  <div
                    role="group"
                    tabIndex={0}
                    aria-label={t("胶囊圆角层级", "Capsule radius layer")}
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      autoplay.stop();
                      setActiveLayer("pill");
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      autoplay.stop();
                      setActiveLayer("pill");
                    }}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        autoplay.stop();
                        setActiveLayer("pill");
                      }
                    }}
                    className={[
                      "tone-focus inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 transition-shadow",
                      capsuleCornerClass,
                      ringFor("pill"),
                    ].join(" ")}
                  >
                    <ToneAvatar name="Lin Chen" size="xs" status="online" />
                    <ToneSwitch
                      checked={autoRotate}
                      onCheckedChange={setAutoRotate}
                      ariaLabel={t("自动轮换", "Auto rotate")}
                    />
                    <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {autoRotate ? t("自动", "Auto") : t("手动", "Manual")}
                    </span>
                  </div>
                </div>

                {/* Layer 3: Controls md (10px) — Real ToneInput & ToneButton */}
                <div
                  role="group"
                  tabIndex={0}
                  aria-label={t("控件圆角层级", "Control radius layer")}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    autoplay.stop();
                    setActiveLayer("md");
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    autoplay.stop();
                    setActiveLayer("md");
                  }}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      autoplay.stop();
                      setActiveLayer("md");
                    }
                  }}
                  className={[
                    "tone-focus flex flex-col gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg)] p-2 transition-shadow sm:flex-row sm:items-center",
                    rectCornerClass,
                    ringFor("md"),
                  ].join(" ")}
                >
                  <div className="min-w-0 flex-1">
                    <ToneInput
                      locale={locale}
                      size="sm"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      aria-label={t("密钥名称", "Key name")}
                      leadingIcon={
                        <Lock size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      }
                    />
                  </div>
                  <ToneButton
                    size="sm"
                    variant="primary"
                    className="shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveLayer("md");
                    }}
                  >
                    {t("生成密钥", "Generate")}
                  </ToneButton>
                </div>

                {/* Layer 4: Inset sm (6px) — Real ToneBadge & ToneKbd */}
                <div
                  role="group"
                  tabIndex={0}
                  aria-label={t("内嵌微件圆角层级", "Inset micro radius layer")}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    autoplay.stop();
                    setActiveLayer("sm");
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    autoplay.stop();
                    setActiveLayer("sm");
                  }}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      autoplay.stop();
                      setActiveLayer("sm");
                    }
                  }}
                  className={[
                    "tone-focus flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]/70 px-2.5 py-2 transition-shadow",
                    rectCornerClass,
                    ringFor("sm"),
                  ].join(" ")}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                      6px
                    </span>
                    <ToneBadge tone="success">{t("只读权限", "Read-only")}</ToneBadge>
                  </div>
                  <div className="flex items-center gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <span>{t("快捷提交", "Submit")}</span>
                    <ToneKbd>⌘</ToneKbd>
                    <ToneKbd>↵</ToneKbd>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Curvature Blueprint + Layer Selector */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-4">
            <div className="tone-stage-canvas flex flex-col items-center justify-center rounded-[var(--tone-radius-lg)] p-4 shadow-[var(--tone-shadow-xs)]">
              <svg
                viewBox="-2 -2 168 116"
                className="h-[108px] w-full max-w-[172px] overflow-visible"
                aria-hidden="true"
              >
                {curveMode === "g2" ? (
                  <path
                    d={roundRefPath}
                    fill="none"
                    stroke="var(--tone-border-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.75"
                  />
                ) : null}
                <path
                  d={outerPath}
                  fill="var(--tone-bg-subtle)"
                  stroke="var(--tone-border-strong)"
                  strokeWidth="1.25"
                />
                <path
                  d={innerPath}
                  transform={`translate(${pad} ${pad})`}
                  fill="var(--tone-bg-surface)"
                  stroke={curveMode === "g2" ? "var(--tone-accent)" : "var(--tone-border-strong)"}
                  strokeWidth="1.5"
                />
                <text
                  x={boxW / 2}
                  y={boxH / 2 - 4}
                  textAnchor="middle"
                  fill="var(--tone-ink)"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--tone-font-sans)"
                >
                  {curveMode === "g2" ? "G² superellipse" : "G¹ round"}
                </text>
                <text
                  x={boxW / 2}
                  y={boxH / 2 + 14}
                  textAnchor="middle"
                  fill="var(--tone-ink-muted)"
                  fontSize="13"
                  fontFamily="var(--tone-font-sans)"
                  className="tone-tabular"
                >
                  {outerR} − {pad} = {innerR}px
                </text>
              </svg>
            </div>

            <div className="space-y-1">
              {SHAPE_LAYERS.map((layer) => {
                const selected = activeLayer === layer.id;
                const copied = copiedKey === layer.token;
                const isPill = layer.id === "pill";
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => {
                      autoplay.stop();
                      setActiveLayer(layer.id);
                    }}
                    onClick={() => {
                      autoplay.stop();
                      setActiveLayer(layer.id);
                      copy(layer.token, `var(${layer.token})`);
                    }}
                    className={[
                      "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border px-2.5 py-1.5 text-left transition-colors sm:min-h-[36px]",
                      selected
                        ? "border-[var(--tone-accent)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                        : "border-transparent bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {isPill ? (
                        <span
                          aria-hidden="true"
                          className="h-3 w-4 shrink-0 rounded-[var(--tone-radius-pill)] border-[1.5px] border-[var(--tone-ink)] bg-[var(--tone-bg-surface)]"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          style={{
                            borderRadius: `${layer.previewPx ?? 3}px`,
                          }}
                          className="size-3.5 shrink-0 border-[1.5px] border-[var(--tone-ink)] bg-[var(--tone-bg-surface)]"
                        />
                      )}
                      <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium">
                        {layer.id}
                      </span>
                      <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(layer.roleZh, layer.roleEn)}
                      </span>
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {copied ? "✓" : typeof layer.px === "number" ? `${layer.px}px` : "pill"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* 4-Step Border Token Strip */}
      <SystemStageFrame id="border-weights" label={t("四档描边", "Border weights")}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BORDER_STEPS.map((b) => {
            const copied = copiedKey === b.token;
            return (
              <button
                key={b.token}
                type="button"
                onClick={() => copy(b.token, `var(${b.token})`)}
                className="tone-focus group flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 text-left shadow-[var(--tone-shadow-xs)] transition-colors hover:bg-[var(--tone-bg-hover)]"
                style={{ border: `1px solid var(${b.token})` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t(b.labelZh, b.labelEn)}
                  </span>
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {copied ? "✓" : b.value}
                  </span>
                </div>
                <div className="space-y-1">
                  <code className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
                    {b.token}
                  </code>
                  <span className="block truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t(b.useZh, b.useEn)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Materials ("materials")                                                */
/* -------------------------------------------------------------------------- */

function MaterialsTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-foundations", locale);
  const [solidFallback, setSolidFallback] = React.useState(false);
  const [pillTab, setPillTab] = React.useState<"design" | "tokens" | "code">("design");
  const [selectedMenu, setSelectedMenu] = React.useState<"export" | "duplicate" | "share">(
    "export"
  );
  const [troughValue, setTroughValue] = React.useState("tonenote-workspace");
  const [bevelPressCount, setBevelPressCount] = React.useState(0);

  const tokens: SystemTokenItem[] = [
    {
      token: ".tone-glass-bar",
      value: "solid · --tone-bg",
      note: t(
        "默认吸顶栏与滚动导航栏（实底 + 1px 底线）",
        "Default sticky bars & headers (solid + hairline)"
      ),
    },
    {
      token: ".tone-glass-floating",
      value: "solid · --tone-bg-popover",
      note: t(
        "默认弹窗、菜单、气泡、命令面板与轻提示（实底锐利）",
        "Default dialogs, popovers, menus, ⌘K & toasts (solid paper)"
      ),
    },
    {
      token: ".tone-glass-pill-active",
      value: "solid · --tone-bg-surface",
      note: t(
        "水平切换器与分页器的实底激活胶囊（零模糊零扫光）",
        "Solid paper active capsule in horizontal switchers"
      ),
    },
    {
      token: ".tone-glass-media",
      value: "blur 16px · 58% / 52% tint",
      note: t(
        "仅限压在照片、地图或视频上的小浮层（真正透景磨砂）",
        "Opt-in translucent frost strictly over photos, maps & video"
      ),
    },
    {
      token: ".tone-card",
      value: "opaque · 16px G²",
      note: t(
        "布局卡、侧栏、表格与 AI 画布永久保持实底零模糊",
        "Layout cards, tables & AI canvases stay opaque (zero blur)"
      ),
    },
    {
      token: "--tone-input-trough",
      value: "inset 0 1px 2px",
      note: t("13 个输入与选择器触发器共享内凹实底槽", "Recessed opaque trough for all 13 fields"),
    },
  ];

  const familyLocks = [
    {
      name: t("实底优先，媒体按需磨砂", "Solid-First, Media Glass"),
      rule: t(
        "常规 UI 全实底（bar / floating / pill-active）；仅照片/视频/地图浮层用 .tone-glass-media",
        "Regular UI stays solid (bar / floating / pill-active); only media overlays use .tone-glass-media"
      ),
    },
    {
      name: t("按钮族（6 语义上限）", "Buttons (6-Variant Ceiling)"),
      rule: t(
        "仅 primary / secondary / ghost / destructive / link / accent，无 outline 与 glass",
        "primary / secondary / ghost / destructive / link / accent only"
      ),
    },
    {
      name: t("表单与选择器触发器", "Form & Picker Fields"),
      rule: t(
        "13 个输入与选择器统一 .tone-field-surface 实底内凹槽与 10px 圆角",
        "All 13 inputs & pickers share opaque .tone-field-surface + 10px radius"
      ),
    },
    {
      name: t("水平切换 vs 垂直导航", "Switchers vs Vertical Nav"),
      rule: t(
        "水平切换用液态水滴胶囊，垂直导航统一 .tone-nav-item-active",
        "Liquid droplet pills horizontally; .tone-nav-item-active vertically"
      ),
    },
    {
      name: t("卡片与手风琴", "Cards & Accordion"),
      rule: t(
        "16px 实底 .tone-card（default / subtle），手风琴唯一 Quiet Hairline Flush",
        "16px opaque .tone-card (default | subtle); Quiet Hairline Flush accordion"
      ),
    },
    {
      name: t("徽章、提示与空态", "Badges, Alerts & Empty"),
      rule: t(
        "Badge 零 variant 分叉（7 纯语义）；Alert/Callout 去左彩条；空态无虚线边框",
        "Single-skin 7-tone Badge; clean Alert/Callout; borderless empty well"
      ),
    },
    {
      name: t("表格与 AI 表面", "Tables & AI Surfaces"),
      rule: t(
        "表格无斑马纹与常态竖线，数值用 font-sans tone-tabular；AI 画布保持实底",
        "Hairline tables (no zebra/vertical rules), tabular sans figures, opaque AI panels"
      ),
    },
    {
      name: t("浮层、复选框与折叠", "Overlays & Primitives"),
      rule: t(
        '全局 data-tone-surface="solid" 降级；复用 ToneCheckbox / ToneSpinner / ToneCollapse',
        "Global solid fallback only; unified ToneCheckbox, ToneSpinner & ToneCollapse"
      ),
    },
    {
      name: t("官网零特权（Dogfood-Only）", "Dogfood-Only Mandate"),
      rule: t(
        "官网、文档与产品代码共享 TONE-001..023 零违例门禁，禁止深层表皮魔改",
        "Docs, showcases & products enforce identical TONE-001..023 with zero overrides"
      ),
    },
  ] as const;

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSwitch
          checked={solidFallback}
          onCheckedChange={setSolidFallback}
          label={t("不使用玻璃效果", "Turn off glass")}
        />
      </SystemControlBar>

      {/* Main Comparison Stage: Solid Default Surfaces vs Optional Media-Only Frosted Glass */}
      <SystemStageFrame
        id="glass-tiers"
        label={t("实底优先，媒体按需磨砂", "Solid-first surfaces & media glass")}
      >
        <div
          data-tone-surface={solidFallback ? "solid" : undefined}
          className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {/* Left: Real photography showing when translucent frost actually makes sense */}
          <div className="relative min-h-[210px] min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] lg:col-span-5">
            <img
              src="/images/principles/kyoto-lane.webp"
              alt={t("午后的京都东山石坂小径", "Quiet stone lane in Higashiyama, Kyoto")}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_62%]"
            />
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
              <ToneGlass
                media
                rounded="pill"
                className="inline-flex items-center gap-1.5 border-[var(--tone-glass-media-border)] px-3 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
              >
                <span className="font-mono">.tone-glass-media</span>
              </ToneGlass>
              <span className="rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg)] px-2.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                blur 16px
              </span>
            </div>
          </div>

          {/* Right: Default solid UI chrome (zero fake blur on neutral grounds) */}
          <div className="relative min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] p-4 lg:col-span-7">
            <div aria-hidden="true" className="tone-optical-grid absolute inset-0" />

            <div className="relative z-10 space-y-3.5">
              {/* Solid sticky bar (.tone-glass-bar) */}
              <ToneGlass
                tier="bar"
                rounded="lg"
                className="flex flex-wrap items-center justify-between gap-2 border-[var(--tone-rail)] px-3.5 py-2"
              >
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("吸顶导航栏（实底）", "Sticky Bar (solid)")}
                </span>
                <div className="flex items-center gap-2">
                  <ToneKbd>⌘K</ToneKbd>
                  <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    .tone-glass-bar
                  </code>
                </div>
              </ToneGlass>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {/* Left column: Opaque .tone-card beside solid active capsule (.tone-glass-pill-active) */}
                <div className="flex flex-col justify-between gap-3">
                  <ToneCard className="space-y-3 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                        {t("普通业务卡片", "Layout card")}
                      </span>
                      <span className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        0px
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ToneAvatar name="Tone UI" size="sm" status="online" />
                      <div className="min-w-0">
                        <div className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {t("ToneNote 文档规范", "ToneNote Docs Spec")}
                        </div>
                        <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t("沈知遥 · 今天 09:14 更新", "Shen Zhiyao · updated Today 09:14")}
                        </div>
                      </div>
                    </div>
                  </ToneCard>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      .tone-glass-pill-active
                    </span>
                    <ToneSegmentedControl<"design" | "tokens" | "code">
                      ariaLabel={t("实底胶囊切换演示", "Solid pill switcher demo")}
                      size="sm"
                      value={pillTab}
                      onChange={setPillTab}
                      options={[
                        { value: "design", label: t("设计", "Design") },
                        { value: "tokens", label: t("变量", "Tokens") },
                        { value: "code", label: t("代码", "Code") },
                      ]}
                    />
                    <span className="truncate font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {pillTab === "design"
                        ? t("实底胶囊 · 零模糊", "Solid capsule · 0px blur")
                        : pillTab === "tokens"
                          ? "--tone-bg-surface · --tone-shadow-xs"
                          : '<ToneSegmentedControl size="sm" />'}
                    </span>
                  </div>
                </div>

                {/* Right column: Solid floating menu (.tone-glass-floating) */}
                <ToneGlass tier="floating" rounded="lg" className="border-[var(--tone-border)] p-2">
                  <div className="flex items-center justify-between px-2 py-1">
                    <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                      {t("浮层菜单（实底）", "Menu (solid)")}
                    </span>
                    <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      0px
                    </span>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {(
                      [
                        {
                          id: "export",
                          zh: "导出为图片",
                          en: "Export as image",
                          kbd: "⌘E",
                        },
                        {
                          id: "duplicate",
                          zh: "复制为新草稿",
                          en: "Duplicate as draft",
                          kbd: "⌘D",
                        },
                        {
                          id: "share",
                          zh: "复制分享链接",
                          en: "Copy share link",
                          kbd: "⇧⌘C",
                        },
                      ] as const
                    ).map((item) => {
                      const active = selectedMenu === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedMenu(item.id)}
                          className={[
                            "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                            active
                              ? "tone-nav-item-active"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          <span className="truncate">{t(item.zh, item.en)}</span>
                          <ToneKbd>{item.kbd}</ToneKbd>
                        </button>
                      );
                    })}
                  </div>
                </ToneGlass>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* 9 Component Family Visual Charters — Hairline Grid on Solid Surface (Zero Nested Card Matryoshka) */}
      <SystemStageFrame
        id="family-charters"
        label={t("九大组件家族单一审美宪法", "9 Component Family Charters")}
        bare
      >
        <div className="grid grid-cols-1 gap-x-6 border-t border-[var(--tone-border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
          {familyLocks.map((item) => (
            <div
              key={item.name}
              className="space-y-1 border-b border-[var(--tone-border-subtle)] py-3.5"
            >
              <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {item.name}
              </div>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {item.rule}
              </p>
            </div>
          ))}
        </div>
      </SystemStageFrame>

      {/* Input trough & primary button bevel */}
      <SystemStageFrame id="material-controls" label={t("控件", "Controls")}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ToneCard className="flex flex-col justify-between gap-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("输入框", "Input field")}
              </span>
              <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                --tone-input-trough
              </code>
            </div>
            <ToneInput
              locale={locale}
              value={troughValue}
              onChange={(e) => setTroughValue(e.target.value)}
              aria-label={t("输入框", "Input field")}
              leadingIcon={
                <Terminal size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              }
              clearable
              onClear={() => setTroughValue("")}
            />
          </ToneCard>

          <ToneCard className="flex flex-col justify-between gap-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("主按钮", "Primary button")}
              </span>
              <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                --tone-bevel-primary
              </code>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ToneButton variant="primary" onClick={() => setBevelPressCount((c) => c + 1)}>
                {t("保存更改", "Save changes")}
              </ToneButton>
              {bevelPressCount > 0 ? (
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("已按压 {bevelPressCount} 次", "Pressed {bevelPressCount}×", {
                    bevelPressCount,
                  })}
                </span>
              ) : null}
            </div>
          </ToneCard>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. Elevation & Shadows ("elevation")                                      */
/* -------------------------------------------------------------------------- */

const ELEVATION_BASE_THEME = deriveToneOklchTheme({ accent: "obsidian", canvas: "neutral" });

const FORCED_LIGHT_ELEVATION_VARS: React.CSSProperties = {
  colorScheme: "light",
  ...ELEVATION_BASE_THEME.lightVars,
  ["--tone-border-subtle" as string]: "rgba(9, 9, 11, 0.055)",
  ["--tone-specular-top" as string]: TONE_ELEVATION_SCHEMA.light.specularTop,
  ["--tone-shadow-border" as string]: TONE_ELEVATION_SCHEMA.light.shadowBorder,
  ["--tone-shadow-xs" as string]: TONE_ELEVATION_SCHEMA.light.shadowXs,
  ["--tone-shadow-sm" as string]: TONE_ELEVATION_SCHEMA.light.shadowSm,
  ["--tone-shadow-soft" as string]: TONE_ELEVATION_SCHEMA.light.shadowSoft,
  ["--tone-shadow-md" as string]: TONE_ELEVATION_SCHEMA.light.shadowMd,
  ["--tone-shadow-popover" as string]: TONE_ELEVATION_SCHEMA.light.shadowPopover,
};

const FORCED_DARK_ELEVATION_VARS: React.CSSProperties = {
  colorScheme: "dark",
  ...ELEVATION_BASE_THEME.darkVars,
  ["--tone-border-subtle" as string]: "rgba(255, 255, 255, 0.06)",
  ["--tone-specular-top" as string]: TONE_ELEVATION_SCHEMA.dark.specularTop,
  ["--tone-shadow-border" as string]: TONE_ELEVATION_SCHEMA.dark.shadowBorder,
  ["--tone-shadow-xs" as string]: TONE_ELEVATION_SCHEMA.dark.shadowXs,
  ["--tone-shadow-sm" as string]: TONE_ELEVATION_SCHEMA.dark.shadowSm,
  ["--tone-shadow-soft" as string]: TONE_ELEVATION_SCHEMA.dark.shadowSoft,
  ["--tone-shadow-md" as string]: TONE_ELEVATION_SCHEMA.dark.shadowMd,
  ["--tone-shadow-popover" as string]: TONE_ELEVATION_SCHEMA.dark.shadowPopover,
};

const ELEVATION_STEPS = [
  {
    id: "xs",
    token: "--tone-shadow-xs",
    nameZh: "控件阴影",
    nameEn: "Control",
    surfaceZh: "按钮 / 输入",
    surfaceEn: "Control",
  },
  {
    id: "sm",
    token: "--tone-shadow-sm",
    nameZh: "卡片阴影",
    nameEn: "Card",
    surfaceZh: "内容卡片",
    surfaceEn: "Card",
  },
  {
    id: "soft",
    token: "--tone-shadow-soft",
    nameZh: "大浮层阴影",
    nameEn: "Stage",
    surfaceZh: "主视觉卡片",
    surfaceEn: "Stage",
  },
  {
    id: "md",
    token: "--tone-shadow-md",
    nameZh: "悬浮栏",
    nameEn: "Floating",
    surfaceZh: "悬浮工具条",
    surfaceEn: "Floating Bar",
  },
  {
    id: "popover",
    token: "--tone-shadow-popover",
    nameZh: "弹层菜单",
    nameEn: "Popover",
    surfaceZh: "下拉 / 弹层",
    surfaceEn: "Popover",
  },
] as const;

function ElevationTopic({
  locale,
  embedded = false,
  children,
}: {
  locale: Locale;
  embedded?: boolean;
  children?: React.ReactNode;
}) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const [previewPolarity, setPreviewPolarity] = React.useState<"auto" | "light" | "dark">("auto");

  const stageStyle =
    previewPolarity === "light"
      ? FORCED_LIGHT_ELEVATION_VARS
      : previewPolarity === "dark"
        ? FORCED_DARK_ELEVATION_VARS
        : undefined;

  const tokens: SystemTokenItem[] = [
    {
      token: "--tone-shadow-xs",
      value: "0 1px 2px neutral",
      note: t("按钮、分段控件微弱接触影", "Buttons & compact contact micro-shadow"),
    },
    {
      token: "--tone-shadow-sm",
      value: "1px contact + 10px -3px",
      note: t("悬停卡片与轻浮面板", "Hover cards & light lifted panels"),
    },
    {
      token: "--tone-shadow-soft",
      value: "2px key + 28px -14px",
      note: t("主视觉舞台与大面积容器", "Spatial stage & hero vessels"),
    },
    {
      token: "--tone-shadow-md",
      value: "2px key + 24px -8px",
      note: t("悬浮工具栏与底栏 Dock", "Floating bars & bottom docks"),
    },
    {
      token: "--tone-shadow-popover",
      value: "2px key + 28px/32px -8px",
      note: t("下拉菜单、Popover、⌘K", "Menus, popovers & ⌘K"),
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px 0 white/6%",
      note: t("暗色模式顶部 1px 高光", "Dark-mode 1px top specular catch"),
    },
  ];

  const controlBar = (
    <SystemControlBar>
      <ToneSegmentedControl
        size="sm"
        value={previewPolarity}
        onChange={setPreviewPolarity}
        ariaLabel={t("阴影光线极性预览", "Elevation lighting polarity")}
        options={[
          { value: "auto", label: t("跟随当前主题", "Auto Theme") },
          {
            value: "light",
            label: t("浅色描边投影", "Light Shadow-Border"),
          },
          {
            value: "dark",
            label: t("暗色 1px 顶高光", "Dark 1px Specular"),
          },
        ]}
      />
      <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {previewPolarity === "dark"
          ? "--tone-specular-top · inset 0 1px 0"
          : "--tone-shadow-border · 1px ring"}
      </span>
    </SystemControlBar>
  );

  const shadowStepsContent = (
    <div
      style={stageStyle}
      data-tone-mode={previewPolarity === "dark" ? "dark" : undefined}
      className={[
        "rounded-[var(--tone-radius-lg)] transition-colors",
        previewPolarity !== "auto" ? "bg-[var(--tone-bg)] p-4 sm:p-5" : "",
      ].join(" ")}
    >
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-5">
        {ELEVATION_STEPS.map((step, idx) => {
          const copied = copiedKey === step.token;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => copy(step.token, `var(${step.token})`)}
              style={{
                boxShadow: `var(${step.token})`,
                backgroundColor: idx >= 3 ? "var(--tone-bg-elevated)" : "var(--tone-bg-surface)",
              }}
              className="tone-focus group flex min-h-[152px] min-w-0 cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-3.5 text-left transition-transform duration-[var(--tone-dur-micro)] hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {step.id}
                </span>
                {copied ? (
                  <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent)]">
                    ✓
                  </span>
                ) : null}
              </div>

              {/* Real mini UI surface representation for each tier */}
              <div className="my-2">
                {step.id === "xs" && (
                  <div className="inline-flex h-8 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    <Plus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("控件", "Action")}</span>
                  </div>
                )}
                {step.id === "sm" && (
                  <div className="space-y-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-2">
                    <div className="h-2 w-2/3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]/20" />
                    <div className="h-1.5 w-1/2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]/12" />
                  </div>
                )}
                {step.id === "soft" && (
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-stage)] px-2.5 py-2">
                    <Layers
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-ink-secondary)]"
                    />
                    <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("主舞台", "Stage")}
                    </span>
                  </div>
                )}
                {step.id === "md" && (
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg)] px-2.5 py-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
                    <span>{t("浮栏", "Dock")}</span>
                    <Command
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="text-[var(--tone-ink-muted)]"
                    />
                  </div>
                )}
                {step.id === "popover" && (
                  <div className="space-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg)] p-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
                    <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink)]">
                      <span>{t("编辑", "Edit")}</span>
                      <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                        ⌘E
                      </span>
                    </div>
                    <div className="px-1.5 text-[var(--tone-ink-muted)]">{t("分享", "Share")}</div>
                  </div>
                )}
              </div>

              <div>
                <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t(step.nameZh, step.nameEn)}
                </div>
                <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t(step.surfaceZh, step.surfaceEn)}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const opticsStage = (
    <SystemStageFrame id="elevation-optics" label={t("明暗光学层次", "Light & dark optics")}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          style={FORCED_LIGHT_ELEVATION_VARS}
          className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("亮色", "Light")}
            </span>
            <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {TONE_ELEVATION_SCHEMA.light.shadowBorder}
            </code>
          </div>
          <div
            style={{
              boxShadow: "var(--tone-shadow-md)",
              backgroundColor: "var(--tone-bg-surface)",
            }}
            className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] px-4 py-3.5"
          >
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("纯中性细边投影", "Crisp Neutral Elevation")}
            </div>
            <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t(
                "1px 细边配向下短投影，拒绝发灰雾晕",
                "1px hairline paired with clean directional drop"
              )}
            </div>
          </div>
        </div>

        <div
          style={FORCED_DARK_ELEVATION_VARS}
          data-tone-mode="dark"
          className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("暗色", "Dark")}
            </span>
            <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              --tone-specular-top
            </code>
          </div>
          <div
            style={{
              boxShadow: "var(--tone-shadow-md)",
              backgroundColor: "var(--tone-bg-elevated)",
            }}
            className="rounded-[var(--tone-radius-lg)] px-4 py-3.5"
          >
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("1px 顶部高光", "1px Top Specular")}
            </div>
            <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("抬升表面亮度并轻描顶缘", "Lifted surface with crisp top rim")}
            </div>
          </div>
        </div>
      </div>
    </SystemStageFrame>
  );

  if (embedded) {
    return (
      <div className="min-w-0 space-y-5">
        <section
          id="shadow-steps"
          data-system-toc={t("阴影与海拔", "Elevation & Shadows")}
          className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
        >
          <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {t("阴影与海拔", "Elevation & Shadows")}
          </h2>
          {controlBar}
          <SystemStageFrame id="shadow-steps-stage">{shadowStepsContent}</SystemStageFrame>
          {opticsStage}
        </section>
        {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame id="shadow-steps" label={t("五档阴影", "Shadow steps")}>
        {shadowStepsContent}
      </SystemStageFrame>
      {opticsStage}
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 14. Layering & Z-Index ("layering")                                        */
/* -------------------------------------------------------------------------- */

type ZLayerKey = "base" | "sticky" | "header" | "dock" | "modal" | "popover" | "toast" | "tooltip";

const Z_LAYER_SPECS: ReadonlyArray<{
  key: ZLayerKey;
  token: string;
  z: number;
  labelZh: string;
  labelEn: string;
  roleZh: string;
  roleEn: string;
}> = [
  {
    key: "tooltip",
    token: "--tone-z-tooltip",
    z: 80,
    labelZh: "Tooltip 提示",
    labelEn: "Tooltip",
    roleZh: "最上层的临时提示，覆盖所有浮层",
    roleEn: "Topmost transient hint above all chrome",
  },
  {
    key: "toast",
    token: "--tone-z-toast",
    z: 70,
    labelZh: "Toast 通知",
    labelEn: "Toast",
    roleZh: "异步通知逐条堆叠，不抢占焦点",
    roleEn: "Stacked notifications above modals",
  },
  {
    key: "popover",
    token: "--tone-z-popover",
    z: 60,
    labelZh: "Popover / 菜单",
    labelEn: "Popover / Menu",
    roleZh: "高于弹窗（50），避免下拉菜单被裁切",
    roleEn: "Above Modal (50) to prevent clipping",
  },
  {
    key: "modal",
    token: "--tone-z-modal",
    z: 50,
    labelZh: "Modal / 遮罩",
    labelEn: "Modal & Scrim",
    roleZh: "弹窗、抽屉、⌘K 与遮罩",
    roleEn: "Dialogs, sheets, ⌘K & scrim",
  },
  {
    key: "dock",
    token: "--tone-z-dock",
    z: 40,
    labelZh: "悬浮 Dock",
    labelEn: "Floating Dock",
    roleZh: "底部悬浮栏与移动导航",
    roleEn: "Bottom docks & mobile tab bars",
  },
  {
    key: "header",
    token: "--tone-z-header",
    z: 30,
    labelZh: "全局顶栏",
    labelEn: "Sticky Header",
    roleZh: "全局吸顶玻璃导航栏",
    roleEn: "Global sticky glass header",
  },
  {
    key: "sticky",
    token: "--tone-z-sticky",
    z: 20,
    labelZh: "局部吸顶头",
    labelEn: "Sticky Sub-bar",
    roleZh: "表格与分组吸顶标题",
    roleEn: "Sticky table & group headers",
  },
  {
    key: "base",
    token: "--tone-z-base",
    z: 0,
    labelZh: "文档基底层",
    labelEn: "Base Flow",
    roleZh: "常规文档流与实色卡片",
    roleEn: "Standard document flow & cards",
  },
];

function LayeringTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const [activeLayer, setActiveLayer] = React.useState<ZLayerKey>("popover");
  const [popoverOpen, setPopoverOpen] = React.useState(true);
  const [isolate, setIsolate] = React.useState(false);
  const [modalRole, setModalRole] = React.useState<"maintainer" | "viewer" | "admin">("maintainer");

  const layerHighlight = (key: ZLayerKey) => {
    const isSelected = activeLayer === key;
    if (isSelected) {
      return "ring-2 ring-[var(--tone-accent)] opacity-100";
    }
    return isolate ? "opacity-30" : "opacity-100";
  };

  const activeInfo = Z_LAYER_SPECS.find((l) => l.key === activeLayer) ?? Z_LAYER_SPECS[2]!;

  const tokens: SystemTokenItem[] = Z_LAYER_SPECS.map((l) => ({
    token: l.token,
    value: String(l.z),
    note: t(l.roleZh, l.roleEn),
  }));

  const controlBar = (
    <SystemControlBar>
      <div className="flex flex-wrap items-center gap-3">
        <ToneSwitch
          checked={popoverOpen}
          onCheckedChange={(v) => {
            setPopoverOpen(v);
            if (v) setActiveLayer("popover");
          }}
          label={t("展开弹窗内的菜单", "Open the menu inside the dialog")}
        />
        <ToneSwitch
          checked={isolate}
          onCheckedChange={setIsolate}
          label={t("仅高亮选中层", "Isolate active")}
        />
      </div>
      <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
        {activeInfo.token} = {activeInfo.z}
      </span>
    </SystemControlBar>
  );

  const stageContent = (
    <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Rail: 8 Semantic Z-Index Tiers */}
      <div className="space-y-1.5 lg:col-span-5">
        {Z_LAYER_SPECS.map((layer) => {
          const selected = activeLayer === layer.key;
          const copied = copiedKey === layer.token;
          return (
            <button
              key={layer.key}
              type="button"
              onClick={() => {
                setActiveLayer(layer.key);
                copy(layer.token, `var(${layer.token})`);
              }}
              className={[
                "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border px-3 py-2 text-left transition-colors",
                selected
                  ? "border-[var(--tone-accent)] bg-[var(--tone-bg-selected)]"
                  : "border-transparent bg-[var(--tone-bg-surface)] hover:bg-[var(--tone-bg-hover)]",
              ].join(" ")}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="tone-tabular inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] ring-1 ring-[var(--tone-border)]">
                  {layer.z}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t(layer.labelZh, layer.labelEn)}
                  </span>
                  <code className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {layer.token}
                  </code>
                </span>
              </span>
              {copied ? (
                <span className="shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent)]">
                  ✓
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Right: miniature layered UI */}
      <div className="min-w-0 lg:col-span-7">
        <div className="relative isolate h-[440px] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)] select-none sm:h-[408px]">
          {/* z=30 Global Sticky Glass Header */}
          <button
            type="button"
            aria-pressed={activeLayer === "header"}
            onClick={() => setActiveLayer("header")}
            style={{ zIndex: 30 }}
            className={[
              "tone-focus tone-glass-bar absolute inset-x-0 top-0 flex h-10 w-full cursor-pointer items-center justify-between border-b border-[var(--tone-border)] px-3.5 text-left transition-[opacity,box-shadow,border-color]",
              layerHighlight("header"),
            ].join(" ")}
          >
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("全局顶栏", "Global Header")}
            </span>
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              z=30
            </span>
          </button>

          {/* z=20 Sticky Table Sub-header */}
          <button
            type="button"
            aria-pressed={activeLayer === "sticky"}
            onClick={() => setActiveLayer("sticky")}
            style={{ zIndex: 20 }}
            className={[
              "tone-focus absolute inset-x-3 top-12 flex h-8 cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 text-left transition-[opacity,box-shadow,border-color]",
              layerHighlight("sticky"),
            ].join(" ")}
          >
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {t("表格吸顶表头", "Sticky Table Header")}
            </span>
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              z=20
            </span>
          </button>

          {/* z=0 Base Document Flow */}
          <button
            type="button"
            aria-pressed={activeLayer === "base"}
            onClick={() => setActiveLayer("base")}
            style={{ zIndex: 0 }}
            className={[
              "tone-focus absolute inset-x-3 top-[92px] bottom-16 block cursor-pointer space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-3 text-left align-top shadow-[var(--tone-shadow-xs)] transition-[opacity,box-shadow,border-color]",
              layerHighlight("base"),
            ].join(" ")}
          >
            <span className="flex items-center justify-between text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span>{t("正文内容", "Base Content")}</span>
              <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]">
                z=0
              </span>
            </span>
            <span className="block space-y-2 pt-1">
              <span className="block h-2.5 w-3/4 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-stage)]" />
              <span className="block h-2.5 w-1/2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]" />
              <span className="block h-2.5 w-2/3 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-stage)]" />
            </span>
          </button>

          {/* z=40 Floating Bottom Dock */}
          <button
            type="button"
            aria-pressed={activeLayer === "dock"}
            onClick={() => setActiveLayer("dock")}
            style={{ zIndex: 40 }}
            className={[
              "tone-focus absolute bottom-3 left-3 flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] px-3 py-1.5 text-left shadow-[var(--tone-shadow-md)] transition-[opacity,box-shadow,border-color]",
              layerHighlight("dock"),
            ].join(" ")}
          >
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("底部操作栏", "Bottom Action Bar")}
            </span>
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              z=40
            </span>
          </button>

          {/* z=50 Modal Layer (Scrim + Dialog unified at --tone-z-modal) */}
          <div style={{ zIndex: 50 }} className="pointer-events-none absolute inset-0">
            <div
              aria-hidden="true"
              className="tone-modal-scrim absolute inset-0 bg-[var(--tone-scrim)]"
            />
            <div
              className={[
                "pointer-events-auto absolute top-[96px] left-1/2 w-[min(258px,calc(100%-2rem))] -translate-x-1/2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-lg)] transition-[opacity,box-shadow,border-color] sm:w-[284px]",
                layerHighlight("modal"),
              ].join(" ")}
            >
              <button
                type="button"
                aria-pressed={activeLayer === "modal"}
                onClick={() => setActiveLayer("modal")}
                className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] text-left"
              >
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("成员权限弹窗", "Role Settings Modal")}
                </span>
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  z=50
                </span>
              </button>
              <div className="mt-2.5 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setPopoverOpen((v) => !v);
                    setActiveLayer("popover");
                  }}
                  className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
                >
                  <span>
                    {t("角色：{v0}", "Role: {v0}", {
                      v0:
                        modalRole === "maintainer"
                          ? t("维护者", "Maintainer")
                          : modalRole === "viewer"
                            ? t("仅查看", "Viewer")
                            : t("管理员", "Admin"),
                    })}
                  </span>
                  <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
                <div className="flex justify-end gap-1.5">
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    onClick={() => {
                      setPopoverOpen(false);
                      setActiveLayer("modal");
                    }}
                  >
                    {t("取消", "Cancel")}
                  </ToneButton>
                  <ToneButton
                    size="xs"
                    variant="primary"
                    onClick={() => {
                      setPopoverOpen(false);
                      setActiveLayer("toast");
                    }}
                  >
                    {t("保存", "Save")}
                  </ToneButton>
                </div>
              </div>
            </div>
          </div>

          {/* z=60 menu opening above the modal without clipping */}
          {popoverOpen ? (
            <div
              role="menu"
              aria-label={t("成员角色", "Member role")}
              onClick={() => setActiveLayer("popover")}
              style={{ zIndex: 60 }}
              className={[
                "tone-glass-floating absolute top-[168px] right-3 w-[min(184px,calc(100%-1.5rem))] rounded-[var(--tone-radius-lg)] p-1.5 text-left shadow-[var(--tone-shadow-popover)] transition-[opacity,box-shadow,border-color]",
                layerHighlight("popover"),
              ].join(" ")}
            >
              <div className="flex items-center justify-between px-2 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-accent-ink)]">
                <span>{t("成员角色", "Member role")}</span>
                <span className="tone-tabular">z=60</span>
              </div>
              {(
                [
                  { id: "maintainer", zh: "维护者", en: "Maintainer" },
                  { id: "viewer", zh: "仅查看", en: "Viewer" },
                  { id: "admin", zh: "管理员", en: "Admin" },
                ] as const
              ).map((item) => {
                const selected = modalRole === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selected}
                    onClick={() => {
                      setModalRole(item.id);
                      setActiveLayer("popover");
                    }}
                    className={[
                      "tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2 py-1 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                      selected
                        ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span>{t(item.zh, item.en)}</span>
                    {selected ? <Check size={12} strokeWidth={2} absoluteStrokeWidth /> : null}
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* z=70 Toast Notification */}
          <button
            type="button"
            aria-pressed={activeLayer === "toast"}
            onClick={() => setActiveLayer("toast")}
            style={{ zIndex: 70 }}
            className={[
              "tone-focus absolute right-3 bottom-14 flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left shadow-[var(--tone-shadow-popover)] transition-[opacity,box-shadow,border-color] sm:bottom-3",
              layerHighlight("toast"),
            ].join(" ")}
          >
            <Check
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="shrink-0 text-[var(--tone-success-ink)]"
            />
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("权限已更新", "Role updated")}
            </span>
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              z=70
            </span>
          </button>

          {/* z=80 Topmost Tooltip */}
          <button
            type="button"
            aria-pressed={activeLayer === "tooltip"}
            onClick={() => setActiveLayer("tooltip")}
            style={{ zIndex: 80 }}
            className={[
              "tone-focus absolute top-[52px] right-4 flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-1 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-md)] transition-[opacity,box-shadow,border-color]",
              layerHighlight("tooltip"),
            ].join(" ")}
          >
            <span>{t("已复制", "Copied")}</span>
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-normal">
              z=80
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="stacking-order"
        data-system-toc={t("层级与堆叠", "Layering & Z-Index")}
        className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("层级与堆叠", "Layering & Z-Index")}
        </h2>
        {controlBar}
        <SystemStageFrame id="stacking-order-stage">{stageContent}</SystemStageFrame>
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame id="stacking-order" label={t("层级顺序", "Stacking order")}>
        {stageContent}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 15. Icons & Symbols ("icons")                                              */
/* -------------------------------------------------------------------------- */

const ICON_SIZE_OPTIONS: readonly ToneIconSize[] = ["xs", "sm", "md", "lg", "xl"];

const SPECIMEN_ICONS = [
  { id: "search", icon: Search },
  { id: "bell", icon: Bell },
  { id: "command", icon: Command },
  { id: "settings", icon: Settings },
  { id: "send", icon: Send },
  { id: "bookmark", icon: Bookmark },
  { id: "heart", icon: Heart },
  { id: "folder", icon: Folder },
  { id: "terminal", icon: Terminal },
  { id: "lock", icon: Lock },
  { id: "shield", icon: ShieldCheck },
  { id: "layers", icon: Layers },
] as const;

function IconsTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const [iconSize, setIconSize] = React.useState<ToneIconSize>("md");
  const [iconWeight, setIconWeight] = React.useState<ToneIconWeight>("outline");
  const [activeNav, setActiveNav] = React.useState<"home" | "inbox" | "docs" | "settings">("inbox");
  const [mapQuery, setMapQuery] = React.useState("");

  const nativeEntries = React.useMemo(() => Object.entries(TONE_NATIVE_ICON_MAP), []);
  const filteredEntries = React.useMemo(() => {
    const q = mapQuery.trim().toLowerCase();
    if (!q) return nativeEntries;
    return nativeEntries.filter(
      ([key, m]) =>
        key.toLowerCase().includes(q) ||
        m.web.toLowerCase().includes(q) ||
        m.sfSymbol.toLowerCase().includes(q) ||
        m.materialSymbol.toLowerCase().includes(q)
    );
  }, [mapQuery, nativeEntries]);

  const tokens: SystemTokenItem[] = [
    {
      token: "TONE_ICON_STROKE",
      value: "1.5px (absolute)",
      note: t("任意尺寸都保持 1.5px 描边", "Constant 1.5px optical stroke at all sizes"),
    },
    {
      token: "TONE_ICON_SIZES",
      value: "12 / 14 / 16 / 20 / 24",
      note: t("xs · sm · md · lg · xl 五档尺寸", "Five locked scale stops (xs to xl)"),
    },
    {
      token: "weight: outline",
      value: "stroke only",
      note: t("常规静息态与次级操作", "Default rest state & secondary chrome"),
    },
    {
      token: "weight: duotone",
      value: "14% fill + stroke",
      note: t("当前导航项或图标高亮", "Active nav items & callout emblems"),
    },
    {
      token: "weight: filled",
      value: "solid currentColor",
      note: t("已收藏、已勾选等激活状态", "Starred, bookmarked & active confirmations"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl
            size="sm"
            value={iconSize}
            onChange={setIconSize}
            ariaLabel={t("图标尺寸", "Icon size")}
            options={ICON_SIZE_OPTIONS.map((sz) => ({
              value: sz,
              label: `${sz} · ${TONE_ICON_SIZES[sz]}`,
            }))}
          />
        </div>

        <ToneSegmentedControl
          size="sm"
          value={iconWeight}
          onChange={setIconWeight}
          ariaLabel={t("图标权重", "Icon weight")}
          options={[
            { value: "outline", label: "Outline" },
            { value: "duotone", label: "Duotone" },
            { value: "filled", label: "Filled" },
          ]}
        />
      </SystemControlBar>

      {/* Sidebar + toolbar + buttons */}
      <SystemStageFrame id="icon-specimens" label={t("图标", "Icons")}>
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Mini Sidebar Nav */}
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-sidebar)] p-2.5 shadow-[var(--tone-shadow-xs)] lg:col-span-4">
            <div className="mb-2 px-2 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
              {t("侧栏导航", "Sidebar")}
            </div>
            <div className="space-y-1">
              {(
                [
                  { id: "home", icon: Home, zh: "概览", en: "Overview" },
                  { id: "inbox", icon: Inbox, zh: "收件箱", en: "Inbox" },
                  { id: "docs", icon: FileText, zh: "设计规范", en: "Specs" },
                  {
                    id: "settings",
                    icon: Settings,
                    zh: "偏好设置",
                    en: "Settings",
                  },
                ] as const
              ).map((item) => {
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={[
                      "tone-focus flex w-full cursor-pointer items-center gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                      active
                        ? "tone-nav-item-active"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <ToneIcon
                      icon={item.icon}
                      size={iconSize}
                      weight={
                        active ? (iconWeight === "outline" ? "duotone" : iconWeight) : iconWeight
                      }
                      className={
                        active ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-muted)]"
                      }
                    />
                    <span className="truncate">{t(item.zh, item.en)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: toolbar + action buttons + glyph grid */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-8">
            <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
              {/* Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-3">
                <div className="flex items-center gap-1">
                  {[
                    {
                      id: "tb-search",
                      icon: Search,
                      label: t("搜索", "Search"),
                    },
                    {
                      id: "tb-bell",
                      icon: Bell,
                      label: t("通知", "Notifications"),
                    },
                    {
                      id: "tb-refresh",
                      icon: RefreshCw,
                      label: t("刷新", "Refresh"),
                    },
                    {
                      id: "tb-download",
                      icon: Download,
                      label: t("导出", "Export"),
                    },
                  ].map((tb) => (
                    <button
                      key={tb.id}
                      type="button"
                      aria-label={tb.label}
                      onClick={() => copy(tb.id, tb.label)}
                      className="tone-focus tone-touch-target inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-transparent text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border)] hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
                    >
                      <ToneIcon icon={tb.icon} size={iconSize} weight={iconWeight} />
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <ToneButton
                    size="sm"
                    variant="secondary"
                    className="min-w-[96px]"
                    onClick={() =>
                      copy(
                        "icon-cmd",
                        `<ToneIcon icon={Command} size="${iconSize}" weight="${iconWeight}" />`
                      )
                    }
                  >
                    <ToneIcon icon={Command} size={iconSize} weight={iconWeight} />
                    <span>
                      {copiedKey === "icon-cmd" ? t("已复制", "Copied") : t("命令", "Command")}
                    </span>
                  </ToneButton>
                  <ToneButton
                    size="sm"
                    variant="primary"
                    className="min-w-[104px]"
                    onClick={() =>
                      copy(
                        "icon-new",
                        `<ToneIcon icon={Plus} size="${iconSize}" weight="${iconWeight}" />`
                      )
                    }
                  >
                    <ToneIcon icon={Plus} size={iconSize} weight={iconWeight} />
                    <span>
                      {copiedKey === "icon-new" ? t("已复制", "Copied") : t("新建项目", "New Item")}
                    </span>
                  </ToneButton>
                </div>
              </div>

              {/* Icon grid — Chromeless on solid surface (no boxed icon clutter) */}
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                {SPECIMEN_ICONS.map((entry) => {
                  const glyphKey = `glyph-${entry.id}`;
                  const copied = copiedKey === glyphKey;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => copy(glyphKey, entry.id)}
                      className="tone-focus flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] bg-transparent py-2.5 text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
                    >
                      <ToneIcon icon={entry.icon} size={iconSize} weight={iconWeight} />
                      <span className="max-w-full truncate px-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {copied ? t("已复制", "Copied") : entry.id}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* Cross-platform icon map */}
      <SystemStageFrame
        id="icon-map"
        label={t("图标对照", "Icon map")}
        actions={
          <div className="w-full sm:w-56">
            <ToneInput
              locale={locale}
              size="sm"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder={t("过滤 Lucide / SF / Material...", "Filter Lucide / SF / Material...")}
              aria-label={t("搜索跨端图标映射", "Search cross-platform icon map")}
              leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              clearable
              onClear={() => setMapQuery("")}
            />
          </div>
        }
      >
        <div className="tone-scrollbar max-h-[300px] overflow-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <table className="w-full min-w-[460px] border-collapse text-left text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <thead className="sticky top-0 bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
              <tr className="border-b border-[var(--tone-border-subtle)]">
                <th className="px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium">
                  Web (Lucide)
                </th>
                <th className="px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium">
                  iOS (SF Symbols)
                </th>
                <th className="px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium">
                  Android (Material)
                </th>
                <th className="w-10 px-2 py-2.5 text-right font-medium">
                  <span className="sr-only">{t("复制", "Copy")}</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--tone-border-subtle)] font-mono">
              {filteredEntries.length > 0 ? (
                filteredEntries.map(([key, map]) => {
                  const rowKey = `icon-map-${key}`;
                  const copied = copiedKey === rowKey;
                  return (
                    <tr
                      key={key}
                      tabIndex={0}
                      role="button"
                      onClick={() =>
                        copy(rowKey, `${map.web} | ${map.sfSymbol} | ${map.materialSymbol}`)
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          copy(rowKey, `${map.web} | ${map.sfSymbol} | ${map.materialSymbol}`);
                        }
                      }}
                      className="tone-focus cursor-pointer transition-colors hover:bg-[var(--tone-bg-hover)]"
                    >
                      <td className="px-3 py-2.5 font-medium text-[var(--tone-ink)]">{map.web}</td>
                      <td className="px-3 py-2.5 text-[var(--tone-ink-secondary)]">
                        {map.sfSymbol}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--tone-ink-muted)]">
                        {map.materialSymbol}
                      </td>
                      <td className="px-2 py-2.5 text-right text-[var(--tone-ink-faint)]">
                        {copied ? (
                          <Check
                            size={13}
                            strokeWidth={2}
                            absoluteStrokeWidth
                            className="inline text-[var(--tone-accent)]"
                          />
                        ) : (
                          <Copy
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="inline"
                          />
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center font-sans">
                    <div className="flex flex-col items-center gap-2.5">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(
                          "未找到匹配 “{mapQuery}” 的图标映射",
                          'No icon mapping matches "{mapQuery}"',
                          { mapQuery }
                        )}
                      </span>
                      <ToneButton size="xs" variant="secondary" onClick={() => setMapQuery("")}>
                        {t("清除筛选", "Clear filter")}
                      </ToneButton>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 16. Writing & Format ("writing")                                           */
/* -------------------------------------------------------------------------- */

const NUMBER_PRESETS = [
  {
    id: "neg",
    raw: "-1284.5",
    labelZh: "负数 −1,284.5",
    labelEn: "Negative −1,284.5",
  },
  {
    id: "wan",
    raw: "128400",
    labelZh: "紧凑 12.8万",
    labelEn: "Compact 128.4K",
  },
  {
    id: "yi",
    raw: "428000000",
    labelZh: "超大数 4.3亿",
    labelEn: "Large 428M",
  },
  {
    id: "empty",
    raw: "",
    labelZh: "空值 → —",
    labelEn: "Empty / NaN → —",
  },
] as const;

function WritingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-foundations", locale);
  const [rawNum, setRawNum] = React.useState("-1284.5");
  const [fmtLocale, setFmtLocale] = React.useState<Locale>(locale);
  const [compact, setCompact] = React.useState(false);
  const [currencyMode, setCurrencyMode] = React.useState<"none" | "CNY" | "USD">("none");
  const [calibrated, setCalibrated] = React.useState(false);
  const [verbFeedback, setVerbFeedback] = React.useState<string | null>(null);

  React.useEffect(() => {
    setFmtLocale(locale);
  }, [locale]);

  const parsedNum = React.useMemo(() => {
    const trimmed = rawNum.trim();
    if (!trimmed) return null;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : Number.NaN;
  }, [rawNum]);

  const formattedOutput = formatToneNumber(parsedNum, {
    locale: fmtLocale,
    compact,
    currency: currencyMode === "none" ? undefined : currencyMode,
  });

  const counterpartCurrency = formatToneNumber(parsedNum, {
    locale: fmtLocale,
    compact,
    currency: fmtLocale === "zh" ? "CNY" : "USD",
  });

  const hasTrueMinus = formattedOutput.includes("\u2212");
  const isFallbackDash = formattedOutput === "—";

  const tokens: SystemTokenItem[] = [
    {
      token: "formatToneNumber()",
      value: "locale · compact · currency",
      note: t(
        "内置标准减号、空值占位与中英文缩写",
        "True minus, em-dash fallback & compact scales"
      ),
    },
    {
      token: "U+2212 (−)",
      value: "True Minus",
      note: t("负数采用标准排印减号 U+2212", "Typographic true minus for negatives"),
    },
    {
      token: "U+2014 (—)",
      value: "Em-Dash Fallback",
      note: t("null / undefined / NaN 统一显示 —", "Unified fallback for missing values"),
    },
    {
      token: "zh: 万 / 亿 · en: K / M",
      value: "Localized Compact",
      note: t("按语言切换万/亿与 K/M", "Locale-aware compact magnitude tiers"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      {/* Empty state & error alert (Single Primary CTA in this section) */}
      <SystemStageFrame id="interface-copy" label={t("界面文案", "Interface copy")}>
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Real ToneEmptyState */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
            <ToneEmptyState
              compact
              illustration="empty"
              title={t("还没有访问密钥", "No API keys yet")}
              description={t(
                "创建一把密钥，就能把这台机器接到当前工作区。",
                "Create a key to connect this machine to the workspace."
              )}
              action={
                <ToneButton
                  size="sm"
                  variant="primary"
                  onClick={() =>
                    setVerbFeedback(t("正在创建新的 API 密钥…", "Creating a new API key…"))
                  }
                >
                  <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("创建 API 密钥", "Create API key")}</span>
                </ToneButton>
              }
              className="h-full"
            />
          </div>

          {/* Right: Actionable error alert with reversible fix */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <ToneAlert
              locale={locale}
              tone={calibrated ? "success" : "destructive"}
              title={
                calibrated
                  ? t("对比度已调到 4.7:1，可以发布", "Contrast is now 4.7:1—ready to publish")
                  : t("这个主题还不能发布", "This theme can’t be published yet")
              }
              action={
                <ToneButton
                  size="xs"
                  variant={calibrated ? "secondary" : "destructive"}
                  onClick={() => setCalibrated((v) => !v)}
                >
                  {calibrated
                    ? t("改回原来的颜色", "Restore old color")
                    : t("自动加深主色", "Darken accent")}
                </ToneButton>
              }
            >
              {calibrated ? (
                <span>
                  {t(
                    "主色已调到 #A84710，正文和按钮文字都达到 WCAG AA。",
                    "Accent set to #A84710; body and button text now pass WCAG AA."
                  )}
                </span>
              ) : (
                <span>
                  {t(
                    "主色 #C25A1E 在浅色背景上的对比度只有 2.8:1，低于 4.5:1 的下限，正文会看不清。",
                    "Accent #C25A1E has only 2.8:1 contrast on light canvas, below the 4.5:1 minimum."
                  )}
                </span>
              )}
            </ToneAlert>
          </div>
        </div>
      </SystemStageFrame>

      {/* Button wording pairs — Dedicated Stage (Secondary Left, Primary/Destructive Right, Zero Nested Sub-Cards) */}
      <SystemStageFrame
        id="button-wording"
        label={t("按钮措辞", "Button wording")}
        actions={
          verbFeedback ? (
            <span
              aria-live="polite"
              className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]"
            >
              {verbFeedback}
            </span>
          ) : undefined
        }
      >
        <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("删除与移除", "Delete vs Remove")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() =>
                  setVerbFeedback(t("已从列表移除，项目还在", "Removed from list, project kept"))
                }
              >
                {t("移除成员", "Remove")}
              </ToneButton>
              <ToneButton
                size="xs"
                variant="destructive"
                onClick={() =>
                  setVerbFeedback(t("项目已删除，无法恢复", "Project deleted—cannot be undone"))
                }
              >
                <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("删除项目", "Delete")}</span>
              </ToneButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("保存与应用", "Save vs Apply")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() =>
                  setVerbFeedback(t("筛选已应用，未保存", "Filter applied, not saved"))
                }
              >
                {t("应用筛选", "Apply")}
              </ToneButton>
              <ToneButton
                size="xs"
                variant="primary"
                onClick={() => setVerbFeedback(t("已保存，对所有人生效", "Saved for everyone"))}
              >
                {t("保存变更", "Save")}
              </ToneButton>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* Number formatting playground */}
      <SystemStageFrame
        id="number-format"
        label={t("数字格式", "Number format")}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <ToneSegmentedControl
              size="sm"
              value={fmtLocale}
              onChange={setFmtLocale}
              ariaLabel={t("数字格式化语言", "Number format locale")}
              options={[
                { value: "zh", label: "中文 (万/亿)" },
                { value: "en", label: "EN (K/M)" },
              ]}
            />
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="min-w-[180px] flex-1">
              <ToneInput
                locale={locale}
                size="sm"
                value={rawNum}
                onChange={(e) => setRawNum(e.target.value)}
                placeholder={t("输入任意数字", "Enter a number")}
                aria-label={t("待格式化数值", "Number to format")}
                clearable
                onClear={() => setRawNum("")}
              />
            </div>
            <ToneSwitch
              checked={compact}
              onCheckedChange={setCompact}
              label={t("紧凑单位", "Compact")}
            />
            <ToneSegmentedControl
              size="sm"
              value={currencyMode}
              onChange={setCurrencyMode}
              ariaLabel={t("货币格式", "Currency format")}
              options={[
                { value: "none", label: t("纯数字", "Plain") },
                { value: "CNY", label: "¥ CNY" },
                { value: "USD", label: "$ USD" },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {NUMBER_PRESETS.map((p) => {
              const active = rawNum.trim() === p.raw;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRawNum(p.raw);
                    if (p.id === "wan" || p.id === "yi") setCompact(true);
                    if (p.id === "neg") setCompact(false);
                  }}
                  className={[
                    "tone-focus tone-tabular tone-touch-target cursor-pointer rounded-[var(--tone-radius-pill)] px-3 py-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors",
                    active
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)] ring-1 ring-[var(--tone-accent)]"
                      : "bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {t(p.labelZh, p.labelEn)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("标准输出", "Formatted output")}</span>
                <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {hasTrueMinus
                    ? "U+2212 True Minus"
                    : isFallbackDash
                      ? "U+2014 Em-Dash"
                      : compact
                        ? fmtLocale === "zh"
                          ? "万 / 亿"
                          : "K / M / B"
                        : "tabular-nums"}
                </span>
              </div>
              <div className="tone-tabular mt-2 text-2xl font-semibold tracking-tight break-words text-[var(--tone-ink)]">
                {formattedOutput}
              </div>
            </div>

            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{t("双语与紧凑换算", "Bilingual & compact")}</span>
                <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                  {fmtLocale === "zh" ? "en-US" : "zh-CN"}
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
                <div className="flex items-center justify-between gap-2 text-[var(--tone-ink-secondary)]">
                  <span>{t("对应语言", "Counterpart locale")}</span>
                  <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                    {formatToneNumber(parsedNum, {
                      locale: fmtLocale === "zh" ? "en" : "zh",
                      compact,
                      currency: currencyMode === "none" ? undefined : currencyMode,
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[var(--tone-ink-secondary)]">
                  <span>{t("货币格式", "Currency format")}</span>
                  <span className="tone-tabular font-medium text-[var(--tone-ink)]">
                    {counterpartCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Group Router Export                                                        */
/* -------------------------------------------------------------------------- */

export function FoundationsCraftGroupTopic({
  slug,
  locale,
  embedded: _embedded,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "shape":
      return (
        <ShapeTopic locale={locale}>
          <ElevationTopic locale={locale} embedded>
            <LayeringTopic locale={locale} embedded />
          </ElevationTopic>
        </ShapeTopic>
      );
    case "materials":
      return <MaterialsTopic locale={locale} />;
    case "icons":
      return <IconsTopic locale={locale} />;
    case "writing":
      return <WritingTopic locale={locale} />;
    default:
      return null;
  }
}
