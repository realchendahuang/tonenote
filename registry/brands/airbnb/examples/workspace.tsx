import * as React from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  DollarSign,
  Sliders,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  AbbBadge,
  AbbButton,
  AbbIcon,
  AbbRoofMark,
  AbbStayArtwork,
  AbbToggle,
} from "../primitives";

type Locale = "zh" | "en";

interface CalendarDay {
  day: number;
  isWeekend: boolean;
  status: "booked" | "available" | "blocked";
  guestName?: string;
}

const INITIAL_DAYS: CalendarDay[] = [
  { day: 1, isWeekend: false, status: "booked", guestName: "Elena" },
  { day: 2, isWeekend: false, status: "booked", guestName: "Elena" },
  { day: 3, isWeekend: false, status: "booked", guestName: "Elena" },
  { day: 4, isWeekend: false, status: "available" },
  { day: 5, isWeekend: true, status: "available" },
  { day: 6, isWeekend: true, status: "booked", guestName: "Kenji" },
  { day: 7, isWeekend: true, status: "booked", guestName: "Kenji" },
  { day: 8, isWeekend: false, status: "available" },
  { day: 9, isWeekend: false, status: "available" },
  { day: 10, isWeekend: false, status: "blocked" },
  { day: 11, isWeekend: false, status: "available" },
  { day: 12, isWeekend: true, status: "booked", guestName: "Maya" },
  { day: 13, isWeekend: true, status: "booked", guestName: "Maya" },
  { day: 14, isWeekend: true, status: "booked", guestName: "Maya" },
  { day: 15, isWeekend: false, status: "available" },
  { day: 16, isWeekend: false, status: "available" },
  { day: 17, isWeekend: false, status: "booked", guestName: "Sora" },
  { day: 18, isWeekend: false, status: "booked", guestName: "Sora" },
  { day: 19, isWeekend: true, status: "available" },
  { day: 20, isWeekend: true, status: "available" },
  { day: 21, isWeekend: true, status: "booked", guestName: "Liam" },
];

export default function AirbnbHostWorkspaceExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  const [days, setDays] = React.useState<CalendarDay[]>(INITIAL_DAYS);
  const [selectedDay, setSelectedDay] = React.useState<number>(5);
  const [baseRateUsd, setBaseRateUsd] = React.useState<number>(240);
  const [weekendBoost, setWeekendBoost] = React.useState<boolean>(true);
  const [instantBook, setInstantBook] = React.useState<boolean>(true);
  const [savedToast, setSavedToast] = React.useState<boolean>(false);

  const currency = isZh ? "¥" : "$";
  const mult = isZh ? 7.2 : 1;

  const getNightRate = (d: CalendarDay) => {
    const raw = d.isWeekend && weekendBoost ? Math.round(baseRateUsd * 1.18) : baseRateUsd;
    return Math.round(raw * mult);
  };

  const activeDayObj = days.find((d) => d.day === selectedDay) ?? days[4]!;

  const toggleDayBlock = (dayNum: number) => {
    setDays((prev) =>
      prev.map((d) => {
        if (d.day !== dayNum || d.status === "booked") return d;
        return {
          ...d,
          status: d.status === "blocked" ? "available" : "blocked",
        };
      })
    );
    setSavedToast(false);
  };

  const bookedCount = days.filter((d) => d.status === "booked").length;
  const openCount = days.filter((d) => d.status === "available").length;
  const occupancyPct = Math.round(((bookedCount + Math.round(openCount * 0.55)) / days.length) * 100);
  const projectedPayout = days.reduce((sum, d) => {
    if (d.status === "booked") return sum + getNightRate(d);
    if (d.status === "available") return sum + Math.round(getNightRate(d) * 0.55);
    return sum;
  }, 0);

  const weekdays = isZh
    ? ["一", "二", "三", "四", "五", "六", "日"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="abb-canvas min-h-full w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Host Top Header Bar */}
        <header className="abb-hairline-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <AbbRoofMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="truncate text-sm font-bold text-[var(--abb-ink)] sm:text-base"
                >
                  {isZh ? "京都岚山雪松庭院 · 房东定价日历" : "Kyoto Cedar Courtyard · Host Calendar"}
                </span>
                <AbbBadge variant="verified">
                  <AbbIcon icon={Award} size="xs" />
                  {isZh ? "超赞房东 ★ 4.97" : "Superhost ★ 4.97"}
                </AbbBadge>
              </div>
              <div className="text-xs text-[var(--abb-ink-muted)]">
                {isZh
                  ? "点击任意可订日期调整状态，或拖动右侧滑块实时预测月度收益"
                  : "Click any open date to toggle availability, or tune nightly pricing for live earnings forecast"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AbbButton
              size="sm"
              variant="primary"
              onClick={() => setSavedToast(true)}
            >
              {isZh ? "发布房价更新" : "Publish Rates"}
            </AbbButton>
          </div>
        </header>

        {/* Main 2-Column Host Workspace */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Calendar Matrix */}
          <section className="abb-hairline-card min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AbbIcon icon={Calendar} size="sm" className="text-[var(--abb-ink)]" />
                <h1
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="text-lg font-bold text-[var(--abb-ink)]"
                >
                  {isZh ? "2026 年 11 月房态与每晚定价" : "November 2026 Availability & Rates"}
                </h1>
              </div>

              {/* Clean Legend */}
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[var(--abb-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--abb-ink)]" />
                  {isZh ? "已预订" : "Booked"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-[var(--abb-border-strong)] bg-[var(--abb-surface)]" />
                  {isZh ? "可预订" : "Available"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--abb-border)]" />
                  {isZh ? "已屏蔽" : "Blocked"}
                </span>
              </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[var(--abb-ink-muted)] sm:gap-2">
              {weekdays.map((w) => (
                <div key={w} className="min-w-0 py-1">
                  {w}
                </div>
              ))}
            </div>

            {/* Interactive 21-Day Calendar Grid */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {days.map((d) => {
                const isSelected = selectedDay === d.day;
                const isBooked = d.status === "booked";
                const isBlocked = d.status === "blocked";
                const rate = getNightRate(d);

                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedDay(d.day)}
                    style={{
                      backgroundColor: isBooked
                        ? "var(--abb-ink)"
                        : isBlocked
                          ? "var(--abb-surface-soft)"
                          : "var(--abb-surface)",
                      color: isBooked
                        ? "var(--abb-bg)"
                        : isBlocked
                          ? "var(--abb-ink-disabled)"
                          : "var(--abb-ink)",
                      borderColor: isSelected
                        ? "var(--abb-rausch)"
                        : isBooked
                          ? "transparent"
                          : "var(--abb-border)",
                    }}
                    className="flex min-h-[68px] min-w-0 cursor-pointer flex-col justify-between rounded-[10px] border-2 p-1.5 text-left transition-all duration-150 hover:border-[var(--abb-ink)] sm:min-h-[78px] sm:p-2"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        style={{ fontFamily: "var(--abb-font-mono)" }}
                        className="text-xs font-bold tabular-nums"
                      >
                        {d.day}
                      </span>
                      {d.isWeekend && !isBooked && !isBlocked ? (
                        <span
                          style={{ backgroundColor: "var(--abb-rausch)" }}
                          className="h-1.5 w-1.5 rounded-full"
                          title={isZh ? "周末溢价" : "Weekend rate"}
                        />
                      ) : null}
                    </div>

                    <div className="truncate">
                      {isBooked ? (
                        <span className="block truncate text-[10px] font-medium opacity-85">
                          {d.guestName}
                        </span>
                      ) : isBlocked ? (
                        <span className="block truncate text-[10px] line-through">
                          {isZh ? "关闭" : "Off"}
                        </span>
                      ) : (
                        <span
                          style={{ fontFamily: "var(--abb-font-mono)" }}
                          className="block truncate text-[10px] font-semibold tabular-nums sm:text-[11px]"
                        >
                          {currency}
                          {rate}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Day Inspector Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--abb-border)] bg-[var(--abb-surface-soft)] px-4 py-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--abb-ink)]">
                  {isZh
                    ? `11 月 ${activeDayObj.day} 日 · ${
                        activeDayObj.status === "booked"
                          ? `已确认房客 ${activeDayObj.guestName}`
                          : activeDayObj.status === "blocked"
                            ? "当前已关闭预订"
                            : `开放预订 · ${currency}${getNightRate(activeDayObj).toLocaleString()} / 晚`
                      }`
                    : `Nov ${activeDayObj.day} · ${
                        activeDayObj.status === "booked"
                          ? `Confirmed guest ${activeDayObj.guestName}`
                          : activeDayObj.status === "blocked"
                            ? "Blocked by host"
                            : `Open · ${currency}${getNightRate(activeDayObj).toLocaleString()} / night`
                      }`}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--abb-ink-muted)]">
                  {activeDayObj.isWeekend && weekendBoost
                    ? isZh
                      ? "已应用周末 +18% 智慧调价"
                      : "Smart +18% weekend boost applied"
                    : isZh
                      ? "应用标准基础每晚价格"
                      : "Standard base nightly rate applied"}
                </div>
              </div>

              {activeDayObj.status !== "booked" ? (
                <AbbButton
                  size="sm"
                  variant="outline"
                  onClick={() => toggleDayBlock(activeDayObj.day)}
                >
                  {activeDayObj.status === "blocked"
                    ? isZh
                      ? "重新开放该晚"
                      : "Open Night"
                    : isZh
                      ? "屏蔽该晚"
                      : "Block Night"}
                </AbbButton>
              ) : (
                <AbbBadge variant="verified">
                  <AbbIcon icon={CheckCircle2} size="xs" />
                  {isZh ? "已付款确认" : "Confirmed"}
                </AbbBadge>
              )}
            </div>
          </section>

          {/* Right: Live Nightly Rate & Occupancy Forecast Panel */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Earnings Forecast Floating Card */}
            <div className="abb-floating-card space-y-4 p-5">
              <div className="flex items-center gap-3">
                <div className="abb-media-frame h-12 w-16 shrink-0">
                  <AbbStayArtwork kind="kyoto" className="h-full w-full" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase">
                    {isZh ? "本月预期收入" : "PROJECTED PAYOUT"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--abb-font-mono)" }}
                    className="text-2xl font-bold text-[var(--abb-ink)] tabular-nums"
                  >
                    {currency}
                    {projectedPayout.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Occupancy Gauge */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5 text-[var(--abb-ink-secondary)]">
                    <AbbIcon icon={TrendingUp} size="xs" className="text-[var(--abb-teal)]" />
                    {isZh ? "预计入住率" : "Forecast Occupancy"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--abb-font-mono)" }}
                    className="font-bold text-[var(--abb-ink)] tabular-nums"
                  >
                    {occupancyPct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--abb-border)]">
                  <div
                    style={{
                      width: `${occupancyPct}%`,
                      backgroundImage: "var(--abb-rausch-gradient)",
                      transition: "width 250ms var(--abb-ease-standard)",
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>

              {/* Live Base Nightly Rate Slider */}
              <div className="space-y-2 border-t border-[var(--abb-border)] pt-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[var(--abb-ink)]">
                    <AbbIcon icon={DollarSign} size="xs" />
                    {isZh ? "基础每晚房价" : "Base nightly rate"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--abb-font-mono)", color: "var(--abb-rausch)" }}
                    className="text-sm font-bold tabular-nums"
                  >
                    {currency}
                    {Math.round(baseRateUsd * mult).toLocaleString()}
                  </span>
                </div>

                <input
                  type="range"
                  min={160}
                  max={380}
                  step={10}
                  value={baseRateUsd}
                  aria-label={isZh ? "调节基础每晚房价" : "Adjust base nightly rate"}
                  onChange={(e) => {
                    setBaseRateUsd(Number(e.target.value));
                    setSavedToast(false);
                  }}
                  style={{ accentColor: "var(--abb-rausch)" }}
                  className="w-full cursor-pointer"
                />

                <div className="flex justify-between text-[11px] text-[var(--abb-ink-muted)]">
                  <span>{isZh ? "高性价比" : "High fill"}</span>
                  <span>{isZh ? "周边均价" : "Area avg"}</span>
                  <span>{isZh ? "精品溢价" : "Boutique"}</span>
                </div>
              </div>

              {/* Smart Pricing & Instant Book Toggles */}
              <div className="space-y-3.5 border-t border-[var(--abb-border)] pt-4">
                <AbbToggle
                  checked={weekendBoost}
                  onChange={setWeekendBoost}
                  label={isZh ? "周末智慧浮动 (+18%)" : "Smart weekend pricing (+18%)"}
                  description={
                    isZh ? "周五至周日自动上调每晚单价" : "Boost Fri–Sun rates automatically"
                  }
                />
                <AbbToggle
                  checked={instantBook}
                  onChange={setInstantBook}
                  label={isZh ? "开启闪订 (Instant Book)" : "Instant Book enabled"}
                  description={
                    isZh ? "实名认证房客可直接下单入住" : "Verified guests book without delay"
                  }
                />
              </div>

              {savedToast ? (
                <div
                  style={{
                    backgroundColor: "var(--abb-teal-soft)",
                    color: "var(--abb-teal-ink)",
                  }}
                  className="abb-fade-up flex items-center gap-2 rounded-[10px] px-3 py-2.5 text-xs font-semibold"
                >
                  <AbbIcon icon={Sparkles} size="xs" />
                  {isZh ? "已同步更新 11 月全部开放日期房价！" : "Updated all open November rates!"}
                </div>
              ) : null}
            </div>

            {/* Host Hospitality Score Card */}
            <div className="abb-hairline-card space-y-2.5 p-4 text-xs">
              <div className="flex items-center justify-between font-semibold text-[var(--abb-ink)]">
                <span className="inline-flex items-center gap-1.5">
                  <AbbIcon icon={Sliders} size="xs" />
                  {isZh ? "房东服务指标" : "Host Quality Signals"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> 4.97
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="rounded-[10px] bg-[var(--abb-surface-soft)] p-2.5">
                  <div className="text-[11px] text-[var(--abb-ink-muted)]">
                    {isZh ? "平均回复速度" : "Response time"}
                  </div>
                  <div className="mt-0.5 font-bold text-[var(--abb-ink)]">
                    {isZh ? "8 分钟" : "8 mins"}
                  </div>
                </div>
                <div className="rounded-[10px] bg-[var(--abb-surface-soft)] p-2.5">
                  <div className="text-[11px] text-[var(--abb-ink-muted)]">
                    {isZh ? "五星洁净好评" : "Cleanliness"}
                  </div>
                  <div className="mt-0.5 font-bold text-[var(--abb-ink)]">99%</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
