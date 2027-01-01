import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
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
    default:
      return null;
  }
}
