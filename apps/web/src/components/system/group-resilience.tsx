import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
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
  Bell,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Cpu,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Printer,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldCheck,
  Smartphone,
  Terminal,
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
      note: isZh
        ? "与 reduced-transparency 一致退回实色"
        : "Matches reduced-transparency opaque chrome",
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
                    className="block text-[13.5px] font-medium text-[var(--tone-ink)]"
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

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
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
          "راجع الفريق التباين واتجاه النص، وبقيت كل العناصر واضحة عند الترجمة إلى لغات أطول.",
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
        cardBody:
          "تنعكس المسافات والأسهم مع اتجاه اللغة تلقائياً، بينما تبقى علامة الصح والساعة كما هي.",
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
          "Lange deutsche und russische Übersetzungen dehnen Buttons und Karten oft um ein Drittel aus. Hier bleibt trotzdem alles lesbar.",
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
          leaf: "设计令牌同步",
          badge: "已通过",
          cardTitle: "设计令牌更新已审阅，可以发布了",
          cardBody: "边距和起始描边会跟着语言方向自动镜像；返回箭头翻转，对勾和时钟保持不动。",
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
            "Spacing and start-edge borders mirror with the reading direction; arrows flip while checkmarks and clocks stay put.",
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
      note: isZh ? "抗德/俄语长文本膨胀，零溢出" : "Protects flex rows from long-label overflow",
    },
  ];

  return (
    <div className="min-w-0 space-y-6">
      <SystemControlBar>
        <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2.5">
          <ToneSwitch
            checked={isRtl}
            onCheckedChange={setIsRtl}
            label={isZh ? "阿拉伯语界面（从右到左）" : "Arabic layout (right to left)"}
          />
          <ToneSwitch
            checked={stressLong}
            onCheckedChange={setStressLong}
            label={isZh ? "换成更长的德文 / 俄文" : "Switch to longer German / Russian"}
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
              <span className="tone-tabular inline-flex shrink-0 items-center gap-1 font-mono text-[13px] text-[var(--tone-ink-faint)]">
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

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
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
        ? "自动隐藏浮层玻璃、Dock 与操作按钮"
        : "Strips floating glass, docks & interactive chrome",
    },
    {
      token: "break-inside: avoid",
      value: "cards / tables / callouts",
      note: isZh ? "防止报表卡片与表格被分页腰斩" : "Prevents page-break slicing across cards",
    },
    {
      token: "ToneBanner (offline)",
      value: "read-only + local queue + retry",
      note: isZh
        ? "保留可读数据，排队可离线写操作"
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
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4d4d8] pb-2 font-mono text-[13px] text-[#3f3f46]">
              <span>
                {isZh ? "Tone UI 质量月报 · 2026 年 11 月" : "Tone UI Quality Report · Nov 2026"}
              </span>
              <span>{isZh ? "第 1 页 / 共 1 页" : "Page 1 of 1"}</span>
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
                      ? "缓存于 3 分钟前"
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

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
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
        ? "密钥/手机号默认脱敏，仅显前/后校验位"
        : "Mask secrets by default, keep prefix/suffix",
    },
    {
      token: "auto-remask-timer",
      value: "10s countdown (tabular-nums)",
      note: isZh
        ? "显式查看后自动回遮，防肩窥"
        : "Auto-hides revealed secrets to prevent shoulder surfing",
    },
    {
      token: "equal-weight-decline",
      value: "outline vs primary (same size)",
      note: isZh
        ? "拒绝与允许同级尺寸，杜绝暗黑模式诱导"
        : "Same-size Decline beside Allow; zero dark patterns",
    },
    {
      token: "reversible-consent",
      value: "opt-in · instant revoke",
      note: isZh
        ? "每项数据与 AI 授权均标明状态且一键可撤"
        : "Every telemetry & AI grant is instantly reversible",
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
        <span className="text-[13px] text-[var(--tone-ink-faint)]">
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
                    {isZh ? `${remaskLeft}s 后自动回遮` : `Auto-mask in ${remaskLeft}s`}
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
              <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                <span>{isZh ? "正式环境密钥" : "Production key"}</span>
                <span className="font-mono">{isZh ? "只读" : "read-only"}</span>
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
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "找回手机号" : "Recovery phone"}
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
                title: isZh ? "允许 AI 读取当前设计令牌" : "Let AI read current design tokens",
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
                  <div className="text-[13px] text-[var(--tone-ink-muted)]">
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

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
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
      "L0 base.json 注入 Radix Sand、三档 Density 与 Apple G² corner-shape。",
      "L1–L4 按需源码安装进项目 src/components/ui/，零黑盒运行时锁定。",
      "支持动态 /r/tone/theme.json?accent=<preset|#hex> 经 OKLCH 实时派生双模主题。",
      "交互原语全部基于 @base-ui/react，提供完整键盘导航与 ARIA 语义。",
    ],
    rulesEn: [
      "L0 base.json installs Radix Sand tokens, 3-tier density, and Apple G² corner-shape.",
      "L1–L4 primitives copy clean source into src/components/ui/ with zero black-box lock-in.",
      "Dynamic /r/tone/theme.json?accent=<preset|#hex> derives AA-verified light/dark pairs via OKLCH.",
      "Built on @base-ui/react for keyboard navigation, focus management, and ARIA semantics.",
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
      "使用 UIColor / NSColor 动态 trait 适配明暗双模 sRGB 令牌，无需手写双分支。",
      "矩形容器统一 .clipShape(.rect(cornerRadius: ToneTokens.Radius.lg, style: .continuous))。",
      "浮层控件桥接 iOS 26 原生 .glassEffect()，内容卡片坚守不透明中性面。",
      "微声事件 1:1 映射到 UISelectionFeedbackGenerator / UIImpactFeedbackGenerator。",
    ],
    rulesEn: [
      "Adaptive UIColor/NSColor traits switch Light & Dark sRGB tokens automatically.",
      "Rectangular surfaces use .clipShape(.rect(cornerRadius: ToneTokens.Radius.lg, style: .continuous)).",
      "Floating controls bridge native iOS 26 .glassEffect() while content cards stay opaque.",
      "Micro-acoustic cues map 1:1 to UISelectionFeedbackGenerator and UIImpactFeedbackGenerator.",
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
      "导出完整 Material 3 lightColorScheme / darkColorScheme 与 CompositionLocal 语义令牌。",
      "圆角阶梯通过 ToneTokens.Radius.concentricRadius(outer, padding) 保证同心几何。",
      "API 31+ 使用 RenderEffect 浮层模糊，低版本自动静默退回高对比实色表面。",
      "交互触觉桥接 LocalHapticFeedback 与 Android 语义 HapticFeedbackType。",
    ],
    rulesEn: [
      "Exports complete Material 3 lightColorScheme / darkColorScheme plus ToneTokens locals.",
      "ToneTokens.Radius.concentricRadius(outer, padding) preserves concentric geometry in Compose.",
      "Applies RenderEffect blur on API 31+ and falls back to crisp opaque surfaces on older SDKs.",
      "Maps Tone tactile cues directly to Compose HapticFeedbackType.",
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
      "在 page 根节点注入全量 --tone-* 变量，自动响应 @media (prefers-color-scheme: dark)。",
      "附带 .tone-dark 手动类名覆盖，方便小程序内独立切换深色外观。",
      "内置 .tone-card / .tone-stage / .tone-optical-grid 与底部安全区适配变量。",
      "在 app.wxss 首行 @import 即可全量生效，零额外构建插件依赖。",
    ],
    rulesEn: [
      "Declares all --tone-* variables on page with native @media (prefers-color-scheme: dark) support.",
      "Ships a .tone-dark class override for manual in-app appearance toggles.",
      "Includes .tone-card, .tone-stage, .tone-optical-grid, and bottom safe-area variables.",
      "Single-line @import in app.wxss with zero custom build plugins required.",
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
      "tokens.json 严格遵循 W3C DTCG 2025.10（$type / $value / densityModes），可直接驱动 Style Dictionary。",
      "figma-variables.json 含 Light/Dark 双 Mode 与 WEB codeSyntax，直接导入 Figma Variables。",
      "/r/tone/llms.txt 为 AI Agent 提供极简组件与规则目录，比整篇文档省 ~80% 上下文。",
      "Remote MCP (/mcp) 暴露 search_components、get_design_tokens 与 RFC 2119 audit_ui_compliance 门禁。",
    ],
    rulesEn: [
      "tokens.json conforms to W3C DTCG 2025.10 ($type / $value / densityModes) for Style Dictionary pipelines.",
      "figma-variables.json ships Light/Dark modes and WEB codeSyntax for direct Figma Variables import.",
      "/r/tone/llms.txt gives coding agents a compact manifest saving ~80% context tokens.",
      "Remote MCP (/mcp) exposes search_components, get_design_tokens, and RFC 2119 audit_ui_compliance.",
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
      note: isZh ? "精简索引 + Remote MCP 合规审计" : "Compact index + Remote MCP audit",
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
                  {isZh ? "接入时要注意的地方" : "Things to get right"}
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
                <div className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "当前平台直链端点" : "Direct Platform Endpoints"}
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
            <span className="me-1 text-[13px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "全部下载地址：" : "All downloads:"}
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

      <SystemSpecFooter tokensTitle={isZh ? "参考参数" : "Reference Tokens"} tokens={tokens} />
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
    default:
      return null;
  }
}
