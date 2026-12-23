import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Footprints,
  Globe,
  Plane,
  Ticket,
  TrainFront,
} from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { TactileFlipCard } from "./flip-card";

export function OccamsRazorDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [flightAlertOn, setFlightAlertOn] = React.useState(true);
  const [badFlightAlertOn, setBadFlightAlertOn] = React.useState(true);
  const [badLearnMoreOpen, setBadLearnMoreOpen] = React.useState(false);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      frontContent={
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("航班延误提醒", "Flight delay alerts")}
            </div>
            <div className="tone-tabular mt-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {flightAlertOn
                ? t(
                    "CA927 · 明天 08:40 飞往京都（关西），变动时推送",
                    "CA927 · Tomorrow 08:40 to Kyoto (KIX), alert on changes"
                  )
                : t("CA927 · 已暂停延误推送", "CA927 · Delay alerts paused")}
            </div>
          </div>
          <ToneSwitch
            checked={flightAlertOn}
            onCheckedChange={setFlightAlertOn}
            ariaLabel={t("正例：航班延误提醒", "Recommended: Flight delay alerts")}
          />
        </div>
      }
      backContent={
        <div className="rounded-[var(--tone-radius-md)] border-2 border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-md)] sm:p-4">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-2 sm:items-start sm:gap-x-3 sm:gap-y-1.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] text-[var(--tone-info-ink)] sm:row-span-2 sm:size-10">
              <Plane
                size={17}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] sm:self-center">
              {t("航班延误提醒", "Flight delay alerts")}
            </div>
            <div className="self-center sm:row-span-2 sm:self-start">
              <ToneSwitch
                checked={badFlightAlertOn}
                onCheckedChange={setBadFlightAlertOn}
                ariaLabel={t("反例：航班延误提醒", "Avoid: Flight delay alerts")}
              />
            </div>
            <div className="col-span-3 space-y-1.5 sm:col-span-1 sm:col-start-2 sm:row-start-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <ToneBadge tone="info">{t("出行必备", "Essential")}</ToneBadge>
                <ToneBadge tone="warning">{t("推荐开启", "Recommended")}</ToneBadge>
                <ToneBadge tone="success">{t("实时", "Live")}</ToneBadge>
              </div>
              <p className="text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.5] text-[var(--tone-ink-muted)]">
                {t(
                  "全天候智能守护您的每一次航班出行体验，让旅途更加安心无忧",
                  "Smart 24/7 protection keeping every flight smooth and worry-free"
                )}
              </p>
            </div>
          </div>

          <div className="tone-tabular mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--tone-border)] pt-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:mt-3 sm:pt-2.5">
            <span>
              {badFlightAlertOn
                ? t(
                    "航班：CA927 · 状态：监控中 · 渠道：推送 · 策略：标准",
                    "Flight: CA927 · Status: Active · Channel: Push · Tier: Standard"
                  )
                : t(
                    "航班：CA927 · 状态：已暂停 · 渠道：推送 · 策略：标准",
                    "Flight: CA927 · Status: Paused · Channel: Push · Tier: Standard"
                  )}
            </span>
            <button
              type="button"
              aria-expanded={badLearnMoreOpen}
              onClick={() => setBadLearnMoreOpen((v) => !v)}
              className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-info-ink)] hover:underline"
            >
              <span>{badLearnMoreOpen ? t("收起说明", "Hide") : t("查看说明", "Learn more")}</span>
              <ChevronRight
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className={
                  badLearnMoreOpen
                    ? "rotate-90 transition-transform duration-[var(--tone-dur-micro)]"
                    : "transition-transform duration-[var(--tone-dur-micro)]"
                }
              />
            </button>
          </div>
          {badLearnMoreOpen ? (
            <div className="mt-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(12px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-muted)]">
              {t(
                "航班动态信息来源于第三方数据服务，如因天气、航司调度或网络延迟造成提示时间偏差，请以机场现场广播及航司官方通知为准。",
                "Flight status data is provided by third-party feeds. In case of weather, airline rescheduling, or network delays, always follow official airport announcements."
              )}
            </div>
          ) : null}
        </div>
      }
    />
  );
}

export function SeparationOfConcernsDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [tripTab, setTripTab] = React.useState<"itinerary" | "stay" | "expenses">("itinerary");
  const [doorCodeOpen, setDoorCodeOpen] = React.useState(false);
  const [badCouponClaimed, setBadCouponClaimed] = React.useState(false);
  const [badDoorCodeOpen, setBadDoorCodeOpen] = React.useState(false);
  const [badExtraExpense, setBadExtraExpense] = React.useState(0);
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      align="start"
      frontContent={
        <div className="space-y-3.5">
          <ToneSegmentedControl<"itinerary" | "stay" | "expenses">
            size="sm"
            locale={locale}
            ariaLabel={t("切换旅程视图", "Switch trip view")}
            value={tripTab}
            onChange={setTripTab}
            options={[
              { value: "itinerary", label: t("今日行程", "Today") },
              { value: "stay", label: t("住宿", "Stay") },
              { value: "expenses", label: t("开销", "Spending") },
            ]}
          />

          {tripTab === "itinerary" ? (
            <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1">
              <div className="flex items-center gap-3.5 py-2.5">
                <img
                  src="/images/principles/kyoto-kiyomizu.webp"
                  alt={t("清水寺", "Kiyomizu-dera")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("清水寺", "Kiyomizu-dera")}
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      09:30
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t("东山区 · 步行 12 分钟", "Higashiyama · 12m walk")}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-2.5">
                <img
                  src="/images/principles/kyoto-nanzenji.webp"
                  alt={t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[42px] w-[56px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      14:00
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t("左京区 · 地铁东西线", "Sakyo · Tozai Line")}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3.5 py-2.5">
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
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("鸭川晚步", "Kamogawa River walk")}
                    </span>
                    <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      17:30
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t("三条大桥南岸 · 看日落", "Sanjo Bridge · Sunset")}
                  </div>
                </div>
              </div>
            </div>
          ) : tripTab === "stay" ? (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3.5">
              <div className="flex min-w-0 items-center gap-3.5">
                <img
                  src="/images/principles/kyoto-machiya.webp"
                  alt={t("鸭川町屋 · 二楼和室", "Kamogawa Machiya · 2F Tatami")}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-[48px] w-[64px] shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] object-cover"
                />
                <div className="min-w-0">
                  <div className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("鸭川町屋 · 二楼和室", "Kamogawa Machiya · 2F Tatami")}
                  </div>
                  <div className="tone-tabular mt-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {t(
                      "10 月 14–16 日（2 晚）· 15:00 后入住",
                      "Oct 14–16 (2 nights) · Check-in 15:00"
                    )}
                  </div>
                </div>
              </div>
              <ToneButton
                variant="secondary"
                size="xs"
                onClick={() => setDoorCodeOpen((v) => !v)}
                className="tone-touch-target shrink-0"
              >
                <span className="inline-grid items-center justify-items-center">
                  <span
                    aria-hidden={doorCodeOpen}
                    className={[
                      "col-start-1 row-start-1 whitespace-nowrap",
                      doorCodeOpen ? "invisible" : "",
                    ].join(" ")}
                  >
                    {t("查看门锁密码", "Door code")}
                  </span>
                  <span
                    aria-hidden={!doorCodeOpen}
                    className={[
                      "tone-tabular col-start-1 row-start-1 font-mono whitespace-nowrap",
                      !doorCodeOpen ? "invisible" : "",
                    ].join(" ")}
                  >
                    {t("门锁密码 4829#", "Door code 4829#")}
                  </span>
                </span>
              </ToneButton>
            </div>
          ) : (
            <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1 text-[length:calc(15px*var(--tone-font-scale,1))]">
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--tone-ink)]">
                  <TrainFront
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="shrink-0 text-[var(--tone-ink-secondary)]"
                  />
                  <span className="truncate">{t("关西特快 HARUKA", "HARUKA Airport Express")}</span>
                </span>
                <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  ¥1,800
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 font-medium text-[var(--tone-ink)]">
                  <Ticket
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="shrink-0 text-[var(--tone-ink-secondary)]"
                  />
                  <span className="truncate">
                    {t("清水寺门票与抹茶", "Kiyomizu-dera & matcha")}
                  </span>
                </span>
                <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  ¥1,150
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <span>{t("今日已花", "Spent today")}</span>
                <span className="tone-tabular font-medium text-[var(--tone-ink)]">¥2,950</span>
              </div>
            </div>
          )}
        </div>
      }
      backContent={
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))]">
            <span className="font-medium text-[var(--tone-warning-ink)]">
              {t(
                "限时特惠：京都自驾租车 8 折含全险",
                "Promo: 20% off Kyoto rental cars with insurance"
              )}
            </span>
            <button
              type="button"
              onClick={() => setBadCouponClaimed(true)}
              className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-warning)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-warning-ink)]"
            >
              {badCouponClaimed ? t("已领取", "Claimed") : t("立即领券", "Claim")}
            </button>
          </div>
          <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3">
            <div className="flex items-center gap-2.5 py-1.5">
              <img
                src="/images/principles/kyoto-kiyomizu.webp"
                alt={t("清水寺", "Kiyomizu-dera")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
              />
              <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                {t("清水寺", "Kiyomizu-dera")}
              </span>
              <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                09:30
              </span>
            </div>
            <div className="flex items-center gap-2.5 py-1.5">
              <img
                src="/images/principles/kyoto-nanzenji.webp"
                alt={t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
              />
              <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                {t("南禅寺水路阁", "Nanzen-ji Aqueduct")}
              </span>
              <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                14:00
              </span>
            </div>
            <div className="flex items-center gap-2.5 py-1.5">
              <img
                src="/images/principles/kyoto-kamogawa.webp"
                alt={t("鸭川晚步", "Kamogawa River walk")}
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-[30px] w-[40px] shrink-0 rounded-[var(--tone-radius-sm)] object-cover"
              />
              <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                {t("鸭川晚步", "Kamogawa River walk")}
              </span>
              <span className="tone-tabular shrink-0 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                17:30
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            <span className="truncate">
              {t("入住：鸭川町屋 15:00 后办理", "Check-in: Kamogawa Machiya after 15:00")}
            </span>
            <button
              type="button"
              onClick={() => setBadDoorCodeOpen((v) => !v)}
              className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {badDoorCodeOpen ? "4829#" : t("门锁密码", "Door code")}
            </button>
          </div>
          <div className="tone-tabular flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <span>
              {t("今日花费 ¥{spent} / 预算 ¥8,000", "Spent ¥{spent} / ¥8,000 budget", {
                spent: (2950 + badExtraExpense).toLocaleString("en-US"),
              })}
            </span>
            <button
              type="button"
              onClick={() => setBadExtraExpense((v) => v + 500)}
              className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {t("记一笔 +¥500", "Add +¥500")}
            </button>
          </div>
        </div>
      }
    />
  );
}

export function ProgressiveDisclosureDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-brand", locale);
  const [travelPace, setTravelPace] = React.useState<"transit" | "walk">("transit");
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const [passportVal, setPassportVal] = React.useState("E4829****");
  const [badTravelPace, setBadTravelPace] = React.useState<"transit" | "walk">("transit");
  const [badFxMinutes, setBadFxMinutes] = React.useState<"15" | "60">("15");
  const [badVoiceOn, setBadVoiceOn] = React.useState(true);
  const [badPolicyId, setBadPolicyId] = React.useState("");
  const frontLabel = t("推荐", "Recommended");
  const backLabel = t("反例", "Avoid");

  return (
    <TactileFlipCard
      locale={locale}
      frontLabel={frontLabel}
      backLabel={backLabel}
      align="start"
      frontContent={
        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {t("出行偏好", "Getting around")}
              </span>
              <ToneSegmentedControl<"transit" | "walk">
                size="sm"
                locale={locale}
                ariaLabel={t("选择出行偏好", "Choose travel preference")}
                value={travelPace}
                onChange={setTravelPace}
                options={[
                  {
                    value: "transit",
                    icon: (
                      <TrainFront
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    ),
                    label: t("电车优先", "Transit first"),
                  },
                  {
                    value: "walk",
                    icon: (
                      <Footprints
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        aria-hidden="true"
                      />
                    ),
                    label: t("步行优先", "Walk more"),
                  },
                ]}
              />
            </div>
            <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {travelPace === "transit"
                ? t(
                    "明天去岚山 · 约 28 分钟，少走路",
                    "Arashiyama tomorrow · ~28 min, less walking"
                  )
                : t(
                    "明天去岚山 · 约 46 分钟，顺路逛小巷",
                    "Arashiyama tomorrow · ~46 min via side lanes"
                  )}
            </div>
          </div>

          <div className="border-t border-[var(--tone-border-subtle)] pt-3">
            <button
              type="button"
              aria-expanded={advancedOpen}
              onClick={() => setAdvancedOpen((v) => !v)}
              className="tone-touch-target tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] py-1 text-start text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <FileText
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-ink-secondary)]"
                />
                <span className="truncate">
                  {t("证件与应急信息（护照 / 保险）", "Documents & emergency info")}
                </span>
              </span>
              <ChevronDown
                size={15}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className={[
                  "shrink-0 transition-transform duration-[var(--tone-dur-control)]",
                  advancedOpen ? "rotate-180" : "",
                ].join(" ")}
              />
            </button>

            <ToneCollapse open={advancedOpen} innerClassName="space-y-2.5 pt-2.5">
              <ToneInput
                size="sm"
                locale={locale}
                value={passportVal}
                onChange={(e) => setPassportVal(e.target.value)}
                aria-label={t("护照号", "Passport number")}
                placeholder="E4829****"
              />
              <div className="tone-tabular flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                <span>{t("境外险保单", "Travel insurance")}</span>
                <span className="font-mono text-[var(--tone-ink)]">JP-2026-8841</span>
              </div>
            </ToneCollapse>
          </div>
        </div>
      }
      backContent={
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] px-3 py-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-info-ink)]">
            <Globe
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="truncate">
              {t(
                "已自动匹配：东京时间 UTC+9 · 日元 (JPY) · 跟随系统外观",
                "Auto-detected: Tokyo UTC+9 · JPY · System theme"
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {t("出行偏好", "Getting around")}
            </span>
            <ToneSegmentedControl<"transit" | "walk">
              size="sm"
              locale={locale}
              ariaLabel={t("反例：选择出行偏好", "Avoid: travel preference")}
              value={badTravelPace}
              onChange={setBadTravelPace}
              options={[
                { value: "transit", label: t("电车优先", "Transit first") },
                { value: "walk", label: t("步行优先", "Walk more") },
              ]}
            />
          </div>
          <div className="tone-tabular grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-[length:calc(12px*var(--tone-font-scale,1))]">
              <span className="text-[var(--tone-ink-secondary)]">
                {t("汇率刷新频率", "FX refresh")}
              </span>
              <button
                type="button"
                onClick={() => setBadFxMinutes((v) => (v === "15" ? "60" : "15"))}
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-1.5 py-0.5 text-[var(--tone-ink)]"
              >
                {badFxMinutes === "15" ? "15m" : "60m"}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-[length:calc(12px*var(--tone-font-scale,1))]">
              <span className="text-[var(--tone-ink-secondary)]">
                {t("导航语音播报", "Voice guide")}
              </span>
              <ToneSwitch
                checked={badVoiceOn}
                onCheckedChange={setBadVoiceOn}
                ariaLabel={t("导航语音播报", "Voice guide")}
              />
            </div>
            <ToneInput
              size="sm"
              locale={locale}
              value={badPolicyId}
              onChange={(e) => setBadPolicyId(e.target.value)}
              placeholder={t("境外险保单号", "Insurance policy ID")}
              aria-label={t("境外险保单号", "Insurance policy ID")}
            />
            <ToneInput
              size="sm"
              disabled
              value=""
              placeholder={t("同行人紧急联系", "Companion contact")}
              aria-label={t("同行人紧急联系", "Companion contact")}
            />
          </div>
        </div>
      }
    />
  );
}
