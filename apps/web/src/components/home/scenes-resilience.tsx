import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import {
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import type { HomeSceneProps } from "@/components/home/scene-kit";
import { isChineseLocale, useLocaleCopy } from "@/lib/i18n";

/* ==========================================================================
 * Scene 22 — Accessibility System Preferences, Multilingual & RTL Mirroring
 * ========================================================================== */

type ScriptId = "zh" | "en" | "ar";
type FontScaleId = "13" | "15" | "16";

interface ScriptCopy {
  back: string;
  title: string;
  body: string;
  time: string;
  draftSaved: string;
  sentNotice: string;
  sendBtn: string;
  sentBtn: string;
}

const SCRIPT_COPY: Record<ScriptId, ScriptCopy> = {
  zh: {
    back: "返回",
    title: "季度报告",
    body: "第四季度数据已汇总，确认后发送给团队。",
    time: "14:30",
    draftSaved: "草稿已保存",
    sentNotice: "已发送给团队",
    sendBtn: "发送",
    sentBtn: "撤回",
  },
  en: {
    back: "Back",
    title: "Quarterly Report",
    body: "Q4 numbers are ready to share with the team.",
    time: "14:30",
    draftSaved: "Draft saved",
    sentNotice: "Sent to team",
    sendBtn: "Send",
    sentBtn: "Undo",
  },
  ar: {
    back: "رجوع",
    title: "التقرير الفصلي",
    body: "أرقام الربع الرابع جاهزة للمشاركة مع الفريق.",
    time: "14:30",
    draftSaved: "تم حفظ المسودة",
    sentNotice: "تم الإرسال للفريق",
    sendBtn: "إرسال",
    sentBtn: "تراجع",
  },
};

export function ResilienceI18nScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const globalReduced = motionMode !== "normal";
  const swapTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const exitTx = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const defaultScript: ScriptId = isZh ? "zh" : "en";
  const [script, setScript] = React.useState<ScriptId>(() => (beat === 1 ? "ar" : defaultScript));
  const [reduceTransparency, setReduceTransparency] = React.useState(() => beat === 1);
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [fontScale, setFontScale] = React.useState<FontScaleId>(() => (beat === 1 ? "16" : "15"));
  const [sent, setSent] = React.useState(false);

  const userInteractedRef = React.useRef(false);
  const didMountRef = React.useRef(false);

  React.useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (userInteractedRef.current) return;
    if (beat === 1) {
      setScript("ar");
      setReduceTransparency(true);
      setFontScale("16");
    } else {
      setScript(defaultScript);
      setReduceTransparency(false);
      setReduceMotion(false);
      setFontScale("15");
    }
  }, [beat, defaultScript]);

  React.useEffect(() => {
    if (!userInteractedRef.current && script !== "ar") {
      setScript(defaultScript);
    }
  }, [defaultScript, script]);

  const isRtl = script === "ar";
  const copy = SCRIPT_COPY[script];
  const effectiveInstant = globalReduced || reduceMotion;
  const progressPct = sent ? 100 : 78;

  const markInteracted = () => {
    userInteractedRef.current = true;
  };

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      {/* Scoped Live Preview Stage */}
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={script}
        data-tone-surface={reduceTransparency ? "solid" : undefined}
        data-tone-motion={reduceMotion ? "instant" : undefined}
        data-tone-font-size={fontScale}
        className="relative min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-stage)] p-3.5 sm:p-6 lg:p-8"
      >
        <div
          aria-hidden="true"
          className="tone-optical-grid pointer-events-none absolute inset-0 opacity-75"
        />

        <div className="relative z-10 mx-auto max-w-[760px]">
          <div className="min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] ring-1 ring-[var(--tone-border)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
            {/* Simple Top Row */}
            <div className="flex min-w-0 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                  <ArrowLeft
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="tone-rtl-flip shrink-0"
                  />
                  <span>{copy.back}</span>
                </span>
                <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[var(--tone-border)]" />
                <span className="truncate text-[length:var(--tone-text-lg)] font-semibold text-[var(--tone-ink)]">
                  {copy.title}
                </span>
              </div>

              <span
                dir="ltr"
                className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
              >
                {copy.time}
              </span>
            </div>

            {/* Quiet Document Body + Progress */}
            <div className="space-y-4 px-4 py-5 text-start sm:px-5 sm:py-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={script}
                  initial={effectiveInstant ? false : { opacity: 0, x: direction * 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={effectiveInstant ? undefined : { opacity: 0, transition: exitTx }}
                  transition={effectiveInstant ? { duration: 0 } : swapTx}
                  className="text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {copy.body}
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center gap-3.5 rounded-[var(--tone-radius-md)] border-s-2 border-s-[var(--tone-accent)] bg-[var(--tone-bg-subtle)] px-3.5 py-3 sm:px-4">
                <div
                  role="progressbar"
                  aria-label={copy.title}
                  aria-valuenow={progressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]"
                >
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
                  />
                </div>
                <span
                  dir="ltr"
                  className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                >
                  {progressPct}%
                </span>
              </div>
            </div>

            {/* Subtle Visual Strip Behind Floating Glass Action Bar */}
            <div className="relative px-3.5 py-4 sm:px-5 sm:py-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-6 overflow-hidden border-t border-[var(--tone-border-subtle)]"
              >
                <div className="bg-[var(--tone-bg-subtle)]" />
                <div className="bg-[var(--tone-primary)]" />
                <div className="bg-[var(--tone-bg-surface)]" />
                <div className="bg-[var(--tone-accent)]" />
                <div className="bg-[var(--tone-bg-subtle)]" />
                <div className="bg-[var(--tone-primary)]" />
              </div>

              <ToneGlass
                tier="floating"
                rounded="xl"
                className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:py-3"
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                  {sent ? (
                    <Check
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="shrink-0 text-[var(--tone-success-ink)]"
                    />
                  ) : null}
                  <span className="truncate">{sent ? copy.sentNotice : copy.draftSaved}</span>
                </span>

                <ToneButton
                  variant={sent ? "secondary" : "primary"}
                  size="sm"
                  className="tone-touch-target"
                  onClick={() => {
                    markInteracted();
                    setSent((prev) => !prev);
                  }}
                >
                  <span className="inline-grid">
                    <span
                      aria-hidden={!sent || undefined}
                      className={
                        sent
                          ? "col-start-1 row-start-1 inline-flex items-center justify-center"
                          : "invisible col-start-1 row-start-1 inline-flex items-center justify-center"
                      }
                    >
                      {copy.sentBtn}
                    </span>
                    <span
                      aria-hidden={sent || undefined}
                      className={
                        sent
                          ? "invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5"
                          : "col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5"
                      }
                    >
                      <span>{copy.sendBtn}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="tone-rtl-flip shrink-0"
                      />
                    </span>
                  </span>
                </ToneButton>
              </ToneGlass>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
            <ToneSegmentedControl<ScriptId>
              ariaLabel={t("语言与排版方向", "Script and direction")}
              size="sm"
              locale={locale}
              value={script}
              onChange={(next) => {
                markInteracted();
                setScript(next);
              }}
              options={[
                { value: "zh", label: "中文" },
                { value: "en", label: "English" },
                { value: "ar", label: "العربية" },
              ]}
            />
          </div>

          <ToneSegmentedControl<FontScaleId>
            ariaLabel={t("字号", "Font size")}
            size="sm"
            locale={locale}
            value={fontScale}
            onChange={(next) => {
              markInteracted();
              setFontScale(next);
            }}
            options={[
              { value: "13", label: "13" },
              { value: "15", label: "15" },
              { value: "16", label: "16" },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <ToneSwitch
            checked={reduceTransparency}
            onCheckedChange={(next) => {
              markInteracted();
              setReduceTransparency(next);
            }}
            label={t("降低透明度", "Solid surface")}
            locale={locale}
          />
          <ToneSwitch
            checked={reduceMotion}
            onCheckedChange={(next) => {
              markInteracted();
              setReduceMotion(next);
            }}
            label={t("减弱动态", "Reduce motion")}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 23 — Single-Source Multi-Platform Delivery & Offline Compliance Audit
 * ========================================================================== */

type PlatformTarget = "react" | "vue" | "swiftui" | "compose" | "miniprogram";
type AuditViewMode = "compliant" | "drift";
type CodeSpanTone = "ink" | "secondary" | "muted" | "accent";

interface CodeSegment {
  readonly text: string;
  readonly tone?: CodeSpanTone;
}

interface PlatformDeliverySpec {
  readonly id: PlatformTarget;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly lines: ReadonlyArray<ReadonlyArray<CodeSegment>>;
}

const CODE_TONE_CLASS: Record<CodeSpanTone, string> = {
  ink: "font-medium text-[var(--tone-ink)]",
  secondary: "text-[var(--tone-ink-secondary)]",
  muted: "text-[var(--tone-ink-muted)]",
  accent: "font-medium text-[var(--tone-accent-ink)]",
};

const PLATFORM_DELIVERY_SPECS: ReadonlyArray<PlatformDeliverySpec> = [
  {
    id: "react",
    labelZh: "React",
    labelEn: "React",
    lines: [
      [
        { text: "<", tone: "muted" },
        { text: "ToneCard", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "  <", tone: "muted" },
        { text: "ToneBadge", tone: "ink" },
        { text: " tone=", tone: "secondary" },
        { text: '"success"', tone: "accent" },
        { text: ">", tone: "muted" },
      ],
      [{ text: "    Ready", tone: "secondary" }],
      [
        { text: "  </", tone: "muted" },
        { text: "ToneBadge", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "  <", tone: "muted" },
        { text: "ToneButton", tone: "ink" },
        { text: " variant=", tone: "secondary" },
        { text: '"primary"', tone: "accent" },
        { text: ">", tone: "muted" },
      ],
      [{ text: "    Publish", tone: "secondary" }],
      [
        { text: "  </", tone: "muted" },
        { text: "ToneButton", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "</", tone: "muted" },
        { text: "ToneCard", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
    ],
  },
  {
    id: "vue",
    labelZh: "Vue",
    labelEn: "Vue",
    lines: [
      [{ text: "<template>", tone: "muted" }],
      [
        { text: "  <", tone: "muted" },
        { text: "ToneCard", tone: "ink" },
        { text: " radius=", tone: "secondary" },
        { text: '"lg"', tone: "accent" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "    <", tone: "muted" },
        { text: "ToneBadge", tone: "ink" },
        { text: " tone=", tone: "secondary" },
        { text: '"success"', tone: "accent" },
        { text: ">", tone: "muted" },
      ],
      [{ text: "      Ready", tone: "secondary" }],
      [
        { text: "    </", tone: "muted" },
        { text: "ToneBadge", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "    <", tone: "muted" },
        { text: "ToneButton", tone: "ink" },
        { text: " variant=", tone: "secondary" },
        { text: '"primary"', tone: "accent" },
        { text: ">", tone: "muted" },
      ],
      [{ text: "      Publish", tone: "secondary" }],
      [
        { text: "    </", tone: "muted" },
        { text: "ToneButton", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [
        { text: "  </", tone: "muted" },
        { text: "ToneCard", tone: "ink" },
        { text: ">", tone: "muted" },
      ],
      [{ text: "</template>", tone: "muted" }],
    ],
  },
  {
    id: "swiftui",
    labelZh: "SwiftUI",
    labelEn: "SwiftUI",
    lines: [
      [
        { text: "VStack", tone: "ink" },
        { text: "(alignment: .leading) {", tone: "secondary" },
      ],
      [{ text: '  Text("Quarterly Report")', tone: "secondary" }],
      [{ text: '  Button("Publish") {}', tone: "secondary" }],
      [
        { text: "    .tint(", tone: "secondary" },
        { text: "ToneTokens.accent", tone: "accent" },
        { text: ")", tone: "secondary" },
      ],
      [{ text: "}", tone: "secondary" }],
      [
        { text: ".background(", tone: "secondary" },
        { text: "ToneTokens.bgSurface", tone: "accent" },
        { text: ")", tone: "secondary" },
      ],
      [
        { text: ".clipShape(.rect(cornerRadius: ", tone: "secondary" },
        { text: "16", tone: "accent" },
        { text: "))", tone: "secondary" },
      ],
    ],
  },
  {
    id: "compose",
    labelZh: "Compose",
    labelEn: "Compose",
    lines: [
      [
        { text: "Surface", tone: "ink" },
        { text: "(", tone: "secondary" },
      ],
      [
        { text: "  color = ", tone: "secondary" },
        { text: "ToneTokens.bgSurface", tone: "accent" },
        { text: ",", tone: "secondary" },
      ],
      [
        { text: "  shape = RoundedCornerShape(", tone: "secondary" },
        { text: "16.dp", tone: "accent" },
        { text: "),", tone: "secondary" },
      ],
      [{ text: ") {", tone: "secondary" }],
      [{ text: '  ToneButton(text = "Publish")', tone: "secondary" }],
      [{ text: "}", tone: "secondary" }],
    ],
  },
  {
    id: "miniprogram",
    labelZh: "小程序",
    labelEn: "MiniApp",
    lines: [
      [
        { text: "@import ", tone: "ink" },
        { text: '"./styles/tone.wxss"', tone: "accent" },
        { text: ";", tone: "muted" },
      ],
      [],
      [
        { text: ".card", tone: "ink" },
        { text: " {", tone: "secondary" },
      ],
      [
        { text: "  background: ", tone: "secondary" },
        { text: "var(--tone-bg-card)", tone: "accent" },
        { text: ";", tone: "muted" },
      ],
      [
        { text: "  border-radius: ", tone: "secondary" },
        { text: "var(--tone-radius-lg)", tone: "accent" },
        { text: ";", tone: "muted" },
      ],
      [{ text: "}", tone: "secondary" }],
    ],
  },
];

interface AuditRuleSpecimen {
  readonly id: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly driftToken: string;
  readonly driftIcon: "x" | "alert";
}

const AUDIT_RULES_SPECIMEN: ReadonlyArray<AuditRuleSpecimen> = [
  {
    id: "TONE-015",
    titleZh: "色彩变量",
    titleEn: "Color tokens",
    driftToken: "color: gray",
    driftIcon: "x",
  },
  {
    id: "TONE-007",
    titleZh: "浮层玻璃",
    titleEn: "Overlay glass",
    driftToken: "blur(16px)",
    driftIcon: "alert",
  },
  {
    id: "TONE-VIS-CONTRAST",
    titleZh: "命中栈对比度",
    titleEn: "Hit-stack AA",
    driftToken: "2.9 : 1",
    driftIcon: "x",
  },
  {
    id: "TONE-MOT-001",
    titleZh: "动效安全门禁",
    titleEn: "Motion safety",
    driftToken: "scale(0)",
    driftIcon: "alert",
  },
];

export function PlatformsAuditScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const swapTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const exitTx = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const [platform, setPlatform] = React.useState<PlatformTarget>(() =>
    beat === 1 ? "swiftui" : "react"
  );
  const [auditMode, setAuditMode] = React.useState<AuditViewMode>(() =>
    beat === 1 ? "drift" : "compliant"
  );
  const [previewPublished, setPreviewPublished] = React.useState(false);

  const userInteractedRef = React.useRef(false);
  const didMountRef = React.useRef(false);

  React.useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (userInteractedRef.current) return;
    if (beat === 1) {
      setPlatform("swiftui");
      setAuditMode("drift");
    } else {
      setPlatform("react");
      setAuditMode("compliant");
    }
  }, [beat]);

  const activeSpec =
    PLATFORM_DELIVERY_SPECS.find((spec) => spec.id === platform) ?? PLATFORM_DELIVERY_SPECS[0]!;
  const isCompliant = auditMode === "compliant";
  const passedCount = isCompliant ? 52 : 52 - AUDIT_RULES_SPECIMEN.length;

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-[1.12fr_0.88fr] lg:gap-5">
      {/* Left Panel: Multi-Platform Delivery */}
      <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] ring-1 ring-[var(--tone-border)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <div className="border-b border-[var(--tone-border-subtle)] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <ToneSegmentedControl<PlatformTarget>
            ariaLabel={t("目标平台", "Target platform")}
            size="sm"
            locale={locale}
            value={platform}
            className="flex-wrap"
            onChange={(next) => {
              userInteractedRef.current = true;
              setPlatform(next);
            }}
            options={PLATFORM_DELIVERY_SPECS.map((spec) => ({
              value: spec.id,
              label: t(spec.labelZh, spec.labelEn),
            }))}
          />
        </div>

        {/* Quiet Live Preview Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("季度报告", "Quarterly Report")}
            </span>
            <ToneBadge tone={previewPublished ? "success" : "neutral"} size="sm">
              {previewPublished ? t("已发布", "Published") : t("就绪", "Ready")}
            </ToneBadge>
          </div>

          <ToneButton
            variant={previewPublished ? "secondary" : "primary"}
            size="xs"
            className="tone-touch-target"
            onClick={() => setPreviewPublished((prev) => !prev)}
          >
            <span className="inline-grid text-center">
              <span
                aria-hidden={!previewPublished || undefined}
                className={
                  previewPublished ? "col-start-1 row-start-1" : "invisible col-start-1 row-start-1"
                }
              >
                {t("撤回", "Undo")}
              </span>
              <span
                aria-hidden={previewPublished || undefined}
                className={
                  previewPublished ? "invisible col-start-1 row-start-1" : "col-start-1 row-start-1"
                }
              >
                {t("发布", "Publish")}
              </span>
            </span>
          </ToneButton>
        </div>

        {/* Concise Idiomatic Code Snippet */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={activeSpec.id}
            initial={reduced ? false : { opacity: 0, x: direction * 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, transition: exitTx }}
            transition={reduced ? { duration: 0 } : swapTx}
            className="tone-scrollbar m-0 flex-1 overflow-x-auto px-4 py-4 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-[1.7] sm:px-5 sm:py-5 sm:text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            <code>
              {activeSpec.lines.map((line, lineIdx) => (
                <span key={lineIdx} className="block whitespace-pre">
                  {line.length === 0
                    ? "\u00a0"
                    : line.map((seg, segIdx) => (
                        <span key={segIdx} className={CODE_TONE_CLASS[seg.tone ?? "secondary"]}>
                          {seg.text}
                        </span>
                      ))}
                </span>
              ))}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Right Panel: Quiet Offline Audit */}
      <div className="flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] ring-1 ring-[var(--tone-border)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--tone-border-subtle)] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <ToneSegmentedControl<AuditViewMode>
            ariaLabel={t("检查结果切换", "Audit sample mode")}
            size="sm"
            locale={locale}
            value={auditMode}
            onChange={(next) => {
              userInteractedRef.current = true;
              setAuditMode(next);
            }}
            options={[
              { value: "compliant", label: t("合规", "Pass") },
              { value: "drift", label: t("违规", "Drift") },
            ]}
          />

          <div className="inline-flex shrink-0 items-center gap-1.5">
            {isCompliant ? (
              <Check
                size={15}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0 text-[var(--tone-success-ink)]"
              />
            ) : (
              <XCircle
                size={15}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0 text-[var(--tone-danger-ink)]"
              />
            )}
            <span
              className={`tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold ${
                isCompliant ? "text-[var(--tone-ink)]" : "text-[var(--tone-danger-ink)]"
              }`}
            >
              {passedCount} / 52
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center divide-y divide-[var(--tone-border-subtle)] px-4 sm:px-5">
          {AUDIT_RULES_SPECIMEN.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between gap-3 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden="true" className="inline-flex shrink-0">
                  {isCompliant ? (
                    <Check
                      size={15}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="text-[var(--tone-success-ink)]"
                    />
                  ) : rule.driftIcon === "alert" ? (
                    <AlertTriangle
                      size={15}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="text-[var(--tone-danger-ink)]"
                    />
                  ) : (
                    <XCircle
                      size={15}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="text-[var(--tone-danger-ink)]"
                    />
                  )}
                </span>
                <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t(rule.titleZh, rule.titleEn)}
                </span>
              </div>

              <span
                className={`tone-tabular shrink-0 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium ${
                  isCompliant ? "text-[var(--tone-ink-muted)]" : "text-[var(--tone-danger-ink)]"
                }`}
              >
                {isCompliant ? rule.id : rule.driftToken}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
