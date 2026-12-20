import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import {
  isToneSoundEnabled,
  setToneSoundEnabled,
  type ToneSoundKind,
  triggerToneSound,
} from "@registry/systems/brands/tone/modules/format";
import { ToneSlideToConfirm } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  resolveToneTransition,
  TONE_INSTANT_TRANSITION,
  TONE_PAGE_TRAVEL,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_FLUID,
  TONE_SPRING_TACTILE,
  type ToneMotionMode,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneCombobox } from "@registry/systems/brands/tone/modules/ui/combobox";
import { ToneContextMenu } from "@registry/systems/brands/tone/modules/ui/context-menu";
import { ToneDatePicker } from "@registry/systems/brands/tone/modules/ui/date-picker";
import {
  ToneDropdownMenu,
  type ToneDropdownMenuItem,
} from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneNumberField } from "@registry/systems/brands/tone/modules/ui/number-field";
import {
  TonePageTransition,
  type TonePageTransitionKind,
} from "@registry/systems/brands/tone/modules/ui/page-transition";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSkeleton } from "@registry/systems/brands/tone/modules/ui/skeleton";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSplitButton } from "@registry/systems/brands/tone/modules/ui/split-button";
import {
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
} from "@registry/systems/brands/tone/modules/ui/stateful-button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTimePicker } from "@registry/systems/brands/tone/modules/ui/time-picker";
import {
  ToneTreeSelect,
  type ToneTreeSelectNode,
} from "@registry/systems/brands/tone/modules/ui/tree-select";
import type { Locale } from "@tonenote/core";
import {
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Bookmark,
  Check,
  ChevronDown,
  Copy,
  Edit3,
  GripVertical,
  Heart,
  MoreHorizontal,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import * as React from "react";
import { MotionFirstFrameLab, MotionGuardrailsLab } from "@/components/system/motion-lab-panels";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

function StableToggleLabel({
  active,
  activeLabel,
  inactiveLabel,
}: {
  active: boolean;
  activeLabel: React.ReactNode;
  inactiveLabel: React.ReactNode;
}) {
  return (
    <span className="inline-grid place-items-center">
      <span
        className={active ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}
        aria-hidden={!active || undefined}
      >
        {activeLabel}
      </span>
      <span
        className={!active ? "[grid-area:1/1]" : "invisible [grid-area:1/1]"}
        aria-hidden={active || undefined}
      >
        {inactiveLabel}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* 17. Interaction States ("states")                                          */
/* -------------------------------------------------------------------------- */

type StateFlag =
  | "disabled"
  | "loading"
  | "error"
  | "active"
  | "focus-visible"
  | "selected"
  | "hover"
  | "rest";

const STATE_PRECEDENCE: ReadonlyArray<{
  rank: number;
  id: StateFlag;
  zh: string;
  en: string;
  spec: string;
}> = [
  {
    rank: 1,
    id: "disabled",
    zh: "禁用",
    en: "Disabled",
    spec: "opacity 0.45 · blocks events",
  },
  {
    rank: 2,
    id: "loading",
    zh: "加载中",
    en: "Loading",
    spec: "aria-busy · Δwidth = 0px",
  },
  {
    rank: 3,
    id: "error",
    zh: "报错",
    en: "Error",
    spec: "--tone-danger + inline msg",
  },
  {
    rank: 4,
    id: "active",
    zh: "按下",
    en: "Pressed",
    spec: "scale(0.98) + bevel-pressed",
  },
  {
    rank: 5,
    id: "focus-visible",
    zh: "键盘焦点",
    en: "Focus",
    spec: "--tone-shadow-focus",
  },
  {
    rank: 6,
    id: "selected",
    zh: "选中",
    en: "Selected",
    spec: "--tone-bg-selected",
  },
  {
    rank: 7,
    id: "hover",
    zh: "悬停",
    en: "Hover",
    spec: "@media (hover: hover)",
  },
  {
    rank: 8,
    id: "rest",
    zh: "静息",
    en: "Rest",
    spec: "default neutral chrome",
  },
];

const PARITY_TREE_NODES: ReadonlyArray<ToneTreeSelectNode> = [
  {
    value: "foundations",
    label: "Foundations",
    children: [
      { value: "tokens-color", label: "Color Tokens" },
      { value: "tokens-elevation", label: "Elevation" },
    ],
  },
  {
    value: "controls",
    label: "Controls",
    children: [
      { value: "controls-fields", label: "Form Fields" },
      { value: "controls-actions", label: "Action Buttons" },
    ],
  },
];

const DEFAULT_SIM_FLAGS: Record<Exclude<StateFlag, "rest">, boolean> = {
  disabled: false,
  loading: false,
  error: true,
  active: false,
  "focus-visible": true,
  selected: false,
  hover: true,
};

function StatesTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-interaction", locale);
  const [lockedBusy, setLockedBusy] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  // Family Parity Matrix interactive state (8 size="md" fields + 3 secondary buttons)
  const [parityText, setParityText] = React.useState("Tone UI");
  const [paritySelect, setParitySelect] = React.useState("sand");
  const [parityCombo, setParityCombo] = React.useState("obsidian");
  const [parityDate, setParityDate] = React.useState("2026-04-16");
  const [parityTime, setParityTime] = React.useState("09:30");
  const [parityNumber, setParityNumber] = React.useState(24);
  const [parityTree, setParityTree] = React.useState("tokens-color");
  const [parityBtnStatus, setParityBtnStatus] = React.useState<ToneStatefulButtonStatus>("idle");
  const parityBtnTimersRef = React.useRef<number[]>([]);

  // State-priority override simulator flags
  const [simFlags, setSimFlags] =
    React.useState<Record<Exclude<StateFlag, "rest">, boolean>>(DEFAULT_SIM_FLAGS);

  const simFlagsModified = React.useMemo(
    () =>
      (Object.keys(DEFAULT_SIM_FLAGS) as Array<Exclude<StateFlag, "rest">>).some(
        (key) => simFlags[key] !== DEFAULT_SIM_FLAGS[key]
      ),
    [simFlags]
  );

  const winningState: StateFlag = React.useMemo(() => {
    for (const item of STATE_PRECEDENCE) {
      if (item.id === "rest") return "rest";
      if (simFlags[item.id]) return item.id;
    }
    return "rest";
  }, [simFlags]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      for (const id of parityBtnTimersRef.current) window.clearTimeout(id);
    };
  }, []);

  const triggerWidthLocked = () => {
    setLockedBusy(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLockedBusy(false), 1400);
  };

  const triggerParityStateful = () => {
    if (parityBtnStatus === "loading") return;
    for (const id of parityBtnTimersRef.current) window.clearTimeout(id);
    parityBtnTimersRef.current = [];
    setParityBtnStatus("loading");
    const t1 = window.setTimeout(() => {
      setParityBtnStatus("success");
      const t2 = window.setTimeout(() => setParityBtnStatus("idle"), 1400);
      parityBtnTimersRef.current.push(t2);
    }, 850);
    parityBtnTimersRef.current.push(t1);
  };

  const toggleFlag = (id: Exclude<StateFlag, "rest">) => {
    setSimFlags((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tokens: SystemTokenItem[] = [
    {
      token: "--tone-bg-hover",
      value: "neutral 4% tint",
      note: t("仅在 @media (hover: hover) 指针设备触发", "Scoped to hover-capable pointers"),
    },
    {
      token: "--tone-bg-selected",
      value: "accent 9% / 14%",
      note: t("列表行、选项卡、多选高亮底色", "Selected rows, tabs & active chips"),
    },
    {
      token: "--tone-shadow-focus",
      value: "2px gap + 2px ring",
      note: t("键盘 :focus-visible 双层焦点环", "Double-ring keyboard focus indicator"),
    },
    {
      token: "--tone-bevel-pressed",
      value: "inset 1.5px shadow",
      note: t("按下时轻微下沉并缩至 98%", "Active tactile detent + scale(0.98)"),
    },
    {
      token: "--tone-danger",
      value: "Semantic error token",
      note: t("校验错误态描边与提示语", "Error border & inline message ink"),
      swatch: "var(--tone-danger)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      {/* Family Parity Matrix — Pixel-Locked Form Fields & Secondary Action Siblings */}
      <SystemStageFrame
        id="family-parity-matrix"
        label={t("同家族像素齐整度验收台", "Family Parity Matrix")}
      >
        <div className="min-w-0 space-y-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                {t("表单输入", "Form fields")}
              </span>
              <span className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                h: --tone-control-h-md · r: --tone-radius-md
              </span>
            </div>

            <div
              data-parity-matrix="fields"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneInput
                </span>
                <ToneInput
                  size="md"
                  locale={locale}
                  value={parityText}
                  onChange={(e) => setParityText(e.target.value)}
                  placeholder={t("输入项目名", "Project name")}
                  aria-label={t("文本输入框", "Text input")}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneSelect
                </span>
                <ToneSelect
                  size="md"
                  locale={locale}
                  value={paritySelect}
                  onValueChange={setParitySelect}
                  ariaLabel={t("画布选择", "Canvas selector")}
                  options={[
                    { value: "sand", label: t("纯白默认", "Pure Neutral") },
                    { value: "canvas", label: t("暖沙画布", "Warm Sand") },
                    { value: "obsidian", label: t("墨黑工作台", "Obsidian Dark") },
                  ]}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneCombobox
                </span>
                <ToneCombobox
                  size="md"
                  locale={locale}
                  value={parityCombo}
                  onChange={(next) =>
                    setParityCombo(typeof next === "string" ? next : (next[0] ?? "obsidian"))
                  }
                  placeholder={t("选择主题", "Choose accent")}
                  options={[
                    { value: "obsidian", label: t("墨黑 Obsidian", "Obsidian") },
                    { value: "terracotta", label: t("赤陶 Terracotta", "Terracotta") },
                    { value: "cobalt", label: t("钴蓝 Cobalt", "Cobalt") },
                  ]}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneDatePicker
                </span>
                <ToneDatePicker
                  size="md"
                  locale={locale}
                  value={parityDate}
                  onChange={setParityDate}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneTimePicker
                </span>
                <ToneTimePicker
                  size="md"
                  locale={locale}
                  value={parityTime}
                  onChange={setParityTime}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneNumberField
                </span>
                <ToneNumberField
                  size="md"
                  locale={locale}
                  value={parityNumber}
                  onValueChange={(next) => setParityNumber(next ?? 0)}
                  min={0}
                  max={120}
                  aria-label={t("数值输入框", "Number field")}
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneTreeSelect
                </span>
                <ToneTreeSelect
                  size="md"
                  locale={locale}
                  nodes={PARITY_TREE_NODES}
                  value={parityTree}
                  onChange={(next) =>
                    setParityTree(typeof next === "string" ? next : (next[0] ?? "tokens-color"))
                  }
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                  ToneColorPicker
                </span>
                <ToneColorPicker
                  size="md"
                  locale={locale}
                  aria-label={t("取色器", "Color picker")}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                {t("动作按钮", "Action buttons")}
              </span>
            </div>

            <div data-parity-matrix="buttons" className="flex flex-wrap items-center gap-3">
              <div data-parity-btn="secondary">
                <ToneButton variant="secondary" size="md">
                  {t("保存", "Save")}
                </ToneButton>
              </div>
              <div data-parity-btn="secondary">
                <ToneSplitButton
                  variant="secondary"
                  size="md"
                  locale={locale}
                  items={[
                    { id: "copy", label: t("复制配置", "Copy config") },
                    { id: "export", label: t("导出 JSON", "Export JSON") },
                  ]}
                >
                  {t("发布变更", "Publish")}
                </ToneSplitButton>
              </div>
              <div data-parity-btn="secondary">
                <ToneStatefulButton
                  variant="secondary"
                  size="md"
                  locale={locale}
                  status={parityBtnStatus}
                  idleLabel={t("校验一致", "Verify parity")}
                  loadingLabel={t("校验中...", "Verifying...")}
                  successLabel={t("已对齐", "Aligned")}
                  onClick={triggerParityStateful}
                />
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* Live Width-Locked Loading + Real 8-State Control Matrix */}
      <SystemStageFrame
        id="state-matrix"
        label={t("状态矩阵", "State matrix")}
        actions={
          <ToneButton size="sm" variant="primary" loading={lockedBusy} onClick={triggerWidthLocked}>
            {t("演示加载", "Preview loading")}
          </ToneButton>
        }
      >
        <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <thead>
              <tr className="border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
                <th className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2.5 font-medium whitespace-nowrap">
                  {t("状态", "State")}
                </th>
                <th className="px-3 py-2.5 font-medium">ToneButton</th>
                <th className="px-3 py-2.5 font-medium">ToneInput</th>
                <th className="px-3 py-2.5 font-medium">{t("列表行", "List Row")}</th>
                <th className="px-3 py-2.5 font-medium">ToneSwitch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--tone-border-subtle)]">
              {/* 1. Rest */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                  {t("静息", "Rest")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton size="xs" variant="secondary">
                    {t("保存", "Save")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="tone-ui"
                    aria-label={t("静息态输入框", "Rest input")}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div className="rounded-[var(--tone-radius-md)] border border-transparent px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {t("设计变量规范", "Design tokens")}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch defaultChecked={false} ariaLabel={t("静息态开关", "Rest switch")} />
                </td>
              </tr>

              {/* 2. Hover */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                  {t("悬停", "Hover")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    className="!border-[var(--tone-border-hover)] !bg-[var(--tone-bg-hover)]"
                  >
                    {t("保存", "Save")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="tone-ui"
                    aria-label={t("悬停态输入框", "Hover input")}
                    className="!border-[var(--tone-border-hover)]"
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    {t("设计变量规范", "Design tokens")}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch defaultChecked={false} ariaLabel={t("悬停态开关", "Hover switch")} />
                </td>
              </tr>

              {/* 3. Selected */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-accent-ink)]">
                  {t("选中", "Selected")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton size="xs" variant="accent">
                    {t("已选中", "Selected")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="tone-ui"
                    aria-label={t("选中态输入框", "Selected input")}
                    className="!border-[var(--tone-accent)] !bg-[var(--tone-bg-selected)]"
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    <span>{t("设计变量规范", "Design tokens")}</span>
                    <Check
                      size={12}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      className="text-[var(--tone-accent)]"
                    />
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch defaultChecked ariaLabel={t("选中态开关", "Selected switch")} />
                </td>
              </tr>

              {/* 4. Focus-Visible */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                  {t("键盘焦点", "Focus")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    style={{ boxShadow: "var(--tone-shadow-focus)" }}
                  >
                    {t("焦点", "Focused")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="tone-ui"
                    aria-label={t("焦点态输入框", "Focus input")}
                    style={{
                      boxShadow: "var(--tone-shadow-input-focus)",
                      borderColor: "var(--tone-accent)",
                    }}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div
                    style={{ boxShadow: "var(--tone-shadow-focus)" }}
                    className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
                  >
                    {t("设计变量规范", "Design tokens")}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <span
                    style={{ boxShadow: "var(--tone-shadow-focus)" }}
                    className="inline-flex rounded-[var(--tone-radius-pill)]"
                  >
                    <ToneSwitch defaultChecked ariaLabel={t("焦点态开关", "Focus switch")} />
                  </span>
                </td>
              </tr>

              {/* 5. Active */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                  {t("按下", "Active")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton
                    size="xs"
                    variant="primary"
                    style={{
                      transform: "scale(0.98)",
                      boxShadow: "var(--tone-bevel-pressed)",
                    }}
                  >
                    {t("按压中", "Pressed")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="editing..."
                    aria-label={t("按下态输入框", "Active input")}
                    className="!border-[var(--tone-ink)]"
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div className="scale-[0.99] rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-active)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("设计变量规范", "Design tokens")}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch defaultChecked ariaLabel={t("按下态开关", "Active switch")} />
                </td>
              </tr>

              {/* 6. Error */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-danger-ink)]">
                  {t("报错", "Error")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton size="xs" variant="destructive">
                    {t("重试", "Retry")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value="invalid@"
                    error
                    aria-label={t("报错态输入框", "Error input")}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <ToneBadge tone="destructive">
                    {t("校验失败：路径冲突", "Invalid path conflict")}
                  </ToneBadge>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch aria-invalid="true" ariaLabel={t("报错态开关", "Error switch")} />
                </td>
              </tr>

              {/* 7. Loading */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink)]">
                  {t("加载中", "Loading")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton size="xs" variant="primary" loading>
                    {t("保存", "Save")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    readOnly
                    value={t("校验中...", "Checking...")}
                    aria-label={t("加载态输入框", "Loading input")}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <span
                      aria-hidden="true"
                      className="tone-spinner size-2.5 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
                    />
                    <span>{t("同步中...", "Syncing...")}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch disabled checked ariaLabel={t("加载态开关", "Loading switch")} />
                </td>
              </tr>

              {/* 8. Disabled */}
              <tr>
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold whitespace-nowrap text-[var(--tone-ink-muted)]">
                  {t("禁用", "Disabled")}
                </td>
                <td className="px-3 py-2.5">
                  <ToneButton size="xs" variant="secondary" disabled>
                    {t("已禁用", "Disabled")}
                  </ToneButton>
                </td>
                <td className="px-3 py-2.5">
                  <ToneInput
                    locale={locale}
                    size="sm"
                    disabled
                    value="read-only"
                    aria-label={t("禁用态输入框", "Disabled input")}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <div
                    aria-disabled="true"
                    className="cursor-not-allowed rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-disabled)]"
                  >
                    {t("无权限查看", "Restricted item")}
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <ToneSwitch disabled ariaLabel={t("禁用态开关", "Disabled switch")} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </SystemStageFrame>

      <SystemStageFrame
        id="state-priority"
        label={t("优先级", "Priority")}
        actions={
          simFlagsModified ? (
            <button
              type="button"
              onClick={() => setSimFlags(DEFAULT_SIM_FLAGS)}
              className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("重置", "Reset")}</span>
            </button>
          ) : null
        }
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-7">
            {STATE_PRECEDENCE.filter((s) => s.id !== "rest").map((st) => {
              const key = st.id as Exclude<StateFlag, "rest">;
              const on = simFlags[key];
              const isWinner = winningState === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleFlag(key)}
                  className={[
                    "tone-focus flex min-h-[44px] cursor-pointer flex-col justify-between gap-1 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left transition-colors",
                    isWinner
                      ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-accent)]/40"
                      : on
                        ? "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-hover)]",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                      {st.rank}
                    </span>
                    <Check
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className={
                        isWinner
                          ? "text-[var(--tone-accent)]"
                          : on
                            ? "text-[var(--tone-ink)]"
                            : "text-transparent"
                      }
                    />
                  </div>
                  <div
                    className={[
                      "truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium",
                      isWinner || on ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]",
                    ].join(" ")}
                  >
                    {t(st.zh, st.en)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Resolved Live Target Controls */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="font-medium text-[var(--tone-ink-secondary)]">
                {t("生效状态", "Resolved")}
              </span>
              <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
                {winningState}
              </code>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ToneButton
                size="sm"
                variant={
                  winningState === "error"
                    ? "destructive"
                    : winningState === "selected"
                      ? "accent"
                      : winningState === "active"
                        ? "primary"
                        : "secondary"
                }
                disabled={winningState === "disabled"}
                loading={winningState === "loading"}
                style={
                  winningState === "focus-visible"
                    ? { boxShadow: "var(--tone-shadow-focus)" }
                    : winningState === "active"
                      ? {
                          transform: "scale(0.98)",
                          boxShadow: "var(--tone-bevel-pressed)",
                        }
                      : undefined
                }
                className={
                  winningState === "hover"
                    ? "!border-[var(--tone-border-hover)] !bg-[var(--tone-bg-hover)]"
                    : ""
                }
              >
                {t("保存", "Save")}
              </ToneButton>

              <div className="min-w-[140px] flex-1">
                <ToneInput
                  locale={locale}
                  size="sm"
                  readOnly
                  value={t("设计变量规范", "Design tokens")}
                  aria-label={t("叠加后的输入框", "Resolved state input")}
                  disabled={winningState === "disabled"}
                  error={winningState === "error"}
                  style={
                    winningState === "focus-visible"
                      ? {
                          boxShadow: "var(--tone-shadow-input-focus)",
                          borderColor: "var(--tone-accent)",
                        }
                      : undefined
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-10 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 26 · Loading Strategies (加载策略)
 * ========================================================================== */

function LoadingTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-interaction", locale);

  // 1. Optimistic UI (<150ms)
  const [starred, setStarred] = React.useState(false);
  const [starCount, setStarCount] = React.useState(128);
  const [simulateRollback, setSimulateRollback] = React.useState(false);
  const [rollbackMsg, setRollbackMsg] = React.useState<string | null>(null);
  const optimisticTimer = React.useRef<number | null>(null);

  // 2. Width-locked button (150ms-3s)
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [btnSavedCount, setBtnSavedCount] = React.useState(0);
  const [draftSaved, setDraftSaved] = React.useState(false);
  const btnTimer = React.useRef<number | null>(null);

  // 3. Isomorphic Skeleton (zero CLS)
  const [skeletonMode, setSkeletonMode] = React.useState(false);
  const skelTimer = React.useRef<number | null>(null);

  // 4. Quantifiable progress (>3s)
  const [progress, setProgress] = React.useState(64);
  const [runningExport, setRunningExport] = React.useState(false);
  const [exportCanceled, setExportCanceled] = React.useState(false);
  const progressTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (optimisticTimer.current) window.clearTimeout(optimisticTimer.current);
      if (btnTimer.current) window.clearTimeout(btnTimer.current);
      if (skelTimer.current) window.clearTimeout(skelTimer.current);
      if (progressTimer.current) window.clearInterval(progressTimer.current);
    };
  }, []);

  const handleToggleStar = () => {
    if (optimisticTimer.current) window.clearTimeout(optimisticTimer.current);
    setRollbackMsg(null);
    const prevStarred = starred;
    const prevCount = starCount;
    const nextStarred = !prevStarred;
    setStarred(nextStarred);
    setStarCount(prevCount + (nextStarred ? 1 : -1));

    if (simulateRollback) {
      optimisticTimer.current = window.setTimeout(() => {
        setStarred(prevStarred);
        setStarCount(prevCount);
        setRollbackMsg(t("请求超时，已自动退回原状态", "Request failed — rolled back cleanly"));
      }, 650);
    }
  };

  const handleWidthLockedSave = () => {
    if (btnLoading) return;
    setDraftSaved(false);
    setBtnLoading(true);
    btnTimer.current = window.setTimeout(() => {
      setBtnLoading(false);
      setBtnSavedCount((c) => c + 1);
    }, 1400);
  };

  const handleRefetchSkeleton = () => {
    if (skelTimer.current) window.clearTimeout(skelTimer.current);
    setSkeletonMode(true);
    skelTimer.current = window.setTimeout(() => {
      setSkeletonMode(false);
    }, 1250);
  };

  const handleStartProgress = () => {
    if (progressTimer.current) window.clearInterval(progressTimer.current);
    setExportCanceled(false);
    setProgress(8);
    setRunningExport(true);
    progressTimer.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (progressTimer.current) window.clearInterval(progressTimer.current);
          setRunningExport(false);
          return 100;
        }
        return Math.min(100, prev + 11);
      });
    }, 260);
  };

  const handleCancelProgress = () => {
    if (progressTimer.current) window.clearInterval(progressTimer.current);
    setRunningExport(false);
    setExportCanceled(true);
    setProgress(0);
  };

  const handleRunAll = () => {
    handleToggleStar();
    handleWidthLockedSave();
    handleRefetchSkeleton();
    handleStartProgress();
  };

  const progressStage = exportCanceled
    ? t("已取消", "Canceled")
    : progress >= 100
      ? t("导出就绪", "Bundle ready")
      : progress >= 70
        ? t("正在校验文件完整性…", "Checking file integrity…")
        : progress > 0
          ? t("正在整理导出文件…", "Preparing your export…")
          : t("等待启动", "Idle");

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "< 150ms",
      value: "Optimistic UI",
      note: t("收藏、开关、排序立即响应", "Instant response with failure rollback"),
    },
    {
      token: "150ms – 3s",
      value: "Width-Locked Loading",
      note: t("加载中宽度锁定", "Width locked while loading"),
    },
    {
      token: "Initial Fetch (~200ms)",
      value: "Isomorphic Skeleton",
      note: t("占位高度与真实内容一致", "Placeholders match the real layout"),
    },
    {
      token: "> 3s Determinate",
      value: "Progress / Ring",
      note: t("百分比 + 当前步骤 + 取消", "Percent, current step and cancel"),
    },
  ];

  return (
    <section
      id={embedded ? "loading-thresholds" : undefined}
      data-system-toc={embedded ? t("加载阈值与骨架屏", "Loading tiers & skeletons") : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          : "min-w-0 space-y-5"
      }
    >
      {embedded ? (
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("加载阈值与骨架屏", "Loading tiers & skeletons")}
        </h2>
      ) : null}
      <SystemControlBar>
        <ToneButton size="xs" variant="secondary" onClick={handleRunAll}>
          <RefreshCw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          <span>{t("全部演示", "Run all")}</span>
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame
        id={embedded ? "loading-thresholds-stage" : "loading-thresholds"}
        tocLabel={!embedded ? t("加载阈值与骨架屏", "Loading tiers & skeletons") : undefined}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {/* Tier 1: <150ms Optimistic UI */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("即时响应 · < 150ms", "Optimistic · < 150ms")}
            </div>

            <div className="flex items-center justify-between gap-3 border-y border-[var(--tone-border-subtle)] py-3">
              <div className="min-w-0">
                <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  tokens-v1-spec.md
                </div>
                <div
                  aria-live="polite"
                  className="min-h-[20px] text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                >
                  {rollbackMsg ? (
                    <span className="text-[var(--tone-danger-ink)]">{rollbackMsg}</span>
                  ) : starred ? (
                    t("已加入收藏", "Bookmarked")
                  ) : (
                    t("未收藏", "Not bookmarked")
                  )}
                </div>
              </div>
              <ToneButton
                size="sm"
                variant={starred ? "accent" : "secondary"}
                onClick={handleToggleStar}
                className="shrink-0"
              >
                <Bookmark
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  fill={starred ? "currentColor" : "none"}
                />
                <span className="tone-tabular">{starCount}</span>
              </ToneButton>
            </div>

            <ToneSwitch
              checked={simulateRollback}
              onCheckedChange={setSimulateRollback}
              label={t("失败回滚", "Roll back")}
            />
          </div>

          {/* Tier 2: 150ms-3s Fixed-width Button Loading */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("按钮加载 · 150ms–3s", "Button loading · 150ms–3s")}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-y border-[var(--tone-border-subtle)] py-3">
              <ToneButton
                variant="secondary"
                size="sm"
                disabled={btnLoading}
                onClick={() => setDraftSaved(true)}
              >
                {t("存为草稿", "Save draft")}
              </ToneButton>
              <ToneButton
                variant="primary"
                size="sm"
                loading={btnLoading}
                onClick={handleWidthLockedSave}
              >
                {t("发布变更", "Publish update")}
              </ToneButton>
            </div>

            <div className="flex items-center justify-between text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span>{t("加载时锁定宽度", "Width stays locked")}</span>
              <span className="tone-tabular" aria-live="polite">
                {draftSaved
                  ? t("已存为草稿", "Saved as draft")
                  : btnSavedCount > 0
                    ? t("已发布 {btnSavedCount} 次", "Published ×{btnSavedCount}", {
                        btnSavedCount,
                      })
                    : t("0px 偏移", "0px shift")}
              </span>
            </div>
          </div>

          {/* Tier 3: Isomorphic Skeleton <-> Real Card */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("骨架屏", "Skeleton")}
            </div>

            {/* Exact height-matched container */}
            <div
              aria-busy={skeletonMode || undefined}
              className="flex h-[72px] items-center justify-between gap-3 border-y border-[var(--tone-border-subtle)]"
            >
              {skeletonMode ? (
                <>
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <ToneSkeleton variant="circle" className="h-9 w-9 shrink-0" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <ToneSkeleton className="h-3.5 w-36" rounded="sm" />
                      <ToneSkeleton className="h-3 w-24" rounded="sm" />
                    </div>
                  </div>
                  <ToneSkeleton variant="pill" className="h-5 w-14 shrink-0" />
                </>
              ) : (
                <>
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <ToneAvatar name={t("沈砚", "Shen Yan")} size="md" status="online" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t("沈砚 · 设计系统负责人", "Shen Yan · Design Lead")}
                      </div>
                      <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("更新了 14 阶暖灰色", "Updated the 14-step sand ramp")}
                      </div>
                    </div>
                  </div>
                  <ToneBadge tone="success" className="shrink-0">
                    {t("已同步", "Synced")}
                  </ToneBadge>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <ToneSwitch
                checked={skeletonMode}
                onCheckedChange={setSkeletonMode}
                label={t("锁定骨架", "Hold skeleton")}
              />
              <ToneButton size="xs" variant="secondary" onClick={handleRefetchSkeleton}>
                {t("重新加载", "Reload")}
              </ToneButton>
            </div>
          </div>

          {/* Tier 4: Quantifiable Progress / ProgressRing */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("具体进度 · > 3s", "Determinate · > 3s")}
            </div>

            <div className="flex items-center gap-4 border-y border-[var(--tone-border-subtle)] py-3">
              <ToneProgressRing
                value={progress}
                size="md"
                tone={progress >= 100 ? "success" : "accent"}
                showValue
                locale={locale}
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {progressStage}
                </div>
                <ToneProgress
                  value={progress}
                  tone={progress >= 100 ? "success" : "accent"}
                  size="sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <ToneButton
                size="xs"
                variant="ghost"
                disabled={!runningExport}
                onClick={handleCancelProgress}
              >
                {t("取消任务", "Cancel")}
              </ToneButton>
              <ToneButton
                size="xs"
                variant="secondary"
                disabled={runningExport}
                onClick={handleStartProgress}
              >
                {progress >= 100 ? t("重新导出", "Export again") : t("开始导出", "Start export")}
              </ToneButton>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {!embedded ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 18. Focus & Pointer ("focus-pointer")                                      */
/* -------------------------------------------------------------------------- */

const SELECTABLE_DOCS = [
  {
    id: "doc-1",
    zh: "Q4 设计变量改动记录",
    en: "Q4 Token Changelog",
    tag: "v1.0",
  },
  {
    id: "doc-2",
    zh: "iOS SwiftUI 适配清单",
    en: "iOS SwiftUI Bridge Spec",
    tag: "iOS 26",
  },
  {
    id: "doc-3",
    zh: "暗色模式 1px 高光检查报告",
    en: "Dark Specular Audit",
    tag: "AA",
  },
  {
    id: "doc-4",
    zh: "键盘快捷键与输入法适配",
    en: "Keyboard & IME coverage",
    tag: "A11y",
  },
] as const;

function FocusPointerTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-interaction", locale);
  const focusSwitchId = React.useId();
  const rowRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const [lastModality, setLastModality] = React.useState<"keyboard" | "pointer" | "idle">("idle");
  const [forceFocusRing, setForceFocusRing] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["doc-1", "doc-3"]);
  const [lastClickedIdx, setLastClickedIdx] = React.useState<number | null>(2);
  const [contextLogKey, setContextLogKey] = React.useState<
    "idle" | "open" | "copy" | "share" | "archive"
  >("idle");
  const contextLog =
    contextLogKey === "open"
      ? t("已在新标签页打开", "Opened in new tab")
      : contextLogKey === "copy"
        ? t("已复制规范链接", "Spec link copied")
        : contextLogKey === "share"
          ? t("已打开分享面板", "Share sheet opened")
          : contextLogKey === "archive"
            ? t("已归档，可撤销", "Archived (undoable)")
            : t("未触发", "idle");

  const handleRowSelect = (id: string, idx: number, shiftKey: boolean) => {
    if (shiftKey && lastClickedIdx !== null) {
      const start = Math.min(lastClickedIdx, idx);
      const end = Math.max(lastClickedIdx, idx);
      const rangeIds = SELECTABLE_DOCS.slice(start, end + 1).map((d) => d.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...rangeIds])));
    } else {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setLastClickedIdx(idx);
    }
  };

  const contextItems: ToneDropdownMenuItem[] = [
    {
      id: "ctx-open",
      label: t("在新标签页打开", "Open in new tab"),
      icon: <Edit3 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      shortcut: "↵",
      onSelect: () => setContextLogKey("open"),
    },
    {
      id: "ctx-copy",
      label: t("复制规范链接", "Copy spec link"),
      icon: <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      shortcut: "⇧⌘C",
      onSelect: () => setContextLogKey("copy"),
    },
    {
      id: "ctx-share",
      label: t("分享给协作者", "Share with team"),
      icon: <Share2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      onSelect: () => setContextLogKey("share"),
    },
    { type: "separator" },
    {
      id: "ctx-archive",
      label: t("归档条目", "Archive item"),
      icon: <Archive size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      destructive: true,
      onSelect: () => setContextLogKey("archive"),
    },
  ];

  const tokens: SystemTokenItem[] = [
    {
      token: ".tone-focus / :focus-visible",
      value: "--tone-shadow-focus",
      note: t(
        "仅键盘操作时显示焦点环，鼠标点击不出现蓝框",
        "Double ring on keyboard only; quiet on pointer"
      ),
    },
    {
      token: "--tone-bg-selected",
      value: "9% / 14% accent α",
      note: t("多选列表与上下文菜单激活底色", "Multi-select rows & active items"),
    },
    {
      token: "@media (hover: hover)",
      value: "fine pointer guard",
      note: t(
        "避免触屏点击后 hover 状态卡住不消失",
        "Prevents sticky hover states on touch devices"
      ),
    },
    {
      token: "cursor semantics",
      value: "pointer / text / grab / not-allowed",
      note: t("光标形状准确提示当前能否点击", "Cursor shape truthfully previews affordance"),
    },
  ];

  return (
    <section
      id={embedded ? "keyboard-focus" : undefined}
      data-system-toc={embedded ? t("焦点环与指针", "Focus & pointer") : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          : "min-w-0 space-y-5"
      }
    >
      {embedded ? (
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("焦点环与指针", "Focus & pointer")}
        </h2>
      ) : null}
      <SystemControlBar>
        <ToneSwitch
          checked={forceFocusRing}
          onCheckedChange={setForceFocusRing}
          label={t("焦点环", "Focus ring")}
        />
        <ToneBadge tone={lastModality === "keyboard" ? "accent" : "neutral"}>
          {lastModality === "keyboard"
            ? t("键盘", "Keyboard")
            : lastModality === "pointer"
              ? t("指针", "Pointer")
              : t("键盘 / 指针", "Keyboard / Pointer")}
        </ToneBadge>
      </SystemControlBar>

      {/* 1. Interactive Keyboard Tab Traversal Strip */}
      <SystemStageFrame
        id={embedded ? "keyboard-focus-stage" : "keyboard-focus"}
        label={t("键盘焦点", "Keyboard focus")}
      >
        <div
          onKeyDownCapture={(e) => {
            if (e.key === "Tab") setLastModality("keyboard");
          }}
          onPointerDownCapture={() => setLastModality("pointer")}
          className="flex flex-wrap items-center gap-3"
        >
          <ToneButton
            size="sm"
            variant="secondary"
            style={forceFocusRing ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
          >
            {t("取消", "Cancel")}
          </ToneButton>
          <ToneButton
            size="sm"
            variant="primary"
            style={forceFocusRing ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
          >
            {t("保存", "Save")}
          </ToneButton>
          <div className="w-44 max-w-full">
            <ToneInput
              locale={locale}
              size="sm"
              placeholder={t("搜索变量", "Search tokens")}
              aria-label={t("焦点测试输入框", "Focus test input")}
              style={
                forceFocusRing
                  ? {
                      boxShadow: "var(--tone-shadow-input-focus)",
                      borderColor: "var(--tone-accent)",
                    }
                  : undefined
              }
            />
          </div>
          <div className="inline-flex items-center gap-2">
            <span
              style={forceFocusRing ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
              className="inline-flex rounded-[var(--tone-radius-pill)]"
            >
              <ToneSwitch id={focusSwitchId} defaultChecked ariaLabel={t("焦点开关", "Switch")} />
            </span>
            <label
              htmlFor={focusSwitchId}
              className="cursor-pointer text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] select-none"
            >
              {t("焦点开关", "Switch")}
            </label>
          </div>
        </div>
      </SystemStageFrame>

      {/* 2. Multi-Select List + Right-Click Context Menu */}
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <SystemStageFrame
            id="multi-select"
            label={t("多选列表", "Multi-select")}
            actions={
              <div className="flex items-center gap-2">
                <ToneBadge tone={selectedIds.length > 0 ? "accent" : "neutral"}>
                  {t("已选 {length} 项", "{length} selected", { length: selectedIds.length })}
                </ToneBadge>
                {selectedIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    {t("清空", "Clear")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedIds(SELECTABLE_DOCS.map((d) => d.id))}
                    className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)] hover:underline"
                  >
                    {t("全选", "Select all")}
                  </button>
                )}
              </div>
            }
          >
            <div className="space-y-1.5">
              {SELECTABLE_DOCS.map((doc, idx) => {
                const selected = selectedIds.includes(doc.id);
                return (
                  <button
                    key={doc.id}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={selected}
                    onClick={(e) => handleRowSelect(doc.id, idx, e.shiftKey)}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing) return;
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        const next = (idx + 1) % SELECTABLE_DOCS.length;
                        rowRefs.current[next]?.focus();
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        const prev = (idx - 1 + SELECTABLE_DOCS.length) % SELECTABLE_DOCS.length;
                        rowRefs.current[prev]?.focus();
                      }
                    }}
                    className={[
                      "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-[length:calc(14px*var(--tone-font-scale,1))] transition-colors select-none sm:min-h-[38px]",
                      selected
                        ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)] ring-1 ring-[var(--tone-accent)]/25"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={[
                          "inline-flex size-4 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border transition-colors",
                          selected
                            ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]",
                        ].join(" ")}
                      >
                        {selected ? (
                          <Check size={11} strokeWidth={2.25} absoluteStrokeWidth />
                        ) : null}
                      </span>
                      <span className="truncate">{t(doc.zh, doc.en)}</span>
                    </span>
                    <span className="shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {doc.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </SystemStageFrame>
        </div>

        {/* Real Context Menu + Pointer Cursor Semantics */}
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
          <SystemStageFrame id="context-menu" label={t("右键菜单", "Context menu")}>
            <div className="space-y-3.5">
              <ToneContextMenu
                items={contextItems}
                locale={locale}
                mobileTitle={t("快捷操作", "Quick Actions")}
              >
                <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
                  <div className="min-w-0 space-y-0.5">
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("设计变量规范", "Design tokens")}
                    </div>
                    <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {contextLog}
                    </div>
                  </div>

                  <ToneDropdownMenu
                    items={contextItems}
                    locale={locale}
                    trigger={
                      <ToneButton
                        size="icon-sm"
                        variant="secondary"
                        aria-label={t("打开菜单", "Open menu")}
                        className="tone-touch-target"
                      >
                        <MoreHorizontal
                          size={14}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </ToneButton>
                    }
                  />
                </div>
              </ToneContextMenu>

              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    cursor: "cursor-pointer",
                    name: "pointer",
                    zh: "可点击",
                    en: "Clickable",
                  },
                  {
                    cursor: "cursor-text",
                    name: "text",
                    zh: "可编辑文本",
                    en: "Editable text",
                  },
                  {
                    cursor: "cursor-grab active:cursor-grabbing",
                    name: "grab",
                    zh: "可拖拽",
                    en: "Draggable",
                  },
                  {
                    cursor: "cursor-not-allowed",
                    name: "not-allowed",
                    zh: "不可点击",
                    en: "Disabled",
                    disabledTone: true,
                  },
                ].map((c) => (
                  <div
                    key={c.name}
                    className={[
                      "rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]",
                      c.cursor,
                    ].join(" ")}
                  >
                    <code
                      className={[
                        "block font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium",
                        "disabledTone" in c && c.disabledTone
                          ? "text-[var(--tone-ink-muted)]"
                          : "text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {c.name}
                    </code>
                    <span className="block truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(c.zh, c.en)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SystemStageFrame>
        </div>
      </div>

      <SystemSpecFooter
        id={embedded ? "reference-tokens-focus-pointer" : undefined}
        tokensTitle={
          embedded
            ? t("焦点与指针变量", "Focus & Pointer Tokens")
            : t("参考变量", "Reference Tokens")
        }
        tokens={tokens}
      />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 19. Keyboards & Shortcuts ("keyboards")                                    */
/* -------------------------------------------------------------------------- */

type ShortcutKeyId = "cmdk" | "slash" | "esc" | "up" | "down" | "enter";

const COMMAND_ITEMS = [
  { id: "cmd-1", zh: "搜索文档", en: "Search the docs" },
  {
    id: "cmd-2",
    zh: "切换浅色 / 深色外观",
    en: "Toggle light / dark appearance",
  },
  { id: "cmd-3", zh: "复制当前页面链接", en: "Copy page link" },
  { id: "cmd-4", zh: "查看键盘快捷键", en: "View keyboard shortcuts" },
] as const;

function KeyboardsTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-interaction", locale);

  // IME Composition Guard state
  const [searchText, setSearchText] = React.useState("");
  const [isComposing, setIsComposing] = React.useState(false);
  const [simulatedIme, setSimulatedIme] = React.useState(false);
  const [blockedEnters, setBlockedEnters] = React.useState(0);
  const [submittedHistory, setSubmittedHistory] = React.useState<string[]>([]);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  // Interactive Shortcut Sheet + Live Keycap Listener
  const [activeKey, setActiveKey] = React.useState<ShortcutKeyId | null>(null);
  const [cursorIndex, setCursorIndex] = React.useState(0);
  const [paletteChipOpen, setPaletteChipOpen] = React.useState(false);
  const [executedItem, setExecutedItem] = React.useState<string | null>(null);
  const flashTimerRef = React.useRef<number | null>(null);

  const effectivelyComposing = isComposing || simulatedIme;

  const flashKey = React.useCallback((id: ShortcutKeyId) => {
    setActiveKey(id);
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setActiveKey(null), 420);
  }, []);

  React.useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const triggerShortcutAction = React.useCallback(
    (id: ShortcutKeyId) => {
      flashKey(id);
      if (id === "cmdk") {
        setPaletteChipOpen((v) => !v);
      } else if (id === "slash") {
        searchInputRef.current?.focus();
      } else if (id === "esc") {
        setPaletteChipOpen(false);
        setExecutedItem(null);
      } else if (id === "up") {
        setCursorIndex((i) => (i - 1 + COMMAND_ITEMS.length) % COMMAND_ITEMS.length);
      } else if (id === "down") {
        setCursorIndex((i) => (i + 1) % COMMAND_ITEMS.length);
      } else if (id === "enter") {
        const picked = COMMAND_ITEMS[cursorIndex]!;
        setExecutedItem(t(picked.zh, picked.en));
      }
    },
    [cursorIndex, flashKey, t]
  );

  const handleSandboxKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("cmdk");
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("slash");
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("esc");
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("up");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("down");
      return;
    }
    if (e.key === "Enter") {
      if (e.target instanceof HTMLElement && e.target.closest("button, a, input")) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      triggerShortcutAction("enter");
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    if (e.nativeEvent.isComposing || effectivelyComposing || e.keyCode === 229) {
      e.preventDefault();
      setBlockedEnters((n) => n + 1);
      return;
    }
    const query = searchText.trim();
    if (!query) return;
    e.preventDefault();
    setSubmittedHistory((prev) => [query, ...prev].slice(0, 3));
    setSearchText("");
  };

  const shortcuts: ReadonlyArray<{
    id: ShortcutKeyId;
    keys: readonly string[];
    zh: string;
    en: string;
  }> = [
    {
      id: "cmdk",
      keys: ["⌘", "K"],
      zh: "命令面板",
      en: "Command palette",
    },
    {
      id: "slash",
      keys: ["/"],
      zh: "聚焦搜索",
      en: "Focus search",
    },
    {
      id: "esc",
      keys: ["Esc"],
      zh: "关闭浮层",
      en: "Dismiss layer",
    },
    { id: "up", keys: ["↑"], zh: "光标上移", en: "Move up" },
    { id: "down", keys: ["↓"], zh: "光标下移", en: "Move down" },
    {
      id: "enter",
      keys: ["↵"],
      zh: "执行选中",
      en: "Run selected",
    },
  ];

  const tokens: SystemTokenItem[] = [
    {
      token: "e.nativeEvent.isComposing",
      value: "|| keyCode === 229",
      note: t("中文 / 日文选字时，回车不会误提交", "Enter won't submit while composing"),
    },
    {
      token: "ToneKbd (.tone-kbd)",
      value: "slashed-zero · keycap",
      note: t("实体键帽微高光与底边厚度", "Physical keycap bevel & monospace glyphs"),
    },
    {
      token: "⌘K / / / Esc / ↑↓",
      value: "Global Conventions",
      note: t("统一快捷键与 Esc 逐层收起", "Consistent shortcuts & layered Esc"),
    },
    {
      token: "Focus Trap + Return",
      value: "Dialog / Sheet",
      note: t("打开锁焦点、关闭还焦点给原触发器", "Trap focus inside modals; restore on close"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      {/* 1. CJK IME Composition Guard Live Input */}
      <SystemStageFrame
        id="ime-composition"
        label={t("输入法", "IME composition")}
        actions={
          <ToneSwitch
            checked={simulatedIme}
            onCheckedChange={setSimulatedIme}
            label={t("模拟选字", "Simulate composing")}
          />
        }
      >
        <div className="space-y-3.5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <ToneInput
                locale={locale}
                ref={searchInputRef}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onCompositionStart={() => setIsComposing(true)}
                onCompositionEnd={() => setIsComposing(false)}
                onKeyDown={handleSearchKeyDown}
                placeholder={t("搜索变量", "Search tokens")}
                aria-label={t("输入法测试框", "IME test input")}
                leadingIcon={
                  <Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                }
                clearable
                onClear={() => setSearchText("")}
              />
            </div>

            <ToneBadge tone={effectivelyComposing ? "warning" : "success"} className="shrink-0">
              {effectivelyComposing ? t("选字中", "Composing") : t("就绪", "Ready")}
            </ToneBadge>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] shadow-[var(--tone-shadow-xs)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                {t("已拦截 {blockedEnters}", "Blocked {blockedEnters}", { blockedEnters })}
              </span>
              {submittedHistory.length > 0 ? (
                <span className="text-[var(--tone-border-strong)]">|</span>
              ) : null}
              {submittedHistory.map((item, idx) => (
                <ToneBadge key={`${item}-${idx}`} tone="neutral">
                  ↵ {item}
                </ToneBadge>
              ))}
            </div>
            {blockedEnters > 0 || submittedHistory.length > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setBlockedEnters(0);
                  setSubmittedHistory([]);
                }}
                className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
              >
                {t("清空", "Clear")}
              </button>
            ) : null}
          </div>
        </div>
      </SystemStageFrame>

      {/* 2. Interactive ToneKbd Shortcut Cheat Sheet & Live Focused Test Area */}
      <SystemStageFrame id="shortcuts" label={t("快捷键", "Shortcuts")}>
        <div
          tabIndex={0}
          onKeyDown={handleSandboxKeyDown}
          aria-label={t("快捷键测试区", "Shortcut test area")}
          className="tone-focus grid min-w-0 grid-cols-1 gap-4 rounded-[var(--tone-radius-md)] lg:grid-cols-12"
        >
          {/* Left: 6 Interactive Physical Keycaps */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-6">
            {shortcuts.map((sc) => {
              const lit = activeKey === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => triggerShortcutAction(sc.id)}
                  className={[
                    "tone-focus flex min-h-[44px] cursor-pointer flex-col justify-between gap-2 rounded-[var(--tone-radius-md)] p-2.5 text-left transition-colors",
                    lit
                      ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-accent)]/40"
                      : "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)]",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-1">
                    {sc.keys.map((k) => (
                      <ToneKbd key={k} inverted={lit}>
                        {k}
                      </ToneKbd>
                    ))}
                  </div>
                  <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t(sc.zh, sc.en)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: 0ms Command Cursor Preview */}
          <div className="flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {paletteChipOpen ? t("命令面板", "Command palette") : t("命令列表", "Commands")}
              </span>
              {executedItem ? (
                <ToneBadge tone="success">✓ {executedItem}</ToneBadge>
              ) : (
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {cursorIndex + 1}/{COMMAND_ITEMS.length}
                </span>
              )}
            </div>

            <div role="listbox" aria-label={t("命令列表", "Commands")} className="space-y-1">
              {COMMAND_ITEMS.map((item, idx) => {
                const active = idx === cursorIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setCursorIndex(idx);
                      setExecutedItem(t(item.zh, item.en));
                      flashKey("enter");
                    }}
                    className={[
                      "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2.5 py-2 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] sm:min-h-[36px]",
                      active
                        ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    <span className="truncate">{t(item.zh, item.en)}</span>
                    {active ? <ToneKbd>↵</ToneKbd> : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 20. Touch & Gestures ("touch-gestures")                                    */
/* -------------------------------------------------------------------------- */

const INITIAL_QUEUE = [
  {
    id: "q1",
    zh: "整理本周发布说明",
    en: "Draft this week's release notes",
  },
  { id: "q2", zh: "校对官网文案", en: "Proofread the site copy" },
  { id: "q3", zh: "更新品牌素材包", en: "Update the brand asset pack" },
];

function TouchGesturesTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-interaction", locale);
  const [revealHitAreas, setRevealHitAreas] = React.useState(true);
  const [lastTapped, setLastTapped] = React.useState<string | null>(null);
  const [slideKey, setSlideKey] = React.useState(0);
  const [slideConfirmed, setSlideConfirmed] = React.useState(false);

  // Drag / Reorder list state
  const [queue, setQueue] = React.useState(INITIAL_QUEUE);
  const [dragIdx, setDragIdx] = React.useState<number | null>(null);
  const isQueueReordered = React.useMemo(
    () => queue.some((item, idx) => item.id !== INITIAL_QUEUE[idx]?.id),
    [queue]
  );

  const moveItem = (from: number, to: number) => {
    if (to < 0 || to >= queue.length || from === to) return;
    setQueue((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      if (moved) next.splice(to, 0, moved);
      return next;
    });
  };

  const toolbarActions = [
    { id: "search", icon: Search, zh: "搜索", en: "Search" },
    { id: "bell", icon: Bell, zh: "通知", en: "Alerts" },
    { id: "bookmark", icon: Bookmark, zh: "收藏", en: "Bookmark" },
    { id: "heart", icon: Heart, zh: "点赞", en: "Like" },
    { id: "settings", icon: Settings, zh: "设置", en: "Settings" },
  ] as const;

  const tokens: SystemTokenItem[] = [
    {
      token: ".tone-touch-target",
      value: "::after ≥ 44×44px",
      note: t(
        "图标视觉不变大，用透明区域把可点范围扩到 44×44",
        "Invisible 44×44px hit expansion without visual bloat"
      ),
    },
    {
      token: "ToneSlideToConfirm",
      value: "≥ 85% threshold",
      note: t(
        "高风险操作需要横向拖到底确认，防止误触",
        "Intentional horizontal threshold prevents accidental taps"
      ),
    },
    {
      token: "--tone-safe-bottom",
      value: "env(safe-area-inset-bottom)",
      note: t("移动端底栏自动避让 Home Indicator", "Bottom bars respect device safe areas"),
    },
    {
      token: ".tone-overscroll-contain",
      value: "overscroll-behavior: contain",
      note: t("弹层内滚动不会带动底下的页面", "Locks scroll chaining inside sheets & drawers"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSwitch
          checked={revealHitAreas}
          onCheckedChange={setRevealHitAreas}
          label={t("触控热区", "Touch bounds")}
        />
        {lastTapped ? (
          <span className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {lastTapped}
          </span>
        ) : null}
      </SystemControlBar>

      {/* 1. Compact Icon Toolbar with 44x44 X-Ray Overlay */}
      <SystemStageFrame id="touch-target" label={t("触控热区", "Touch target")}>
        <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--tone-radius-lg)] px-4 py-5">
          <div className="inline-flex flex-wrap items-center justify-center gap-7 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-7 py-5 shadow-[var(--tone-shadow-sm)]">
            {toolbarActions.map((act) => {
              const IconComp = act.icon;
              const label = t(act.zh, act.en);
              const isSelected = lastTapped === label;
              return (
                <button
                  key={act.id}
                  type="button"
                  aria-label={label}
                  aria-pressed={isSelected}
                  onClick={() => setLastTapped(label)}
                  className={[
                    "tone-focus tone-touch-target group relative inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border transition-colors",
                    isSelected
                      ? "border-[var(--tone-accent)] bg-[var(--tone-bg-selected)] text-[var(--tone-accent-ink)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]",
                  ].join(" ")}
                >
                  <IconComp size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  {revealHitAreas ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 size-[44px] -translate-x-1/2 -translate-y-1/2 rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]/50"
                    >
                      <span className="tone-tabular absolute -top-3 left-1/2 -translate-x-1/2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent)] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] leading-none font-medium text-[var(--tone-ink-on-accent)]">
                        44
                      </span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </SystemStageFrame>

      {/* 2. Slide to Confirm + Accessible Drag/Reorder List */}
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <SystemStageFrame
            id="slide-to-confirm"
            label={t("滑动确认", "Slide to confirm")}
            actions={
              slideConfirmed ? (
                <button
                  type="button"
                  onClick={() => {
                    setSlideConfirmed(false);
                    setSlideKey((k) => k + 1);
                  }}
                  className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)] hover:underline"
                >
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("重置", "Reset")}</span>
                </button>
              ) : null
            }
          >
            <div className="space-y-3">
              <ToneSlideToConfirm
                key={slideKey}
                label={t("向右滑动发布版本", "Slide right to publish")}
                pendingLabel={t("正在发布...", "Publishing...")}
                successLabel={t("已发布", "Published")}
                onConfirm={() => {
                  setSlideConfirmed(true);
                }}
              />
            </div>
          </SystemStageFrame>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <SystemStageFrame
            id="reorder"
            label={t("拖拽排序", "Reorder")}
            actions={
              isQueueReordered ? (
                <button
                  type="button"
                  onClick={() => setQueue(INITIAL_QUEUE)}
                  className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("重置", "Reset")}</span>
                </button>
              ) : null
            }
          >
            <div className="space-y-2">
              {queue.map((item, idx) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragIdx !== null && dragIdx !== idx) {
                      moveItem(dragIdx, idx);
                      setDragIdx(idx);
                    }
                  }}
                  onDragEnd={() => setDragIdx(null)}
                  className={[
                    "flex min-h-[44px] items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))] transition-colors",
                    dragIdx === idx
                      ? "bg-[var(--tone-bg-selected)] shadow-[var(--tone-shadow-sm)] ring-1 ring-[var(--tone-accent)]/30"
                      : "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)]",
                  ].join(" ")}
                >
                  <span className="flex min-w-0 cursor-grab items-center gap-2 active:cursor-grabbing">
                    <GripVertical
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-faint)]"
                    />
                    <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {idx + 1}.
                    </span>
                    <span className="truncate font-medium text-[var(--tone-ink)]">
                      {t(item.zh, item.en)}
                    </span>
                  </span>

                  <div className="flex shrink-0 items-center gap-2">
                    <ToneButton
                      variant="secondary"
                      size="icon-sm"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, idx - 1)}
                      aria-label={t("上移一项", "Move up")}
                      className="tone-touch-target size-7"
                    >
                      <ArrowUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                    <ToneButton
                      variant="secondary"
                      size="icon-sm"
                      disabled={idx === queue.length - 1}
                      onClick={() => moveItem(idx, idx + 1)}
                      aria-label={t("下移一项", "Move down")}
                      className="tone-touch-target size-7"
                    >
                      <ArrowDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                </div>
              ))}
            </div>
          </SystemStageFrame>
        </div>
      </div>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 21. Motion ("motion")                                                      */
/* -------------------------------------------------------------------------- */

const CURSOR_ROWS = [
  { id: "r1", zh: "切换到精简视图", en: "Switch to compact view" },
  { id: "r2", zh: "打开外观设置", en: "Open appearance settings" },
  { id: "r3", zh: "导出为图片", en: "Export as image" },
  { id: "r4", zh: "查看对比度报告", en: "View contrast report" },
] as const;

function MotionTopic({
  locale,
  motionMode: controlledMotionMode,
  onMotionModeChange,
}: {
  locale: Locale;
  motionMode?: ToneMotionMode;
  onMotionModeChange?: (next: ToneMotionMode) => void;
}) {
  const t = useLocaleCopy("system-interaction", locale);
  const [localMotionMode, setLocalMotionMode] = React.useState<ToneMotionMode>("normal");
  const motionMode = controlledMotionMode ?? localMotionMode;
  const setMotionMode = onMotionModeChange ?? setLocalMotionMode;
  const isReducedOrInstant = motionMode !== "normal";

  // 4 Real Spring Components
  const [segMode, setSegMode] = React.useState<"design" | "code" | "tokens">("design");
  const [tactileOn, setTactileOn] = React.useState(true);
  const [tactileVal, setTactileVal] = React.useState(68);
  const [fluidOpen, setFluidOpen] = React.useState(true);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const drawerTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.isComposing) return;
      e.preventDefault();
      setDrawerOpen(false);
      drawerTriggerRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  // 0ms command cursor + <=250ms duration ladder
  const [cursorIdx, setCursorIdx] = React.useState(1);
  const [durationPhase, setDurationPhase] = React.useState<"rest" | "reset" | "playing">("rest");
  const durationRafRef = React.useRef<number | null>(null);
  const durationTimerRef = React.useRef<number | null>(null);

  const clearDurationReplay = React.useCallback(() => {
    if (durationRafRef.current !== null) {
      window.cancelAnimationFrame(durationRafRef.current);
      durationRafRef.current = null;
    }
    if (durationTimerRef.current !== null) {
      window.clearTimeout(durationTimerRef.current);
      durationTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearDurationReplay, [clearDurationReplay]);

  const handleReplayDuration = () => {
    clearDurationReplay();
    if (motionMode !== "normal") {
      setDurationPhase((prev) => (prev === "playing" ? "rest" : "playing"));
      return;
    }
    setDurationPhase("reset");
    durationRafRef.current = window.requestAnimationFrame(() => {
      durationRafRef.current = window.requestAnimationFrame(() => {
        setDurationPhase("playing");
        durationTimerRef.current = window.setTimeout(() => {
          setDurationPhase("rest");
        }, 720);
      });
    });
  };

  const tokens: SystemTokenItem[] = [
    {
      token: "--tone-ease-out",
      value: "cubic-bezier(0.23, 1, 0.32, 1)",
      note: t(
        "默认指数减速，160ms 首帧即推进 39.8%",
        "Default ease-out (39.8% on frame 1 at 160ms)"
      ),
    },
    {
      token: "--tone-ease-exit",
      value: "cubic-bezier(0.4, 0, 1, 1)",
      note: t(
        "弹层/折叠/页面加速离场（110–120ms，零拖尾）",
        "Accelerating overlay & page exit (110–120ms)"
      ),
    },
    {
      token: "--tone-ease-exit-spatial",
      value: "cubic-bezier(0.55, 0, 1, 0.45)",
      note: t(
        "抽屉、侧滑 Sheet 与 Toast 锐利滑出（150ms）",
        "Crisp spatial exit for drawers, sheets & toasts"
      ),
    },
    {
      token: "TONE_SPRING_SNAPPY",
      value: "k=520 · c=38 · m=0.9 · 240ms",
      note: t(
        "分段控件与 Tab 指示条接力（resp 0.261s）",
        "Interruptible tabs & indicator handoffs"
      ),
    },
    {
      token: "TONE_SPRING_TACTILE",
      value: "k=500 · c=30 · m=0.8 · 290ms",
      note: t("开关与滑块 2.84% 轻回弹（resp 0.251s）", "Switches & sliders with 2.84% detent"),
    },
    {
      token: "TONE_SPRING_FLUID",
      value: "k=420 · c=34 · m=0.85 · 260ms",
      note: t(
        "手势释放与共享布局连续过渡（resp 0.283s）",
        "Fluid gesture release & layout continuity"
      ),
    },
    {
      token: "TONE_SPRING_GENTLE",
      value: "k=320 · c=34 · m=1.0 · 370ms",
      note: t("抽屉与大表面进场落位，不用于退场", "Drawer & sheet settle (never for exits)"),
    },
    {
      token: 'data-tone-motion="instant"',
      value: "0ms (zero transition)",
      note: t("高频工作流与无障碍瞬时模式彻底 0ms", "True 0ms across CSS & Motion"),
    },
  ];

  const scopedMotionConfig =
    motionMode === "instant"
      ? { reducedMotion: "always" as const, transition: TONE_INSTANT_TRANSITION }
      : motionMode === "reduced"
        ? { reducedMotion: "always" as const, transition: TONE_REDUCED_TRANSITION }
        : { reducedMotion: "user" as const, transition: undefined };

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSegmentedControl<ToneMotionMode>
          size="sm"
          value={motionMode}
          onChange={setMotionMode}
          ariaLabel={t("动效模式", "Motion mode")}
          options={[
            { value: "normal", label: t("标准动效", "Normal") },
            { value: "reduced", label: t("减弱动效", "Reduced") },
            { value: "instant", label: t("瞬时 0ms", "Instant") },
          ]}
        />
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {motionMode === "instant"
            ? "0ms · instant"
            : motionMode === "reduced"
              ? "120ms · 0px"
              : "160ms / 110ms"}
        </span>
      </SystemControlBar>

      {/* Scoped Motion Sandbox: drives both CSS (`data-tone-motion`) and Motion (`MotionConfig`) */}
      <div data-tone-motion={motionMode === "instant" ? "instant" : undefined}>
        <MotionConfig
          reducedMotion={scopedMotionConfig.reducedMotion}
          transition={scopedMotionConfig.transition}
        >
          {/* 4 Real Interactive Spring Curve Pairings */}
          <SystemStageFrame id="spring-feel" label={t("弹簧手感", "Spring feel")}>
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
              {/* 1. Snappy (520 / 38) -> ToneSegmentedControl */}
              <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div>
                  <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("分段切换", "Segmented switch")}
                  </div>
                  <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    stiffness 520 · damping 38
                  </div>
                </div>
                <div className="space-y-2.5">
                  <ToneSegmentedControl
                    size="sm"
                    value={segMode}
                    onChange={setSegMode}
                    ariaLabel={t("分段切换", "Segmented switch")}
                    options={[
                      { value: "design", label: t("设计", "Design") },
                      { value: "tokens", label: t("变量", "Tokens") },
                      { value: "code", label: t("源码", "Code") },
                    ]}
                  />
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))]">
                    <span className="text-[var(--tone-ink-muted)]">
                      {t("当前面板", "Active view")}
                    </span>
                    <span className="font-medium text-[var(--tone-ink)]">
                      {segMode === "design"
                        ? t("视觉规范", "Visual spec")
                        : segMode === "tokens"
                          ? t("设计变量", "Design tokens")
                          : t("组件源码", "Source code")}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Tactile (500 / 30) -> ToneSwitch & ToneSlider */}
              <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div>
                  <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("开关与滑块", "Switch & slider")}
                  </div>
                  <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    stiffness 500 · damping 30
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <ToneSwitch
                      checked={tactileOn}
                      onCheckedChange={setTactileOn}
                      label={t("开关", "Switch")}
                    />
                    <motion.span
                      initial={false}
                      animate={
                        isReducedOrInstant
                          ? { opacity: tactileOn ? 1 : 0.45 }
                          : {
                              scale: tactileOn ? 1 : 0.9,
                              opacity: tactileOn ? 1 : 0.5,
                            }
                      }
                      transition={resolveToneTransition(TONE_SPRING_TACTILE, motionMode)}
                      className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]"
                    >
                      {tactileOn ? t("开启", "ON") : t("关闭", "OFF")}
                    </motion.span>
                  </div>
                  <ToneSlider
                    value={tactileVal}
                    onValueChange={setTactileVal}
                    min={0}
                    max={100}
                    step={2}
                    label={t("强度", "Intensity")}
                    formatValue={(v) => `${v}%`}
                    showValue
                  />
                </div>
              </div>

              {/* 3. Fluid (420 / 34) -> Zero-Reflow ToneCollapse */}
              <div className="flex min-w-0 flex-col gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("折叠面板", "Disclosure panel")}
                    </div>
                    <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      stiffness 420 · damping 34 · ToneCollapse
                    </div>
                  </div>
                  <ToneButton
                    size="xs"
                    variant="secondary"
                    aria-expanded={fluidOpen}
                    onClick={() => setFluidOpen((v) => !v)}
                  >
                    <StableToggleLabel
                      active={fluidOpen}
                      activeLabel={t("收起", "Collapse")}
                      inactiveLabel={t("展开", "Expand")}
                    />
                    <motion.span
                      initial={false}
                      animate={{ rotate: fluidOpen ? 180 : 0 }}
                      transition={isReducedOrInstant ? TONE_INSTANT_TRANSITION : TONE_SPRING_FLUID}
                      className="inline-flex"
                    >
                      <ChevronDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </motion.span>
                  </ToneButton>
                </div>
                <ToneCollapse open={fluidOpen}>
                  <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    TONE_SPRING_FLUID · grid-template-rows
                  </div>
                </ToneCollapse>
              </div>

              {/* 4. Gentle (320 / 34) -> Inline Drawer Card */}
              <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("底部抽屉", "Bottom drawer")}
                    </div>
                    <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t("进 320 / 34 · 出 150ms 加速", "in 320 / 34 · out 150ms exit-spatial")}
                    </div>
                  </div>
                  <ToneButton
                    ref={drawerTriggerRef}
                    size="xs"
                    variant="secondary"
                    aria-expanded={drawerOpen}
                    onClick={() => setDrawerOpen((v) => !v)}
                  >
                    <StableToggleLabel
                      active={drawerOpen}
                      activeLabel={t("收起", "Close")}
                      inactiveLabel={t("拉起抽屉", "Open drawer")}
                    />
                  </ToneButton>
                </div>
                <div className="relative min-h-[108px] overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-stage)] p-2.5">
                  <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("主内容区", "Main view")}
                  </div>
                  <div
                    role="region"
                    aria-label={t("导出配置", "Export options")}
                    aria-hidden={!drawerOpen}
                    data-open={drawerOpen ? "true" : "false"}
                    style={{
                      opacity: drawerOpen ? 1 : 0,
                      transform: isReducedOrInstant
                        ? "none"
                        : drawerOpen
                          ? "translate3d(0, 0, 0)"
                          : "translate3d(0, 24px, 0)",
                      pointerEvents: drawerOpen ? "auto" : "none",
                      transition:
                        motionMode === "instant"
                          ? "none"
                          : motionMode === "reduced"
                            ? "opacity var(--tone-dur-micro) var(--tone-ease-out)"
                            : drawerOpen
                              ? "transform var(--tone-dur-spring-gentle) var(--tone-ease-spring-soft), opacity var(--tone-dur-control) var(--tone-ease-out)"
                              : "transform var(--tone-dur-micro) var(--tone-ease-exit-spatial), opacity var(--tone-dur-micro) var(--tone-ease-exit)",
                    }}
                    className="absolute inset-x-2 bottom-2 space-y-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-3 py-2 shadow-[var(--tone-shadow-md)]"
                  >
                    <div className="mx-auto h-1 w-7 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
                    <div className="flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))]">
                      <span className="font-medium text-[var(--tone-ink)]">
                        {t("导出配置", "Export options")}
                      </span>
                      <span className="tone-tabular text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        320 / 34
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SystemStageFrame>
        </MotionConfig>
      </div>

      {/* Zero-Latency Command Navigation + Calibrated <=250ms Duration Ladder */}
      <SystemStageFrame
        id="instant-navigation"
        label={t("瞬时响应与时长阶梯", "Zero-latency & duration scale")}
        actions={
          <div className="flex items-center gap-1.5">
            <ToneButton
              size="xs"
              variant="secondary"
              onClick={() => setCursorIdx((i) => (i - 1 + CURSOR_ROWS.length) % CURSOR_ROWS.length)}
            >
              <ArrowUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("上一行", "Prev")}</span>
            </ToneButton>
            <ToneButton
              size="xs"
              variant="secondary"
              onClick={() => setCursorIdx((i) => (i + 1) % CURSOR_ROWS.length)}
            >
              <ArrowDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{t("下一行", "Next")}</span>
            </ToneButton>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 0ms Instant Keyboard & List Navigation */}
          <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="font-semibold text-[var(--tone-ink)]">
                {t("高频列表高亮", "High-frequency list cursor")}
              </span>
              <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                0ms
              </span>
            </div>
            <div
              role="listbox"
              aria-label={t("高频列表高亮", "High-frequency list cursor")}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setCursorIdx((i) => (i - 1 + CURSOR_ROWS.length) % CURSOR_ROWS.length);
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setCursorIdx((i) => (i + 1) % CURSOR_ROWS.length);
                }
              }}
              className="relative space-y-1"
            >
              {CURSOR_ROWS.map((row, idx) => (
                <button
                  key={row.id}
                  type="button"
                  role="option"
                  aria-selected={idx === cursorIdx}
                  onMouseEnter={() => setCursorIdx(idx)}
                  onClick={() => setCursorIdx(idx)}
                  className={[
                    "tone-focus flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2.5 text-left text-[length:calc(13.5px*var(--tone-font-scale,1))] sm:min-h-[34px]",
                    idx === cursorIdx
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <span className="truncate">{t(row.zh, row.en)}</span>
                  {idx === cursorIdx ? <ToneKbd>↵</ToneKbd> : null}
                </button>
              ))}
            </div>
          </div>

          {/* Calibrated <=250ms Timing Scale */}
          <div className="flex flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <span className="font-semibold text-[var(--tone-ink)]">
                {t("克制时长阶梯", "Calibrated timing ladder")}
              </span>
              <ToneButton size="xs" variant="secondary" onClick={handleReplayDuration}>
                {t("演示节奏", "Replay")}
              </ToneButton>
            </div>
            <div className="space-y-2.5">
              {(
                [
                  {
                    token: "--tone-dur-instant",
                    ms: 75,
                    ease: "var(--tone-ease-out)",
                    zh: "瞬时悬停",
                    en: "Instant hover",
                  },
                  {
                    token: "--tone-dur-micro",
                    ms: 110,
                    ease: "var(--tone-ease-exit)",
                    zh: "微交互与加速退场",
                    en: "Micro & accelerating exit",
                  },
                  {
                    token: "--tone-dur-control",
                    ms: 160,
                    ease: "var(--tone-ease-out)",
                    zh: "控件进场",
                    en: "Control enter",
                  },
                  {
                    token: "--tone-dur-surface",
                    ms: 220,
                    ease: "var(--tone-ease-out)",
                    zh: "浮层与面板",
                    en: "Surface & panel",
                  },
                ] as const
              ).map((tier) => (
                <div key={tier.token} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))]">
                    <span className="min-w-0 truncate text-[var(--tone-ink-secondary)]">
                      {t(tier.zh, tier.en)}
                      <code className="ml-1.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {tier.token}
                      </code>
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                      {tier.ms}ms
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                    <div
                      style={{
                        transform: `scaleX(${durationPhase === "reset" ? 0 : durationPhase === "playing" ? 1 : tier.ms / 240})`,
                        transformOrigin: "left center",
                        transition:
                          motionMode !== "normal" || durationPhase === "reset"
                            ? "none"
                            : `transform ${tier.ms}ms ${tier.ease}`,
                      }}
                      className="h-full w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <MotionFirstFrameLab locale={locale} motionMode={motionMode} />

      <MotionGuardrailsLab locale={locale} motionMode={motionMode} />

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 22. Audio & Haptics ("sound-haptics")                                      */
/* -------------------------------------------------------------------------- */

const ACOUSTIC_PADS: ReadonlyArray<{
  kind: ToneSoundKind;
  useZh: string;
  useEn: string;
  wave: string;
  ios: string;
  android: string;
}> = [
  {
    kind: "tick",
    useZh: "拖动滑块",
    useEn: "Slider drag",
    wave: "Sine 1200→620Hz · 9ms",
    ios: "UISelectionFeedback",
    android: "CLOCK_TICK",
  },
  {
    kind: "toggle-on",
    useZh: "开关打开",
    useEn: "Switch on",
    wave: "Sine 680→1040Hz · 14ms",
    ios: "UIImpact(.light)",
    android: "TOGGLE_ON",
  },
  {
    kind: "toggle-off",
    useZh: "开关关闭",
    useEn: "Switch off",
    wave: "Sine 880→540Hz · 14ms",
    ios: "UIImpact(.soft)",
    android: "TOGGLE_OFF",
  },
  {
    kind: "confirm",
    useZh: "保存成功",
    useEn: "Saved",
    wave: "Triangle 740→1110Hz · 22ms",
    ios: "UINotification(.success)",
    android: "CONFIRM",
  },
  {
    kind: "error",
    useZh: "数值超出范围",
    useEn: "Out of range",
    wave: "Triangle 260→165Hz · 24ms",
    ios: "UINotification(.error)",
    android: "REJECT",
  },
  {
    kind: "pop",
    useZh: "收藏加星",
    useEn: "Starred",
    wave: "Sine 480→780Hz · 12ms",
    ios: "UIImpact(.light)",
    android: "CONTEXT_CLICK",
  },
];

function SoundHapticsTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-interaction", locale);
  const [soundEnabled, setSoundEnabled] = React.useState<boolean>(() => isToneSoundEnabled());
  const [activeCue, setActiveCue] = React.useState<ToneSoundKind | null>(null);
  const [lastCueNote, setLastCueNote] = React.useState<string | null>(null);

  // Wired controls state
  const [sliderVal, setSliderVal] = React.useState(40);
  const [demoSwitchOn, setDemoSwitchOn] = React.useState(true);
  const [quotaVal, setQuotaVal] = React.useState("80");
  const [starred, setStarred] = React.useState(false);

  const pulseTimerRef = React.useRef<number | null>(null);

  const flashCue = React.useCallback(
    (kind: ToneSoundKind, played: boolean) => {
      setActiveCue(kind);
      setLastCueNote(played ? t("已播放", "Played") : t("静音", "Muted"));
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = window.setTimeout(() => setActiveCue(null), 420);
    },
    [t]
  );

  React.useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const handleMasterToggle = (next: boolean) => {
    setSoundEnabled(next);
    setToneSoundEnabled(next);
    if (next) {
      const ok = triggerToneSound("toggle-on", { force: true });
      flashCue("toggle-on", ok);
    } else {
      setLastCueNote(t("已静音", "Muted"));
    }
  };

  const fireFromControl = (kind: ToneSoundKind) => {
    const played = triggerToneSound(kind);
    flashCue(kind, played);
  };

  const auditionPad = (kind: ToneSoundKind) => {
    const played = triggerToneSound(kind, { force: true });
    flashCue(kind, played);
  };

  const quotaNum = Number(quotaVal);
  const quotaInvalid =
    quotaVal.trim() !== "" && (!Number.isFinite(quotaNum) || quotaNum > 100 || quotaNum < 1);

  const tokens: SystemTokenItem[] = [
    {
      token: "isToneSoundEnabled()",
      value: "default: false (Opt-In)",
      note: t("严格默认静音，需用户主动开启", "Strictly muted until user opts in"),
    },
    {
      token: "triggerToneSound(kind)",
      value: "8–24ms · 0 asset",
      note: t("纯 Web Audio 实时合成，零音频文件下载", "Zero-asset Web Audio synthesis"),
    },
    {
      token: "TONE_SOUND_COOLDOWN_MS",
      value: "25ms polyphony gate",
      note: t("拖动滑块时限制触发频率，避免连发刺耳", "Throttles rapid drags to prevent buzz"),
    },
    {
      token: "prefers-reduced-motion",
      value: "auto-silent",
      note: t("系统开启减弱动效时自动彻底静音", "Automatically silenced under reduced motion"),
    },
  ];

  return (
    <div
      id={embedded ? "acoustic-cues" : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          : "min-w-0 space-y-5"
      }
    >
      <SystemControlBar>
        <div className="flex items-center gap-2 text-[var(--tone-ink)]">
          {soundEnabled ? (
            <Volume2
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-accent)]"
            />
          ) : (
            <VolumeX
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-ink-muted)]"
            />
          )}
          <ToneSwitch
            checked={soundEnabled}
            onCheckedChange={handleMasterToggle}
            sound={false}
            label={t("控件音效", "Control sounds")}
          />
        </div>
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {lastCueNote ?? (soundEnabled ? t("已开启", "On") : t("静音", "Muted"))}
        </span>
      </SystemControlBar>

      {/* 1. Real Interactive Controls Wired to Micro-Acoustics */}
      <SystemStageFrame
        id={embedded ? "acoustic-cues-stage" : "acoustic-cues"}
        label={t("提示音", "Cues")}
      >
        <div className="grid min-w-0 grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {/* Slider -> tick */}
          <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("滑块", "Slider")}
            </span>
            <ToneSlider
              value={sliderVal}
              onValueChange={(v) => {
                setSliderVal(v);
                fireFromControl("tick");
              }}
              min={0}
              max={100}
              step={10}
              formatValue={(v) => `${v}%`}
              showValue
              aria-label={t("试听滑块", "Acoustic slider")}
            />
          </div>

          {/* Switch -> toggle-on / toggle-off */}
          <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("开关", "Switch")}
            </span>
            <ToneSwitch
              checked={demoSwitchOn}
              sound={false}
              onCheckedChange={(next) => {
                setDemoSwitchOn(next);
                fireFromControl(next ? "toggle-on" : "toggle-off");
              }}
              label={demoSwitchOn ? t("已开启", "Enabled") : t("已关闭", "Disabled")}
            />
          </div>

          {/* Confirm Button & Star Button -> confirm / pop */}
          <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("按钮", "Buttons")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                size="sm"
                variant="primary"
                sound={false}
                onClick={() => fireFromControl("confirm")}
              >
                <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{t("保存", "Confirm")}</span>
              </ToneButton>
              <ToneButton
                size="sm"
                variant="secondary"
                aria-pressed={starred}
                sound={false}
                onClick={() => {
                  setStarred((s) => !s);
                  fireFromControl("pop");
                }}
              >
                <Star
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  fill={starred ? "currentColor" : "none"}
                  className={starred ? "text-[var(--tone-accent)]" : undefined}
                />
                <StableToggleLabel
                  active={starred}
                  activeLabel={t("已收藏", "Starred")}
                  inactiveLabel={t("收藏", "Star")}
                />
              </ToneButton>
            </div>
          </div>

          {/* Out-of-Range Input -> error (spans full width on md/lg cleanly) */}
          <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)] md:col-span-2 lg:col-span-3">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("数值范围", "Numeric range")}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="min-w-[160px] flex-1">
                <ToneInput
                  locale={locale}
                  size="sm"
                  inputMode="numeric"
                  value={quotaVal}
                  error={
                    quotaInvalid
                      ? t("数值超出 1–100 范围", "Value must be between 1 and 100")
                      : false
                  }
                  onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                    if (e.key === "Enter") {
                      e.preventDefault();
                      fireFromControl(quotaInvalid ? "error" : "confirm");
                    }
                  }}
                  onChange={(e) => {
                    const v = e.target.value;
                    const wasInvalid = quotaInvalid;
                    setQuotaVal(v);
                    const n = Number(v);
                    const nextInvalid =
                      v.trim() !== "" && (!Number.isFinite(n) || n > 100 || n < 1);
                    if (nextInvalid && !wasInvalid) {
                      fireFromControl("error");
                    }
                  }}
                  aria-label={t("配额数值 1 到 100", "Quota value 1 to 100")}
                />
              </div>
              <ToneButton
                size="sm"
                variant="secondary"
                sound={false}
                onClick={() => {
                  setQuotaVal("150");
                  fireFromControl("error");
                }}
              >
                {t("填入 150", "Try 150")}
              </ToneButton>
              <ToneButton
                size="sm"
                variant="ghost"
                sound={false}
                onClick={() => {
                  setQuotaVal("80");
                  fireFromControl("confirm");
                }}
              >
                {t("改回 80", "Back to 80")}
              </ToneButton>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* 2. 6 Playable Acoustic Pads + iOS UIKit / Android Compose Haptics Mapping */}
      <SystemStageFrame id="haptic-mapping" label={t("触感映射", "Haptic mapping")}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {ACOUSTIC_PADS.map((pad) => {
              const firing = activeCue === pad.kind;
              return (
                <button
                  key={pad.kind}
                  type="button"
                  onClick={() => auditionPad(pad.kind)}
                  className={[
                    "tone-focus flex cursor-pointer flex-col justify-between gap-2 rounded-[var(--tone-radius-lg)] p-3 text-left transition-colors",
                    firing
                      ? "bg-[var(--tone-bg-selected)] shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-accent)]/30"
                      : "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)]",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t(pad.useZh, pad.useEn)}
                    </span>
                    <Volume2
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className={
                        firing ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-faint)]"
                      }
                    />
                  </div>
                  <div className="tone-tabular truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {pad.wave}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-[length:calc(13.5px*var(--tone-font-scale,1))]">
              <thead className="bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                <tr className="border-b border-[var(--tone-border-subtle)]">
                  <th className="px-3 py-2.5 font-medium">Tone Cue</th>
                  <th className="px-3 py-2.5 font-medium">Web Audio</th>
                  <th className="px-3 py-2.5 font-medium">iOS (UIKit)</th>
                  <th className="px-3 py-2.5 font-medium">Android (Compose)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {ACOUSTIC_PADS.map((pad) => (
                  <tr
                    key={pad.kind}
                    onClick={() => auditionPad(pad.kind)}
                    className={[
                      "cursor-pointer transition-colors",
                      activeCue === pad.kind
                        ? "bg-[var(--tone-bg-selected)]"
                        : "hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    <td className="px-3 py-2.5 font-semibold text-[var(--tone-ink)]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          auditionPad(pad.kind);
                        }}
                        aria-label={t("试听 {kind}", "Play {kind}", { kind: pad.kind })}
                        className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-start font-semibold text-[var(--tone-ink)]"
                      >
                        {pad.kind}
                      </button>
                    </td>
                    <td className="px-3 py-2.5 text-[var(--tone-ink-secondary)]">{pad.wave}</td>
                    <td className="px-3 py-2.5 text-[var(--tone-ink-secondary)]">{pad.ios}</td>
                    <td className="px-3 py-2.5 text-[var(--tone-ink-muted)]">{pad.android}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SystemStageFrame>

      {!embedded ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 22. Page Transitions & Spatial Navigation ("transitions")                  */
/* -------------------------------------------------------------------------- */

interface TransitionTopologyRow {
  kind: string;
  nameZh: string;
  nameEn: string;
  budget: string;
  web: string;
  ios: string;
  android: string;
  miniZh: string;
  miniEn: string;
}

const TRANSITION_TOPOLOGY: readonly TransitionTopologyRow[] = [
  {
    kind: "sibling",
    nameZh: "同级切换",
    nameEn: "Sibling / Tab",
    budget: "180ms / 0px",
    web: "View Transition cross-fade",
    ios: "TabView / .opacity",
    android: "fadeIn(180ms) + fadeOut(120ms)",
    miniZh: "wx.switchTab (0ms)",
    miniEn: "wx.switchTab (0ms)",
  },
  {
    kind: "forward",
    nameZh: "层级下钻",
    nameEn: "Drill-in (Push)",
    budget: "180ms / +14px",
    web: 'data-tone-nav-dir="forward"',
    ios: "NavigationStack push",
    android: "slideInHorizontally + fadeIn",
    miniZh: "wx.navigateTo",
    miniEn: "wx.navigateTo",
  },
  {
    kind: "back",
    nameZh: "层级返回",
    nameEn: "Pop (Back)",
    budget: "120ms exit / -14px",
    web: 'data-tone-nav-dir="back"',
    ios: "Interactive edge-swipe pop",
    android: "Predictive Back gesture",
    miniZh: "wx.navigateBack",
    miniEn: "wx.navigateBack",
  },
  {
    kind: "none",
    nameZh: "高频筛选",
    nameEn: "Filter / Sort",
    budget: "0ms (Instant)",
    web: 'kind="none"',
    ios: ".transaction { animation = nil }",
    android: "EnterTransition.None",
    miniZh: "直接更新列表",
    miniEn: "Update list directly (0ms)",
  },
];

interface MiniProjectItem {
  id: string;
  name: string;
  owner: string;
  statusZh: string;
  statusEn: string;
  updated: string;
}

const MINI_PROJECTS: readonly MiniProjectItem[] = [
  {
    id: "core-tokens",
    name: "tone-tokens",
    owner: "design-sys",
    statusZh: "已发布",
    statusEn: "Published",
    updated: "12m ago",
  },
  {
    id: "web-shell",
    name: "app-shell",
    owner: "platform",
    statusZh: "评审中",
    statusEn: "In Review",
    updated: "1h ago",
  },
  {
    id: "native-bridge",
    name: "swiftui-bridge",
    owner: "mobile",
    statusZh: "草稿",
    statusEn: "Draft",
    updated: "3h ago",
  },
];

function TransitionsTopic({
  locale,
  embedded = false,
  motionMode: controlledMotionMode,
  onMotionModeChange,
}: {
  locale: Locale;
  embedded?: boolean;
  motionMode?: ToneMotionMode;
  onMotionModeChange?: (next: ToneMotionMode) => void;
}) {
  const t = useLocaleCopy("system-interaction", locale);
  const [localMotionMode, setLocalMotionMode] = React.useState<ToneMotionMode>("normal");
  const motionMode = controlledMotionMode ?? localMotionMode;
  const setMotionMode = onMotionModeChange ?? setLocalMotionMode;
  const [tab, setTab] = React.useState<"projects" | "docs" | "settings">("projects");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [filterOnlyPublished, setFilterOnlyPublished] = React.useState(false);
  const [lastKind, setLastKind] = React.useState<TonePageTransitionKind>("sibling");

  const activeKey = selectedId ? `detail:${selectedId}` : tab;
  const selectedItem = MINI_PROJECTS.find((p) => p.id === selectedId) ?? MINI_PROJECTS[0];
  const visibleProjects = filterOnlyPublished
    ? MINI_PROJECTS.filter((p) => p.id === "core-tokens")
    : MINI_PROJECTS;

  const switchTab = (next: "projects" | "docs" | "settings") => {
    setLastKind(selectedId ? "back" : "sibling");
    setSelectedId(null);
    setTab(next);
  };

  const openDetail = (id: string) => {
    setLastKind("forward");
    setSelectedId(id);
  };

  const goBack = () => {
    setLastKind("back");
    setSelectedId(null);
  };

  const toggleFilter = () => {
    setLastKind("none");
    setFilterOnlyPublished((v) => !v);
  };

  const effectiveKind: TonePageTransitionKind =
    motionMode === "instant"
      ? "none"
      : motionMode === "reduced" && lastKind !== "none"
        ? "fade"
        : lastKind;

  const travelX =
    motionMode !== "normal" || lastKind === "sibling" || lastKind === "fade" || lastKind === "none"
      ? 0
      : lastKind === "forward"
        ? TONE_PAGE_TRAVEL
        : -TONE_PAGE_TRAVEL;

  const scopedMotionConfig =
    motionMode === "instant"
      ? { reducedMotion: "always" as const, transition: TONE_INSTANT_TRANSITION }
      : motionMode === "reduced"
        ? { reducedMotion: "always" as const, transition: TONE_REDUCED_TRANSITION }
        : { reducedMotion: "user" as const, transition: undefined };

  const tokens: SystemTokenItem[] = [
    {
      token: "--tone-dur-page-enter",
      value: "180ms (≤250ms)",
      note: t("新页落位时长，轻快不拖延", "New view settle duration, always ≤250ms"),
    },
    {
      token: "--tone-dur-page-exit",
      value: "120ms · --tone-ease-exit",
      note: t(
        "旧页面经加速曲线更快退出，不拖慢新页面出现",
        "Outgoing view accelerates out faster than incoming"
      ),
    },
    {
      token: "--tone-page-travel",
      value: "14px",
      note: t("仅下钻/返回使用 14px 微位移", "14px travel for push/pop only"),
    },
    {
      token: ".tone-vt-persist-header",
      value: "view-transition-name: tone-header",
      note: t("锚定顶栏不重绘", "Keeps top bar anchored"),
    },
    {
      token: "data-tone-nav-dir",
      value: "sibling | forward | back | none",
      note: t("驱动页面转场空间方向", "Drives View Transitions direction"),
    },
    {
      token: "TonePageTransition",
      value: "Router-agnostic primitive",
      note: t("适配 TanStack Router / Next.js / React Router", "Works with any React router"),
    },
    {
      token: "Layout Boundary",
      value: "Homogeneous vs Heterogeneous",
      note: t(
        "同构壳用 View Transitions；跨侧栏宽度的异构路由关闭 defaultViewTransition，改用容器 opacity settle / TonePageTransition",
        "Use native View Transitions for matching shells; disable defaultViewTransition across heterogeneous sidebars and use container opacity settle / TonePageTransition"
      ),
    },
  ];

  return (
    <section
      id={embedded ? "page-transitions" : undefined}
      data-system-toc={embedded ? t("页面转场与空间导航", "Page transitions") : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-5 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          : "min-w-0 space-y-5"
      }
    >
      {embedded ? (
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("页面转场与空间导航", "Page transitions")}
        </h2>
      ) : null}
      {!embedded ? (
        <SystemControlBar>
          <ToneSegmentedControl<ToneMotionMode>
            size="sm"
            value={motionMode}
            onChange={setMotionMode}
            ariaLabel={t("转场动效模式", "Transition motion mode")}
            options={[
              { value: "normal", label: t("标准转场", "Normal") },
              { value: "reduced", label: t("减弱动效", "Reduced") },
              { value: "instant", label: t("瞬时 0ms", "Instant") },
            ]}
          />
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {motionMode === "instant"
              ? "0ms · 0px"
              : motionMode === "reduced"
                ? "120ms · 0px"
                : "180ms / 120ms / 14px"}
          </span>
        </SystemControlBar>
      ) : null}

      {/* Interactive Spatial Navigation Sandbox (Dogfooding real TonePageTransition) */}
      <div data-tone-motion={motionMode === "instant" ? "instant" : undefined}>
        <MotionConfig
          reducedMotion={scopedMotionConfig.reducedMotion}
          transition={scopedMotionConfig.transition}
        >
          <SystemStageFrame
            id={embedded ? "page-transitions-stage" : "page-transitions"}
            label={t("页面转场", "Page transitions")}
            actions={
              <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {effectiveKind === "sibling"
                  ? t("同级切换", "sibling")
                  : effectiveKind === "forward"
                    ? t("深入下钻", "forward")
                    : effectiveKind === "back"
                      ? t("返回上级", "back")
                      : t("瞬时更新", "none")}{" "}
                · {travelX}px
              </span>
            }
          >
            <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]">
              {/* Anchored Persistent Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
                <ToneSegmentedControl<"projects" | "docs" | "settings">
                  value={tab}
                  onChange={switchTab}
                  size="sm"
                  locale={locale}
                  ariaLabel={t("演示路由导航", "Sandbox route navigation")}
                  options={[
                    { value: "projects", label: t("项目", "Projects") },
                    { value: "docs", label: t("规范", "Specs") },
                    { value: "settings", label: t("设置", "Settings") },
                  ]}
                />
              </div>

              {/* Transitioning Main Well powered directly by TonePageTransition */}
              <div className="relative min-h-[212px] overflow-hidden p-4">
                <TonePageTransition
                  transitionKey={activeKey}
                  kind={effectiveKind}
                  mode="presence"
                  className="space-y-3"
                >
                  {selectedId ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <ToneButton size="xs" variant="secondary" onClick={goBack}>
                          <ArrowLeft size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          <span>{t("返回项目", "Back to Projects")}</span>
                        </ToneButton>
                        <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t("项目", "Projects")} / {selectedItem.name}
                        </span>
                      </div>
                      <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                            {selectedItem.name}
                          </span>
                          <ToneBadge tone="success">
                            {t(selectedItem.statusZh, selectedItem.statusEn)}
                          </ToneBadge>
                        </div>
                        <div className="tone-tabular mt-3 flex items-center gap-4 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          <span>
                            {t("负责团队", "Owner")}: {selectedItem.owner}
                          </span>
                          <span>
                            {t("更新于", "Updated")} {selectedItem.updated}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : tab === "projects" ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {t("项目", "Projects")}
                        </span>
                        <ToneButton
                          size="xs"
                          variant="secondary"
                          aria-pressed={filterOnlyPublished}
                          onClick={toggleFilter}
                        >
                          <StableToggleLabel
                            active={filterOnlyPublished}
                            activeLabel={t("显示全部", "Show all")}
                            inactiveLabel={t("仅看已发布", "Published only")}
                          />
                        </ToneButton>
                      </div>
                      <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                        {visibleProjects.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => openDetail(item.id)}
                            className="tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                          >
                            <div className="min-w-0">
                              <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                                {item.name}
                              </div>
                              <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                                {item.owner} · {item.updated}
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              <span>{t(item.statusZh, item.statusEn)}</span>
                              <ArrowRight
                                size={13}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                              />
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : tab === "docs" ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {t("设计规范", "Design specs")}
                        </span>
                        <span className="tone-tabular text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          180ms · 0px
                        </span>
                      </div>
                      <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                        {[
                          {
                            zh: "空间导航转场",
                            en: "Spatial navigation transitions",
                            meta: "180ms",
                          },
                          {
                            zh: "持久化顶栏与侧栏",
                            en: "Anchored header & sidebar",
                            meta: "0px shift",
                          },
                          {
                            zh: "系统动效偏好降级",
                            en: "Reduced & instant fallback",
                            meta: "a11y",
                          },
                        ].map((doc) => (
                          <div
                            key={doc.en}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]"
                          >
                            <span className="font-medium text-[var(--tone-ink)]">
                              {t(doc.zh, doc.en)}
                            </span>
                            <span className="tone-tabular text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {doc.meta}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {t("偏好设置", "Preferences")}
                        </span>
                        <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          tone-header
                        </span>
                      </div>
                      <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                        {[
                          {
                            zh: "导航栏锚定",
                            en: "Header persistence",
                            val: "view-transition-name",
                          },
                          {
                            zh: "页面位移动画",
                            en: "Hierarchical travel",
                            val: "--tone-page-travel: 14px",
                          },
                          { zh: "高频过滤响应", en: "Filter & sort updates", val: "0ms instant" },
                        ].map((row) => (
                          <div
                            key={row.en}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]"
                          >
                            <span className="font-medium text-[var(--tone-ink)]">
                              {t(row.zh, row.en)}
                            </span>
                            <code className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {row.val}
                            </code>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </TonePageTransition>
              </div>
            </div>
          </SystemStageFrame>
        </MotionConfig>
      </div>

      {/* Cross-Platform Spatial Transition Matrix */}
      <SystemStageFrame id="transition-mapping" label={t("转场映射", "Transition mapping")}>
        <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[length:calc(13.5px*var(--tone-font-scale,1))]">
            <thead>
              <tr className="border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <th className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2.5 font-medium whitespace-nowrap">
                  {t("关系", "Relation")}
                </th>
                <th className="px-3 py-2.5 font-medium whitespace-nowrap">{t("预算", "Budget")}</th>
                <th className="px-3 py-2.5 font-medium whitespace-nowrap">Web</th>
                <th className="px-3 py-2.5 font-medium whitespace-nowrap">iOS (SwiftUI)</th>
                <th className="px-3 py-2.5 font-medium whitespace-nowrap">Android (Compose)</th>
                <th className="px-3 py-2.5 font-medium whitespace-nowrap">
                  {t("小程序", "MiniProgram")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[length:calc(13px*var(--tone-font-scale,1))]">
              {TRANSITION_TOPOLOGY.map((row) => (
                <tr key={row.kind} className="group/row hover:bg-[var(--tone-bg-hover)]">
                  <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)] group-hover/row:bg-[var(--tone-bg-hover)]">
                    {t(row.nameZh, row.nameEn)}
                  </td>
                  <td className="tone-tabular px-3 py-2.5 font-medium whitespace-nowrap text-[var(--tone-accent-ink)]">
                    {row.budget}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[var(--tone-ink-secondary)]">
                    {row.web}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[var(--tone-ink-secondary)]">
                    {row.ios}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[var(--tone-ink-secondary)]">
                    {row.android}
                  </td>
                  <td className="px-3 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t(row.miniZh, row.miniEn)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SystemStageFrame>

      {/* Engineering Boundary: Homogeneous View Transitions vs Heterogeneous Layout Settle */}
      <SystemStageFrame
        id="transition-architecture-boundary"
        label={t("路由外壳选型边界", "Shell Transition Boundary")}
      >
        <div className="grid grid-cols-1 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("同构布局路由", "Homogeneous Shell Routes")}
              </span>
              <ToneBadge tone="success">View Transitions</ToneBadge>
            </div>
            <p className="mt-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t(
                "顶栏与侧栏宽度保持一致的同区切换（如列表 ↔ 详情、文档页内跳转）启用原生 View Transitions，配合 .tone-vt-persist-header 与 data-tone-nav-dir 锚定壳层。",
                "Routes sharing identical header and sidebar geometry (list ↔ detail or in-section drill-in) use native View Transitions with .tone-vt-persist-header and data-tone-nav-dir."
              )}
            </p>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("异构侧栏布局", "Heterogeneous Sidebar Shells")}
              </span>
              <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                Opacity Settle
              </code>
            </div>
            <p className="mt-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
              {t(
                "跨异构侧栏栏目切换时设 defaultViewTransition: false，保持顶栏常驻，由 TonePageTransition 承载主井落位。",
                "Set defaultViewTransition: false across heterogeneous sidebar shells so AppShell stays mounted while TonePageTransition settles the content well."
              )}
            </p>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter
        id={embedded ? "reference-tokens-transitions" : undefined}
        tokensTitle={
          embedded
            ? t("页面转场变量", "Page Transitions Tokens")
            : t("参考变量", "Reference Tokens")
        }
        tokens={tokens}
      />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Group Router Export                                                        */
/* -------------------------------------------------------------------------- */

function MotionCombinedTopic({ locale }: { locale: Locale }) {
  const [motionMode, setMotionMode] = React.useState<ToneMotionMode>("normal");
  return (
    <div className="space-y-12">
      <MotionTopic locale={locale} motionMode={motionMode} onMotionModeChange={setMotionMode} />
      <TransitionsTopic
        locale={locale}
        embedded
        motionMode={motionMode}
        onMotionModeChange={setMotionMode}
      />
    </div>
  );
}

export function InteractionGroupTopic({
  slug,
  locale,
  embedded = false,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "states":
      return (
        <StatesTopic locale={locale}>
          <LoadingTopic locale={locale} embedded />
        </StatesTopic>
      );
    case "keyboards":
      return (
        <div className="space-y-12">
          <KeyboardsTopic locale={locale} />
          <FocusPointerTopic locale={locale} embedded />
        </div>
      );
    case "touch-gestures":
      return <TouchGesturesTopic locale={locale} />;
    case "motion":
      return <MotionCombinedTopic locale={locale} />;
    case "sound-haptics":
      return <SoundHapticsTopic locale={locale} embedded={embedded} />;
    default:
      return null;
  }
}
