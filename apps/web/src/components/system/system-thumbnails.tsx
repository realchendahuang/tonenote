import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import type { Locale } from "@tonenote/core";
import {
  ArrowUp,
  Bell,
  Check,
  Cpu,
  Eye,
  EyeOff,
  FileText,
  FolderPlus,
  Home,
  Layers,
  Lock,
  Monitor,
  Play,
  RotateCcw,
  Search,
  Settings,
  Shield,
  Smartphone,
  Square,
  Tablet,
  Undo2,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

/**
 * Pure-DOM, zero-heavy-dependency interactive mini preview thumbnails for all 31
 * `/system` specification topics inside the `h-[172px]` `CatalogPreviewCard` stage.
 * Consumes `--tone-*` semantic tokens exclusively and stays reactive to Light/Dark & palettes.
 */

const STAGE_WRAP = "flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-3";
const CARD_FRAME =
  "w-full min-w-0 max-w-[260px] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start shadow-[var(--tone-shadow-xs)]";

const T12 = "text-[length:calc(12px*var(--tone-font-scale,1))]";
const T13 = "text-[length:calc(13px*var(--tone-font-scale,1))]";
const T14 = "text-[length:calc(14px*var(--tone-font-scale,1))]";
const T20 = "text-[length:calc(20px*var(--tone-font-scale,1))]";
const T28 = "text-[length:calc(28px*var(--tone-font-scale,1))]";

const TR_COLORS =
  "transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";
const TR_LAYOUT =
  "transition-[transform,opacity,background-color,border-color,color,box-shadow,padding,height,border-radius] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

const CHIP_BTN = `tone-focus inline-flex min-h-[26px] items-center justify-center rounded-[var(--tone-radius-pill)] border px-2.5 ${T12} leading-none font-medium ${TR_COLORS}`;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/* ── Group 1: Brand (2) ── */

function PrinciplesThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [focus, setFocus] = React.useState<0 | 1 | 2>(1);
  const labels = [t("精简", "Restraint"), t("焦点", "Focus"), t("层次", "Depth")] as const;

  return (
    <div className={STAGE_WRAP}>
      <div className="relative h-[124px] w-full max-w-[236px]">
        {([0, 1, 2] as const).map((idx) => {
          const isFocused = focus === idx;
          const offsetX = idx * 12;
          const offsetY = idx * 14;
          return (
            <button
              key={idx}
              type="button"
              aria-pressed={isFocused}
              onClick={() => setFocus(idx)}
              style={{
                transform: `translate(${offsetX}px, ${offsetY}px)`,
                zIndex: isFocused ? 3 : 2 - idx,
              }}
              className={`tone-focus absolute start-0 top-0 flex h-[90px] w-[calc(100%-24px)] items-end justify-between rounded-[var(--tone-radius-lg)] border p-3 text-start ${TR_LAYOUT} ${
                isFocused
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-xs)]"
              }`}
            >
              <span
                className={`${T12} tone-tabular ${
                  isFocused ? "font-medium text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                }`}
              >
                0{idx + 1} · {labels[idx]}
              </span>
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${TR_COLORS} ${
                  isFocused ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function IdentityThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [showReticle, setShowReticle] = React.useState(true);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={showReticle}
        onClick={() => setShowReticle((v) => !v)}
        aria-label={t("切换 2× 安全留白辅助线", "Toggle 2× clearspace reticle")}
        className={`tone-focus relative flex h-[128px] w-full max-w-[232px] items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] ${TR_LAYOUT}`}
      >
        <div
          className={`relative flex size-[86px] items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed ${TR_LAYOUT} ${
            showReticle ? "border-[var(--tone-accent)]/60" : "border-transparent"
          }`}
        >
          {showReticle ? (
            <>
              <span
                aria-hidden="true"
                className="absolute -start-1 -top-1 size-2 border-s border-t border-[var(--tone-accent)]"
              />
              <span
                aria-hidden="true"
                className="absolute -end-1 -top-1 size-2 border-e border-t border-[var(--tone-accent)]"
              />
              <span
                aria-hidden="true"
                className="absolute -start-1 -bottom-1 size-2 border-s border-b border-[var(--tone-accent)]"
              />
              <span
                aria-hidden="true"
                className="absolute -end-1 -bottom-1 size-2 border-e border-b border-[var(--tone-accent)]"
              />
              <span
                className={`tone-tabular absolute end-2 -top-2.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-1 ${T12} leading-none font-medium text-[var(--tone-ink-secondary)]`}
              >
                2×
              </span>
            </>
          ) : null}
          <ToneMark className="size-10" variant="surface" />
        </div>
      </button>
    </div>
  );
}

/* ── Group 2: Foundations (8) ── */

const TOKEN_SWATCHES = [
  {
    id: "primary",
    dotClass: "bg-[var(--tone-primary)]",
    solidClass: "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    softClass:
      "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]",
  },
  {
    id: "info",
    dotClass: "bg-[var(--tone-info-solid)]",
    solidClass: "bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
    softClass: "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-info-ink)]",
  },
  {
    id: "success",
    dotClass: "bg-[var(--tone-success-solid)]",
    solidClass: "bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
    softClass:
      "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-success-ink)]",
  },
] as const;

function TokensThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [active, setActive] = React.useState(0);
  const names = [t("墨黑", "Obsidian"), t("靛蓝", "Info"), t("松绿", "Success")] as const;
  const current = TOKEN_SWATCHES[active] ?? TOKEN_SWATCHES[0];

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-3 p-3.5`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2" role="group" aria-label={t("主题色", "Accent")}>
            {TOKEN_SWATCHES.map((swatch, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={names[idx]}
                  onClick={() => setActive(idx)}
                  className={`tone-focus flex size-7 items-center justify-center rounded-full border ${TR_LAYOUT} ${
                    selected
                      ? "border-[var(--tone-ink)] bg-[var(--tone-bg-subtle)]"
                      : "border-[var(--tone-border)]"
                  }`}
                >
                  <span className={`size-4 rounded-full ${swatch.dotClass}`} />
                </button>
              );
            })}
          </div>
          <span className={`${T12} text-[var(--tone-ink-secondary)]`}>{names[active]}</span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-8 flex-1 items-center justify-center rounded-[var(--tone-radius-md)] px-3 ${T13} font-medium ${TR_COLORS} ${current.solidClass}`}
          >
            {t("发布", "Publish")}
          </span>
          <span
            className={`inline-flex h-8 items-center justify-center rounded-[var(--tone-radius-pill)] border px-2.5 ${T12} font-medium ${TR_COLORS} ${current.softClass}`}
          >
            {t("语义", "Token")}
          </span>
        </div>
      </div>
    </div>
  );
}

function ColorThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [inverted, setInverted] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={inverted}
        onClick={() => setInverted((v) => !v)}
        className={`tone-focus grid h-[120px] w-full max-w-[248px] grid-cols-2 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] text-start shadow-[var(--tone-shadow-xs)] ${TR_LAYOUT}`}
      >
        <div
          className={`flex flex-col justify-between p-3 ${TR_COLORS} ${
            inverted
              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
              : "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]"
          }`}
        >
          <span className={`${T12} font-medium`}>
            {inverted ? t("反转", "Inverted") : t("纸面", "Paper")}
          </span>
          <div className="space-y-0.5">
            <div className={`${T20} leading-none font-semibold`}>Aa</div>
            <div className={`tone-tabular ${T12}`}>≥15:1 AAA</div>
          </div>
        </div>

        <div
          className={`flex flex-col justify-between border-s border-[var(--tone-border-subtle)] p-3 ${TR_COLORS} ${
            inverted
              ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]"
              : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          }`}
        >
          <span className={`${T12} font-medium`}>
            {inverted ? t("纸面", "Paper") : t("反转", "Inverted")}
          </span>
          <div className="space-y-0.5">
            <div className={`${T20} leading-none font-semibold`}>Aa</div>
            <div className={`tone-tabular ${T12}`}>≥4.5:1 AA</div>
          </div>
        </div>
      </button>
    </div>
  );
}

function TypographyThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [strong, setStrong] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={strong}
        onClick={() => setStrong((v) => !v)}
        className={`${CARD_FRAME} tone-focus flex flex-col justify-between gap-2.5 p-3.5 ${TR_LAYOUT}`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`leading-none text-[var(--tone-ink)] ${TR_LAYOUT} ${
              strong ? `${T28} font-semibold` : `${T28} font-normal`
            }`}
          >
            Aa
          </span>
          <span className={`tone-tabular ${T12} font-medium text-[var(--tone-ink-secondary)]`}>
            {strong ? "600 · 1.125×" : "400 · 1.0×"}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2">
          <span className={`${T12} text-[var(--tone-ink-muted)]`}>{t("等宽数字", "Tabular")}</span>
          <span
            className={`tone-tabular ${T14} text-[var(--tone-ink)] ${
              strong ? "font-semibold" : "font-normal"
            }`}
          >
            1,234.56
          </span>
        </div>
      </button>
    </div>
  );
}

type DensityMode = "compact" | "default" | "spacious";

function LayoutThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [density, setDensity] = React.useState<DensityMode>("default");
  const rowHeight =
    density === "compact" ? "h-[20px]" : density === "spacious" ? "h-[30px]" : "h-[25px]";
  const modes: readonly { id: DensityMode; label: string }[] = [
    { id: "compact", label: t("紧凑", "Compact") },
    { id: "default", label: t("默认", "Default") },
    { id: "spacious", label: t("宽松", "Airy") },
  ];

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2 p-2.5`}>
        <div className="flex items-center gap-1" role="group" aria-label={t("密度", "Density")}>
          {modes.map((m) => {
            const active = density === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDensity(m.id)}
                className={`${CHIP_BTN} min-w-0 flex-1 px-1 ${
                  active
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <span className="truncate">{m.label}</span>
              </button>
            );
          })}
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
          {[t("摘要", "Summary"), t("指标", "Metrics"), t("记录", "History")].map((label, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-2.5 leading-none ${T12} text-[var(--tone-ink-secondary)] ${TR_LAYOUT} ${rowHeight}`}
            >
              <span>{label}</span>
              <span className="tone-tabular text-[var(--tone-ink-muted)]">0{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShapeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [elevated, setElevated] = React.useState(true);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={elevated}
        onClick={() => setElevated((v) => !v)}
        className={`tone-focus flex w-full max-w-[238px] items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start ${TR_LAYOUT} ${
          elevated ? "shadow-[var(--tone-shadow-md)]" : "shadow-none"
        }`}
      >
        <div
          className={`flex size-[64px] shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-2 ${TR_LAYOUT}`}
        >
          <div className="h-full w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)]/50 bg-[var(--tone-bg-surface)]" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className={`${T13} font-medium text-[var(--tone-ink)]`}>
            {elevated ? t("浮起", "Elevated") : t("扁平", "Flat")}
          </div>
          <div className={`tone-tabular ${T12} text-[var(--tone-ink-muted)]`}>
            {t("同心圆角 · 1px", "Concentric · 1px")}
          </div>
        </div>
      </button>
    </div>
  );
}

function MaterialsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [playing, setPlaying] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div
        className="relative flex h-[126px] w-full max-w-[248px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, var(--tone-border-subtle) 0px, var(--tone-border-subtle) 1px, transparent 1px, transparent 16px), repeating-linear-gradient(90deg, var(--tone-border-subtle) 0px, var(--tone-border-subtle) 1px, transparent 1px, transparent 16px)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -end-4 -bottom-5 size-24 rounded-full bg-[var(--tone-accent)]/20"
        />
        <div
          aria-hidden="true"
          className="absolute -start-4 -top-5 size-20 rounded-full bg-[var(--tone-info-solid)]/20"
        />
        <button
          type="button"
          aria-pressed={playing}
          onClick={() => setPlaying((v) => !v)}
          className={`tone-glass-media tone-focus relative z-10 inline-flex h-10 items-center gap-2 rounded-[var(--tone-radius-pill)] border px-4 ${T13} font-medium text-[var(--tone-ink)] ${TR_LAYOUT}`}
        >
          {playing ? (
            <Square className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          ) : (
            <Play className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          )}
          <span>{playing ? t("播放中", "Playing") : t("媒体玻璃", "Media Glass")}</span>
        </button>
      </div>
    </div>
  );
}

const ICON_SPECIMENS = [
  { id: "home", Icon: Home, label: "Home" },
  { id: "search", Icon: Search, label: "Search" },
  { id: "bell", Icon: Bell, label: "Bell" },
  { id: "file", Icon: FileText, label: "FileText" },
  { id: "layers", Icon: Layers, label: "Layers" },
  { id: "shield", Icon: Shield, label: "Shield" },
  { id: "settings", Icon: Settings, label: "Settings" },
  { id: "lock", Icon: Lock, label: "Lock" },
] as const;

function IconsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [selected, setSelected] = React.useState(0);
  const active = ICON_SPECIMENS[selected] ?? ICON_SPECIMENS[0];

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2 p-2.5`}>
        <div className="grid grid-cols-4 gap-1.5" role="group" aria-label={t("图标", "Icons")}>
          {ICON_SPECIMENS.map(({ id, Icon, label }, idx) => {
            const isSelected = idx === selected;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                aria-label={label}
                onClick={() => setSelected(idx)}
                className={`tone-focus flex h-9 items-center justify-center rounded-[var(--tone-radius-md)] border ${TR_COLORS} ${
                  isSelected
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-transparent text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <Icon className="size-4 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] px-1 pt-1.5">
          <span className={`${T12} font-medium text-[var(--tone-ink)]`}>{active.label}</span>
          <span className={`tone-tabular ${T12} text-[var(--tone-ink-muted)]`}>1.5px</span>
        </div>
      </div>
    </div>
  );
}

function WritingThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [terse, setTerse] = React.useState(true);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={terse}
        onClick={() => setTerse((v) => !v)}
        className={`${CARD_FRAME} tone-focus flex min-h-[112px] flex-col justify-between gap-2.5 p-3.5 ${TR_LAYOUT}`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center rounded-[var(--tone-radius-pill)] border px-2 py-0.5 ${T12} font-medium ${TR_COLORS} ${
              terse
                ? "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-success-ink)]"
                : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
            }`}
          >
            {terse ? t("精简", "Terse") : t("冗余", "Wordy")}
          </span>
          <RotateCcw
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </div>
        <p className={`${T13} leading-snug text-[var(--tone-ink)]`}>
          {terse
            ? t("已保存更改。", "Changes saved.")
            : t(
                "恭喜您，您的所有修改内容都已经成功保存到云端了！",
                "Your recent updates have been successfully saved to the cloud!"
              )}
        </p>
      </button>
    </div>
  );
}

/* ── Group 3: Inputs & Interaction (4) ── */

type DemoState = "idle" | "selected" | "loading" | "disabled";

function StatesThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [state, setState] = React.useState<DemoState>("idle");
  const states: readonly { id: DemoState; label: string }[] = [
    { id: "idle", label: t("默认", "Idle") },
    { id: "selected", label: t("选中", "On") },
    { id: "loading", label: t("加载", "Load") },
    { id: "disabled", label: t("禁用", "Off") },
  ];

  const previewClass =
    state === "selected"
      ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
      : state === "disabled"
        ? "border-[var(--tone-border)] bg-[var(--tone-bg-disabled)] text-[var(--tone-ink-disabled)] cursor-not-allowed"
        : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]";

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-3 p-2.5`}>
        <div className="flex justify-center">
          <span
            className={`inline-flex h-9 w-[124px] items-center justify-center gap-2 rounded-[var(--tone-radius-md)] border ${T13} font-medium ${TR_COLORS} ${previewClass}`}
          >
            {state === "loading" ? (
              <span
                aria-hidden="true"
                className="size-3.5 animate-spin rounded-full border-2 border-[var(--tone-border-strong)] border-t-[var(--tone-ink)] motion-reduce:animate-none"
              />
            ) : state === "selected" ? (
              <Check className="size-3.5 shrink-0" strokeWidth={1.75} absoluteStrokeWidth />
            ) : null}
            <span>{state === "loading" ? t("保存中", "Saving") : t("保存", "Save")}</span>
          </span>
        </div>

        <div className="grid grid-cols-4 gap-0.5" role="group" aria-label={t("状态", "State")}>
          {states.map((item) => {
            const active = state === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setState(item.id)}
                className={`tone-focus flex h-7 min-w-0 items-center justify-center rounded-[var(--tone-radius-sm)] border px-1 ${T12} font-medium ${TR_COLORS} ${
                  active
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function KeyboardsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [pressed, setPressed] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={pressed}
        onClick={() => setPressed((v) => !v)}
        className={`${CARD_FRAME} tone-focus flex h-[120px] flex-col items-center justify-center gap-3 p-3.5 ${TR_LAYOUT}`}
      >
        <div
          className={`flex items-center gap-2 rounded-[var(--tone-radius-md)] p-2 ${TR_LAYOUT} ${
            pressed ? "shadow-[var(--tone-shadow-focus)]" : "shadow-none"
          }`}
        >
          {(["⌘", "K"] as const).map((key) => (
            <kbd
              key={key}
              className={`inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 font-sans ${T14} font-semibold text-[var(--tone-ink)] ${TR_LAYOUT} ${
                pressed ? "translate-y-0.5 shadow-none" : "shadow-[var(--tone-shadow-xs)]"
              }`}
            >
              {key}
            </kbd>
          ))}
        </div>
        <span className={`${T12} text-[var(--tone-ink-muted)]`}>
          {pressed ? t("焦点环已激活", "Focus ring active") : t("命令快捷键", "Command shortcut")}
        </span>
      </button>
    </div>
  );
}

function TouchGesturesThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [showOverlay, setShowOverlay] = React.useState(true);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={showOverlay}
        onClick={() => setShowOverlay((v) => !v)}
        className={`${CARD_FRAME} tone-focus flex h-[120px] flex-col items-center justify-center gap-2 p-3.5 ${TR_LAYOUT}`}
      >
        <div className="relative flex size-[44px] items-center justify-center">
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-[var(--tone-radius-md)] border border-dashed ${TR_LAYOUT} ${
              showOverlay
                ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]/70 opacity-100"
                : "border-transparent opacity-0"
            }`}
          />
          {showOverlay ? (
            <>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[var(--tone-accent)]/35"
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 start-1/2 w-px -translate-x-1/2 bg-[var(--tone-accent)]/35 rtl:translate-x-1/2"
              />
            </>
          ) : null}
          <span className="relative z-10 flex size-[28px] items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
            <Bell className="size-4 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          </span>
        </div>
        <span className={`tone-tabular ${T12} text-[var(--tone-ink-secondary)]`}>
          {showOverlay ? t("热区 44×44 · 图标 28", "Hit 44×44 · Icon 28") : "28×28"}
        </span>
      </button>
    </div>
  );
}

function MotionThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const reduced = usePrefersReducedMotion();
  const [right, setRight] = React.useState(false);
  const [curve, setCurve] = React.useState<"snappy" | "gentle">("snappy");

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-3 p-3.5`}>
        <button
          type="button"
          dir="ltr"
          aria-pressed={right}
          aria-label={t("触发弹簧位移", "Trigger spring motion")}
          onClick={() => setRight((v) => !v)}
          className="tone-focus flex h-10 w-full items-center overflow-hidden rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1"
        >
          <span
            aria-hidden="true"
            className="flex w-full items-center motion-reduce:transition-none"
            style={{
              transform: right ? "translateX(calc(100% - 28px))" : "translateX(0px)",
              transitionProperty: "transform",
              transitionDuration: reduced
                ? "0ms"
                : curve === "snappy"
                  ? "var(--tone-dur-spring-snappy)"
                  : "var(--tone-dur-spring-gentle)",
              transitionTimingFunction:
                curve === "snappy"
                  ? "var(--tone-ease-spring-snappy)"
                  : "var(--tone-ease-spring-soft)",
            }}
          >
            <span className="h-7 w-7 shrink-0 rounded-full bg-[var(--tone-accent)] shadow-[var(--tone-shadow-xs)]" />
          </span>
        </button>

        <div className="flex items-center justify-center gap-1.5" role="group">
          {(["snappy", "gentle"] as const).map((mode) => {
            const active = curve === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCurve(mode);
                  setRight((v) => !v);
                }}
                className={`${CHIP_BTN} ${
                  active
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {mode === "snappy" ? t("清脆", "Snappy") : t("柔和", "Gentle")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Group 4: Patterns (9) ── */

const CHART_BARS = [
  { id: "m", labelZh: "周一", labelEn: "Mon", val: 38 },
  { id: "t", labelZh: "周二", labelEn: "Tue", val: 64 },
  { id: "w", labelZh: "周三", labelEn: "Wed", val: 86 },
  { id: "th", labelZh: "周四", labelEn: "Thu", val: 52 },
  { id: "f", labelZh: "周五", labelEn: "Fri", val: 74 },
] as const;

function ChartingThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [selected, setSelected] = React.useState(2);
  const active = CHART_BARS[selected] ?? CHART_BARS[2];

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2.5 p-3.5`}>
        <div className="flex items-baseline justify-between gap-2">
          <span className={`${T12} text-[var(--tone-ink-muted)]`}>
            {t(active.labelZh, active.labelEn)}
          </span>
          <span className={`tone-tabular ${T14} font-semibold text-[var(--tone-ink)]`}>
            {active.val}%
          </span>
        </div>
        <div className="flex h-[70px] items-end gap-2">
          {CHART_BARS.map((bar, idx) => {
            const isSelected = idx === selected;
            return (
              <button
                key={bar.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${t(bar.labelZh, bar.labelEn)} ${bar.val}%`}
                onClick={() => setSelected(idx)}
                className="tone-focus flex h-full flex-1 items-end rounded-[var(--tone-radius-sm)]"
              >
                <span
                  style={{ height: `${bar.val}%` }}
                  className={`w-full rounded-[var(--tone-radius-sm)] ${TR_COLORS} ${
                    isSelected ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EnteringDataThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const inputId = React.useId();
  const [value, setValue] = React.useState("lin@tone.ui");
  const [submitted, setSubmitted] = React.useState(false);
  const valid = value.includes("@") && value.includes(".");
  const showError = submitted && !valid;

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2 p-3.5`}>
        <label
          htmlFor={inputId}
          className={`block ${T12} font-medium text-[var(--tone-ink-secondary)]`}
        >
          {t("邮箱", "Email")}
        </label>
        <input
          id={inputId}
          type="email"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (!submitted) setSubmitted(true);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Enter") setSubmitted(true);
          }}
          aria-invalid={showError}
          className={`tone-input-focus h-8 w-full min-w-0 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 text-[16px] text-[var(--tone-ink)] sm:text-[length:calc(13px*var(--tone-font-scale,1))] ${TR_COLORS} ${
            showError ? "border-[var(--tone-danger-solid)]" : "border-[var(--tone-border-control)]"
          }`}
        />
        <p
          className={`${T12} ${
            showError ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-success-ink)]"
          }`}
        >
          {showError ? t("请输入有效邮箱。", "Enter a valid email.") : t("格式正确", "Looks valid")}
        </p>
      </div>
    </div>
  );
}

function FeedbackThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [soundOn, setSoundOn] = React.useState(true);
  const [dismissed, setDismissed] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2.5 p-3`}>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={() => setSoundOn((v) => !v)}
            className={`${CHIP_BTN} gap-1.5 ${
              soundOn
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                : "border-[var(--tone-border)] text-[var(--tone-ink-muted)]"
            }`}
          >
            {soundOn ? (
              <Volume2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            ) : (
              <VolumeX className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            )}
            <span>{soundOn ? t("微声", "Sound") : t("静音", "Muted")}</span>
          </button>

          <div className="flex h-5 items-center gap-0.5" aria-hidden="true">
            {[40, 85, 60, 100, 50].map((h, i) => (
              <span
                key={i}
                style={{ height: soundOn ? `${h}%` : "25%" }}
                className={`w-1 rounded-[var(--tone-radius-pill)] ${TR_LAYOUT} ${
                  soundOn ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-[38px] items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-2">
          {dismissed ? (
            <button
              type="button"
              onClick={() => setDismissed(false)}
              className={`tone-focus flex w-full items-center justify-center gap-1.5 ${T12} font-medium text-[var(--tone-ink-secondary)]`}
            >
              <RotateCcw className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <span>{t("重发提示", "Show toast")}</span>
            </button>
          ) : (
            <>
              <span className={`truncate ${T12} font-medium text-[var(--tone-ink)]`}>
                {t("已移至归档", "Archived note")}
              </span>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className={`tone-focus shrink-0 ${T12} font-medium text-[var(--tone-accent-ink)] underline-offset-2 hover:underline`}
              >
                {t("撤销", "Undo")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ModalityThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [archived, setArchived] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div className="relative flex h-[126px] w-full max-w-[248px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        {!archived ? (
          <>
            <div aria-hidden="true" className="absolute inset-0 bg-[var(--tone-scrim)]" />
            <div className="relative z-10 w-[calc(100%-24px)] max-w-[196px] space-y-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] p-3 shadow-[var(--tone-shadow-lg)]">
              <div className={`${T13} font-semibold text-[var(--tone-ink)]`}>
                {t("归档草稿？", "Archive draft?")}
              </div>
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setArchived(true)}
                  className={`tone-focus inline-flex h-7 items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
                >
                  {t("归档", "Archive")}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 shadow-[var(--tone-shadow-sm)]">
            <span className={`${T12} text-[var(--tone-ink)]`}>{t("已归档", "Archived")}</span>
            <button
              type="button"
              onClick={() => setArchived(false)}
              className={`tone-focus inline-flex items-center gap-1 ${T12} font-medium text-[var(--tone-accent-ink)]`}
            >
              <Undo2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <span>{t("撤销", "Undo")}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function SearchingThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [query, setQuery] = React.useState("");
  const items = [
    { id: "tokens", label: t("设计令牌", "Design Tokens") },
    { id: "motion", label: t("动效物理", "Motion Physics") },
  ];
  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} overflow-hidden`}>
        <div className="flex items-center gap-2 border-b border-[var(--tone-border-subtle)] px-2.5 py-2">
          <Search
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <input
            type="search"
            value={query}
            aria-label={t("筛选命令", "Filter commands")}
            placeholder={t("搜索…", "Search…")}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Escape") setQuery("");
            }}
            className="tone-input-focus min-w-0 flex-1 rounded-[var(--tone-radius-sm)] bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] sm:text-[length:calc(13px*var(--tone-font-scale,1))]"
          />
          <ToneKbd variant="plain" className="shrink-0">
            ⌘K
          </ToneKbd>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`flex h-9 items-center px-3 ${T12} text-[var(--tone-ink-secondary)]`}
              >
                {item.label}
              </div>
            ))
          ) : (
            <div className={`flex h-9 items-center px-3 ${T12} text-[var(--tone-ink-muted)]`}>
              {t("无匹配结果", "No results")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SettingsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [syncOn, setSyncOn] = React.useState(true);
  const [auditOn, setAuditOn] = React.useState(false);
  const [revealed, setRevealed] = React.useState(false);

  const toggleRow = (label: string, checked: boolean, onToggle: () => void) => (
    <div className="flex items-center justify-between gap-2 px-3 py-2">
      <span className={`${T12} text-[var(--tone-ink)]`}>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`tone-focus relative flex h-5 w-9 shrink-0 items-center rounded-[var(--tone-radius-pill)] border p-0.5 ${TR_COLORS} ${
          checked
            ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
            : "border-[var(--tone-border-control)] bg-[var(--tone-bg-muted)]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`size-3.5 rounded-full bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] ${TR_LAYOUT} ${
            checked ? "translate-x-4 rtl:-translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} divide-y divide-[var(--tone-border-subtle)]`}>
        {toggleRow(t("自动同步", "Auto sync"), syncOn, () => setSyncOn((v) => !v))}
        {toggleRow(t("审计日志", "Audit log"), auditOn, () => setAuditOn((v) => !v))}
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <span className={`truncate font-mono ${T12} text-[var(--tone-ink-secondary)]`}>
            {revealed ? "tn_live_demo9k2f" : "tn_live_••••9k2f"}
          </span>
          <button
            type="button"
            aria-label={revealed ? t("隐藏密钥", "Hide key") : t("显示密钥", "Reveal key")}
            onClick={() => setRevealed((v) => !v)}
            className="tone-focus flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {revealed ? (
              <EyeOff className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            ) : (
              <Eye className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function OnboardingThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [created, setCreated] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      {created ? (
        <div className={`${CARD_FRAME} flex items-center justify-between gap-2 p-3.5`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]">
              <Check className="size-4" strokeWidth={1.75} absoluteStrokeWidth />
            </span>
            <div className="min-w-0">
              <div className={`truncate ${T13} font-medium text-[var(--tone-ink)]`}>
                {t("产品规范", "Product Spec")}
              </div>
              <div className={`${T12} text-[var(--tone-ink-muted)]`}>{t("已就绪", "Ready")}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCreated(false)}
            className={`${CHIP_BTN} border-[var(--tone-border)] text-[var(--tone-ink-secondary)]`}
          >
            {t("重置", "Reset")}
          </button>
        </div>
      ) : (
        <div className="flex w-full max-w-[248px] flex-col items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-4 py-4 text-center">
          <FolderPlus
            className="size-5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <button
            type="button"
            onClick={() => setCreated(true)}
            className={`tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
          >
            {t("新建项目", "Create project")}
          </button>
        </div>
      )}
    </div>
  );
}

const COLLAB_MEMBERS = [
  { id: "lc", initials: "LC", name: "Lin", roleZh: "所有者", roleEn: "Owner" },
  { id: "sm", initials: "SM", name: "Sato", roleZh: "编辑者", roleEn: "Editor" },
  { id: "ak", initials: "AK", name: "Aria", roleZh: "访客", roleEn: "Viewer" },
] as const;

function CollaborationThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [selected, setSelected] = React.useState(0);
  const active = COLLAB_MEMBERS[selected] ?? COLLAB_MEMBERS[0];

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} flex flex-col items-center gap-3 p-3.5`}>
        <div className="flex items-center -space-x-2 rtl:space-x-reverse">
          {COLLAB_MEMBERS.map((member, idx) => {
            const isSelected = idx === selected;
            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${member.name} · ${t(member.roleZh, member.roleEn)}`}
                onClick={() => setSelected(idx)}
                style={{ zIndex: isSelected ? 3 : 2 - idx }}
                className={`tone-focus relative flex size-10 items-center justify-center rounded-full border-2 ${T12} font-semibold ${TR_LAYOUT} ${
                  isSelected
                    ? "border-[var(--tone-bg-surface)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
                    : "border-[var(--tone-bg-surface)] bg-[var(--tone-bg-muted)] text-[var(--tone-ink)]"
                }`}
              >
                {member.initials}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <span className={`${T13} font-medium text-[var(--tone-ink)]`}>{active.name}</span>
          <span
            className={`inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 ${T12} text-[var(--tone-ink-secondary)]`}
          >
            {t(active.roleZh, active.roleEn)}
          </span>
        </div>
      </div>
    </div>
  );
}

function GenerativeAiThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = React.useState<
    "idle" | "streaming" | "ready" | "approved" | "rejected"
  >("ready");

  React.useEffect(() => {
    if (phase !== "streaming") return;
    if (reduced) {
      setPhase("ready");
      return;
    }
    const timer = window.setTimeout(() => setPhase("ready"), 520);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2.5 p-3`}>
        <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
          <Cpu
            className="size-3.5 shrink-0 text-[var(--tone-ai-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className={`min-w-0 flex-1 truncate ${T12} text-[var(--tone-ink-secondary)]`}>
            {t("精简发布说明", "Tighten release notes")}
          </span>
          <button
            type="button"
            aria-label={t("重新生成", "Regenerate")}
            onClick={() => setPhase("streaming")}
            className="tone-focus flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]"
          >
            <ArrowUp className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
          </button>
        </div>

        <div className="flex min-h-[28px] items-center justify-between gap-2">
          {phase === "streaming" ? (
            <span className={`${T12} text-[var(--tone-ai-ink)]`}>{t("生成中…", "Streaming…")}</span>
          ) : phase === "approved" ? (
            <span className={`${T12} font-medium text-[var(--tone-success-ink)]`}>
              {t("已采纳", "Approved")}
            </span>
          ) : phase === "rejected" ? (
            <span className={`${T12} text-[var(--tone-ink-muted)]`}>
              {t("已忽略", "Dismissed")}
            </span>
          ) : (
            <>
              <span className={`truncate ${T12} text-[var(--tone-ink)]`}>
                {t("删去 2 句冗余", "Cut 2 filler lines")}
              </span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label={t("采纳", "Approve")}
                  onClick={() => setPhase("approved")}
                  className="tone-focus flex size-6 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-success-ink)]"
                >
                  <Check className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
                </button>
                <button
                  type="button"
                  aria-label={t("忽略", "Reject")}
                  onClick={() => setPhase("rejected")}
                  className="tone-focus flex size-6 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]"
                >
                  <X className="size-3.5" strokeWidth={1.75} absoluteStrokeWidth />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Group 5: Resilience & Platforms (4) ── */

function AccessibilityThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [rtl, setRtl] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2.5 p-3.5`} dir={rtl ? "rtl" : "ltr"}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 ${T12} font-medium text-[var(--tone-success-ink)]`}
          >
            WCAG AA
          </span>
          <button
            type="button"
            aria-pressed={rtl}
            onClick={() => setRtl((v) => !v)}
            className={`${CHIP_BTN} border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]`}
          >
            {rtl ? "RTL" : "LTR"}
          </button>
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-start">
          <div
            className={`border-s-2 border-[var(--tone-accent)] ps-2 ${T12} text-[var(--tone-ink)]`}
          >
            {rtl ? "اتجاه مرن للواجهة" : t("逻辑方向对齐", "Logical alignment")}
          </div>
        </div>
      </div>
    </div>
  );
}

function PrintingThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [offline, setOffline] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div className="flex w-full max-w-[238px] items-center justify-between gap-2.5">
        <div className="flex h-[108px] w-[82px] shrink-0 flex-col justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
          <div className="space-y-1.5">
            <div className="h-2 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]" />
            <div className="h-1.5 w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
            <div className="h-1.5 w-4/5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
          </div>
          <div className="border-t border-[var(--tone-border-subtle)] pt-1.5">
            <span className={`tone-tabular ${T12} text-[var(--tone-ink-muted)]`}>A4</span>
          </div>
        </div>

        <button
          type="button"
          aria-pressed={offline}
          onClick={() => setOffline((v) => !v)}
          className={`${CHIP_BTN} shrink-0 gap-1.5 whitespace-nowrap ${
            offline
              ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-warning-ink)]"
              : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]"
          }`}
        >
          {offline ? (
            <WifiOff className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          ) : (
            <FileText className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
          )}
          <span>{offline ? t("离线缓存", "Offline") : t("打印稿", "Print ready")}</span>
        </button>
      </div>
    </div>
  );
}

const PLATFORMS = [
  { id: "web", Icon: Monitor, labelZh: "Web", labelEn: "Web" },
  { id: "ios", Icon: Smartphone, labelZh: "iOS", labelEn: "iOS" },
  { id: "android", Icon: Tablet, labelZh: "Android", labelEn: "Android" },
  { id: "mini", Icon: Layers, labelZh: "小程序", labelEn: "Mini" },
] as const;

function PlatformsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [active, setActive] = React.useState(0);

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} grid grid-cols-4 gap-1 p-2`} role="group">
        {PLATFORMS.map(({ id, Icon, labelZh, labelEn }, idx) => {
          const isSelected = idx === active;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(idx)}
              className={`tone-focus flex h-[92px] min-w-0 flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-md)] border px-0.5 ${TR_COLORS} ${
                isSelected
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "border-transparent text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
              }`}
            >
              <Icon className="size-5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <span className={`max-w-full truncate ${T12} leading-none font-medium`}>
                {t(labelZh, labelEn)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

type SlotKey = "card" | "header" | "action";

function ComponentArchitectureThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [slot, setSlot] = React.useState<SlotKey>("header");

  const ring = (key: SlotKey) =>
    slot === key
      ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]/60"
      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]";

  return (
    <div className={STAGE_WRAP}>
      <div
        className={`w-full max-w-[248px] space-y-2 rounded-[var(--tone-radius-lg)] border p-2.5 ${TR_COLORS} ${ring("card")}`}
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-pressed={slot === "card"}
            onClick={() => setSlot("card")}
            className={`tone-focus rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono ${T12} leading-none text-[var(--tone-ink-secondary)]`}
          >
            card
          </button>
          <span className={`min-w-0 truncate font-mono ${T12} text-[var(--tone-ink-muted)]`}>
            data-slot=&quot;{slot}&quot;
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={slot === "header"}
            onClick={() => setSlot("header")}
            className={`tone-focus flex h-11 flex-1 items-center justify-center rounded-[var(--tone-radius-md)] border font-mono ${T12} text-[var(--tone-ink)] ${TR_COLORS} ${ring("header")}`}
          >
            header
          </button>
          <button
            type="button"
            aria-pressed={slot === "action"}
            onClick={() => setSlot("action")}
            aria-label={t("选中 action 插槽", "Select action slot")}
            className={`tone-focus flex h-11 w-[74px] shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border font-mono ${T12} text-[var(--tone-ink)] ${TR_COLORS} ${ring("action")}`}
          >
            action
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── New / Standalone Thumbnails (getting-started, sound-haptics, i18n-rtl, privacy) ── */

type GettingStartedPillarId = "system" | "components" | "patterns" | "ai";

function GettingStartedGlyph({ id }: { id: GettingStartedPillarId }) {
  if (id === "system") {
    return (
      <svg viewBox="0 0 28 20" className="h-5 w-7 text-current" aria-hidden="true">
        <path
          d="M 14 2.5 C 19.5 2.5, 22 5, 22 10 C 22 15, 19.5 17.5, 14 17.5 C 8.5 17.5, 6 15, 6 10 C 6 5, 8.5 2.5, 14 2.5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="14" cy="10" r="2.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === "components") {
    return (
      <svg viewBox="0 0 28 20" className="h-5 w-7 text-current" aria-hidden="true">
        <rect
          x="3"
          y="4.5"
          width="22"
          height="11"
          rx="5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="19.5" cy="10" r="3.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === "patterns") {
    return (
      <svg viewBox="0 0 28 20" className="h-5 w-7 text-current" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="22"
          height="14"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <line
          x1="10"
          y1="3"
          x2="10"
          y2="17"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <line
          x1="10"
          y1="10"
          x2="25"
          y2="10"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 20" className="h-5 w-7 text-current" aria-hidden="true">
      <path
        d="M 14 3 L 24 8.5 L 14 14 L 4 8.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 5.5 12.5 L 14 17 L 22.5 12.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GettingStartedThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [active, setActive] = React.useState<GettingStartedPillarId>("system");
  const pillars = [
    { id: "system" as const, label: t("规范", "System") },
    { id: "components" as const, label: t("组件", "UI") },
    { id: "patterns" as const, label: t("场景", "Patterns") },
    { id: "ai" as const, label: "AI" },
  ] as const;

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} grid grid-cols-2 gap-1.5 p-2`} role="group">
        {pillars.map((pillar) => {
          const isSelected = active === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(pillar.id)}
              className={`tone-focus flex min-h-[48px] min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[var(--tone-radius-md)] border px-2 py-1.5 ${TR_COLORS} ${
                isSelected
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              <GettingStartedGlyph id={pillar.id} />
              <span className={`max-w-full truncate ${T12} leading-none font-medium`}>
                {pillar.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SoundHapticsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [muted, setMuted] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={!muted}
        onClick={() => setMuted((v) => !v)}
        className={`${CARD_FRAME} tone-focus cursor-pointer space-y-2.5 p-3 ${TR_LAYOUT}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink)]">
            {muted ? (
              <VolumeX
                aria-hidden="true"
                className="size-3.5 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            ) : (
              <Volume2
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            )}
            <span className={`${T12} font-medium`}>{t("微声反馈", "Acoustics")}</span>
          </span>
          <span className={`${T12} tone-tabular text-[var(--tone-ink-muted)]`}>
            {muted ? "0ms" : "25ms"}
          </span>
        </div>
        <div className="flex h-8 items-end justify-between gap-1.5 px-1" aria-hidden="true">
          {[35, 65, 90, 50, 75, 40, 80].map((h, idx) => (
            <span
              key={idx}
              style={{ height: muted ? "18%" : `${h}%` }}
              className={`flex-1 rounded-[var(--tone-radius-sm)] ${TR_LAYOUT} ${
                muted ? "bg-[var(--tone-border-strong)]" : "bg-[var(--tone-primary)]/80"
              }`}
            />
          ))}
        </div>
      </button>
    </div>
  );
}

function I18nRtlThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [rtlActive, setRtlActive] = React.useState(true);

  return (
    <div className={STAGE_WRAP}>
      <button
        type="button"
        aria-pressed={rtlActive}
        onClick={() => setRtlActive((v) => !v)}
        className={`${CARD_FRAME} tone-focus cursor-pointer space-y-2 p-3 ${TR_LAYOUT}`}
      >
        <div
          className={`flex items-center justify-between rounded-[var(--tone-radius-sm)] border px-2.5 py-1.5 ${TR_COLORS} ${
            !rtlActive
              ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
              : "border-transparent bg-[var(--tone-bg-subtle)]"
          }`}
        >
          <span className={`${T12} font-medium text-[var(--tone-ink)]`}>LTR</span>
          <span className={`${T12} text-[var(--tone-ink-muted)]`}>EN · 中文</span>
        </div>
        <div
          dir="rtl"
          className={`flex items-center justify-between rounded-[var(--tone-radius-sm)] border px-2.5 py-1.5 ${TR_COLORS} ${
            rtlActive
              ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
              : "border-transparent bg-[var(--tone-bg-subtle)]"
          }`}
        >
          <span className={`${T12} font-medium text-[var(--tone-ink)]`}>RTL</span>
          <span className={`${T12} text-[var(--tone-ink-muted)]`}>{t("镜像", "Mirrored")}</span>
        </div>
      </button>
    </div>
  );
}

function PrivacyThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-meta", locale);
  const [revealed, setRevealed] = React.useState(false);

  return (
    <div className={STAGE_WRAP}>
      <div className={`${CARD_FRAME} space-y-2.5 p-3`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink)]">
            <Lock aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span className={`${T12} font-medium`}>{t("密钥脱敏", "Secret mask")}</span>
          </span>
          <button
            type="button"
            aria-pressed={revealed}
            aria-label={revealed ? t("隐藏密钥", "Hide key") : t("显示密钥", "Reveal key")}
            onClick={() => setRevealed((v) => !v)}
            className="tone-focus flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {revealed ? (
              <EyeOff className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            ) : (
              <Eye className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            )}
          </button>
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 font-mono text-[12px] tracking-wider text-[var(--tone-ink-secondary)]">
          {revealed ? "sk-tone-demo9k2f" : "sk-tone-••••••••"}
        </div>
      </div>
    </div>
  );
}

/* ── Registry Switch (31/31) ── */

export function SystemThumbnail({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement {
  switch (slug) {
    // brand (3)
    case "getting-started":
      return <GettingStartedThumb locale={locale} />;
    case "principles":
      return <PrinciplesThumb locale={locale} />;
    case "identity":
      return <IdentityThumb locale={locale} />;

    // foundations (6)
    case "color":
      return <ColorThumb locale={locale} />;
    case "typography":
      return <TypographyThumb locale={locale} />;
    case "layout":
      return <LayoutThumb locale={locale} />;
    case "shape":
      return <ShapeThumb locale={locale} />;
    case "materials":
      return <MaterialsThumb locale={locale} />;
    case "icons":
      return <IconsThumb locale={locale} />;

    // interaction (5)
    case "states":
      return <StatesThumb locale={locale} />;
    case "keyboards":
      return <KeyboardsThumb locale={locale} />;
    case "touch-gestures":
      return <TouchGesturesThumb locale={locale} />;
    case "motion":
      return <MotionThumb locale={locale} />;
    case "sound-haptics":
      return <SoundHapticsThumb locale={locale} />;

    // guidelines (9)
    case "writing":
      return <WritingThumb locale={locale} />;
    case "entering-data":
      return <EnteringDataThumb locale={locale} />;
    case "charting":
      return <ChartingThumb locale={locale} />;
    case "feedback":
      return <FeedbackThumb locale={locale} />;
    case "modality":
      return <ModalityThumb locale={locale} />;
    case "searching":
      return <SearchingThumb locale={locale} />;
    case "settings":
      return <SettingsThumb locale={locale} />;
    case "onboarding":
      return <OnboardingThumb locale={locale} />;
    case "collaboration":
      return <CollaborationThumb locale={locale} />;

    // resilience (4)
    case "accessibility":
      return <AccessibilityThumb locale={locale} />;
    case "i18n-rtl":
      return <I18nRtlThumb locale={locale} />;
    case "privacy":
      return <PrivacyThumb locale={locale} />;
    case "printing":
      return <PrintingThumb locale={locale} />;

    // architecture (4)
    case "tokens":
      return <TokensThumb locale={locale} />;
    case "component-architecture":
      return <ComponentArchitectureThumb locale={locale} />;
    case "platforms":
      return <PlatformsThumb locale={locale} />;
    case "generative-ai":
      return <GenerativeAiThumb locale={locale} />;

    default:
      return <PrinciplesThumb locale={locale} />;
  }
}
