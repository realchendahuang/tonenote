import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import type { Locale } from "@tonenote/core";
import { Calendar, Check, ChevronDown, CloudRain, MapPin, RotateCcw, X } from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { TactileFlipCard } from "./flip-card";

export function ConsistencyAndConventionsDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [stopRemoved, setStopRemoved] = React.useState(false);
  const [stopKept, setStopKept] = React.useState(false);
  const [deleteWarning, setDeleteWarning] = React.useState(false);
  const [deleteBlocked, setDeleteBlocked] = React.useState(false);
  const [badStopDeleted, setBadStopDeleted] = React.useState(false);
  const [badTripRemoved, setBadTripRemoved] = React.useState(false);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
              ⌘K
            </kbd>
            <span>{t("搜景点", "Search stops")}</span>
            <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
              ·
            </span>
            <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
              Esc
            </kbd>
            <span>{t("关弹窗", "Dismiss")}</span>
          </div>

          <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                <MapPin
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">
                  {stopRemoved
                    ? t("已将「银阁寺」移出今日，随时可加回", "Removed Ginkaku-ji from today")
                    : stopKept
                      ? t("已保留「银阁寺」，今日照常前往", "Kept Ginkaku-ji on today's plan")
                      : t("银阁寺 · 暂不去", "Ginkaku-ji · skip today")}
                </span>
              </span>
              <div className="flex items-center gap-2">
                {stopRemoved ? (
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    onClick={() => {
                      setStopRemoved(false);
                      setStopKept(false);
                    }}
                    className="tone-touch-target"
                  >
                    {t("加回今日", "Restore")}
                  </ToneButton>
                ) : (
                  <>
                    <ToneButton
                      variant="ghost"
                      size="xs"
                      onClick={() => setStopKept(true)}
                      className="tone-touch-target"
                    >
                      {t("取消", "Cancel")}
                    </ToneButton>
                    <ToneButton
                      variant="secondary"
                      size="xs"
                      onClick={() => {
                        setStopKept(false);
                        setStopRemoved(true);
                      }}
                      className="tone-touch-target"
                    >
                      {t("移出今日", "Remove")}
                    </ToneButton>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5">
              <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                <Calendar
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">
                  {deleteBlocked
                    ? t("仅作演示，已拦截真实删除", "Demo only · real deletion blocked")
                    : deleteWarning
                      ? t(
                          "不可逆销毁：清空后所有手账无法找回",
                          "Permanent: notes cannot be recovered"
                        )
                      : t("京都五日独行 · 整趟行程", "Kyoto 5-day trip · all data")}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <ToneButton
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    setDeleteWarning(false);
                    setDeleteBlocked(false);
                  }}
                  className="tone-touch-target"
                >
                  {t("取消", "Cancel")}
                </ToneButton>
                <ToneButton
                  variant="destructive"
                  size="xs"
                  onClick={() => {
                    if (deleteBlocked) {
                      setDeleteBlocked(false);
                      setDeleteWarning(false);
                    } else if (deleteWarning) {
                      setDeleteBlocked(true);
                    } else {
                      setDeleteWarning(true);
                    }
                  }}
                  className="tone-touch-target"
                >
                  {deleteBlocked
                    ? t("重置", "Reset")
                    : deleteWarning
                      ? t("确认清空", "Confirm delete")
                      : t("彻底删除", "Delete permanently")}
                </ToneButton>
              </div>
            </div>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
              Ctrl+Alt+S
            </kbd>
            <span>{t("搜索", "Search")}</span>
            <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
              ·
            </span>
            <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
              Ctrl+Q
            </kbd>
            <span>{t("关弹窗", "Dismiss")}</span>
          </div>

          <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3">
            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                <MapPin
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">
                  {badStopDeleted
                    ? t("已删除「银阁寺」", "Deleted Ginkaku-ji")
                    : t("银阁寺 · 暂不去", "Ginkaku-ji · skip today")}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                {badStopDeleted ? (
                  <ToneButton variant="ghost" size="xs" onClick={() => setBadStopDeleted(false)}>
                    {t("重置", "Reset")}
                  </ToneButton>
                ) : (
                  <>
                    <ToneButton variant="primary" size="xs" onClick={() => setBadStopDeleted(true)}>
                      {t("确认删除", "Delete")}
                    </ToneButton>
                    <ToneButton variant="ghost" size="xs">
                      {t("取消", "Cancel")}
                    </ToneButton>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="inline-flex min-w-0 items-center gap-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                <Calendar
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <span className="truncate">
                  {badTripRemoved
                    ? t("整趟行程已清空", "Entire trip cleared")
                    : t("京都五日独行 · 整趟行程", "Kyoto 5-day trip · all data")}
                </span>
              </span>
              <div className="flex items-center gap-1.5">
                {badTripRemoved ? (
                  <ToneButton variant="ghost" size="xs" onClick={() => setBadTripRemoved(false)}>
                    {t("重置", "Reset")}
                  </ToneButton>
                ) : (
                  <>
                    <ToneButton variant="ghost" size="xs">
                      {t("关闭", "Close")}
                    </ToneButton>
                    <ToneButton
                      variant="destructive"
                      size="xs"
                      onClick={() => setBadTripRemoved(true)}
                    >
                      {t("移除", "Remove")}
                    </ToneButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}

export function ResponsiveFeedbackDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const instantLike = motionMode === "instant" || motionMode === "reduced";
  const [slowOpen, setSlowOpen] = React.useState(false);
  const [fastOpen, setFastOpen] = React.useState(false);
  const [goodRemindState, setGoodRemindState] = React.useState<"idle" | "saving" | "saved">("idle");
  const [badPending, setBadPending] = React.useState(false);
  const [badDone, setBadDone] = React.useState(false);
  const [badClicks, setBadClicks] = React.useState(0);
  const goodRemindTimerRef = React.useRef<number | null>(null);
  const badRemindTimerRef = React.useRef<number | null>(null);
  const badClicksRef = React.useRef(0);
  const fastGuideId = React.useId();
  const slowGuideId = React.useId();

  React.useEffect(() => {
    return () => {
      if (goodRemindTimerRef.current !== null) {
        window.clearTimeout(goodRemindTimerRef.current);
      }
      if (badRemindTimerRef.current !== null) {
        window.clearTimeout(badRemindTimerRef.current);
      }
    };
  }, []);

  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  const handleGoodRemind = () => {
    if (goodRemindState === "saving") return;
    if (goodRemindState === "saved") {
      setGoodRemindState("idle");
      return;
    }
    if (instantLike) {
      setGoodRemindState("saved");
      return;
    }
    setGoodRemindState("saving");
    if (goodRemindTimerRef.current !== null) {
      window.clearTimeout(goodRemindTimerRef.current);
    }
    goodRemindTimerRef.current = window.setTimeout(() => {
      goodRemindTimerRef.current = null;
      setGoodRemindState("saved");
    }, 420);
  };

  const resetBadRemind = () => {
    if (badRemindTimerRef.current !== null) {
      window.clearTimeout(badRemindTimerRef.current);
      badRemindTimerRef.current = null;
    }
    badClicksRef.current = 0;
    setBadPending(false);
    setBadDone(false);
    setBadClicks(0);
  };

  const handleBadRemind = () => {
    if (badDone) {
      resetBadRemind();
      return;
    }
    const nextClicks = badClicksRef.current + 1;
    badClicksRef.current = nextClicks;
    if (badPending) return;
    setBadPending(true);
    if (badRemindTimerRef.current !== null) {
      window.clearTimeout(badRemindTimerRef.current);
    }
    badRemindTimerRef.current = window.setTimeout(() => {
      badRemindTimerRef.current = null;
      setBadPending(false);
      setBadClicks(badClicksRef.current);
      setBadDone(true);
    }, 950);
  };

  const goodStatusText =
    goodRemindState === "saving"
      ? t("正在开启提醒…", "Setting alert…")
      : goodRemindState === "saved"
        ? t("发车前 5 分钟提醒你", "Alert 5 min before departure")
        : t("四条大宫 · 3 号站台", "Shijo-Omiya · Platform 3");

  const badStatusText = badDone
    ? badClicks > 1
      ? t("没反应以为没点上，已重复提交 {count} 次", "No feedback—submitted {count} times", {
          count: badClicks,
        })
      : t("干等了近 1 秒才变，刚点完以为卡住了", "Nearly 1s of silence—felt frozen")
    : t("四条大宫 · 3 号站台", "Shijo-Omiya · Platform 3");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      align="start"
      frontContent={
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 py-0.5 sm:flex-nowrap sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3.5">
              <img
                src="/images/principles/kyoto-randen.webp"
                alt={t("岚电 · 往岚山", "Randen tram · Arashiyama")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[52px] w-[70px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[60px] sm:w-[80px]"
              />
              <div className="min-w-0">
                <div className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("岚电 · 往岚山", "Randen tram · Arashiyama")}
                </div>
                <div
                  aria-live="polite"
                  className={[
                    "mt-0.5 truncate text-[length:calc(13px*var(--tone-font-scale,1))]",
                    goodRemindState === "saved"
                      ? "text-[var(--tone-accent-ink)]"
                      : "text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                >
                  {goodStatusText}
                </div>
              </div>
            </div>
            <ToneButton
              variant={goodRemindState === "saved" ? "secondary" : "primary"}
              size="xs"
              loading={goodRemindState === "saving"}
              onClick={handleGoodRemind}
              aria-label={
                goodRemindState === "saving"
                  ? t("正在开启提醒", "Setting alert")
                  : goodRemindState === "saved"
                    ? t("已设提醒，点击取消", "Alert on, click to cancel")
                    : t("提醒我", "Remind me")
              }
              className="tone-touch-target shrink-0"
            >
              <span className="inline-grid items-center justify-items-center">
                <span
                  aria-hidden={goodRemindState === "saved"}
                  className={[
                    "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                    goodRemindState === "saved" ? "invisible" : "",
                  ].join(" ")}
                >
                  {t("提醒我", "Remind me")}
                </span>
                <span
                  aria-hidden={goodRemindState !== "saved"}
                  className={[
                    "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                    goodRemindState !== "saved" ? "invisible" : "",
                  ].join(" ")}
                >
                  <Check
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("已设提醒", "Alert on")}</span>
                </span>
              </span>
            </ToneButton>
          </div>

          <div className="border-t border-[var(--tone-border-subtle)] pt-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                aria-expanded={fastOpen}
                aria-controls={fastGuideId}
                onClick={() => setFastOpen((v) => !v)}
                className="tone-touch-target tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>{t("站台指引", "Platform guide")}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  style={{
                    transform: fastOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transitionProperty: "transform",
                    transitionDuration: instantLike ? "0ms" : fastOpen ? "160ms" : "110ms",
                    transitionTimingFunction: fastOpen
                      ? "var(--tone-ease-out)"
                      : "var(--tone-ease-exit)",
                  }}
                />
              </button>
              <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("每 10 分钟一班", "Every 10 min")}
              </span>
            </div>
            <div
              id={fastGuideId}
              style={{
                gridTemplateRows: fastOpen ? "1fr" : "0fr",
                transitionProperty: "grid-template-rows, opacity",
                transitionDuration: instantLike ? "0ms" : fastOpen ? "160ms" : "110ms",
                transitionTimingFunction: fastOpen
                  ? "var(--tone-ease-out)"
                  : "var(--tone-ease-exit)",
                opacity: fastOpen ? 1 : 0,
              }}
              className="grid overflow-hidden"
            >
              <div className="min-h-0">
                <div className="mt-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t(
                    "四条大宫站 · 3 号站台（往岚山方向），上车直接刷 ICOCA。",
                    "Shijo-Omiya · Platform 3 (for Arashiyama). Tap ICOCA on boarding."
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 py-0.5 sm:flex-nowrap sm:gap-4">
            <div className="flex min-w-[188px] flex-1 items-center gap-3.5">
              <img
                src="/images/principles/kyoto-randen.webp"
                alt={t("岚电 · 往岚山", "Randen tram · Arashiyama")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[52px] w-[70px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[60px] sm:w-[80px]"
              />
              <div className="min-w-0">
                <div className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("岚电 · 往岚山", "Randen tram · Arashiyama")}
                </div>
                <div
                  aria-live="polite"
                  className={[
                    "mt-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-[1.4]",
                    badDone
                      ? "text-[var(--tone-danger-ink)]"
                      : "truncate text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                >
                  {badStatusText}
                </div>
              </div>
            </div>
            <ToneButton
              variant="secondary"
              size="xs"
              sound={false}
              onClick={handleBadRemind}
              className="shrink-0"
            >
              {badDone
                ? t("已成功开启发车提醒通知", "Alert enabled successfully")
                : t("提醒我", "Remind me")}
            </ToneButton>
          </div>

          <div className="border-t border-[var(--tone-border)] pt-3">
            <div
              id={slowGuideId}
              style={{
                gridTemplateRows: slowOpen ? "1fr" : "0fr",
                transitionProperty: "grid-template-rows, opacity",
                transitionDuration: instantLike ? "0ms" : "700ms",
                transitionTimingFunction: "ease-in-out",
                opacity: slowOpen ? 1 : 0,
              }}
              className="grid overflow-hidden"
            >
              <div className="min-h-0">
                <div className="mb-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  {t(
                    "四条大宫站 · 3 号站台（往岚山方向），上车直接刷 ICOCA。",
                    "Shijo-Omiya · Platform 3 (for Arashiyama). Tap ICOCA on boarding."
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                aria-expanded={slowOpen}
                aria-controls={slowGuideId}
                onClick={() => setSlowOpen((v) => !v)}
                className="tone-touch-target tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>{t("站台指引", "Platform guide")}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  style={{
                    transform: slowOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transitionProperty: "transform",
                    transitionDuration: instantLike ? "0ms" : "700ms",
                    transitionTimingFunction: "ease-in-out",
                  }}
                />
              </button>
              {badDone ? (
                <button
                  type="button"
                  onClick={resetBadRemind}
                  className="tone-touch-target tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:underline"
                >
                  {t("重置", "Reset")}
                </button>
              ) : (
                <span className="tone-tabular shrink-0 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("每 10 分钟一班", "Every 10 min")}
                </span>
              )}
            </div>
          </div>
        </div>
      }
    />
  );
}

export function ForgivingRecoveryDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [nagConfirmOpen, setNagConfirmOpen] = React.useState(false);
  const [nagRemoved, setNagRemoved] = React.useState(false);
  const [skippedStop, setSkippedStop] = React.useState(false);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        skippedStop ? (
          <div className="flex min-h-[64px] flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/images/principles/kyoto-philosopher-path.webp"
                alt=""
                aria-hidden="true"
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[44px] w-[58px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover opacity-50 grayscale"
              />
              <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                {t("已划掉「哲学之道」", "Crossed off Philosopher's Path")}
              </span>
            </div>
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={() => setSkippedStop(false)}
              className="tone-touch-target shrink-0"
            >
              <RotateCcw
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{t("撤销", "Undo")}</span>
            </ToneButton>
          </div>
        ) : (
          <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-1 sm:flex-nowrap sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3.5">
              <img
                src="/images/principles/kyoto-philosopher-path.webp"
                alt={t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[54px] w-[72px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[68px] sm:w-[90px]"
              />
              <div className="min-w-0">
                <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                </div>
                <div className="mt-1 flex items-start gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.45] text-[var(--tone-ink-muted)]">
                  <CloudRain
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <span>
                    {t("午后飘起小雨，想先跳过这一站", "Light rain outside · skip for now")}
                  </span>
                </div>
              </div>
            </div>
            <ToneButton
              variant="primary"
              size="xs"
              className="tone-touch-target shrink-0"
              onClick={() => setSkippedStop(true)}
            >
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth aria-hidden="true" />
              <span>{t("划掉", "Skip")}</span>
            </ToneButton>
          </div>
        )
      }
      backContent={
        <div className="relative min-h-[112px]">
          {nagRemoved ? (
            <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
              <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("已从今日行程移除「哲学之道」", "Removed Philosopher's Path from today")}
              </span>
              <ToneButton
                variant="secondary"
                size="xs"
                onClick={() => {
                  setNagRemoved(false);
                  setNagConfirmOpen(false);
                }}
              >
                {t("恢复", "Restore")}
              </ToneButton>
            </div>
          ) : (
            <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-1 sm:flex-nowrap sm:gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <img
                  src="/images/principles/kyoto-philosopher-path.webp"
                  alt={t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[54px] w-[72px] shrink-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] object-cover sm:h-[68px] sm:w-[90px]"
                />
                <div className="min-w-0">
                  <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("15:00 · 哲学之道", "15:00 · Philosopher's Path")}
                  </div>
                  <div className="mt-1 flex items-start gap-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.45] text-[var(--tone-ink-muted)]">
                    <CloudRain
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="mt-0.5 shrink-0"
                    />
                    <span>
                      {t("午后飘起小雨，想先跳过这一站", "Light rain outside · skip for now")}
                    </span>
                  </div>
                </div>
              </div>
              <ToneButton
                variant="secondary"
                size="xs"
                className="shrink-0"
                onClick={() => setNagConfirmOpen(true)}
              >
                {t("划掉", "Skip")}
              </ToneButton>
            </div>
          )}

          {nagConfirmOpen && !nagRemoved ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-scrim)] p-2">
              <div className="w-full max-w-[360px] space-y-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-lg)]">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("确认操作", "Confirm action")}
                </div>
                <div className="text-[length:calc(12.5px*var(--tone-font-scale,1))] leading-[1.5] text-[var(--tone-ink-secondary)]">
                  {t(
                    "您确定要从今日行程中移除「哲学之道」吗？此操作无法撤销。",
                    "Are you sure you want to remove Philosopher's Path? This action cannot be undone."
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <ToneButton variant="ghost" size="xs" onClick={() => setNagConfirmOpen(false)}>
                    {t("取消", "Cancel")}
                  </ToneButton>
                  <ToneButton
                    variant="primary"
                    size="xs"
                    onClick={() => {
                      setNagRemoved(true);
                      setNagConfirmOpen(false);
                    }}
                  >
                    {t("确定移除", "OK")}
                  </ToneButton>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      }
    />
  );
}

export function AccessibleByDefaultDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [noteInput, setNoteInput] = React.useState("");
  const [savedNotes, setSavedNotes] = React.useState<string[]>(() => [
    t(
      "鸭川傍晚的风凉凉的，三条大桥边有人在弹吉他。",
      "Cool evening breeze along Kamogawa; someone is playing guitar by Sanjo Bridge."
    ),
  ]);
  const [imeGuardNote, setImeGuardNote] = React.useState(false);
  const [badNoteInput, setBadNoteInput] = React.useState("");
  const [badSavedNotes, setBadSavedNotes] = React.useState<string[]>(() => ["yachuanwanfeng"]);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="space-y-3">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = noteInput.trim();
              if (!trimmed) return;
              setSavedNotes((prev) => [trimmed, ...prev].slice(0, 2));
              setNoteInput("");
              setImeGuardNote(false);
            }}
          >
            <ToneInput
              size="md"
              locale={locale}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.nativeEvent.isComposing) {
                  setImeGuardNote(true);
                  e.preventDefault();
                }
              }}
              placeholder={t(
                "在鸭川边记一句随笔，回车保存…",
                "Jot a note by Kamogawa, press Enter…"
              )}
              aria-label={t("旅行随笔输入框", "Travel journal input")}
              className="min-h-[44px] flex-1"
            />
            <ToneButton type="submit" variant="primary" size="md" className="min-h-[44px] shrink-0">
              {t("记下", "Save")}
            </ToneButton>
          </form>
          <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <div aria-live="polite">
              {imeGuardNote ? (
                <div className="text-[var(--tone-accent-ink)]">
                  {t(
                    "检测到中文输入法正在选词，等你选完字再保存。",
                    "IME composition detected; waiting until you confirm the phrase."
                  )}
                </div>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              <img
                src="/images/principles/kyoto-kamogawa.webp"
                alt={t("鸭川晚步", "Kamogawa River walk")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
              />
              <div className="min-w-0">
                <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                  {savedNotes[0]}
                </div>
              </div>
            </div>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3">
          <form
            className="flex items-center gap-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = badNoteInput.trim();
              if (!trimmed) return;
              setBadSavedNotes((prev) => [trimmed, ...prev].slice(0, 2));
              setBadNoteInput("");
            }}
          >
            <input
              type="text"
              value={badNoteInput}
              onChange={(e) => setBadNoteInput(e.target.value)}
              placeholder={t("写点什么…", "Write note…")}
              className="h-[24px] min-w-0 flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-muted)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--tone-border)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
            />
            <button
              type="submit"
              className="inline-flex h-[24px] shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--tone-border)]"
            >
              {t("发", "Go")}
            </button>
          </form>
          <div className="flex items-center gap-3 border-t border-[var(--tone-border)] pt-3">
            <img
              src="/images/principles/kyoto-kamogawa.webp"
              alt={t("鸭川晚步", "Kamogawa River walk")}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
              className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  {badSavedNotes[0]}
                </span>
                <span className="shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("刚刚发出", "Just sent")}
                </span>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}
