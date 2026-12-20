import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Copy,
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
  type SystemTokenItem,
  useCopyToken,
} from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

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
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-6 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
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
          ? "min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-6 border-t border-[var(--tone-border-subtle)] pt-10 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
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
      return <AccessibilityTopic locale={locale} />;
    case "i18n-rtl":
      return <RtlI18nTopic locale={locale} embedded={embedded} />;
    case "privacy":
      return <PrivacyTrustTopic locale={locale} embedded={embedded} />;
    case "printing":
      return <PrintingOfflineTopic locale={locale} />;
    default:
      return null;
  }
}
