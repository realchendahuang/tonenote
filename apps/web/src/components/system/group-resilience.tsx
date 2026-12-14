import { toneCn } from "@registry/systems/brands/tone/modules/cn";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCard,
  ToneCardAction,
  ToneCardContent,
  ToneCardFooter,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Blocks,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  FileCode2,
  Globe,
  Keyboard,
  KeyRound,
  Layers,
  Lock,
  Printer,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Terminal,
  WifiOff,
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

/* ==========================================================================
 * 34 · 无障碍与系统偏好 (Accessibility & System Preferences)
 * ========================================================================== */

function AccessibilityTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [reducedTransparency, setReducedTransparency] = React.useState(false);
  const [highContrast, setHighContrast] = React.useState(false);
  const [forcedColors, setForcedColors] = React.useState(false);

  const [syncing, setSyncing] = React.useState(false);
  const [endpoint, setEndpoint] = React.useState("https://api.tonenote.dev/v1/webhooks/notify");
  const [autoAudit, setAutoAudit] = React.useState(true);
  const [liveCount, setLiveCount] = React.useState(0);
  const [liveMode, setLiveMode] = React.useState<"idle" | "polite" | "alert">("idle");
  const syncTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    };
  }, []);

  const triggerSync = () => {
    setSyncing(true);
    if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(
      () => {
        setSyncing(false);
        setLiveCount((c) => c + 1);
        setLiveMode("polite");
      },
      reducedMotion ? 220 : 900
    );
  };

  const anyActive = reducedMotion || reducedTransparency || highContrast || forcedColors;
  const effectiveSolid = reducedTransparency || highContrast || forcedColors;

  const previewVars = React.useMemo<React.CSSProperties>(() => {
    if (forcedColors) {
      return {
        "--tone-bg": "Canvas",
        "--tone-bg-surface": "Canvas",
        "--tone-bg-card": "Canvas",
        "--tone-bg-subtle": "Canvas",
        "--tone-bg-stage": "Canvas",
        "--tone-bg-popover": "Canvas",
        "--tone-bg-input": "Canvas",
        "--tone-ink": "CanvasText",
        "--tone-ink-secondary": "CanvasText",
        "--tone-ink-muted": "CanvasText",
        "--tone-ink-faint": "CanvasText",
        "--tone-primary": "ButtonFace",
        "--tone-ink-on-primary": "ButtonText",
        "--tone-border": "CanvasText",
        "--tone-border-subtle": "CanvasText",
        "--tone-border-strong": "CanvasText",
        "--tone-border-control": "ButtonText",
        "--tone-accent": "Highlight",
        "--tone-accent-ink": "Highlight",
        "--tone-accent-soft": "Canvas",
        "--tone-accent-border": "Highlight",
        "--tone-success": "Highlight",
        "--tone-success-ink": "CanvasText",
        "--tone-success-soft": "Canvas",
        "--tone-success-border": "CanvasText",
        "--tone-danger": "Highlight",
        "--tone-danger-ink": "CanvasText",
        "--tone-danger-soft": "Canvas",
        "--tone-danger-border": "CanvasText",
        "--tone-ai": "Highlight",
        "--tone-ai-ink": "CanvasText",
        "--tone-ai-soft": "Canvas",
        "--tone-ai-border": "CanvasText",
        "--tone-shadow-card": "none",
        "--tone-shadow-xs": "none",
        "--tone-shadow-sm": "none",
        "--tone-shadow-focus": "0 0 0 2px Highlight",
      } as React.CSSProperties;
    }
    if (highContrast) {
      return {
        "--tone-border": "var(--tone-ink)",
        "--tone-border-subtle": "var(--tone-border-strong)",
        "--tone-border-strong": "var(--tone-ink)",
        "--tone-border-control": "var(--tone-ink)",
        "--tone-ink-muted": "var(--tone-ink)",
        "--tone-ink-secondary": "var(--tone-ink)",
        "--tone-shadow-focus": "0 0 0 3px var(--tone-accent)",
      } as React.CSSProperties;
    }
    return {};
  }, [forcedColors, highContrast]);

  const tokens: SystemTokenItem[] = [
    {
      token: "prefers-reduced-motion: reduce",
      value: "dur 1ms / 120ms fade",
      note: isZh ? "停位移与弹簧，微声自动静音" : "No travel/overshoot, mutes audio",
    },
    {
      token: 'data-tone-surface="solid"',
      value: "backdrop-filter: none",
      note: isZh ? "开启减少透明度时同样退回实色" : "Matches reduced-transparency opaque chrome",
    },
    {
      token: "prefers-contrast: more",
      value: "3px solid --tone-accent",
      note: isZh ? "强化边框、墨色与双层焦点环" : "Boosts borders, ink & focus outline",
    },
    {
      token: "forced-colors: active",
      value: "Canvas / CanvasText / Highlight",
      note: isZh ? "系统高对比色 + 显式控件描边" : "OS high-contrast tokens + explicit borders",
    },
    {
      token: 'aria-live="polite" | role="alert"',
      value: "Status vs Assertive",
      note: isZh
        ? "常规确认走 polite，阻断异常走 alert"
        : "Polite for sync, alert for critical errors",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-2.5">
          <ToneSwitch
            checked={reducedMotion}
            onCheckedChange={setReducedMotion}
            label={isZh ? "减少动效" : "Less motion"}
          />
          <ToneSwitch
            checked={reducedTransparency}
            onCheckedChange={setReducedTransparency}
            label={isZh ? "不透明背景" : "Solid backgrounds"}
          />
          <ToneSwitch
            checked={highContrast}
            onCheckedChange={setHighContrast}
            label={isZh ? "高对比度" : "High contrast"}
          />
          <ToneSwitch
            checked={forcedColors}
            onCheckedChange={setForcedColors}
            label={isZh ? "跟随系统颜色" : "Follow system colors"}
          />
        </div>
        {anyActive && (
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              setReducedMotion(false);
              setReducedTransparency(false);
              setHighContrast(false);
              setForcedColors(false);
            }}
          >
            <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "恢复默认" : "Reset"}</span>
          </ToneButton>
        )}
      </SystemControlBar>

      <SystemStageFrame id="a11y-preferences" label={isZh ? "偏好预览" : "Preferences"}>
        <div
          data-tone-surface={effectiveSolid ? "solid" : undefined}
          style={previewVars}
          className={[
            "relative min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border p-4 sm:p-5",
            forcedColors
              ? "border-2 border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)]"
              : highContrast
                ? "border-[1.5px] border-[var(--tone-ink)] bg-[var(--tone-bg)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-stage)]",
          ].join(" ")}
        >
          {/* Optical backdrop pattern makes glass vs solid degradation immediately visible */}
          {!effectiveSolid && (
            <div
              aria-hidden="true"
              className="tone-optical-grid pointer-events-none absolute inset-0 opacity-75"
            />
          )}

          {/* Composite Business Card */}
          <div
            className={[
              "relative min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)]",
              forcedColors
                ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-none"
                : highContrast
                  ? "border border-[var(--tone-ink)] bg-[var(--tone-bg-surface)] shadow-none"
                  : "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]",
            ].join(" ")}
          >
            {/* Floating Glass Header inside card */}
            <ToneGlass
              tier="substrate"
              rounded="md"
              className={[
                "flex flex-wrap items-center justify-between gap-3 rounded-none border-x-0 border-t-0 border-b px-4 py-3",
                forcedColors
                  ? "border-b-[var(--tone-border)]"
                  : highContrast
                    ? "border-b-[var(--tone-ink)]"
                    : "border-b-[var(--tone-border-subtle)]",
              ].join(" ")}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={[
                    "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border text-[var(--tone-ink)]",
                    forcedColors
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]",
                  ].join(" ")}
                >
                  <ShieldCheck size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "生产环境发布" : "Production release"}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <ToneBadge
                      tone="success"
                      variant={forcedColors || highContrast ? "outline" : "soft"}
                      dot={!forcedColors}
                    >
                      {isZh ? "WCAG AA 达标" : "WCAG AA Pass"}
                    </ToneBadge>
                  </div>
                </div>
              </div>

              <ToneButton
                variant={forcedColors ? "outline" : "primary"}
                size="sm"
                onClick={triggerSync}
                disabled={syncing}
                aria-busy={syncing}
                className={reducedMotion ? "!transform-none !transition-none" : undefined}
              >
                <RefreshCw
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className={syncing && !reducedMotion ? "animate-spin" : undefined}
                />
                <span>
                  {syncing
                    ? isZh
                      ? "保存中..."
                      : "Saving..."
                    : isZh
                      ? "保存设置"
                      : "Save settings"}
                </span>
              </ToneButton>
            </ToneGlass>

            {/* Card Body: Form Input + Switch + ARIA Live Demo */}
            <div className="space-y-4 p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                <div className="min-w-0 space-y-1.5 sm:col-span-8">
                  <label
                    htmlFor="a11y-webhook-input"
                    className="block text-[14px] font-medium text-[var(--tone-ink)]"
                  >
                    {isZh ? "通知地址" : "Notification URL"}
                  </label>
                  <ToneInput
                    locale={locale}
                    id="a11y-webhook-input"
                    value={endpoint}
                    onChange={(e) => setEndpoint(e.target.value)}
                    size="sm"
                    className={
                      forcedColors
                        ? "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)]"
                        : highContrast
                          ? "border-[var(--tone-ink)]"
                          : undefined
                    }
                  />
                </div>
                <div className="flex min-w-0 items-center sm:col-span-4 sm:justify-end sm:pb-1">
                  <ToneSwitch
                    checked={autoAudit}
                    onCheckedChange={setAutoAudit}
                    label={isZh ? "自动检查" : "Auto check"}
                  />
                </div>
              </div>

              {/* ARIA Live Region Interactive Demo */}
              <div
                className={[
                  "space-y-3 rounded-[var(--tone-radius-md)] p-3",
                  forcedColors
                    ? "border border-[var(--tone-border)] bg-[var(--tone-bg)]"
                    : highContrast
                      ? "border border-[var(--tone-ink)] bg-[var(--tone-bg-subtle)]"
                      : "bg-[var(--tone-bg-subtle)]",
                ].join(" ")}
              >
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setLiveCount((c) => c + 1);
                        setLiveMode("polite");
                      }}
                    >
                      {isZh ? "温和提示" : "Gentle notice"}
                    </ToneButton>
                    <ToneButton
                      variant={forcedColors ? "outline" : "soft-danger"}
                      size="xs"
                      onClick={() => {
                        setLiveCount((c) => c + 1);
                        setLiveMode("alert");
                      }}
                    >
                      {isZh ? "紧急告警" : "Urgent alert"}
                    </ToneButton>
                  </div>
                </div>

                {/* Polite live region */}
                <div role="status" aria-live="polite" className="min-h-[20px]">
                  {liveMode === "polite" && (
                    <ToneAlert
                      locale={locale}
                      tone="success"
                      title={
                        isZh
                          ? `设置已保存（第 ${liveCount} 次提示）`
                          : `Settings saved (#${liveCount})`
                      }
                    />
                  )}
                </div>

                {/* Assertive alert live region */}
                <div role="alert" aria-live="assertive">
                  {liveMode === "alert" && (
                    <ToneAlert
                      locale={locale}
                      tone="destructive"
                      title={
                        isZh
                          ? `签名密钥已过期（第 ${liveCount} 次告警）`
                          : `Signing key expired (#${liveCount})`
                      }
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 35 · 从右到左与国际化 (RTL & I18n)
 * ========================================================================== */

function RtlI18nTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [isRtl, setIsRtl] = React.useState(false);
  const [stressLong, setStressLong] = React.useState(false);

  const copy = React.useMemo(() => {
    if (isRtl && stressLong) {
      return {
        back: "الرجوع للرئيسية",
        section: "إعدادات مساحة العمل والمزامنة التلقائية بين الفرق",
        leaf: "تحديث رموز التصميم",
        badge: "متزامن",
        cardTitle: "تمت مراجعة تحديثات الرموز وأصبحت جاهزة للنشر",
        cardBody:
          "تم تحديث رموز الألوان والخطوط في حزمة الإصدار ٢.٤ بعد مراجعة التباين عبر منصات الويب وتطبيقات الجوال.",
        time: "قبل دقيقتين",
        verified: "تم التحقق من التباين",
        primaryBtn: "نشر كل التغييرات",
        secondaryBtn: "تصدير تقرير المراجعة",
        nextLink: "الانتقال إلى سجل الإصدارات",
      };
    }
    if (isRtl) {
      return {
        back: "رجوع",
        section: "إعدادات مساحة العمل",
        leaf: "رموز التصميم",
        badge: "نشط",
        cardTitle: "مراجعة تغييرات نظام التصميم",
        cardBody: "تم تحديث حزمة الرموز وإرسال إشعار المراجعة إلى جميع أعضاء الفريق قبل النشر.",
        time: "١٤:٣٠",
        verified: "تم التحقق",
        primaryBtn: "اعتماد التغييرات",
        secondaryBtn: "معاينة الفروق",
        nextLink: "متابعة المراجعة",
      };
    }
    if (stressLong) {
      return {
        back: "Zurück",
        section: "Arbeitsbereich · Einstellungen und Freigaben",
        leaf: "Design-Tokens",
        badge: "Abgestimmt",
        cardTitle: "Token-Änderungen sind geprüft und bereit für die Freigabe",
        cardBody:
          "Die aktualisierten Farb- und Abstands-Tokens für das Quartals-Release wurden geprüft und stehen ab sofort für alle Produktteams bereit.",
        time: "Vor 2 Min.",
        verified: "Kontrast bestätigt",
        primaryBtn: "Änderungen speichern",
        secondaryBtn: "Protokoll exportieren",
        nextLink: "Weiter zum nächsten Schritt",
      };
    }
    return isZh
      ? {
          back: "返回",
          section: "工作区设置",
          leaf: "设计变量同步",
          badge: "已通过",
          cardTitle: "设计变量更新已审阅，可以发布了",
          cardBody:
            "本季度的色彩与间距变量已完成对比度校验，确认后将同步推送到 Web 与原生端代码库。",
          time: "14:30",
          verified: "对比度达标",
          primaryBtn: "批准并发布",
          secondaryBtn: "查看改动",
          nextLink: "继续审阅",
        }
      : {
          back: "Back",
          section: "Workspace Settings",
          leaf: "Design tokens",
          badge: "Reviewed",
          cardTitle: "Token updates are reviewed and ready to ship",
          cardBody:
            "Color and spacing tokens for this release passed contrast checks and are ready to sync across Web and native repositories.",
          time: "14:30",
          verified: "Contrast checked",
          primaryBtn: "Approve & Publish",
          secondaryBtn: "See changes",
          nextLink: "Keep reviewing",
        };
  }, [isRtl, stressLong, isZh]);

  const tokens: SystemTokenItem[] = [
    {
      token: '[dir="rtl"] .tone-rtl-flip',
      value: "transform: scaleX(-1)",
      note: isZh ? "仅翻转前进/返回等方向性图标" : "Mirrors directional arrows & chevrons only",
    },
    {
      token: "ps-* / pe-* / ms-* / me-*",
      value: "padding/margin-inline-start/end",
      note: isZh ? "取代物理 pl/pr/ml/mr" : "Replaces physical left/right spacing",
    },
    {
      token: "border-s-2 / text-start",
      value: "logical inline-start",
      note: isZh ? "起始强调线与文本对齐随 dir 自动切换" : "Accent borders & alignment follow dir",
    },
    {
      token: "min-w-0 truncate / line-clamp-2",
      value: "+35% DE/RU expansion guard",
      note: isZh
        ? "德语、俄语这类长单词不会撑破布局"
        : "Protects flex rows from long-label overflow",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2.5">
          <ToneSwitch
            checked={isRtl}
            onCheckedChange={setIsRtl}
            label={isZh ? "阿拉伯语（RTL）" : "Arabic (RTL)"}
          />
          <ToneSwitch
            checked={stressLong}
            onCheckedChange={setStressLong}
            label={isZh ? "长文本（德语）" : "Long copy (DE)"}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame id="bidi-layout" label={isZh ? "双向排版" : "Bidi layout"}>
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="min-w-0 space-y-4 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5"
        >
          {/* 1. Navigation Header */}
          <div className="flex min-w-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-3">
            <div className="flex min-w-0 flex-1 items-center gap-1.5 text-[13.5px]">
              <ToneButton variant="ghost" size="xs" className="shrink-0">
                <ArrowLeft
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="tone-rtl-flip"
                />
                <span>{copy.back}</span>
              </ToneButton>
              <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[var(--tone-border)]" />
              <span className="min-w-0 truncate text-[var(--tone-ink-muted)]" title={copy.section}>
                {copy.section}
              </span>
              <ChevronRight
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="tone-rtl-flip shrink-0 text-[var(--tone-ink-faint)]"
              />
              <span
                className="min-w-0 truncate font-medium text-[var(--tone-ink)]"
                title={copy.leaf}
              >
                {copy.leaf}
              </span>
            </div>
            <ToneBadge tone="success" variant="soft" className="shrink-0">
              {copy.badge}
            </ToneBadge>
          </div>

          {/* 2. Notification Card with logical border-s-2 & directional vs invariant icons */}
          <div className="min-w-0 rounded-[var(--tone-radius-lg)] border border-s-2 border-[var(--tone-border)] border-s-[var(--tone-accent)] bg-[var(--tone-bg)] p-3.5 text-start">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                >
                  <Bell size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div
                    className="truncate text-[15px] font-semibold text-[var(--tone-ink)]"
                    title={copy.cardTitle}
                  >
                    {copy.cardTitle}
                  </div>
                  <p className="line-clamp-2 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {copy.cardBody}
                  </p>
                </div>
              </div>
              <span className="tone-tabular inline-flex shrink-0 items-center gap-1 text-[13.5px] text-[var(--tone-ink-faint)]">
                <Clock size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{copy.time}</span>
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
              <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--tone-success-ink)]">
                <Check size={13} strokeWidth={2} absoluteStrokeWidth />
                <span>{copy.verified}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--tone-accent-ink)]">
                <span>{copy.nextLink}</span>
                <ArrowRight
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="tone-rtl-flip"
                />
              </span>
            </div>
          </div>

          {/* 3. Action Button Group */}
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="primary" size="sm">
              <span className="max-w-[240px] truncate">{copy.primaryBtn}</span>
              <ArrowRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="tone-rtl-flip shrink-0"
              />
            </ToneButton>
            <ToneButton variant="outline" size="sm">
              <span className="max-w-[240px] truncate">{copy.secondaryBtn}</span>
            </ToneButton>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 36 · 打印与离线韧性 (Printing & Offline Resilience)
 * ========================================================================== */

type ResilienceViewMode = "screen" | "print" | "offline";

const REPORT_ROWS = [
  {
    id: "r1",
    zh: "组件复用次数",
    en: "Component reuses",
    value: 184200,
    delta: 0.142,
  },
  {
    id: "r2",
    zh: "无障碍检查通过项",
    en: "Accessibility checks passed",
    value: 4920,
    delta: 0.068,
  },
  {
    id: "r3",
    zh: "对比度不达标项",
    en: "Contrast issues",
    value: 0,
    delta: -1,
  },
] as const;

function PrintingOfflineTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [viewMode, setViewMode] = React.useState<ResilienceViewMode>("screen");
  const [queuedEdits, setQueuedEdits] = React.useState(2);
  const [retrying, setRetrying] = React.useState(false);
  const [retryAttempts, setRetryAttempts] = React.useState(0);
  const retryTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    };
  }, []);

  const handleRetry = () => {
    setRetrying(true);
    if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      setRetrying(false);
      setRetryAttempts((n) => n + 1);
    }, 650);
  };

  const handleModeChange = (next: ResilienceViewMode) => {
    setViewMode(next);
    if (next === "screen" && queuedEdits > 0) {
      // Simulate clean flush on reconnect
      setQueuedEdits(0);
    }
  };

  const isPrint = viewMode === "print";
  const isOffline = viewMode === "offline";

  const tokens: SystemTokenItem[] = [
    {
      token: "@media print",
      value: "bg #fff · ink #000 · shadow none",
      note: isZh ? "暗色模式打印也强制切白纸黑字" : "Forces crisp white paper even from dark mode",
    },
    {
      token: ".tone-no-print",
      value: "display: none !important",
      note: isZh
        ? "自动隐藏玻璃浮层、底部栏与操作按钮"
        : "Strips floating glass, docks & interactive chrome",
    },
    {
      token: "break-inside: avoid",
      value: "cards / tables / callouts",
      note: isZh ? "避免报表卡片与表格被分页切断" : "Prevents page-break slicing across cards",
    },
    {
      token: "ToneBanner (offline)",
      value: "read-only + local queue + retry",
      note: isZh
        ? "数据照常可读，离线修改先入队等待同步"
        : "Keeps cached view readable & queues safe edits",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <ToneSegmentedControl<ResilienceViewMode>
          value={viewMode}
          onChange={handleModeChange}
          ariaLabel={isZh ? "切换屏幕、打印与离线视图" : "Switch screen, print, and offline modes"}
          options={[
            {
              value: "screen",
              label: isZh ? "屏幕" : "Screen",
            },
            {
              value: "print",
              label: isZh ? "打印" : "Print",
              icon: <Printer size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            },
            {
              value: "offline",
              label: isZh ? "断网" : "Offline",
              icon: <WifiOff size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            },
          ]}
        />
      </SystemControlBar>

      <SystemStageFrame id="print-report" label={isZh ? "月报" : "Report"}>
        <div
          className={[
            "relative min-w-0 space-y-3 rounded-[var(--tone-radius-xl)] border p-4 sm:p-5",
            isPrint
              ? "border-[#d4d4d8] bg-[#ffffff] text-[#000000] shadow-none"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-stage)]",
          ].join(" ")}
        >
          {/* Floating Glass Toolbar — visible in screen & offline, STRIPPED in print */}
          {!isPrint && (
            <ToneGlass
              tier="floating"
              rounded="lg"
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                <ToneBadge tone={isOffline ? "warning" : "success"} variant="soft" dot>
                  {isOffline ? (isZh ? "离线只读" : "Offline") : isZh ? "已连接" : "Live"}
                </ToneBadge>
                {isOffline && (
                  <ToneBadge tone="neutral" variant="soft">
                    <Clock size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span className="tone-tabular">
                      {isZh ? `${queuedEdits} 条待同步` : `${queuedEdits} queued`}
                    </span>
                  </ToneBadge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {isOffline ? (
                  <>
                    <ToneButton
                      variant="outline"
                      size="xs"
                      onClick={() => setQueuedEdits((n) => n + 1)}
                    >
                      {isZh ? "本地记录批注 (+1)" : "Queue note (+1)"}
                    </ToneButton>
                    <ToneButton variant="primary" size="xs" disabled>
                      {isZh ? "远端发布（需联网）" : "Publish (online only)"}
                    </ToneButton>
                  </>
                ) : (
                  <>
                    <ToneButton variant="outline" size="xs" onClick={() => setViewMode("print")}>
                      <Printer size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{isZh ? "打印预览" : "Print"}</span>
                    </ToneButton>
                    <ToneButton variant="primary" size="xs">
                      {isZh ? "导出报告" : "Export"}
                    </ToneButton>
                  </>
                )}
              </div>
            </ToneGlass>
          )}

          {/* Offline Degradation Banner */}
          {isOffline && (
            <ToneBanner
              locale={locale}
              tone="warning"
              icon={<WifiOff size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              title={
                isZh
                  ? "网络已断开 · 当前展示本地缓存快照"
                  : "You are offline · Showing cached snapshot"
              }
              action={
                <div className="flex flex-wrap items-center gap-1.5">
                  <ToneButton variant="outline" size="xs" loading={retrying} onClick={handleRetry}>
                    {isZh ? "重试连接" : "Retry"}
                  </ToneButton>
                  <ToneButton
                    variant="primary"
                    size="xs"
                    onClick={() => handleModeChange("screen")}
                  >
                    {isZh ? "恢复联网并同步" : "Reconnect & Sync"}
                  </ToneButton>
                </div>
              }
            >
              {isZh
                ? `已排队 ${queuedEdits} 条本地批注将在恢复后自动同步${retryAttempts > 0 ? `（已重试 ${retryAttempts} 次）` : ""}。`
                : `${queuedEdits} locally queued edits will sync automatically once online${retryAttempts > 0 ? ` (retried ${retryAttempts}×)` : ""}.`}
            </ToneBanner>
          )}

          {/* Print Metadata Strip (Only in print mode) */}
          {isPrint && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4d4d8] pb-2 text-[13.5px] text-[#3f3f46]">
              <span>
                {isZh ? "Tone UI 质量月报 · 2026 年 11 月" : "Tone UI Quality Report · Nov 2026"}
              </span>
              <span className="tone-tabular font-mono text-[13px]">
                {isZh ? "第 1 页 / 共 1 页" : "Page 1 of 1"}
              </span>
            </div>
          )}

          {/* Report Card */}
          <div
            className={[
              "min-w-0 rounded-[var(--tone-radius-lg)] p-4",
              isPrint
                ? "border border-[#d4d4d8] bg-[#ffffff] text-[#000000] shadow-none"
                : "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]",
            ].join(" ")}
            style={isPrint ? { breakInside: "avoid" } : undefined}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
              <div className="min-w-0">
                <div
                  className={[
                    "text-[15px] font-semibold",
                    isPrint ? "text-[#000000]" : "text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? "Q4 设计系统质量月报" : "Q4 Design System Quality Report"}
                </div>
                <div
                  className={[
                    "font-mono text-[13px]",
                    isPrint ? "text-[#52525b]" : "text-[var(--tone-ink-faint)]",
                  ].join(" ")}
                >
                  {isZh ? "统计区间：2026-11-01 — 2026-11-30" : "Period: 2026-11-01 — 2026-11-30"}
                </div>
              </div>
              <span
                className={[
                  "font-mono text-[13.5px] font-medium",
                  isPrint ? "text-[#000000]" : "text-[var(--tone-ink-secondary)]",
                ].join(" ")}
              >
                {isPrint
                  ? isZh
                    ? "状态：全部达标"
                    : "Status: Passed"
                  : isOffline
                    ? isZh
                      ? "3 分钟前的缓存"
                      : "Cached 3m ago"
                    : isZh
                      ? "实时数据"
                      : "Real-time"}
              </span>
            </div>

            <div className="tone-scrollbar overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-[13.5px]">
                <thead>
                  <tr
                    className={[
                      "border-b text-start",
                      isPrint
                        ? "border-[#a1a1aa] text-[#3f3f46]"
                        : "border-[var(--tone-border-subtle)] text-[var(--tone-ink-muted)]",
                    ].join(" ")}
                  >
                    <th className="py-2 pe-3 text-start font-medium">{isZh ? "指标" : "Metric"}</th>
                    <th className="py-2 pe-3 text-end font-medium">
                      {isZh ? "本月" : "This month"}
                    </th>
                    <th className="py-2 text-end font-medium">{isZh ? "变化" : "Change"}</th>
                  </tr>
                </thead>
                <tbody
                  className={[
                    "divide-y",
                    isPrint ? "divide-[#e4e4e7]" : "divide-[var(--tone-border-subtle)]",
                  ].join(" ")}
                >
                  {REPORT_ROWS.map((row) => (
                    <tr key={row.id}>
                      <td
                        className={[
                          "py-2.5 pe-3 font-medium",
                          isPrint ? "text-[#000000]" : "text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {isZh ? row.zh : row.en}
                      </td>
                      <td
                        className={[
                          "tone-tabular py-2.5 pe-3 text-end font-mono",
                          isPrint ? "text-[#000000]" : "text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {formatToneNumber(row.value, { locale })}
                      </td>
                      <td
                        className={[
                          "tone-tabular py-2.5 text-end font-mono",
                          isPrint
                            ? "text-[#27272a]"
                            : row.delta < 0
                              ? "text-[var(--tone-success-ink)]"
                              : "text-[var(--tone-ink-secondary)]",
                        ].join(" ")}
                      >
                        {formatToneNumber(row.delta, {
                          locale,
                          percent: true,
                          decimals: 1,
                          signDisplay: "always",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 37 · 隐私、权限与信任 (Privacy, Permissions & Trust)
 * ========================================================================== */

const DEMO_API_KEY = "tn_live_9f8a4c2e7b1d6a03e5f8c2a1b4d7e904";
const MASKED_API_KEY = "tn_live_•••• •••• •••• e904";
const DEMO_PHONE = "+86 138 0013 8492";
const MASKED_PHONE = "+86 138 •••• 8492";
const REMASK_SECONDS = 10;

function PrivacyTrustTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyToken();

  // Card 1: Masked credentials with reveal toggle + hold-to-reveal + auto-re-mask countdown
  const [keyRevealed, setKeyRevealed] = React.useState(false);
  const [phoneHolding, setPhoneHolding] = React.useState(false);
  const [remaskLeft, setRemaskLeft] = React.useState(0);

  React.useEffect(() => {
    if (!keyRevealed) {
      setRemaskLeft(0);
      return;
    }
    setRemaskLeft(REMASK_SECONDS);
    const id = window.setInterval(() => {
      setRemaskLeft((prev) => {
        if (prev <= 1) {
          setKeyRevealed(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [keyRevealed]);

  // Card 2: Contextual permission request with equal-weight decline
  const [permState, setPermState] = React.useState<"prompt" | "granted" | "declined">("prompt");

  // Card 3: Reversible telemetry / AI access toggles
  const [crashDiag, setCrashDiag] = React.useState(false);
  const [aiContext, setAiContext] = React.useState(true);
  const [webhookSync, setWebhookSync] = React.useState(false);

  const applyMinimalPreset = () => {
    setCrashDiag(false);
    setAiContext(false);
    setWebhookSync(false);
    setKeyRevealed(false);
  };

  const tokens: SystemTokenItem[] = [
    {
      token: "mask-by-default",
      value: "tn_live_•••• e904",
      note: isZh
        ? "密钥和手机号默认打码，只露首尾几位"
        : "Mask secrets by default, keep prefix/suffix",
    },
    {
      token: "auto-remask-timer",
      value: "10s countdown (tabular-nums)",
      note: isZh
        ? "查看后自动重新打码，防止旁人偷看"
        : "Auto-hides revealed secrets to prevent shoulder surfing",
    },
    {
      token: "equal-weight-decline",
      value: "outline vs primary (same size)",
      note: isZh ? "拒绝和允许按钮同等大小，不做诱导高亮" : "Equal-weight Decline and Allow",
    },
    {
      token: "reversible-consent",
      value: "opt-in · instant revoke",
      note: isZh ? "数据与 AI 授权可随时撤销" : "Telemetry & AI grants revocable anytime",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <ToneButton variant="outline" size="xs" onClick={applyMinimalPreset}>
            <Lock size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "关掉所有数据授权" : "Turn off all sharing"}</span>
          </ToneButton>
          {permState !== "prompt" && (
            <ToneButton variant="ghost" size="xs" onClick={() => setPermState("prompt")}>
              <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "再问一次" : "Ask again"}</span>
            </ToneButton>
          )}
        </div>
        <span className="tone-tabular text-[14px] text-[var(--tone-ink-faint)]">
          {[crashDiag, aiContext, webhookSync].filter(Boolean).length} / 3{" "}
          {isZh ? "项已开启" : "enabled"}
        </span>
      </SystemControlBar>

      <SystemStageFrame id="privacy-redaction" label={isZh ? "隐私" : "Privacy"}>
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* 1. Masked API Key & Phone Card */}
          <div className="min-w-0 space-y-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--tone-ink)]">
                <KeyRound size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "密钥与手机号默认隐藏" : "Keys stay hidden by default"}</span>
              </div>
              {keyRevealed ? (
                <ToneBadge tone="warning" variant="soft">
                  <span className="tone-tabular font-mono">
                    {isZh ? `${remaskLeft}s 后自动打码` : `Auto-mask in ${remaskLeft}s`}
                  </span>
                </ToneBadge>
              ) : (
                <ToneBadge tone="neutral" variant="soft">
                  {isZh ? "已脱敏" : "Masked"}
                </ToneBadge>
              )}
            </div>

            {/* API Key Row */}
            <div className="space-y-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
              <div className="flex items-center justify-between gap-2 text-[14px] text-[var(--tone-ink-muted)]">
                <span>{isZh ? "正式环境密钥" : "Production key"}</span>
                <span className="text-[13.5px]">{isZh ? "只读" : "Read-only"}</span>
              </div>
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <code className="min-w-0 flex-1 truncate font-mono text-[13.5px] text-[var(--tone-ink)]">
                  {keyRevealed ? DEMO_API_KEY : MASKED_API_KEY}
                </code>
                <div className="flex shrink-0 items-center gap-1.5">
                  <ToneButton
                    variant="outline"
                    size="xs"
                    onClick={() => setKeyRevealed((v) => !v)}
                    aria-label={
                      keyRevealed
                        ? isZh
                          ? "隐藏密钥"
                          : "Hide API key"
                        : isZh
                          ? "显示密钥"
                          : "Reveal API key"
                    }
                  >
                    {keyRevealed ? (
                      <EyeOff size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    ) : (
                      <Eye size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    )}
                    <span>{keyRevealed ? (isZh ? "隐藏" : "Hide") : isZh ? "显示" : "Reveal"}</span>
                  </ToneButton>
                  <ToneButton
                    variant="outline"
                    size="xs"
                    onClick={() => copy("api-key", DEMO_API_KEY)}
                  >
                    {copiedKey === "api-key" ? (
                      <Check
                        size={13}
                        strokeWidth={2}
                        absoluteStrokeWidth
                        className="text-[var(--tone-success)]"
                      />
                    ) : (
                      <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    )}
                    <span>
                      {copiedKey === "api-key"
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : isZh
                          ? "复制"
                          : "Copy"}
                    </span>
                  </ToneButton>
                </div>
              </div>
            </div>

            {/* Phone Row with Hold-to-Reveal */}
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2.5">
              <div className="min-w-0">
                <div className="text-[14px] text-[var(--tone-ink-muted)]">
                  {isZh ? "备用手机号" : "Recovery phone"}
                </div>
                <div className="tone-tabular font-mono text-[13.5px] font-medium text-[var(--tone-ink)]">
                  {phoneHolding ? DEMO_PHONE : MASKED_PHONE}
                </div>
              </div>
              <ToneButton
                variant="ghost"
                size="xs"
                onPointerDown={() => setPhoneHolding(true)}
                onPointerUp={() => setPhoneHolding(false)}
                onPointerLeave={() => setPhoneHolding(false)}
                onPointerCancel={() => setPhoneHolding(false)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") setPhoneHolding(true);
                }}
                onKeyUp={() => setPhoneHolding(false)}
              >
                <Eye size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "按住查看" : "Hold to reveal"}</span>
              </ToneButton>
            </div>
          </div>

          {/* 2. Contextual Permission Card */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--tone-ink)]">
                  <Shield size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "粘贴时读取剪贴板" : "Clipboard on paste"}</span>
                </span>
                <ToneBadge
                  tone={
                    permState === "granted"
                      ? "success"
                      : permState === "declined"
                        ? "neutral"
                        : "info"
                  }
                  variant="soft"
                >
                  {permState === "granted"
                    ? isZh
                      ? "已允许"
                      : "Granted"
                    : permState === "declined"
                      ? isZh
                        ? "已跳过"
                        : "Declined"
                      : isZh
                        ? "待决定"
                        : "Pending"}
                </ToneBadge>
              </div>

              <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {permState === "granted"
                  ? isZh
                    ? "允许后，你粘贴色值时会自动识别。识别只在本地进行，随时可以关掉。"
                    : "Once allowed, pasted color values are recognized on your device. Turn it off anytime."
                  : permState === "declined"
                    ? isZh
                      ? "不授权也能用。你直接手动输入色值即可，功能完全不受影响。"
                      : "No problem — you can type color values by hand, nothing is limited."
                    : isZh
                      ? "想在你粘贴色值时自动识别色值。识别只在本地完成，不会上传。"
                      : "We'd like to read pasted color values. Recognition happens on your device, never uploaded."}
              </p>
            </div>

            {permState === "prompt" ? (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <ToneButton variant="outline" size="sm" onClick={() => setPermState("declined")}>
                  {isZh ? "暂不开启" : "Not now"}
                </ToneButton>
                <ToneButton variant="primary" size="sm" onClick={() => setPermState("granted")}>
                  {isZh ? "允许访问" : "Allow"}
                </ToneButton>
              </div>
            ) : (
              <ToneButton variant="outline" size="sm" onClick={() => setPermState("prompt")}>
                {permState === "granted"
                  ? isZh
                    ? "撤销此权限"
                    : "Revoke permission"
                  : isZh
                    ? "重新考虑授权"
                    : "Review permission"}
              </ToneButton>
            )}
          </div>

          {/* 3. Reversible Telemetry & AI Access Toggles */}
          <div className="min-w-0 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-12">
            {[
              {
                id: "diag",
                checked: crashDiag,
                onChange: setCrashDiag,
                title: isZh ? "发送匿名崩溃报告" : "Anonymous crash reports",
                statusOn: isZh ? "已开启 · 不含个人内容" : "On · No personal content",
                statusOff: isZh ? "已关闭 · 数据只留在本机" : "Off · Stays on your device",
              },
              {
                id: "ai",
                checked: aiContext,
                onChange: setAiContext,
                title: isZh ? "允许 AI 读取当前设计变量" : "Let AI read current design tokens",
                statusOn: isZh ? "已开启 · 仅本次会话" : "On · This session only",
                statusOff: isZh ? "已关闭 · AI 看不到画布" : "Off · Canvas is private",
              },
              {
                id: "webhook",
                checked: webhookSync,
                onChange: setWebhookSync,
                title: isZh ? "把变更同步给自己的服务" : "Sync changes to your own service",
                statusOn: isZh ? "已开启 · 有变更就推送" : "On · Pushes on change",
                statusOff: isZh ? "已关闭 · 不向外部发数据" : "Off · No external calls",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[var(--tone-ink)]">{item.title}</div>
                  <div className="text-[14px] text-[var(--tone-ink-muted)]">
                    {item.checked ? item.statusOn : item.statusOff}
                  </div>
                </div>
                <ToneSwitch
                  checked={item.checked}
                  onCheckedChange={item.onChange}
                  ariaLabel={item.title}
                />
              </div>
            ))}
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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
  endpoints: ReadonlyArray<{ label: string; href: string }>;
  snippet: string;
}

const PLATFORM_SPECS: ReadonlyArray<PlatformSpec> = [
  {
    id: "web",
    tabZh: "Web · Tailwind",
    tabEn: "Web · Tailwind",
    fileName: "shadcn CLI + tokens.css",
    rulesZh: [
      "base.json 注入 Sand 色阶、三档密度与 G² 圆角",
      "L1–L4 按需源码安装进 src/components/ui/",
      "theme.json?accent=<preset|#hex> 实时派生双模主题",
      "基于 @base-ui/react，内置键盘导航与 ARIA 语义",
    ],
    rulesEn: [
      "base.json installs Sand tokens, 3-tier density & G² radii",
      "L1–L4 copy clean source directly into src/components/ui/",
      "theme.json?accent=<preset|#hex> derives AA light/dark pairs",
      "Built on @base-ui/react with keyboard & ARIA semantics",
    ],
    endpoints: [
      { label: "/r/tone/registry.json", href: "/r/tone/registry.json" },
      { label: "/r/tone/base.json", href: "/r/tone/base.json" },
      {
        label: "/r/tone/theme.json?accent=terracotta",
        href: "/r/tone/theme.json?accent=terracotta",
      },
    ],
    snippet: `# 1. Install L0 architectural tokens + Tailwind v4 bridge
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. Optional OKLCH brand accent override
pnpm dlx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/theme.json?accent=cobalt"

# 3. Install atomic primitives on demand
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json`,
  },
  {
    id: "ios",
    tabZh: "iOS 26 · SwiftUI",
    tabEn: "iOS 26 · SwiftUI",
    fileName: "ToneTokens.swift",
    rulesZh: [
      "UIColor / NSColor 动态 trait 自动切换明暗 sRGB",
      "容器圆角统一 .continuous 超椭圆曲率",
      "浮层控件桥接 .glassEffect()，内容卡保持实色",
      "微声反馈 1:1 映射 UIFeedbackGenerator",
    ],
    rulesEn: [
      "Dynamic UIColor/NSColor traits switch light/dark sRGB",
      "Surfaces use .continuous corner style",
      "Floating chrome bridges .glassEffect(); cards stay opaque",
      "Acoustic cues map 1:1 to UIFeedbackGenerator",
    ],
    endpoints: [
      {
        label: "/r/tone/native/ToneTokens.swift",
        href: "/r/tone/native/ToneTokens.swift",
      },
    ],
    snippet: `import SwiftUI

// ToneTokens.swift — Generated from tokens.css
VStack(alignment: .leading, spacing: ToneTokens.Spacing.space3) {
    Text("Tone UI")
        .foregroundStyle(ToneTokens.Colors.ink)
    Button("Save changes") { save() }
        .tint(ToneTokens.Colors.accent)
}
.padding(ToneTokens.Spacing.space4)
.background(ToneTokens.Colors.bgSurface)
.clipShape(.rect(cornerRadius: ToneTokens.Radius.lg, style: .continuous))`,
  },
  {
    id: "android",
    tabZh: "Android · Compose",
    tabEn: "Android · Compose",
    fileName: "ToneTheme.kt",
    rulesZh: [
      "导出 Material 3 light/dark ColorScheme 与语义变量",
      "ToneTokens.Radius.concentricRadius() 维持同心圆角",
      "API 31+ 启用 RenderEffect 浮层模糊，低版本退回实色",
      "触觉反馈桥接 Compose HapticFeedbackType",
    ],
    rulesEn: [
      "Exports M3 light/dark ColorScheme & ToneTokens locals",
      "concentricRadius() preserves nested corner geometry",
      "RenderEffect blur on API 31+; solid fallback below",
      "Tactile cues map directly to Compose HapticFeedbackType",
    ],
    endpoints: [
      {
        label: "/r/tone/native/ToneTheme.kt",
        href: "/r/tone/native/ToneTheme.kt",
      },
    ],
    snippet: `package com.tone.ui.tokens

@Composable
fun ToneActionCard(onSave: () -> Unit) {
    Surface(
        color = ToneTokens.Colors.bgSurface,
        shape = RoundedCornerShape(ToneTokens.Radius.lg),
        border = BorderStroke(1.dp, ToneTokens.Colors.border),
    ) {
        Button(onClick = onSave) { Text("Save changes") }
    }
}`,
  },
  {
    id: "miniprogram",
    tabZh: "微信小程序 · WXSS",
    tabEn: "WeChat Mini Program",
    fileName: "tone.wxss",
    rulesZh: [
      "page 节点注入 --tone-*，自动响应深色媒体查询",
      "内置 .tone-dark 类名支持页面内手动切深色",
      "提供 .tone-card、.tone-optical-grid 与安全区变量",
      "app.wxss 首行 @import 即可生效，无需构建插件",
    ],
    rulesEn: [
      "Declares --tone-* on page with dark-mode media support",
      "Includes .tone-dark override for manual theme toggles",
      "Ships .tone-card, .tone-optical-grid & safe-area tokens",
      "Single @import in app.wxss with zero build plugins",
    ],
    endpoints: [{ label: "/r/tone/native/tone.wxss", href: "/r/tone/native/tone.wxss" }],
    snippet: `/* app.wxss */
@import "./styles/tone.wxss";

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
    tabZh: "DTCG · Figma + MCP",
    tabEn: "DTCG · Figma + MCP",
    fileName: "tokens.json · figma-variables.json · /mcp",
    rulesZh: [
      "tokens.json 遵循 W3C DTCG 2025.10，支持 Style Dictionary",
      "figma-variables.json 含双 Mode 与 WEB codeSyntax",
      "/r/tone/llms.txt 为 AI Agent 提供低占用索引",
      "/mcp 提供组件检索、变量读取和代码检查工具",
    ],
    rulesEn: [
      "tokens.json follows W3C DTCG 2025.10 for Style Dictionary",
      "figma-variables.json ships Light/Dark modes & codeSyntax",
      "/r/tone/llms.txt delivers a compact index for AI agents",
      "/mcp exposes component search, tokens & compliance audit",
    ],
    endpoints: [
      { label: "/packs/tone/tokens.json", href: "/packs/tone/tokens.json" },
      {
        label: "/packs/tone/figma-variables.json",
        href: "/packs/tone/figma-variables.json",
      },
      { label: "/r/tone/llms.txt", href: "/r/tone/llms.txt" },
      { label: "/mcp", href: "/mcp" },
    ],
    snippet: `{
  "$schema": "https://www.designtokens.org/schemas/2025.10/format.json",
  "color": {
    "bg": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#fdfdfc" } },
    "accent": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#bc5215" } }
  },
  "mcp": {
    "endpoint": "https://tonenote.chendahuang.com/mcp",
    "tools": ["search_components", "get_design_tokens", "audit_ui_compliance"]
  }
}`,
  },
];

const ALL_DELIVERY_ENDPOINTS = [
  { label: "ToneTokens.swift", href: "/r/tone/native/ToneTokens.swift" },
  { label: "ToneTheme.kt", href: "/r/tone/native/ToneTheme.kt" },
  { label: "tone.wxss", href: "/r/tone/native/tone.wxss" },
  { label: "tokens.json", href: "/packs/tone/tokens.json" },
  { label: "figma-variables.json", href: "/packs/tone/figma-variables.json" },
  { label: "llms.txt", href: "/r/tone/llms.txt" },
  { label: "/mcp", href: "/mcp" },
] as const;

function PlatformsDeliveryTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<PlatformId>("web");
  const { copiedKey, copy } = useCopyToken();

  const current = PLATFORM_SPECS.find((p) => p.id === activeId) ?? PLATFORM_SPECS[0];

  const platformIcon = (id: PlatformId) => {
    switch (id) {
      case "web":
        return <Globe size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
      case "ios":
      case "android":
        return <Smartphone size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
      case "miniprogram":
        return <Layers size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
      case "dtcg-mcp":
        return <Cpu size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
    }
  };

  const tokens: SystemTokenItem[] = [
    {
      token: "/r/tone/native/ToneTokens.swift",
      value: "SwiftUI · iOS 26",
      note: isZh
        ? "明暗自适应 sRGB + .continuous + .glassEffect"
        : "Adaptive sRGB + .continuous + .glassEffect",
    },
    {
      token: "/r/tone/native/ToneTheme.kt",
      value: "Jetpack Compose · M3",
      note: isZh
        ? "Material 3 ColorScheme + 同心圆角函数"
        : "Material 3 ColorScheme + concentricRadius",
    },
    {
      token: "/r/tone/native/tone.wxss",
      value: "WeChat Mini Program",
      note: isZh
        ? "page 变量 + prefers-color-scheme + .tone-dark"
        : "page vars + dark media + .tone-dark",
    },
    {
      token: "/packs/tone/tokens.json",
      value: "W3C DTCG 2025.10",
      note: isZh ? "跨工具交换标准 JSON" : "Standard cross-tool exchange JSON",
    },
    {
      token: "/packs/tone/figma-variables.json",
      value: "Figma Variables",
      note: isZh ? "含 Light/Dark Mode 与 codeSyntax" : "Light/Dark modes & WEB codeSyntax",
    },
    {
      token: "/r/tone/llms.txt · /mcp",
      value: "AI-Native Delivery",
      note: isZh ? "组件索引 + Remote MCP 代码检查" : "Compact index + Remote MCP audit",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div
          className="flex flex-1 flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={isZh ? "选择目标平台" : "Select target platform"}
        >
          {PLATFORM_SPECS.map((spec) => {
            const active = spec.id === activeId;
            return (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(spec.id)}
                className={[
                  "tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                  active
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {platformIcon(spec.id)}
                <span>{isZh ? spec.tabZh : spec.tabEn}</span>
              </button>
            );
          })}
        </div>
      </SystemControlBar>

      <SystemStageFrame id="platform-delivery" label={isZh ? "跨端接入" : "Delivery"}>
        <div className="space-y-4">
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left: Platform Native Adaptation Rules + Direct Endpoint Links */}
            <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
              <div className="space-y-2.5">
                <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "平台适配要点" : "Platform notes"}
                </div>
                <ul className="space-y-2 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {(isZh ? current.rulesZh : current.rulesEn).map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]"
                      />
                      <span className="min-w-0">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3">
                <div className="text-[14px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "文件地址" : "Endpoints"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {current.endpoints.map((ep) => (
                    <a
                      key={ep.href}
                      href={ep.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus inline-flex max-w-full items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[13px] text-[var(--tone-ink)] transition-colors hover:border-[var(--tone-accent-border)] hover:bg-[var(--tone-accent-soft)] hover:text-[var(--tone-accent-ink)]"
                    >
                      <span className="truncate">{ep.label}</span>
                      <ExternalLink
                        size={12}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="shrink-0"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Real Tone Token Output Snippet */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-7">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
                <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[13px] font-medium text-[var(--tone-ink)]">
                  <Terminal
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-ink-muted)]"
                  />
                  <span className="truncate">{current.fileName}</span>
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  onClick={() => copy(`snippet-${current.id}`, current.snippet)}
                >
                  {copiedKey === `snippet-${current.id}` ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      className="text-[var(--tone-success)]"
                    />
                  ) : (
                    <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                  <span>
                    {copiedKey === `snippet-${current.id}`
                      ? isZh
                        ? "已复制"
                        : "Copied"
                      : isZh
                        ? "复制代码"
                        : "Copy"}
                  </span>
                </ToneButton>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{current.snippet}</code>
              </pre>
            </div>
          </div>

          {/* All Canonical Delivery Endpoints Quick Strip */}
          <div className="flex flex-wrap items-center gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3.5 py-3">
            <span className="me-1 text-[14px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "全部文件" : "All files"}
            </span>
            {ALL_DELIVERY_ENDPOINTS.map((ep) => (
              <a
                key={ep.href}
                href={ep.href}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[13px] text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-accent-ink)]"
              >
                <span>{ep.label}</span>
                <ExternalLink size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </a>
            ))}
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 40 · 组件架构 (Component Architecture — components.build × Tone UI)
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
  const isZh = locale === "zh";
  const [internal, setInternal] = React.useState<ArchDensityValue>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const select = (next: ArchDensityValue) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const options: ReadonlyArray<{ id: ArchDensityValue; zh: string; en: string }> = [
    { id: "compact", zh: "紧凑", en: "Compact" },
    { id: "default", zh: "默认", en: "Default" },
    { id: "spacious", zh: "宽松", en: "Spacious" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      data-slot="density-group"
      data-state={current}
      className="inline-flex flex-wrap items-center gap-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-1"
    >
      {options.map((opt) => {
        const active = current === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            data-slot="density-item"
            data-state={active ? "active" : "inactive"}
            onClick={() => select(opt.id)}
            className={toneCn(
              "tone-focus inline-flex h-7 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
              active
                ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            )}
          >
            {isZh ? opt.zh : opt.en}
          </button>
        );
      })}
    </div>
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
  "name": "button",
  "type": "registry:ui",
  "framework": "vue",
  "dependencies": ["reka-ui", "lucide-vue-next"],
  "files": [
    {
      "path": "components/ui/ToneButton.vue",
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
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyToken();

  // Pillar 1: Composition state
  const [showBadgeSlot, setShowBadgeSlot] = React.useState(true);
  const [showActionSlot, setShowActionSlot] = React.useState(true);
  const [showFooterSlot, setShowFooterSlot] = React.useState(true);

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
    size: string | null;
  }>({ tag: "A", href: "#polymorphism", variant: "outline", size: "sm" });

  React.useLayoutEffect(() => {
    const el = polymorphRef.current;
    if (!el) return;
    setDomTagInfo({
      tag: el.tagName,
      href: el.getAttribute("href"),
      variant: el.getAttribute("data-variant"),
      size: el.getAttribute("data-size"),
    });
  }, [polymorphMode]);

  // Pillar 4: Dual-Mode Controllable State
  const [uncontrolledLog, setUncontrolledLog] = React.useState<ArchDensityValue>("default");
  const [controlledValue, setControlledValue] = React.useState<ArchDensityValue>("compact");
  const [controlledChanges, setControlledChanges] = React.useState(0);

  // Pillar 5: Styling Precedence & toneCn
  const [styleVariant, setStyleVariant] = React.useState<"outline" | "primary">("outline");
  const [styleStateActive, setStyleStateActive] = React.useState(false);
  const [overrideChoice, setOverrideChoice] = React.useState<ArchOverrideClass>("none");

  const overrideClassValue =
    overrideChoice === "pill" ? "rounded-full" : overrideChoice === "wide" ? "px-6" : "";
  const mergedOverridePreviewClass = toneCn(
    "rounded-[var(--tone-radius-md)] px-3.5",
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
      detailZh: "从源码 AST 与 JSDoc 自动提取接口定义，杜绝手工文档漂移。",
      detailEn: "Auto-extracted from TypeScript AST and JSDoc comments with zero manual drift.",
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
      titleZh: "正反用例",
      titleEn: "Do / Don't",
      detailZh: "对照正确组合与常见误用（如禁用 asChild、禁用 *ClassName 爆炸）。",
      detailEn: "Side-by-side canonical usage against banned anti-patterns.",
      artifact: "/system/component-architecture",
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
    <ToneCardTitle data-slot="card-title">Release v12</ToneCardTitle>${
      showActionSlot
        ? `\n    <ToneCardAction data-slot="card-action">${
            showBadgeSlot ? `\n      <ToneBadge tone="success">Ready</ToneBadge>` : ""
          }\n      <ToneButton size="xs" variant="outline">Edit</ToneButton>\n    </ToneCardAction>`
        : ""
    }
  </ToneCardHeader>
  <ToneCardContent data-slot="card-content">…</ToneCardContent>${
    showFooterSlot
      ? `\n  <ToneCardFooter data-slot="card-footer">\n    <ToneButton size="xs" variant="primary">Publish</ToneButton>\n  </ToneCardFooter>`
      : ""
  }
</ToneCard>`;

  const propSoupSnippet = `<MegaCard
  title="Release v12"
  showBadge={true}
  badgeText="Ready"
  badgeTone="success"
  headerActionLabel="Edit"
  headerActionVariant="outline"
  showFooter={true}
  primaryCtaLabel="Publish"
  hideSecondaryCta={true}
  openClassName="border-active"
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
      note: isZh ? "声明子部件角色，避免外部脆弱选择器" : "Identifies compound sub-parts cleanly",
    },
    {
      token: 'data-state="open|closed|checked|active"',
      value: "State Hook",
      note: isZh ? "驱动状态样式，禁用 *ClassName 爆炸" : "Drives state CSS; bans *ClassName props",
    },
    {
      token: 'render={<a href="..." />}',
      value: "@base-ui/react",
      note: isZh
        ? "多态宿主替换协议，禁用 Radix asChild"
        : "Base UI polymorphism; bans Radix asChild",
    },
    {
      token: "toneCn(base, variant, state, className)",
      value: "4-Layer Merge",
      note: isZh ? "单一 className 末位传入覆盖基线" : "Single consumer className passed last",
    },
    {
      token: 'React.ComponentProps<"button">',
      value: "Native Forwarding",
      note: isZh ? "透传原生属性并用 Omit 规避冲突" : "Forwards native props; Omit on collisions",
    },
    {
      token: "e.nativeEvent.isComposing",
      value: "CJK IME Guard",
      note: isZh ? "中文拼字期间按回车不误提交" : "Blocks premature Enter during IME input",
    },
    {
      token: "/r/tone/contracts.json",
      value: "Tone DOM Contract v1",
      note: isZh ? "跨框架统一类名与 data-* 机器契约" : "Cross-framework class & data-* contract",
    },
    {
      token: "/r/tone/manifest.json",
      value: "AST Docs SSOT",
      note: isZh ? "从源码 JSDoc 自动生成组件清单与文档" : "AST-generated component docs & props",
    },
  ];

  return (
    <div className="min-w-0 space-y-10">
      {/* ── Pillar 1: Composition over Prop Soup + Taxonomy ── */}
      <SystemStageFrame
        id="composition"
        label={isZh ? "组合优先" : "Composition over Prop Soup"}
        actions={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ToneSwitch checked={showBadgeSlot} onCheckedChange={setShowBadgeSlot} label="Badge" />
            <ToneSwitch
              checked={showActionSlot}
              onCheckedChange={setShowActionSlot}
              label="Action"
            />
            <ToneSwitch
              checked={showFooterSlot}
              onCheckedChange={setShowFooterSlot}
              label="Footer"
            />
          </div>
        }
      >
        <div className="space-y-4">
          {/* Live Composed ToneCard + 4-Level Definitions Taxonomy */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <ToneCard data-slot="card" className="h-full shadow-[var(--tone-shadow-xs)]">
                <ToneCardHeader data-slot="card-header">
                  <div className="min-w-0 space-y-1">
                    <ToneCardTitle data-slot="card-title">
                      {isZh ? "版本发布 · v12" : "Release · v12"}
                    </ToneCardTitle>
                    <span className="inline-block font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      data-slot=&quot;card-header&quot;
                    </span>
                  </div>
                  {showActionSlot ? (
                    <ToneCardAction data-slot="card-action">
                      {showBadgeSlot ? (
                        <ToneBadge tone="success" variant="soft">
                          {isZh ? "就绪" : "Ready"}
                        </ToneBadge>
                      ) : null}
                      <ToneButton size="xs" variant="outline">
                        {isZh ? "编辑" : "Edit"}
                      </ToneButton>
                    </ToneCardAction>
                  ) : null}
                </ToneCardHeader>
                <ToneCardContent data-slot="card-content" className="space-y-3">
                  <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {isZh
                      ? "每个子部件独立组合，增删插槽无需修改组件源码或堆叠布尔参数。"
                      : "Each sub-part composes independently—adding or removing slots requires zero new boolean props."}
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
                        <span
                          key={slot}
                          className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)]"
                        >
                          {slot}
                        </span>
                      ))}
                  </div>
                </ToneCardContent>
                {showFooterSlot ? (
                  <ToneCardFooter data-slot="card-footer">
                    <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      data-slot=&quot;card-footer&quot;
                    </span>
                    <ToneButton size="xs" variant="primary">
                      {isZh ? "发布变更" : "Publish"}
                    </ToneButton>
                  </ToneCardFooter>
                ) : null}
              </ToneCard>
            </div>

            {/* 4-Level Definitions Taxonomy */}
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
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
                  ex: "ToneButton / ToneCard",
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
              ].map((item) => (
                <div
                  key={item.tier}
                  className="flex min-w-0 flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
                >
                  <div>
                    <div className="text-[14px] font-semibold text-[var(--tone-ink)]">
                      {item.tier}
                    </div>
                    <p className="mt-1 text-[14px] text-[var(--tone-ink-secondary)]">
                      {isZh ? item.zh : item.en}
                    </p>
                  </div>
                  <code className="mt-2.5 block truncate font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {item.ex}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Do vs Don't Code Contrast (Full-Width 2-Column) */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-success-ink)]">
                  <Check size={14} strokeWidth={2} absoluteStrokeWidth />
                  <span>{isZh ? "推荐 · 复合子部件" : "Do · Compound Parts"}</span>
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  onClick={() => copy("arch-composed", composedCodeSnippet)}
                >
                  {copiedKey === "arch-composed" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      className="text-[var(--tone-success)]"
                    />
                  ) : (
                    <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                </ToneButton>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{composedCodeSnippet}</code>
              </pre>
            </div>

            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-danger-ink)]">
                  <X size={14} strokeWidth={2} absoluteStrokeWidth />
                  <span>{isZh ? "避免 · Prop 汤" : "Don't · Prop Soup"}</span>
                </span>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-muted)]">
                <code>{propSoupSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 2: Data Attributes Contract ── */}
      <SystemStageFrame
        id="data-attributes"
        label={isZh ? "数据属性契约" : "Data Attributes Contract"}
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
          {/* Live data-slot / data-state target */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
            <div
              data-slot="panel-root"
              data-state={panelOpen ? "open" : "closed"}
              data-loading={attrLoading ? "true" : undefined}
              data-disabled={attrDisabled ? "true" : undefined}
              data-invalid={attrInvalid ? "true" : undefined}
              className="min-w-0 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-control)] data-[disabled=true]:opacity-50 data-[invalid=true]:border-[var(--tone-danger)] data-[state=open]:border-[var(--tone-border-strong)]"
            >
              <button
                type="button"
                disabled={attrDisabled}
                aria-expanded={panelOpen}
                data-slot="panel-trigger"
                data-state={panelOpen ? "open" : "closed"}
                onClick={() => setPanelOpen((v) => !v)}
                className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] text-left disabled:cursor-not-allowed"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Blocks
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-accent)]"
                  />
                  <span className="truncate text-[14.5px] font-medium text-[var(--tone-ink)]">
                    {isZh ? "Webhook 签名校验" : "Webhook Signature"}
                  </span>
                  {attrLoading ? (
                    <ToneBadge tone="neutral" variant="soft">
                      {isZh ? "同步中" : "Syncing"}
                    </ToneBadge>
                  ) : null}
                  {attrInvalid ? (
                    <ToneBadge tone="danger" variant="soft">
                      {isZh ? "校验失败" : "Invalid"}
                    </ToneBadge>
                  ) : null}
                </span>
                <ChevronDown
                  size={15}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className={toneCn(
                    "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
                    panelOpen && "rotate-180"
                  )}
                />
              </button>

              <ToneCollapse open={panelOpen} innerClassName="pt-3">
                <div
                  data-slot="panel-content"
                  data-state={panelOpen ? "open" : "closed"}
                  className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3"
                >
                  <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {isZh
                      ? "面板边框、禁用透明度与图标旋转完全由 data-state 与 data-invalid 驱动。"
                      : "Border emphasis, disabled dimming, and chevron rotation are driven purely by data-state and data-invalid."}
                  </p>
                </div>
              </ToneCollapse>
            </div>

            {/* Live Reflected DOM Readout */}
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
              <div className="mb-2 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "实时 DOM 属性" : "Live DOM Attributes"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {liveAttrList.map((attr) => (
                  <code
                    key={attr}
                    className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink)]"
                  >
                    {attr}
                  </code>
                ))}
              </div>
            </div>
          </div>

          {/* Do / Don't Comparison */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-success-ink)]">
                <Check size={14} strokeWidth={2} absoluteStrokeWidth />
                <span>
                  {isZh ? "推荐 · data-slot + data-state 选择器" : "Do · Semantic Data Selectors"}
                </span>
              </div>
              <pre className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{`<div
  data-slot="panel-root"
  data-state={open ? "open" : "closed"}
  data-invalid={invalid ? "true" : undefined}
  className="data-[state=open]:border-[var(--tone-border-strong)]"
/>`}</code>
              </pre>
            </div>

            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
              <div className="mb-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-danger-ink)]">
                <X size={14} strokeWidth={2} absoluteStrokeWidth />
                <span>
                  {isZh ? "禁止 · *ClassName 状态参数爆炸" : "Don't · *ClassName Prop Explosion"}
                </span>
              </div>
              <pre className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-muted)]">
                <code>{`<Panel
  openClassName="border-strong"
  closedClassName="border-subtle"
  activeHeaderClassName="text-primary"
  disabledIconClassName="opacity-40"
/>`}</code>
              </pre>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 3: Polymorphism — Base UI render Prop (CRITICAL) ── */}
      <SystemStageFrame
        id="polymorphism"
        label={isZh ? "多态渲染：Base UI render" : "Polymorphism: Base UI render"}
        actions={
          <ToneSegmentedControl
            ariaLabel={isZh ? "选择多态宿主元素" : "Select polymorphic host element"}
            size="sm"
            surface="default"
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
          {/* Live mounted polymorphic ToneButton + real DOM tag readout */}
          <div className="flex flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              {polymorphMode === "button" ? (
                <ToneButton
                  key="button"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="outline"
                  size="sm"
                >
                  <span>{isZh ? "查看契约" : "Open contract"}</span>
                </ToneButton>
              ) : polymorphMode === "anchor" ? (
                <ToneButton
                  key="anchor"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="outline"
                  size="sm"
                  render={<a href="#polymorphism" />}
                >
                  <span>{isZh ? "查看契约" : "Open contract"}</span>
                </ToneButton>
              ) : (
                <ToneButton
                  key="external"
                  ref={(node) => {
                    polymorphRef.current = node;
                  }}
                  variant="outline"
                  size="sm"
                  render={<a href="/r/tone/contracts.json" target="_blank" rel="noreferrer" />}
                >
                  <span>{isZh ? "查看契约" : "Open contract"}</span>
                  <ExternalLink size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </ToneButton>
              )}

              <ToneBadge tone="neutral" variant="soft">
                &lt;{domTagInfo.tag.toLowerCase()}&gt;
              </ToneBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[12.5px] text-[var(--tone-ink-secondary)]">
              <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
                tagName: {domTagInfo.tag}
              </span>
              <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
                data-variant: {domTagInfo.variant ?? "outline"}
              </span>
              {domTagInfo.href ? (
                <span className="max-w-[220px] truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
                  href: {domTagInfo.href}
                </span>
              ) : null}
            </div>
          </div>

          {/* Do (Base UI render) vs Don't (Radix asChild) */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-success-ink)]">
                  <Check size={14} strokeWidth={2} absoluteStrokeWidth />
                  <span>
                    {isZh ? "推荐 · @base-ui/react render 属性" : "Do · Base UI render prop"}
                  </span>
                </span>
                <ToneBadge tone="success" variant="soft">
                  @base-ui/react
                </ToneBadge>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{`// ToneButton & Base UI Trigger primitives
<ToneButton
  variant="outline"
  render={<a href="/en/components" />}
>
  Components
</ToneButton>

<Menu.Trigger
  render={<ToneButton variant="ghost" />}
  nativeButton
/>`}</code>
              </pre>
            </div>

            <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-danger-ink)]">
                  <X size={14} strokeWidth={2} absoluteStrokeWidth />
                  <span>{isZh ? "禁止 · Radix UI asChild" : "Don't · Radix asChild (Banned)"}</span>
                </span>
                <ToneBadge tone="danger" variant="soft">
                  Zero Radix
                </ToneBadge>
              </div>
              <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-muted)]">
                <code>{`// Banned in Tone UI (zero @radix-ui/* packages)
<Button asChild>
  <a href="/en/components">Components</a>
</Button>

<DialogTrigger asChild>
  <Button>Open</Button>
</DialogTrigger>`}</code>
              </pre>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {/* ── Pillar 4 & 5: Dual-Mode State + Styling Precedence ── */}
      <SystemStageFrame
        id="state-styling"
        label={isZh ? "双模状态与样式优先级" : "State & Styling Precedence"}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Dual-Mode Controllable State */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "受控与非受控双模式" : "Controllable State"}
                </span>
                <code className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                  value / defaultValue
                </code>
              </div>

              {/* Uncontrolled */}
              <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13.5px] font-medium text-[var(--tone-ink)]">
                    {isZh ? "非受控（组件自治）" : "Uncontrolled"}
                  </span>
                  <code className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    defaultValue=&quot;default&quot; → {uncontrolledLog}
                  </code>
                </div>
                <ArchDualStateDemo
                  defaultValue="default"
                  onValueChange={setUncontrolledLog}
                  ariaLabel={isZh ? "非受控密度选择" : "Uncontrolled density picker"}
                  locale={locale}
                />
              </div>

              {/* Controlled */}
              <div className="space-y-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13.5px] font-medium text-[var(--tone-ink)]">
                    {isZh ? "受控（父级真源）" : "Controlled"}
                  </span>
                  <code className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    value=&quot;{controlledValue}&quot; · #{controlledChanges}
                  </code>
                </div>
                <ArchDualStateDemo
                  value={controlledValue}
                  onValueChange={(next) => {
                    setControlledValue(next);
                    setControlledChanges((c) => c + 1);
                  }}
                  ariaLabel={isZh ? "受控密度选择" : "Controlled density picker"}
                  locale={locale}
                />
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <ToneButton
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setControlledValue("compact");
                      setControlledChanges((c) => c + 1);
                    }}
                  >
                    {isZh ? "外部设为紧凑" : "Force compact"}
                  </ToneButton>
                  <ToneButton
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setControlledValue("spacious");
                      setControlledChanges((c) => c + 1);
                    }}
                  >
                    {isZh ? "外部设为宽松" : "Force spacious"}
                  </ToneButton>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--tone-border-subtle)] pt-3 font-mono text-[12px] text-[var(--tone-ink-muted)]">
              <span>value + onValueChange + defaultValue</span>
              <span>·</span>
              <span>open + onOpenChange + defaultOpen</span>
            </div>
          </div>

          {/* Styling Precedence & toneCn */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "四层样式合并（toneCn）" : "4-Layer Styling Precedence"}
                </span>
                <SlidersHorizontal
                  size={15}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="text-[var(--tone-ink-muted)]"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <ToneSegmentedControl
                    ariaLabel={isZh ? "切换变体" : "Toggle variant"}
                    size="sm"
                    surface="default"
                    value={styleVariant}
                    onChange={(val) => setStyleVariant(val as "outline" | "primary")}
                    options={[
                      { value: "outline", label: "outline" },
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
                  <span className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
                    className:
                  </span>
                  <ToneSegmentedControl
                    ariaLabel={isZh ? "切换 className 覆盖" : "Select className override"}
                    size="sm"
                    surface="default"
                    value={overrideChoice}
                    onChange={(val) => setOverrideChoice(val as ArchOverrideClass)}
                    options={[
                      { value: "none", label: isZh ? "默认" : "None" },
                      { value: "pill", label: "rounded-full" },
                      { value: "wide", label: "px-6" },
                    ]}
                  />
                </div>
              </div>

              {/* Live rendered button receiving consumer className last */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                <ToneButton
                  variant={styleVariant}
                  size="sm"
                  data-state={styleStateActive ? "active" : "inactive"}
                  className={toneCn(
                    styleStateActive && "border-[var(--tone-accent)]",
                    overrideClassValue
                  )}
                >
                  {isZh ? "保存变更" : "Save changes"}
                </ToneButton>
                <code className="max-w-full truncate font-mono text-[12px] text-[var(--tone-ink-secondary)]">
                  {mergedOverridePreviewClass}
                </code>
              </div>
            </div>

            {/* 4-Layer Order Strip */}
            <ol className="grid grid-cols-2 gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
              {[
                { step: "1", label: isZh ? "Base 基础" : "Base" },
                { step: "2", label: isZh ? "Variant 变体" : "Variant" },
                { step: "3", label: "data-* State" },
                { step: "4", label: "className (Last)" },
              ].map((layer) => (
                <li
                  key={layer.step}
                  className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-[13px] font-medium text-[var(--tone-ink-secondary)]"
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
        id="types-a11y"
        label={isZh ? "类型透传与无障碍默认态" : "Types, Forwarding & A11y"}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Types & Native Forwarding */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--tone-ink)]">
                  <FileCode2
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="text-[var(--tone-ink-muted)]"
                  />
                  <span>{isZh ? "原生属性透传与 JSDoc" : "Native Props & JSDoc AST"}</span>
                </span>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  onClick={() => copy("arch-types", typesSnippet)}
                >
                  {copiedKey === "arch-types" ? (
                    <Check
                      size={13}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      className="text-[var(--tone-success)]"
                    />
                  ) : (
                    <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                </ToneButton>
              </div>

              <pre className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
                <code>{typesSnippet}</code>
              </pre>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[var(--tone-border-subtle)] pt-3 sm:grid-cols-3">
              {[
                { from: "HTML title", to: "heading" },
                { from: "HTML size", to: "htmlSize" },
                { from: "onChange", to: "onValueChange" },
              ].map((pair) => (
                <div
                  key={pair.from}
                  className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 font-mono text-[12px]"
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
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--tone-ink)]">
                  <Keyboard
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="text-[var(--tone-ink-muted)]"
                  />
                  <span>{isZh ? "IME 防误提交与焦点环" : "IME Guard & Focus Defaults"}</span>
                </span>
                <ToneSwitch
                  checked={simulateComposing}
                  onCheckedChange={setSimulateComposing}
                  label={isZh ? "模拟拼字中" : "Simulate IME"}
                />
              </div>

              <div className="space-y-2">
                <ToneInput
                  value={imeText}
                  onChange={(e) => setImeText(e.target.value)}
                  placeholder={
                    isZh ? "输入后按 Enter 测试 isComposing" : "Type & press Enter to test"
                  }
                  aria-label={isZh ? "IME 提交保护测试输入框" : "IME submission guard test input"}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    if (e.nativeEvent.isComposing || simulateComposing) {
                      e.preventDefault();
                      setImeLog({
                        status: "guarded",
                        value: imeText.trim() || (isZh ? "拼音候选" : "composing"),
                      });
                      return;
                    }
                    e.preventDefault();
                    setImeLog({
                      status: "submitted",
                      value: imeText.trim() || (isZh ? "已提交" : "Submitted"),
                    });
                  }}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] text-[var(--tone-ink-muted)]">
                    {imeLog.status === "guarded"
                      ? isZh
                        ? `已拦截拼字回车（isComposing = true）：${imeLog.value}`
                        : `Blocked Enter during composition: ${imeLog.value}`
                      : imeLog.status === "submitted"
                        ? isZh
                          ? `安全提交：${imeLog.value}`
                          : `Submitted cleanly: ${imeLog.value}`
                        : isZh
                          ? "按 Enter 验证提交保护"
                          : "Press Enter to verify guard"}
                  </span>
                  {imeLog.status !== "idle" ? (
                    <ToneBadge
                      tone={imeLog.status === "guarded" ? "warning" : "success"}
                      variant="soft"
                    >
                      {imeLog.status === "guarded" ? "isComposing" : "Submitted"}
                    </ToneBadge>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
              {[
                {
                  k: "Esc / Arrow",
                  v: isZh ? "完整键盘导航" : "Full keyboard map",
                },
                {
                  k: ":focus-visible",
                  v: isZh ? "双环焦点轮廓" : "Double-ring focus",
                },
                {
                  k: "aria-* parity",
                  v: isZh ? "与 data-* 同步" : "Synced with data-*",
                },
                {
                  k: "44px / 16px",
                  v: isZh ? "触控热区与防缩放" : "Touch & iOS floor",
                },
              ].map((row) => (
                <div
                  key={row.k}
                  className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2"
                >
                  <code className="block truncate font-mono text-[12px] font-medium text-[var(--tone-ink)]">
                    {row.k}
                  </code>
                  <span className="mt-0.5 block truncate text-[12.5px] text-[var(--tone-ink-muted)]">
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
        id="registry-docs"
        label={isZh ? "源码归属与文档解剖" : "Registry & Docs Anatomy"}
        actions={
          <ToneSegmentedControl
            ariaLabel={isZh ? "切换清单格式" : "Switch registry manifest"}
            size="sm"
            surface="default"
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
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
              <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[13px] font-medium text-[var(--tone-ink)]">
                <Code2
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">{activeRegistry.fileName}</span>
              </span>
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => copy(`arch-reg-${registryTab}`, activeRegistry.code)}
              >
                {copiedKey === `arch-reg-${registryTab}` ? (
                  <Check
                    size={13}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    className="text-[var(--tone-success)]"
                  />
                ) : (
                  <Copy size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
                <span>
                  {copiedKey === `arch-reg-${registryTab}`
                    ? isZh
                      ? "已复制"
                      : "Copied"
                    : isZh
                      ? "复制"
                      : "Copy"}
                </span>
              </ToneButton>
            </div>
            <pre className="tone-scrollbar min-w-0 flex-1 overflow-x-auto p-3.5 font-mono text-[12.5px] leading-relaxed text-[var(--tone-ink-secondary)]">
              <code>{activeRegistry.code}</code>
            </pre>
          </div>

          {/* 6-Part Component Docs Anatomy */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] lg:col-span-6">
            <div className="space-y-3">
              <div className="text-[15px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "组件文档六段式解剖" : "Component Docs Anatomy"}
              </div>
              <div
                role="tablist"
                aria-label={isZh ? "组件文档结构" : "Component docs sections"}
                className="grid grid-cols-2 gap-2"
              >
                {docsAnatomyItems.map((item, idx) => {
                  const selected = item.id === docsSection;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setDocsSection(item.id)}
                      className={toneCn(
                        "tone-focus flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border px-3 py-2 text-left text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        selected
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      <span
                        className={toneCn(
                          "tone-tabular",
                          selected
                            ? "text-[var(--tone-ink-on-primary)]"
                            : "text-[var(--tone-ink-muted)]"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="truncate">{isZh ? item.titleZh : item.titleEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? activeDocsItem.titleZh : activeDocsItem.titleEn}
                  </span>
                  <code className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {activeDocsItem.artifact}
                  </code>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                  {isZh ? activeDocsItem.detailZh : activeDocsItem.detailEn}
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
                  className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[12.5px] text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-accent-ink)]"
                >
                  <span>{ep.label}</span>
                  <ExternalLink size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </a>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考契约" : "Reference Contracts"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Entrypoint
 * ========================================================================== */

export function ResilienceGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "accessibility":
      return <AccessibilityTopic locale={locale} />;
    case "rtl-i18n":
      return <RtlI18nTopic locale={locale} />;
    case "printing":
      return <PrintingOfflineTopic locale={locale} />;
    case "privacy":
      return <PrivacyTrustTopic locale={locale} />;
    case "platforms":
      return <PlatformsDeliveryTopic locale={locale} />;
    case "component-architecture":
      return <ComponentArchitectureTopic locale={locale} />;
    default:
      return null;
  }
}
