import { toneCn } from "@registry/systems/brands/tone/modules/cn";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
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
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Printer,
  RefreshCw,
  RotateCcw,
  WifiOff,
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
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

/* ==========================================================================
 * 34 · 无障碍与系统偏好 (Accessibility & System Preferences)
 * ========================================================================== */

function AccessibilityTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-resilience", locale);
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
    syncTimerRef.current = window.setTimeout(() => {
      setSyncing(false);
      setLiveCount((c) => c + 1);
      setLiveMode("polite");
    }, 600);
  };

  const anyActive = highContrast || forcedColors;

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
      note: t("停位移与弹簧，微声自动静音", "No travel/overshoot, mutes audio"),
    },
    {
      token: 'data-tone-surface="solid"',
      value: "backdrop-filter: none",
      note: t("开启减少透明度时同样退回实色", "Matches reduced-transparency opaque chrome"),
    },
    {
      token: "prefers-contrast: more",
      value: "3px solid --tone-accent",
      note: t("强化边框、墨色与双层焦点环", "Boosts borders, ink & focus outline"),
    },
    {
      token: "forced-colors: active",
      value: "Canvas / CanvasText / Highlight",
      note: t("系统高对比色 + 显式控件描边", "OS high-contrast tokens + explicit borders"),
    },
    {
      token: 'aria-live="polite" | role="alert"',
      value: "Status vs Assertive",
      note: t("常规确认走 polite，阻断异常走 alert", "Polite for sync, alert for critical errors"),
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemStageFrame
        bare
        id="a11y-preferences"
        label={t("偏好预览", "Preferences")}
        actions={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ToneSwitch
              checked={highContrast}
              onCheckedChange={setHighContrast}
              label={t("高对比度", "High contrast")}
            />
            <ToneSwitch
              checked={forcedColors}
              onCheckedChange={setForcedColors}
              label={t("跟随系统颜色", "Follow system colors")}
            />
            {anyActive && (
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => {
                  setHighContrast(false);
                  setForcedColors(false);
                }}
                className="tone-touch-target"
              >
                <RotateCcw
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                <span>{t("恢复默认", "Reset")}</span>
              </ToneButton>
            )}
          </div>
        }
      >
        <div
          data-tone-surface={anyActive ? "solid" : undefined}
          style={previewVars}
          className={[
            "min-w-0 space-y-4 rounded-[var(--tone-radius-lg)] border p-4 sm:p-5",
            forcedColors
              ? "border-2 border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)] shadow-none"
              : highContrast
                ? "border-[1.5px] border-[var(--tone-ink)] bg-[var(--tone-bg-surface)] shadow-none"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]",
          ].join(" ")}
        >
          {/* Solid Header Row — single primary CTA, zero decorative chrome, zero inline glass */}
          <div
            className={[
              "flex flex-wrap items-center justify-between gap-3 border-b pb-3.5",
              forcedColors
                ? "border-[var(--tone-border)]"
                : highContrast
                  ? "border-[var(--tone-ink)]"
                  : "border-[var(--tone-border-subtle)]",
            ].join(" ")}
          >
            <div className="min-w-0 truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("生产环境发布", "Production release")}
            </div>

            <ToneButton
              variant={forcedColors ? "secondary" : "primary"}
              size="sm"
              onClick={triggerSync}
              disabled={syncing}
              aria-busy={syncing}
              className="tone-touch-target shrink-0"
            >
              <RefreshCw
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className={syncing ? "animate-spin" : undefined}
              />
              <span className="inline-grid items-center justify-items-center">
                <span
                  aria-hidden={syncing}
                  className={[
                    "col-start-1 row-start-1 whitespace-nowrap",
                    syncing ? "invisible" : "",
                  ].join(" ")}
                >
                  {t("保存设置", "Save settings")}
                </span>
                <span
                  aria-hidden={!syncing}
                  className={[
                    "col-start-1 row-start-1 whitespace-nowrap",
                    !syncing ? "invisible" : "",
                  ].join(" ")}
                >
                  {t("保存中...", "Saving...")}
                </span>
              </span>
            </ToneButton>
          </div>

          {/* Form Input (with CJK IME guard) + Switch */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
            <div className="min-w-0 space-y-1.5 sm:col-span-8">
              <label
                htmlFor="a11y-webhook-input"
                className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
              >
                {t("通知地址", "Notification URL")}
              </label>
              <ToneInput
                locale={locale}
                id="a11y-webhook-input"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing && !syncing) {
                    e.preventDefault();
                    triggerSync();
                  }
                }}
                size="sm"
                className={[
                  "min-h-[44px] sm:min-h-0",
                  forcedColors
                    ? "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)]"
                    : highContrast
                      ? "border-[var(--tone-ink)]"
                      : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            </div>
            <div className="flex min-w-0 items-center sm:col-span-4 sm:justify-end sm:pb-1">
              <ToneSwitch
                checked={autoAudit}
                onCheckedChange={setAutoAudit}
                label={t("自动检查", "Auto check")}
              />
            </div>
          </div>

          {/* ARIA Live Region Demo — hairline separated, height-locked to prevent layout jump */}
          <div
            className={[
              "space-y-3 border-t pt-4",
              forcedColors
                ? "border-[var(--tone-border)]"
                : highContrast
                  ? "border-[var(--tone-ink)]"
                  : "border-[var(--tone-border-subtle)]",
            ].join(" ")}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                {t("ARIA 实时播报", "ARIA live announcements")}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <ToneButton
                  variant="secondary"
                  size="xs"
                  onClick={() => {
                    setLiveCount((c) => c + 1);
                    setLiveMode("polite");
                  }}
                  className="tone-touch-target"
                >
                  {t("温和提示", "Gentle notice")}
                </ToneButton>
                <ToneButton
                  variant={forcedColors ? "secondary" : "destructive"}
                  size="xs"
                  onClick={() => {
                    setLiveCount((c) => c + 1);
                    setLiveMode("alert");
                  }}
                  className="tone-touch-target"
                >
                  {t("紧急告警", "Urgent alert")}
                </ToneButton>
              </div>
            </div>

            <div className="grid min-h-[44px] items-center">
              {/* ToneAlert renders its own role="status" / role="alert" live region */}
              <div className="col-start-1 row-start-1">
                {liveMode === "polite" && (
                  <ToneAlert
                    locale={locale}
                    tone="success"
                    title={t(
                      "设置已保存（第 {liveCount} 次提示）",
                      "Settings saved (#{liveCount})",
                      {
                        liveCount,
                      }
                    )}
                  />
                )}
              </div>

              <div className="col-start-1 row-start-1">
                {liveMode === "alert" && (
                  <ToneAlert
                    locale={locale}
                    tone="destructive"
                    title={t(
                      "签名密钥已过期（第 {liveCount} 次告警）",
                      "Signing key expired (#{liveCount})",
                      { liveCount }
                    )}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 35 · 从右到左与国际化 (RTL & I18n)
 * ========================================================================== */

function RtlI18nTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-resilience", locale);
  const [isRtl, setIsRtl] = React.useState(false);
  const [stressLong, setStressLong] = React.useState(false);
  const [approved, setApproved] = React.useState(false);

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
    return {
      back: t("返回", "Back"),
      section: t("工作区设置", "Workspace Settings"),
      leaf: t("设计变量同步", "Design tokens"),
      badge: t("已通过", "Reviewed"),
      cardTitle: t(
        "设计变量更新已审阅，可以发布了",
        "Token updates are reviewed and ready to ship"
      ),
      cardBody: t(
        "本季度的色彩与间距变量已完成对比度校验，确认后将同步推送到 Web 与原生端代码库。",
        "Color and spacing tokens for this release passed contrast checks and are ready to sync across Web and native repositories."
      ),
      time: "14:30",
      verified: t("对比度达标", "Contrast checked"),
      primaryBtn: t("批准并发布", "Approve & Publish"),
      secondaryBtn: t("查看改动", "See changes"),
      nextLink: t("继续审阅", "Keep reviewing"),
    };
  }, [isRtl, stressLong, t]);

  const tokens: SystemTokenItem[] = [
    {
      token: '[dir="rtl"] .tone-rtl-flip',
      value: "transform: scaleX(-1)",
      note: t("仅翻转前进/返回等方向性图标", "Mirrors directional arrows & chevrons only"),
    },
    {
      token: "ps-* / pe-* / ms-* / me-*",
      value: "padding/margin-inline-start/end",
      note: t("取代物理 pl/pr/ml/mr", "Replaces physical left/right spacing"),
    },
    {
      token: "border-s-2 / text-start",
      value: "logical inline-start",
      note: t("起始强调线与文本对齐随 dir 自动切换", "Accent borders & alignment follow dir"),
    },
    {
      token: "min-w-0 truncate / line-clamp-2",
      value: "+35% DE/RU expansion guard",
      note: t("德语、俄语这类长单词不会撑破布局", "Protects flex rows from long-label overflow"),
    },
  ];

  return (
    <div
      id={embedded ? "bidi-layout" : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-24 space-y-6 border-t border-[var(--tone-border-subtle)] pt-10"
          : "min-w-0 space-y-6"
      }
    >
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2.5">
          <ToneSwitch
            checked={isRtl}
            onCheckedChange={setIsRtl}
            label={t("阿拉伯语（RTL）", "Arabic (RTL)")}
          />
          <ToneSwitch
            checked={stressLong}
            onCheckedChange={setStressLong}
            label={t("长文本（德语）", "Long copy (DE)")}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame
        bare
        id={embedded ? "bidi-layout-stage" : "bidi-layout"}
        label={t("双向排版", "Bidi layout")}
      >
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="min-w-0 space-y-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5"
        >
          {/* 1. Navigation Header */}
          <div className="flex min-w-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-3">
            <div className="flex min-w-0 flex-1 items-center gap-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))]">
              <ToneButton
                variant="ghost"
                size="xs"
                onClick={() => setApproved(false)}
                className="tone-touch-target shrink-0"
              >
                <ArrowLeft
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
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
                aria-hidden="true"
                className="tone-rtl-flip shrink-0 text-[var(--tone-ink-faint)]"
              />
              <span
                className="min-w-0 truncate font-medium text-[var(--tone-ink)]"
                title={copy.leaf}
              >
                {copy.leaf}
              </span>
            </div>
            <span className="tone-tabular inline-flex shrink-0 items-center gap-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <Clock
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{copy.time}</span>
            </span>
          </div>

          {/* 2. Logical border-s-2 Accent Content (zero card-inside-card nesting) */}
          <div className="min-w-0 space-y-3 border-s-2 border-[var(--tone-accent)] ps-3.5 text-start">
            <div className="min-w-0 space-y-1">
              <div
                className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]"
                title={copy.cardTitle}
              >
                {copy.cardTitle}
              </div>
              <p className="line-clamp-2 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {copy.cardBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
                <Check size={13} strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                <span>{copy.verified}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
                <span>{copy.nextLink}</span>
                <ArrowRight
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="tone-rtl-flip"
                />
              </span>
            </div>
          </div>

          {/* 3. Action Button Group (Secondary start, Primary end — auto-mirrors in RTL) */}
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => setApproved(false)}
              className="tone-touch-target"
            >
              <span className="max-w-[240px] truncate">{copy.secondaryBtn}</span>
            </ToneButton>
            <ToneButton
              variant={approved ? "secondary" : "primary"}
              size="sm"
              onClick={() => setApproved((v) => !v)}
              className="tone-touch-target"
            >
              {approved ? (
                <Check size={14} strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
              ) : null}
              <span className="max-w-[240px] truncate">
                {approved ? copy.badge : copy.primaryBtn}
              </span>
              {!approved ? (
                <ArrowRight
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="tone-rtl-flip shrink-0"
                />
              ) : null}
            </ToneButton>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter
        id={embedded ? "reference-tokens-rtl-i18n" : undefined}
        tokensTitle={
          embedded ? t("RTL 与国际化变量", "RTL & I18n Tokens") : t("参考变量", "Reference Tokens")
        }
        tokens={tokens}
      />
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
    zh: "平均响应耗时 (ms)",
    en: "Median response (ms)",
    value: 39,
    delta: -0.184,
  },
] as const;

function PrintingOfflineTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-resilience", locale);
  const [viewMode, setViewMode] = React.useState<ResilienceViewMode>("screen");
  const [queuedEdits, setQueuedEdits] = React.useState(2);
  const [syncedNotice, setSyncedNotice] = React.useState<string | null>(null);
  const [retrying, setRetrying] = React.useState(false);
  const [retryAttempts, setRetryAttempts] = React.useState(0);
  const [exported, setExported] = React.useState(false);
  const retryTimerRef = React.useRef<number | null>(null);
  const exportTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
      if (exportTimerRef.current !== null) window.clearTimeout(exportTimerRef.current);
    };
  }, []);

  const handleExport = () => {
    setExported(true);
    if (exportTimerRef.current !== null) window.clearTimeout(exportTimerRef.current);
    exportTimerRef.current = window.setTimeout(() => {
      setExported(false);
    }, 1800);
  };

  const handleRetry = () => {
    setRetrying(true);
    if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      setRetrying(false);
      setRetryAttempts((n) => n + 1);
    }, 650);
  };

  const handleModeChange = (next: ResilienceViewMode) => {
    const wasOffline = viewMode === "offline";
    setViewMode(next);
    if (next === "screen" && wasOffline && queuedEdits > 0) {
      const flushed = queuedEdits;
      setQueuedEdits(0);
      setSyncedNotice(
        t(
          "网络已恢复，自动同步了 {flushed} 条本地批注",
          "Back online — synced {flushed} local edits",
          { flushed }
        )
      );
    } else if (next !== "screen") {
      setSyncedNotice(null);
    }
  };

  const isPrint = viewMode === "print";
  const isOffline = viewMode === "offline";

  const tokens: SystemTokenItem[] = [
    {
      token: "@media print",
      value: "bg #fff · ink #000 · shadow none",
      note: t("暗色模式打印也强制切白纸黑字", "Forces crisp white paper even from dark mode"),
    },
    {
      token: ".tone-no-print",
      value: "display: none !important",
      note: t(
        "自动隐藏玻璃浮层、底部栏与操作按钮",
        "Strips floating glass, docks & interactive chrome"
      ),
    },
    {
      token: "break-inside: avoid",
      value: "cards / tables / callouts",
      note: t("避免报表卡片与表格被分页切断", "Prevents page-break slicing across cards"),
    },
    {
      token: "ToneBanner (offline)",
      value: "read-only + local queue + retry",
      note: t(
        "数据照常可读，离线修改先入队等待同步",
        "Keeps cached view readable & queues safe edits"
      ),
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <ToneSegmentedControl<ResilienceViewMode>
          locale={locale}
          value={viewMode}
          onChange={handleModeChange}
          ariaLabel={t("切换屏幕、打印与离线视图", "Switch screen, print, and offline modes")}
          options={[
            {
              value: "screen",
              label: t("屏幕", "Screen"),
            },
            {
              value: "print",
              label: t("打印", "Print"),
              icon: (
                <Printer
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ),
            },
            {
              value: "offline",
              label: t("断网", "Offline"),
              icon: (
                <WifiOff
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ),
            },
          ]}
        />
      </SystemControlBar>

      <SystemStageFrame bare id="print-report" label={t("月报", "Report")}>
        {/* tone-compliance-ignore:start */}
        <div
          className={[
            "relative min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] border",
            isPrint
              ? "border-[#d4d4d8] bg-[#ffffff] text-[#000000] shadow-none"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]",
          ].join(" ")}
        >
          {/* Opaque Action Bar — visible in screen & offline, STRIPPED in print */}
          {!isPrint && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                {isOffline ? t("离线只读", "Offline") : t("实时数据", "Real-time")}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {isOffline ? (
                  <>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => setQueuedEdits((n) => n + 1)}
                      className="tone-touch-target"
                    >
                      {t("本地记录批注 (+1)", "Queue note (+1)")}
                    </ToneButton>
                    <ToneButton variant="secondary" size="xs" disabled>
                      {t("远端发布（需联网）", "Publish (online only)")}
                    </ToneButton>
                  </>
                ) : (
                  <>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => setViewMode("print")}
                      className="tone-touch-target"
                    >
                      <Printer
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                      <span>{t("打印预览", "Print")}</span>
                    </ToneButton>
                    <ToneButton
                      variant={exported ? "secondary" : "primary"}
                      size="xs"
                      onClick={handleExport}
                      className="tone-touch-target"
                    >
                      <span className="inline-grid items-center justify-items-center">
                        <span
                          aria-hidden={exported}
                          className={[
                            "col-start-1 row-start-1 whitespace-nowrap",
                            exported ? "invisible" : "",
                          ].join(" ")}
                        >
                          {t("导出报告", "Export")}
                        </span>
                        <span
                          aria-hidden={!exported}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            !exported ? "invisible" : "",
                          ].join(" ")}
                        >
                          <Check size={12} strokeWidth={2} absoluteStrokeWidth aria-hidden="true" />
                          <span>{t("已导出", "Exported")}</span>
                        </span>
                      </span>
                    </ToneButton>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4 p-4 sm:p-5">
            {/* Reconnect Synced Confirmation */}
            {!isOffline && !isPrint && syncedNotice ? (
              <ToneAlert locale={locale} tone="success" title={syncedNotice} />
            ) : null}

            {/* Offline Degradation Banner (Single primary CTA in offline mode) */}
            {isOffline && (
              <ToneBanner
                locale={locale}
                tone="warning"
                icon={
                  <WifiOff
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                }
                title={t(
                  "网络已断开 · 当前展示本地缓存快照",
                  "You are offline · Showing cached snapshot"
                )}
                action={
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      loading={retrying}
                      onClick={handleRetry}
                      className="tone-touch-target"
                    >
                      {t("重试连接", "Retry")}
                    </ToneButton>
                    <ToneButton
                      variant="primary"
                      size="xs"
                      onClick={() => handleModeChange("screen")}
                      className="tone-touch-target"
                    >
                      {t("恢复联网并同步", "Reconnect & Sync")}
                    </ToneButton>
                  </div>
                }
              >
                {t(
                  "已排队 {queuedEdits} 条本地批注将在恢复后自动同步{v1}。",
                  "{queuedEdits} locally queued edits will sync automatically once online{v1}.",
                  {
                    queuedEdits,
                    v1:
                      retryAttempts > 0
                        ? t("（已重试 {retryAttempts} 次）", " (retried {retryAttempts}×)", {
                            retryAttempts,
                          })
                        : "",
                  }
                )}
              </ToneBanner>
            )}

            {/* Print Metadata Strip (Only in print mode) */}
            {isPrint && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4d4d8] pb-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[#3f3f46]">
                <span>
                  {t("Tone UI 质量月报 · 2026 年 11 月", "Tone UI Quality Report · Nov 2026")}
                </span>
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]">
                  {t("第 1 页 / 共 1 页", "Page 1 of 1")}
                </span>
              </div>
            )}

            {/* Report Content — flat on single solid/white-paper surface (zero nested card-in-card) */}
            <div className="min-w-0" style={isPrint ? { breakInside: "avoid" } : undefined}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
                <div className="min-w-0">
                  <div
                    className={[
                      "text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold",
                      isPrint ? "text-[#000000]" : "text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {t("Q4 设计系统质量月报", "Q4 Design System Quality Report")}
                  </div>
                  <div
                    className={[
                      "tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]",
                      isPrint ? "text-[#52525b]" : "text-[var(--tone-ink-muted)]",
                    ].join(" ")}
                  >
                    {t("统计区间：2026-11-01 — 2026-11-30", "Period: 2026-11-01 — 2026-11-30")}
                  </div>
                </div>
                {isPrint || isOffline ? (
                  <span
                    className={[
                      "text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium",
                      isPrint ? "text-[#000000]" : "text-[var(--tone-ink-secondary)]",
                    ].join(" ")}
                  >
                    {isPrint
                      ? t("状态：全部达标", "Status: Passed")
                      : t("3 分钟前的缓存", "Cached 3m ago")}
                  </span>
                ) : null}
              </div>

              <div className="tone-scrollbar overflow-x-auto">
                <table className="w-full min-w-[320px] border-collapse text-[length:calc(13.5px*var(--tone-font-scale,1))]">
                  <thead>
                    <tr
                      className={[
                        "border-b text-start",
                        isPrint
                          ? "border-[#a1a1aa] text-[#3f3f46]"
                          : "border-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]",
                      ].join(" ")}
                    >
                      <th className="py-2 pe-3 text-start font-medium">{t("指标", "Metric")}</th>
                      <th className="py-2 pe-3 text-end font-medium">{t("本月", "This month")}</th>
                      <th className="py-2 text-end font-medium">{t("变化", "Change")}</th>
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
                          {t(row.zh, row.en)}
                        </td>
                        <td
                          className={[
                            "tone-tabular py-2.5 pe-3 text-end",
                            isPrint ? "text-[#000000]" : "text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {formatToneNumber(row.value, { locale })}
                        </td>
                        <td
                          className={[
                            "tone-tabular py-2.5 text-end",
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
        </div>
        {/* tone-compliance-ignore:end */}
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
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

function PrivacyTrustTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-resilience", locale);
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

  // Card 3: Reversible telemetry / AI access toggles (with safe Undo after Turn off all)
  const [crashDiag, setCrashDiag] = React.useState(false);
  const [aiContext, setAiContext] = React.useState(true);
  const [webhookSync, setWebhookSync] = React.useState(false);
  const [undoSnapshot, setUndoSnapshot] = React.useState<{
    crashDiag: boolean;
    aiContext: boolean;
    webhookSync: boolean;
  } | null>(null);

  const enabledSharingCount = [crashDiag, aiContext, webhookSync].filter(Boolean).length;

  const applyMinimalPreset = () => {
    if (enabledSharingCount === 0) return;
    setUndoSnapshot({ crashDiag, aiContext, webhookSync });
    setCrashDiag(false);
    setAiContext(false);
    setWebhookSync(false);
  };

  const restorePreviousSharing = () => {
    if (!undoSnapshot) return;
    setCrashDiag(undoSnapshot.crashDiag);
    setAiContext(undoSnapshot.aiContext);
    setWebhookSync(undoSnapshot.webhookSync);
    setUndoSnapshot(null);
  };

  const tokens: SystemTokenItem[] = [
    {
      token: "mask-by-default",
      value: "tn_live_•••• e904",
      note: t("密钥和手机号默认打码，只露首尾几位", "Mask secrets by default, keep prefix/suffix"),
    },
    {
      token: "auto-remask-timer",
      value: "10s countdown (tabular-nums)",
      note: t(
        "查看后自动重新打码，防止旁人偷看",
        "Auto-hides revealed secrets to prevent shoulder surfing"
      ),
    },
    {
      token: "equal-weight-decline",
      value: "outline vs primary (same size)",
      note: t("拒绝和允许按钮同等大小，不做诱导高亮", "Equal-weight Decline and Allow"),
    },
    {
      token: "reversible-consent",
      value: "opt-in · instant revoke",
      note: t("数据与 AI 授权可随时撤销", "Telemetry & AI grants revocable anytime"),
    },
  ];

  return (
    <div
      id={embedded ? "privacy-redaction" : undefined}
      className={
        embedded
          ? "min-w-0 scroll-mt-24 space-y-6 border-t border-[var(--tone-border-subtle)] pt-10"
          : "min-w-0 space-y-6"
      }
    >
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <ToneButton
            variant="secondary"
            size="xs"
            disabled={enabledSharingCount === 0}
            onClick={applyMinimalPreset}
            className="tone-touch-target"
          >
            <Lock size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth aria-hidden="true" />
            <span>{t("关掉所有数据授权", "Turn off all sharing")}</span>
          </ToneButton>
          {undoSnapshot && (
            <ToneButton
              variant="ghost"
              size="xs"
              onClick={restorePreviousSharing}
              className="tone-touch-target"
            >
              <RotateCcw
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{t("撤销", "Undo")}</span>
            </ToneButton>
          )}
        </div>
        <span className="tone-tabular text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {enabledSharingCount} / 3 {t("项已开启", "enabled")}
        </span>
      </SystemControlBar>

      <SystemStageFrame
        bare
        id={embedded ? "privacy-redaction-stage" : "privacy-redaction"}
        label={t("隐私", "Privacy")}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* 1. Masked API Key & Phone Card (hairline-separated rows, zero nested sub-boxes) */}
          <div className="min-w-0 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
            <div className="flex min-h-[24px] flex-wrap items-center justify-between gap-2 pb-3">
              <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("密钥与手机号默认隐藏", "Keys stay hidden by default")}
              </div>
              <div aria-hidden="true">
                {keyRevealed ? (
                  <ToneBadge tone="warning">
                    <span className="tone-tabular">
                      {t("{remaskLeft}s 后自动打码", "Auto-mask in {remaskLeft}s", { remaskLeft })}
                    </span>
                  </ToneBadge>
                ) : null}
              </div>
            </div>

            <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
              {/* API Key Row */}
              <div className="space-y-1.5 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>{t("正式环境密钥 · 只读", "Production key · Read-only")}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => setKeyRevealed((v) => !v)}
                      aria-label={
                        keyRevealed
                          ? t("隐藏密钥", "Hide API key")
                          : t("显示密钥", "Reveal API key")
                      }
                      className="tone-touch-target"
                    >
                      <span className="inline-grid items-center justify-items-center">
                        <span
                          aria-hidden={keyRevealed}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            keyRevealed ? "invisible" : "",
                          ].join(" ")}
                        >
                          <Eye
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            aria-hidden="true"
                          />
                          <span>{t("显示", "Reveal")}</span>
                        </span>
                        <span
                          aria-hidden={!keyRevealed}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            !keyRevealed ? "invisible" : "",
                          ].join(" ")}
                        >
                          <EyeOff
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            aria-hidden="true"
                          />
                          <span>{t("隐藏", "Hide")}</span>
                        </span>
                      </span>
                    </ToneButton>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => copy("api-key", DEMO_API_KEY)}
                      className="tone-touch-target"
                    >
                      <span className="inline-grid items-center justify-items-center">
                        <span
                          aria-hidden={copiedKey === "api-key"}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            copiedKey === "api-key" ? "invisible" : "",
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
                          aria-hidden={copiedKey !== "api-key"}
                          className={[
                            "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                            copiedKey !== "api-key" ? "invisible" : "",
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
                </div>
                <code
                  className={[
                    "block truncate font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]",
                    keyRevealed ? "select-all" : "",
                  ].join(" ")}
                >
                  {keyRevealed ? DEMO_API_KEY : MASKED_API_KEY}
                </code>
              </div>

              {/* Phone Row with Hold-to-Reveal */}
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 pt-3">
                <div className="min-w-0">
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("备用手机号", "Recovery phone")}
                  </div>
                  <div className="tone-tabular mt-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {phoneHolding ? DEMO_PHONE : MASKED_PHONE}
                  </div>
                </div>
                <ToneButton
                  variant="ghost"
                  size="xs"
                  aria-pressed={phoneHolding}
                  onPointerDown={() => setPhoneHolding(true)}
                  onPointerUp={() => setPhoneHolding(false)}
                  onPointerLeave={() => setPhoneHolding(false)}
                  onPointerCancel={() => setPhoneHolding(false)}
                  onBlur={() => setPhoneHolding(false)}
                  onKeyDown={(e) => {
                    if (!e.repeat && (e.key === " " || e.key === "Enter")) {
                      e.preventDefault();
                      setPhoneHolding(true);
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " " || e.key === "Enter") setPhoneHolding(false);
                  }}
                  className="tone-touch-target"
                >
                  <Eye
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("按住查看", "Hold to reveal")}</span>
                </ToneButton>
              </div>
            </div>
          </div>

          {/* 2. Contextual Permission Card */}
          <div className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
            <div className="space-y-2">
              <div className="flex min-h-[24px] items-center justify-between gap-2">
                <span className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("粘贴时读取剪贴板", "Clipboard on paste")}
                </span>
                {permState !== "prompt" ? (
                  <ToneBadge tone={permState === "granted" ? "success" : "neutral"}>
                    {permState === "granted" ? t("已允许", "Granted") : t("已跳过", "Declined")}
                  </ToneBadge>
                ) : null}
              </div>

              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                {permState === "granted"
                  ? t(
                      "允许后，你粘贴色值时会自动识别。识别只在本地进行，随时可以关掉。",
                      "Once allowed, pasted color values are recognized on your device. Turn it off anytime."
                    )
                  : permState === "declined"
                    ? t(
                        "不授权也能用。你直接手动输入色值即可，功能完全不受影响。",
                        "No problem — you can type color values by hand, nothing is limited."
                      )
                    : t(
                        "想在你粘贴色值时自动识别色值。识别只在本地完成，不会上传。",
                        "We'd like to read pasted color values. Recognition happens on your device, never uploaded."
                      )}
              </p>
            </div>

            {permState === "prompt" ? (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <ToneButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setPermState("declined")}
                  className="tone-touch-target"
                >
                  {t("暂不开启", "Not now")}
                </ToneButton>
                <ToneButton
                  variant="primary"
                  size="sm"
                  onClick={() => setPermState("granted")}
                  className="tone-touch-target"
                >
                  {t("允许访问", "Allow")}
                </ToneButton>
              </div>
            ) : (
              <ToneButton
                variant="secondary"
                size="sm"
                onClick={() => setPermState("prompt")}
                className="tone-touch-target"
              >
                {permState === "granted"
                  ? t("撤销此权限", "Revoke permission")
                  : t("重新考虑授权", "Review permission")}
              </ToneButton>
            )}
          </div>

          {/* 3. Reversible Telemetry & AI Access Toggles */}
          <div className="min-w-0 divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-12">
            {[
              {
                id: "diag",
                checked: crashDiag,
                onChange: (next: boolean) => {
                  setUndoSnapshot(null);
                  setCrashDiag(next);
                },
                title: t("发送匿名崩溃报告", "Anonymous crash reports"),
                statusOn: t("已开启 · 不含个人内容", "On · No personal content"),
                statusOff: t("已关闭 · 数据只留在本机", "Off · Stays on your device"),
              },
              {
                id: "ai",
                checked: aiContext,
                onChange: (next: boolean) => {
                  setUndoSnapshot(null);
                  setAiContext(next);
                },
                title: t("允许 AI 读取当前设计变量", "Let AI read current design tokens"),
                statusOn: t("已开启 · 仅本次会话", "On · This session only"),
                statusOff: t("已关闭 · AI 看不到画布", "Off · Canvas is private"),
              },
              {
                id: "webhook",
                checked: webhookSync,
                onChange: (next: boolean) => {
                  setUndoSnapshot(null);
                  setWebhookSync(next);
                },
                title: t("把变更同步给自己的服务", "Sync changes to your own service"),
                statusOn: t("已开启 · 有变更就推送", "On · Pushes on change"),
                statusOff: t("已关闭 · 不向外部发数据", "Off · No external calls"),
              },
            ].map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {item.title}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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

      {!embedded ? (
        <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
      ) : null}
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
      "base.json 注入 Sand 色阶、三档密度与 G² 圆角",
      "L1–L4 按需源码安装进 src/components/ui/",
      "静态预设 themes/<preset>.json 与离线 tone.mjs theme 派生双模主题",
      "基于 @base-ui/react，内置键盘导航与 ARIA 语义",
    ],
    rulesEn: [
      "base.json installs Sand tokens, 3-tier density & G² radii",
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
    "bg": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#fafaf9" } },
    "accent": { "$type": "color", "$value": { "colorSpace": "srgb", "hex": "#1a1a17" } }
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
  const t = useLocaleCopy("system-resilience", locale);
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
  const t = useLocaleCopy("system-resilience", locale);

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
  const t = useLocaleCopy("system-resilience", locale);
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
 * Exported Group Entrypoint
 * ========================================================================== */

export function ResilienceGroupTopic({
  slug,
  locale,
  embedded = false,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "accessibility":
      return (
        <div className="space-y-12">
          <AccessibilityTopic locale={locale} />
          <RtlI18nTopic locale={locale} embedded />
        </div>
      );
    case "printing":
      return <PrintingOfflineTopic locale={locale} />;
    case "platforms":
      return <PlatformsDeliveryTopic locale={locale} />;
    case "component-architecture":
      return <ComponentArchitectureTopic locale={locale} />;
    case "privacy":
      return <PrivacyTrustTopic locale={locale} embedded={embedded} />;
    default:
      return null;
  }
}
