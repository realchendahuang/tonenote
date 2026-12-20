import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import type { Locale } from "@tonenote/core";
import {
  AlertTriangle,
  Bookmark,
  Car,
  Check,
  Footprints,
  MapPin,
  Pause,
  Play,
  Share2,
  SkipBack,
  SkipForward,
  TrainFront,
  Volume2,
  VolumeX,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { padTwo } from "./copy";
import { TactileFlipCard } from "./flip-card";

function formatGuideTime(secs: number): string {
  return `${padTwo(Math.floor(secs / 60))}:${padTwo(secs % 60)}`;
}

export function SpaceAndMaterialDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="space-y-4">
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
            <img
              src="/images/principles/kyoto-lane.webp"
              alt={t("午后的京都东山石坂小径", "Quiet stone lane in Higashiyama, Kyoto")}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_62%]"
            />
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-start">
              <ToneGlass
                media
                rounded="pill"
                className="inline-flex items-center gap-1.5 border-[var(--tone-glass-media-border)] px-3 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
              >
                <MapPin
                  size={12}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
                <span className="tone-tabular">
                  {t("下一站 · 南禅寺水路阁 · 14:00", "Next · Nanzen-ji · 14:00")}
                </span>
              </ToneGlass>
            </div>
          </div>

          <div className="grid grid-cols-2 divide-x divide-[var(--tone-border)] rtl:divide-x-reverse">
            <div className="pe-4">
              <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("已走行程", "Stops visited")}
              </div>
              <div className="tone-tabular mt-1 text-[length:calc(21px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                <bdi dir="ltr">{t("5 / 12 处", "5 / 12")}</bdi>
              </div>
            </div>
            <div className="ps-5">
              <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("剩余预算", "Budget left")}
              </div>
              <div className="tone-tabular mt-1 text-[length:calc(21px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                ¥5,050
              </div>
            </div>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3">
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-sm)]">
            <img
              src="/images/principles/kyoto-lane.webp"
              alt=""
              aria-hidden="true"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <ToneGlass
                tier="floating"
                rounded="md"
                className="w-full max-w-[92%] border border-[var(--tone-border)] p-3.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-md)]"
              >
                <p className="text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.6] font-medium">
                  {t(
                    "午后沿石坂走过二年坂，路过茶屋歇脚喝了碗抹茶，傍晚再去鸭川看日落。明天记得早起去岚山坐小火车。",
                    "Walked down Ninenzaka after lunch, stopped for matcha at a teahouse, then headed to Kamogawa for sunset. Catch the early train to Arashiyama tomorrow."
                  )}
                </p>
              </ToneGlass>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
                <MapPin
                  size={12}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              </span>
              <span className="tone-tabular truncate">
                {t("下一站 · 南禅寺水路阁 · 14:00", "Next · Nanzen-ji · 14:00")}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 p-2.5">
              <div className="min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center gap-2 border-b border-[var(--tone-border)] pb-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                    <Footprints
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </span>
                  <span className="truncate text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                    {t("已走行程", "Stops visited")}
                  </span>
                </div>
                <div className="mt-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                  <div className="tone-tabular text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    <bdi dir="ltr">{t("5 / 12 处", "5 / 12")}</bdi>
                  </div>
                </div>
              </div>
              <div className="min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center gap-2 border-b border-[var(--tone-border)] pb-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                    <Wallet
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  </span>
                  <span className="truncate text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                    {t("剩余预算", "Budget left")}
                  </span>
                </div>
                <div className="mt-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                  <div className="tone-tabular text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    ¥5,050
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    />
  );
}

export function SingleFocusRestraintDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [machiyaBooked, setMachiyaBooked] = React.useState(false);
  const [policyPreview, setPolicyPreview] = React.useState(false);
  const [badMachiyaAction, setBadMachiyaAction] = React.useState<
    "coupon" | "book" | "share" | null
  >(null);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <img
                src="/images/principles/kyoto-machiya.webp"
                alt={t("京都鸭川町屋和室", "Kamogawa Machiya tatami room in Kyoto")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[62px] w-[82px] shrink-0 rounded-[var(--tone-radius-md)] object-cover"
              />
              <div className="min-w-0">
                <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("鸭川町屋 · 续住一晚", "Kamogawa Machiya · +1 night")}
                </div>
                <div className="tone-tabular mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("10 月 16 日（周五）· ¥980", "Fri, Oct 16 · ¥980")}
                </div>
                <div
                  className={`mt-1 inline-flex items-center gap-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium ${
                    machiyaBooked
                      ? "text-[var(--tone-success-ink)]"
                      : "text-[var(--tone-warning-ink)]"
                  }`}
                >
                  {machiyaBooked ? (
                    <Check
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {machiyaBooked
                      ? t("已订妥，入住码已同步到行程", "Booked · check-in code added to trip")
                      : t("仅剩最后一间二楼和室", "Only 1 upstairs tatami room left")}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ToneButton
                variant="ghost"
                size="sm"
                onClick={() => setPolicyPreview((v) => !v)}
                className="tone-touch-target"
              >
                {t("退改说明", "Policy")}
              </ToneButton>
              <ToneButton
                variant={machiyaBooked ? "secondary" : "primary"}
                size="sm"
                onClick={() => setMachiyaBooked((v) => !v)}
                className="tone-touch-target"
              >
                <span className="inline-grid items-center justify-items-center">
                  <span
                    aria-hidden={machiyaBooked}
                    className={[
                      "col-start-1 row-start-1 whitespace-nowrap",
                      machiyaBooked ? "invisible" : "",
                    ].join(" ")}
                  >
                    {t("预订这一晚", "Book this night")}
                  </span>
                  <span
                    aria-hidden={!machiyaBooked}
                    className={[
                      "col-start-1 row-start-1 whitespace-nowrap",
                      !machiyaBooked ? "invisible" : "",
                    ].join(" ")}
                  >
                    {t("已预订", "Booked")}
                  </span>
                </span>
              </ToneButton>
            </div>
          </div>

          {policyPreview ? (
            <div className="border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t(
                "入住前 24 小时可免费取消，无需预付押金。",
                "Free cancellation up to 24 hours before check-in, no deposit required."
              )}
            </div>
          ) : null}
        </div>
      }
      backContent={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3.5">
            <img
              src="/images/principles/kyoto-machiya.webp"
              alt={t("京都鸭川町屋和室", "Kamogawa Machiya tatami room in Kyoto")}
              width={640}
              height={480}
              loading="lazy"
              decoding="async"
              className="h-[62px] w-[82px] shrink-0 rounded-[var(--tone-radius-md)] object-cover"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("鸭川町屋 · 续住一晚", "Kamogawa Machiya · +1 night")}
              </div>
              <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("10 月 16 日（周五）· ¥980", "Fri, Oct 16 · ¥980")}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <ToneBadge tone="info">{t("热门房源", "Popular")}</ToneBadge>
                <ToneBadge tone="warning">{t("仅剩 1 间", "1 left")}</ToneBadge>
                <ToneBadge tone="success">{t("免费取消", "Free cancel")}</ToneBadge>
                <ToneBadge tone="destructive">{t("限时特惠", "Flash deal")}</ToneBadge>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => setBadMachiyaAction("coupon")}
              className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-warning)] bg-[var(--tone-warning-soft)] px-3 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-warning-ink)] shadow-[var(--tone-shadow-xs)]"
            >
              {badMachiyaAction === "coupon"
                ? t("已领 ¥100 券", "¥100 claimed")
                : t("领券立减", "Get coupon")}
            </button>
            <ToneButton variant="destructive" size="sm" onClick={() => setBadMachiyaAction("book")}>
              {badMachiyaAction === "book"
                ? t("已加入订单", "Added to order")
                : t("立即预订", "Book now")}
            </ToneButton>
            <button
              type="button"
              onClick={() => setBadMachiyaAction("share")}
              className="tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-info)] bg-[var(--tone-info-soft)] px-3 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-info-ink)] shadow-[var(--tone-shadow-xs)]"
            >
              {badMachiyaAction === "share"
                ? t("链接已复制", "Link copied")
                : t("分享给朋友", "Share")}
            </button>
          </div>
        </div>
      }
    />
  );
}

function GuideWaveform({ playing, instant }: { playing: boolean; instant: boolean }) {
  const bars = [
    { idle: 0.34, peaks: [0.34, 0.86, 0.44, 0.72, 0.34], duration: 1.05 },
    { idle: 0.62, peaks: [0.62, 0.3, 0.94, 0.48, 0.62], duration: 0.92 },
    { idle: 0.9, peaks: [0.9, 0.46, 0.78, 0.32, 0.9], duration: 1.16 },
    { idle: 0.48, peaks: [0.48, 0.82, 0.36, 0.66, 0.48], duration: 0.98 },
  ];

  return (
    <div
      aria-hidden="true"
      className="flex size-10 shrink-0 items-end justify-center gap-[3px] rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-2.5"
    >
      {bars.map((bar, idx) => (
        <motion.span
          key={idx}
          className={`h-full w-[3px] origin-bottom rounded-[var(--tone-radius-pill)] ${
            playing ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-ink-secondary)]"
          }`}
          initial={false}
          animate={playing && !instant ? { scaleY: bar.peaks } : { scaleY: bar.idle }}
          transition={
            playing && !instant
              ? { duration: bar.duration, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.18 }
          }
        />
      ))}
    </div>
  );
}

export function IntuitionFirstDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const isInstant = motionMode === "instant";
  const [guidePlaying, setGuidePlaying] = React.useState(false);
  const [guideProgress, setGuideProgress] = React.useState(34);
  const [guideBookmarked, setGuideBookmarked] = React.useState(false);
  const [guideMuted, setGuideMuted] = React.useState(false);
  const [guideShared, setGuideShared] = React.useState(false);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  const totalSeconds = 252; // 04:12
  const elapsedSeconds = Math.round((guideProgress / 100) * totalSeconds);
  const currentGuideTime = formatGuideTime(elapsedSeconds);
  const totalGuideTime = formatGuideTime(totalSeconds);

  React.useEffect(() => {
    if (!guidePlaying) return;
    const stepPct = 100 / totalSeconds;
    const timer = window.setInterval(() => {
      setGuideProgress((prev) => {
        const next = prev + stepPct;
        if (next >= 100) {
          setGuidePlaying(false);
          return 100;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [guidePlaying, totalSeconds]);

  React.useEffect(() => {
    if (!guideShared) return;
    const timer = window.setTimeout(() => setGuideShared(false), 1800);
    return () => window.clearTimeout(timer);
  }, [guideShared]);

  const togglePlay = () => {
    if (!guidePlaying && guideProgress >= 100) {
      setGuideProgress(0);
    }
    setGuidePlaying((v) => !v);
  };

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="space-y-5 pt-0.5 pb-1">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <GuideWaveform playing={guidePlaying} instant={isInstant} />
              <div className="min-w-0 truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {t("伏见稻荷 · 千本鸟居", "Fushimi Inari · Senbon Torii")}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <ToneButton
                variant="ghost"
                size="icon-sm"
                aria-label={
                  guideBookmarked ? t("取消收藏", "Remove bookmark") : t("收藏", "Bookmark")
                }
                aria-pressed={guideBookmarked}
                onClick={() => setGuideBookmarked((v) => !v)}
                className={`tone-touch-target ${
                  guideBookmarked ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]"
                }`}
              >
                <Bookmark
                  size={16}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  fill={guideBookmarked ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </ToneButton>
              <ToneButton
                variant="ghost"
                size="icon-sm"
                aria-label={guideShared ? t("链接已复制", "Link copied") : t("分享", "Share")}
                onClick={() => setGuideShared(true)}
                className={`tone-touch-target ${
                  guideShared
                    ? "text-[var(--tone-success-ink)]"
                    : "text-[var(--tone-ink-secondary)]"
                }`}
              >
                {guideShared ? (
                  <Check
                    size={16}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                ) : (
                  <Share2
                    size={16}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                )}
              </ToneButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:flex-nowrap sm:gap-x-4">
            <div className="order-2 -ms-2 flex shrink-0 items-center gap-1 sm:order-none">
              <ToneButton
                variant="ghost"
                size="icon-sm"
                aria-label={t("上一段", "Previous segment")}
                onClick={() => setGuideProgress((p) => Math.max(0, p - 20))}
                className="tone-touch-target text-[var(--tone-ink-secondary)]"
              >
                <SkipBack
                  size={16}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              </ToneButton>
              <ToneButton
                variant="primary"
                size="icon"
                aria-label={guidePlaying ? t("暂停", "Pause") : t("播放", "Play")}
                onClick={togglePlay}
                className="tone-touch-target size-10 rounded-full"
              >
                {guidePlaying ? (
                  <Pause size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ) : (
                  <Play
                    size={16}
                    fill="currentColor"
                    strokeWidth={0}
                    className="translate-x-[1px]"
                    aria-hidden="true"
                  />
                )}
              </ToneButton>
              <ToneButton
                variant="ghost"
                size="icon-sm"
                aria-label={t("下一段", "Next segment")}
                onClick={() => setGuideProgress((p) => Math.min(100, p + 20))}
                className="tone-touch-target text-[var(--tone-ink-secondary)]"
              >
                <SkipForward
                  size={16}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              </ToneButton>
            </div>

            <div className="order-1 flex w-full min-w-0 items-center gap-3 sm:order-none sm:w-auto sm:flex-1">
              <span className="tone-tabular w-[4.2ch] shrink-0 text-end text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {currentGuideTime}
              </span>
              <div className="min-w-0 flex-1">
                <ToneSlider
                  min={0}
                  max={100}
                  tone="primary"
                  showValue={false}
                  value={guideProgress}
                  onValueChange={setGuideProgress}
                  formatValue={(v) => formatGuideTime(Math.round((v / 100) * totalSeconds))}
                  aria-label={t("播放进度", "Playback progress")}
                />
              </div>
              <span className="tone-tabular w-[4.2ch] shrink-0 text-start text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {totalGuideTime}
              </span>
            </div>

            <ToneButton
              variant="ghost"
              size="icon-sm"
              aria-label={guideMuted ? t("取消静音", "Unmute") : t("静音", "Mute")}
              aria-pressed={guideMuted}
              onClick={() => setGuideMuted((v) => !v)}
              className={`tone-touch-target order-3 shrink-0 sm:order-none ${
                guideMuted ? "text-[var(--tone-ink-muted)]" : "text-[var(--tone-ink-secondary)]"
              }`}
            >
              {guideMuted ? (
                <VolumeX
                  size={16}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ) : (
                <Volume2
                  size={16}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              )}
            </ToneButton>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3">
          <div>
            <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("伏见稻荷 · 千本鸟居语音导览", "Fushimi Inari Audio Guide")}
            </div>
            <p className="mt-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t(
                "点击下方按钮控制播放，或拖动进度条跳到想听的位置",
                "Use the buttons below to control playback or drag the bar to seek"
              )}
            </p>
          </div>

          <div className="space-y-1">
            <ToneSlider
              min={0}
              max={100}
              showValue={false}
              value={guideProgress}
              onValueChange={setGuideProgress}
              aria-label={t("拖动调整播放进度", "Drag to seek playback")}
            />
            <div className="flex items-center justify-between gap-2 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span>{t("拖动滑块以调节当前播放进度", "Drag slider to adjust progress")}</span>
              <span className="tone-tabular shrink-0">
                {currentGuideTime} / {totalGuideTime}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={() => setGuideProgress((p) => Math.max(0, p - 20))}
            >
              <SkipBack
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{t("上一段", "Prev")}</span>
            </ToneButton>
            <ToneButton variant="secondary" size="xs" onClick={() => setGuidePlaying((v) => !v)}>
              {guidePlaying ? (
                <Pause
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ) : (
                <Play
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              )}
              <span>
                {guidePlaying ? t("点击暂停", "Click to pause") : t("点击播放", "Click to play")}
              </span>
            </ToneButton>
            <ToneButton
              variant="secondary"
              size="xs"
              onClick={() => setGuideProgress((p) => Math.min(100, p + 20))}
            >
              <span>{t("下一段", "Next")}</span>
              <SkipForward
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </ToneButton>
            <ToneButton variant="secondary" size="xs" onClick={() => setGuideMuted((v) => !v)}>
              {guideMuted ? (
                <VolumeX
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ) : (
                <Volume2
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              )}
              <span>
                {guideMuted ? t("点击开声", "Click to unmute") : t("点击静音", "Click to mute")}
              </span>
            </ToneButton>
            <ToneButton variant="secondary" size="xs" onClick={() => setGuideBookmarked((v) => !v)}>
              <Bookmark
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                fill={guideBookmarked ? "currentColor" : "none"}
                aria-hidden="true"
              />
              <span>{t("收藏本段", "Save track")}</span>
            </ToneButton>
          </div>
        </div>
      }
    />
  );
}

export function RecognitionAndClarityDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [routeMode, setRouteMode] = React.useState<"train" | "walk" | "taxi">("train");
  const [routeSaved, setRouteSaved] = React.useState(false);
  const [badModeCode, setBadModeCode] = React.useState("");
  const [badModeFeedback, setBadModeFeedback] = React.useState<"idle" | "error" | "ok">("idle");
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  const routeDetails: Record<"train" | "walk" | "taxi", { note: string; cta: string }> = {
    train: {
      note: t("岚电直达岚山站，不用转车，约 ¥250。", "Direct Randen tram to Arashiyama, ¥250."),
      cta: t("选定电车路线", "Use train route"),
    },
    walk: {
      note: t("沿桂川步道慢走，适合天气好时顺路逛。", "Scenic walk along the Katsura River path."),
      cta: t("选定步行路线", "Use walking route"),
    },
    taxi: {
      note: t(
        "町屋门口出发直达竹林小径，约 ¥2,400。",
        "Door-to-door to the Bamboo Grove, ~¥2,400."
      ),
      cta: t("选定打车路线", "Use taxi route"),
    },
  };
  const currentRoute = routeDetails[routeMode];

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      align="start"
      frontContent={
        <div className="space-y-3.5">
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
            <img
              src="/images/principles/kyoto-arashiyama.webp"
              alt={t("去岚山怎么走", "Route to Arashiyama")}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("去岚山怎么走", "Route to Arashiyama")}
            </span>
            <ToneSegmentedControl<"train" | "walk" | "taxi">
              size="sm"
              locale={locale}
              ariaLabel={t("选择去岚山的出行方式", "Choose route to Arashiyama")}
              value={routeMode}
              onChange={(val) => {
                setRouteMode(val);
                setRouteSaved(false);
              }}
              options={[
                {
                  value: "train",
                  icon: (
                    <TrainFront
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="hidden sm:block"
                    />
                  ),
                  label: t("电车 · 28 分", "Train · 28m"),
                },
                {
                  value: "walk",
                  icon: (
                    <Footprints
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="hidden sm:block"
                    />
                  ),
                  label: t("步行 · 46 分", "Walk · 46m"),
                },
                {
                  value: "taxi",
                  icon: (
                    <Car
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="hidden sm:block"
                    />
                  ),
                  label: t("打车 · 16 分", "Taxi · 16m"),
                },
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {currentRoute.note}
            </span>
            <ToneButton
              variant={routeSaved ? "secondary" : "primary"}
              size="sm"
              onClick={() => setRouteSaved((v) => !v)}
              className="tone-touch-target shrink-0"
            >
              <span className="inline-grid items-center justify-items-center">
                <span
                  aria-hidden={routeSaved}
                  className={[
                    "col-start-1 row-start-1 whitespace-nowrap",
                    routeSaved ? "invisible" : "",
                  ].join(" ")}
                >
                  {currentRoute.cta}
                </span>
                <span
                  aria-hidden={!routeSaved}
                  className={[
                    "col-start-1 row-start-1 inline-flex items-center gap-1 whitespace-nowrap",
                    !routeSaved ? "invisible" : "",
                  ].join(" ")}
                >
                  <Check
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{t("已写入明日行程", "Added to tomorrow")}</span>
                </span>
              </span>
            </ToneButton>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-3">
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]">
            <img
              src="/images/principles/kyoto-arashiyama.webp"
              alt={t("去岚山怎么走", "Route to Arashiyama")}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div>
            <div className="text-[length:calc(12px*var(--tone-font-scale,1))] tracking-[0.06em] text-[var(--tone-ink-muted)]">
              {t("01 · 路线配置面板", "01 · ROUTE CONFIG")}
            </div>
            <div className="mt-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("出行方式设置", "Travel mode settings")}
            </div>
            <div className="mt-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t(
                "请在这里配置并管理您的目的地出行方式偏好",
                "Configure and manage your destination travel mode preferences here"
              )}
            </div>
          </div>
          <form
            className="space-y-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              const code = badModeCode.trim().toUpperCase();
              if (code === "T1" || code === "W2" || code === "C3") {
                setBadModeFeedback("ok");
              } else {
                setBadModeFeedback("error");
              }
            }}
          >
            <div className="flex items-center gap-2">
              <ToneInput
                size="sm"
                locale={locale}
                value={badModeCode}
                onChange={(e) => {
                  setBadModeCode(e.target.value);
                  if (badModeFeedback !== "idle") setBadModeFeedback("idle");
                }}
                placeholder={t("输入交通代号（T1 / W2 / C3）", "Enter mode code (T1 / W2 / C3)")}
                aria-label={t("交通代号", "Mode code")}
                className="flex-1"
              />
              <ToneButton type="submit" variant="secondary" size="sm">
                {t("提交", "Submit")}
              </ToneButton>
            </div>
            {badModeFeedback === "error" ? (
              <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-danger-ink)]">
                {t("无效代号，请输入 T1 / W2 / C3", "Invalid code. Enter T1, W2, or C3.")}
              </div>
            ) : badModeFeedback === "ok" ? (
              <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
                {t("已保存配置", "Configuration saved")}
              </div>
            ) : null}
          </form>
        </div>
      }
    />
  );
}
