import { ArrowRight, Clock, MapPin, ShieldCheck, Zap } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseIcon,
  BaseInputWell,
  MetroRideMark,
} from "../primitives";

export default function BaseLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pickup, setPickup] = React.useState(
    isZh ? "静安嘉里中心南门" : "Midtown Transit Hub Gate 3"
  );
  const [dropoff, setDropoff] = React.useState(
    isZh ? "浦东国际机场 T2 出发层" : "International Airport Terminal 2"
  );
  const [quoted, setQuoted] = React.useState(false);

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoted(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-canvas)",
        color: "var(--ubr-ink)",
        fontFamily: "var(--ubr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Monochrome Top Navigation */}
        <header
          style={{ borderBottom: "1px solid var(--ubr-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4"
        >
          <div className="flex items-center gap-2.5">
            <MetroRideMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-base font-extrabold tracking-[-0.03em]"
            >
              {isZh ? "都市即行 MetroRide" : "MetroRide Dispatch"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BaseButton variant="tertiary" size="sm">
              {isZh ? "企业出行" : "Business"}
            </BaseButton>
            <BaseButton variant="secondary" size="sm">
              {isZh ? "司机端" : "Drive"}
            </BaseButton>
            <BaseButton variant="primary" size="sm">
              <span>{isZh ? "立即叫车" : "Ride Now"}</span>
            </BaseButton>
          </div>
        </header>

        {/* Stark 2-Column Hero + Clean-Room Vector City Route Map */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <BaseBadge tone="route" dot pulse>
              {isZh ? "实时调度 · 3 分钟内接驾" : "Live Dispatch · Avg pickup 3 min"}
            </BaseBadge>
            <h1
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-3xl leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-5xl"
            >
              {isZh
                ? "出发从不等待，黑白分明的城市即行"
                : "Go anywhere in the city with zero friction"}
            </h1>
            <p
              style={{ color: "var(--ubr-ink-secondary)" }}
              className="max-w-lg text-sm leading-relaxed"
            >
              {isZh
                ? "输入起点与终点即可查看实时路径、透明一口价与最近纯电车队到达时间。"
                : "Enter pickup and dropoff to preview live street routing, upfront fares, and nearest EV fleet ETA."}
            </p>

            {/* Pickup / Dropoff Recessed Gray Input Wells */}
            <form onSubmit={handleQuote} className="space-y-3">
              <BaseInputWell
                value={pickup}
                onChange={(e) => {
                  setPickup(e.target.value);
                  setQuoted(false);
                }}
                aria-label={isZh ? "上车地点" : "Pickup location"}
                placeholder={isZh ? "输入上车地点" : "Enter pickup location"}
                leading={
                  <span
                    style={{ backgroundColor: "var(--ubr-ink)" }}
                    className="block h-2.5 w-2.5 rounded-full"
                  />
                }
              />
              <BaseInputWell
                value={dropoff}
                onChange={(e) => {
                  setDropoff(e.target.value);
                  setQuoted(false);
                }}
                aria-label={isZh ? "目的地" : "Dropoff destination"}
                placeholder={isZh ? "输入目的地" : "Enter destination"}
                leading={
                  <span
                    style={{ backgroundColor: "var(--ubr-ink)" }}
                    className="block h-2.5 w-2.5 rounded-[1px]"
                  />
                }
              />
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <BaseButton type="submit" variant="primary" size="lg">
                  <span>{isZh ? "查看实时车费" : "See Prices"}</span>
                  <BaseIcon icon={ArrowRight} size="sm" />
                </BaseButton>
                <BaseButton variant="secondary" size="lg">
                  <BaseIcon icon={Clock} size="sm" />
                  <span>{isZh ? "预约稍后出发" : "Schedule for Later"}</span>
                </BaseButton>
              </div>

              {quoted ? (
                <div
                  style={{
                    backgroundColor: "var(--ubr-bg-well)",
                    border: "1px solid var(--ubr-border)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="ubr-card-in ubr-tabular flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold"
                >
                  <span>
                    {isZh ? "MetroX 预估一口价：" : "MetroX upfront fare:"}{" "}
                    <strong style={{ fontFamily: "var(--ubr-font-mono)" }}>$24.80</strong>
                  </span>
                  <BaseBadge tone="route" dot>
                    {isZh ? "预计 4 分钟接驾" : "4 min pickup"}
                  </BaseBadge>
                </div>
              ) : null}
            </form>
          </div>

          {/* Clean-room Vector Street Grid Map with #276ef1 Live Route */}
          <BaseCard elevated className="min-w-0 overflow-hidden p-4 sm:p-5 lg:col-span-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <BaseIcon icon={MapPin} size="xs" className="text-[var(--ubr-route)]" />
                <span>{isZh ? "实时路网调度图" : "Live Street Route Preview"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-route-ink)" }}
                className="ubr-tabular font-semibold"
              >
                28 min · 19.4 km
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--ubr-bg-well)",
                border: "1px solid var(--ubr-border)",
                borderRadius: "var(--ubr-radius-sm)",
              }}
              className="relative overflow-hidden p-3"
            >
              <svg viewBox="0 0 360 220" className="h-auto w-full" aria-hidden="true">
                {/* Clean geometric street grid */}
                {[40, 85, 130, 175].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="360"
                    y2={y}
                    stroke="var(--ubr-border)"
                    strokeWidth="6"
                  />
                ))}
                {[60, 130, 210, 290].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="220"
                    stroke="var(--ubr-border)"
                    strokeWidth="6"
                  />
                ))}

                {/* Strictly reserved #276ef1 Live Route Path */}
                <path
                  d="M60 175 L130 175 L130 85 L290 85 L290 40"
                  fill="none"
                  stroke="var(--ubr-route)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Origin Circle Marker */}
                <circle cx="60" cy="175" r="9" fill="var(--ubr-route)" fillOpacity="0.22" />
                <circle
                  cx="60"
                  cy="175"
                  r="5.5"
                  fill="var(--ubr-ink)"
                  stroke="var(--ubr-bg-card)"
                  strokeWidth="2"
                />

                {/* Active EV Vehicle Marker */}
                <circle cx="130" cy="118" r="6" fill="var(--ubr-route)" />
                <circle cx="130" cy="118" r="2.5" fill="#ffffff" />

                {/* Destination Square Marker */}
                <rect
                  x="284"
                  y="34"
                  width="12"
                  height="12"
                  rx="1"
                  fill="var(--ubr-ink)"
                  stroke="var(--ubr-bg-card)"
                  strokeWidth="2"
                />
              </svg>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span
                  style={{ color: "var(--ubr-ink-secondary)" }}
                  className="truncate font-medium"
                >
                  ● {pickup} → ■ {dropoff}
                </span>
                <BaseBadge tone="positive" dot>
                  {isZh ? "畅通" : "Clear traffic"}
                </BaseBadge>
              </div>
            </div>
          </BaseCard>
        </section>

        {/* Bottom 3 Flat Monochrome Trust Pillars */}
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Zap,
              title: { zh: "一口价零隐藏", en: "Upfront Fare Certainty" },
              desc: {
                zh: "下单前锁定完整路程费用与高峰系数，抵达后按原报价扣款。",
                en: "See exact fare and demand pricing before requesting; no surprise meter jumps.",
              },
            },
            {
              icon: ShieldCheck,
              title: { zh: "4 位安全码核验", en: "4-Digit PIN RideCheck" },
              desc: {
                zh: "上车前核对专属四位安全码，确保您乘上正确的已派单车辆。",
                en: "Confirm a unique 4-digit PIN with your driver before every trip begins.",
              },
            },
            {
              icon: Clock,
              title: { zh: "毫秒级车队调度", en: "Instant Fleet Dispatch" },
              desc: {
                zh: "覆盖核心机场与商务枢纽，纯电与行政车队全天候待命。",
                en: "24/7 EV and executive dispatch across central hubs and airport terminals.",
              },
            },
          ].map((item) => (
            <BaseCard key={item.title.en} className="min-w-0 space-y-2 p-5">
              <BaseIcon icon={item.icon} size="md" />
              <h2
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-sm font-extrabold"
              >
                {item.title[locale]}
              </h2>
              <p style={{ color: "var(--ubr-ink-secondary)" }} className="text-xs leading-relaxed">
                {item.desc[locale]}
              </p>
            </BaseCard>
          ))}
        </section>
      </div>
    </div>
  );
}
