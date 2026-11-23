import * as React from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Clock,
  Info,
  MapPin,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import {
  DbxButton,
  DbxCard,
  DbxDelayBadge,
  DbxPlatformBadge,
  DbxTrainClassPill,
  EuroRailMark,
} from "../primitives";

const HUBS = [
  "Frankfurt (Main) Hbf",
  "München Hbf",
  "Berlin Hbf",
  "Hamburg Hbf",
  "Köln Hbf",
  "Zürich HB",
];

export default function DeutscheBahnLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [origin, setOrigin] = React.useState("Frankfurt (Main) Hbf");
  const [dest, setDest] = React.useState("München Hbf");
  const [searching, setSearching] = React.useState(false);
  const [quickSummary, setQuickSummary] = React.useState<string | null>(null);

  const handleSwap = () => {
    setOrigin(dest);
    setDest(origin);
    setQuickSummary(null);
  };

  const handleQuickLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setQuickSummary(null);
    window.setTimeout(() => {
      setSearching(false);
      setQuickSummary(
        isZh
          ? `已找到 ${origin} → ${dest} 最近一班高速列车：ICE 594（14:28 发车，Gl. 7 站台，全程 3h 14m）。`
          : `Next high-speed service ${origin} → ${dest}: ICE 594 departing 14:28 from Gl. 7 (3h 14m direct).`
      );
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Iconic DB Pulse Red Top Header */}
      <header
        style={{
          backgroundColor: "var(--dbx-bg-surface)",
          borderColor: "var(--dbx-border)",
        }}
        className="dbx-pulse-bar border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EuroRailMark className="h-8 w-8" />
            <div>
              <div className="text-sm font-extrabold tracking-[-0.01em] text-[var(--dbx-ink)]">
                {isZh ? "欧陆高速铁路 EuroRail Express" : "EuroRail Express"}
              </div>
              <div className="text-[11px] font-medium text-[var(--dbx-ink-muted)]">
                {isZh
                  ? "公共铁路枢纽实时导视与联程票务"
                  : "Civic Rail Wayfinding & Timetable Network"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DbxTrainClassPill trainClass="ICE" number="300 km/h" />
            <DbxDelayBadge delayMin={0} locale={locale} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero Quick Route Lookup Card */}
        <DbxCard pulseBar className="p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-[var(--dbx-pulse-ink)] uppercase">
                <TrainFront size={14} />
                <span>{isZh ? "实时枢纽导视 · 零歧义换乘" : "LIVE CONCOURSE WAYFINDING"}</span>
              </div>
              <h1 className="text-2xl leading-tight font-extrabold tracking-[-0.025em] text-[var(--dbx-ink)] sm:text-3xl">
                {isZh
                  ? "清晰每一分钟发车、股道与中转换乘"
                  : "Clarity for Every Departure, Platform, and Transfer"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--dbx-ink-secondary)]">
                {isZh
                  ? "遵循德系公共轨道导视视觉规范：标志性脉搏红顶栏勾勒视觉锚点，冷灰车站画布与深板岩蓝灰墨色确保强光大厅与夜间月台同样一目了然。"
                  : "Built on German civic transit standards: the Pulse Red top beam anchors navigation while cool station surfaces and deep slate ink preserve instant legibility at walking speed."}
              </p>
            </div>

            <form
              onSubmit={handleQuickLookup}
              style={{
                backgroundColor: "var(--dbx-bg-elevated)",
                borderColor: "var(--dbx-border)",
                borderRadius: "var(--dbx-radius-md)",
              }}
              className="min-w-0 space-y-3 border p-4 lg:col-span-6"
            >
              <div className="grid gap-2.5 sm:grid-cols-11 sm:items-end">
                <div className="min-w-0 sm:col-span-5">
                  <label
                    htmlFor="dbx-origin"
                    className="mb-1 block text-xs font-bold text-[var(--dbx-ink-secondary)]"
                  >
                    {isZh ? "出发车站" : "From"}
                  </label>
                  <select
                    id="dbx-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    style={{
                      backgroundColor: "var(--dbx-bg-surface)",
                      borderColor: "var(--dbx-border-strong)",
                      borderRadius: "var(--dbx-radius-sm)",
                      color: "var(--dbx-ink)",
                    }}
                    className="dbx-input-ring w-full border px-2.5 py-2 text-xs font-semibold outline-none"
                  >
                    {HUBS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-center sm:col-span-1">
                  <button
                    type="button"
                    onClick={handleSwap}
                    aria-label={isZh ? "互换出发与到达车站" : "Swap stations"}
                    style={{
                      backgroundColor: "var(--dbx-bg-surface)",
                      borderColor: "var(--dbx-border-strong)",
                      borderRadius: "var(--dbx-radius-sm)",
                      color: "var(--dbx-ink)",
                    }}
                    className="dbx-motion flex h-8 w-8 cursor-pointer items-center justify-center border hover:bg-[var(--dbx-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
                  >
                    <ArrowLeftRight size={14} />
                  </button>
                </div>

                <div className="min-w-0 sm:col-span-5">
                  <label
                    htmlFor="dbx-dest"
                    className="mb-1 block text-xs font-bold text-[var(--dbx-ink-secondary)]"
                  >
                    {isZh ? "到达车站" : "To"}
                  </label>
                  <select
                    id="dbx-dest"
                    value={dest}
                    onChange={(e) => setDest(e.target.value)}
                    style={{
                      backgroundColor: "var(--dbx-bg-surface)",
                      borderColor: "var(--dbx-border-strong)",
                      borderRadius: "var(--dbx-radius-sm)",
                      color: "var(--dbx-ink)",
                    }}
                    className="dbx-input-ring w-full border px-2.5 py-2 text-xs font-semibold outline-none"
                  >
                    {HUBS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <DbxButton type="submit" variant="primary" loading={searching} className="w-full">
                <span>
                  {searching
                    ? isZh
                      ? "查询实时时刻表…"
                      : "Checking Live Timetable…"
                    : isZh
                      ? "查询最快高速列车"
                      : "Find Next Express Train"}
                </span>
                <ArrowRight size={15} />
              </DbxButton>

              {quickSummary ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--dbx-info-soft)",
                    color: "var(--dbx-info-ink)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="dbx-arrive px-3 py-2 text-xs font-semibold"
                >
                  {quickSummary}
                </div>
              ) : null}
            </form>
          </div>
        </DbxCard>

        {/* Next Highlighted Departures Strip */}
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              cls: "ICE" as const,
              num: "594",
              route: "Frankfurt Hbf → München Hbf",
              time: "14:28",
              platform: "Gl. 7",
              delay: 4,
              note: isZh ? "途经 Mannheim · Stuttgart" : "via Mannheim · Stuttgart",
            },
            {
              cls: "IC" as const,
              num: "2024",
              route: "Frankfurt Hbf → Hamburg Hbf",
              time: "14:41",
              platform: "Gl. 4",
              delay: 0,
              note: isZh ? "途经 Kassel · Hannover" : "via Kassel · Hannover",
            },
            {
              cls: "RE" as const,
              num: "4112",
              route: "Frankfurt Hbf → Mannheim Hbf",
              time: "14:46",
              platform: "Gl. 12",
              delay: 0,
              note: isZh ? "区域快车 · 携带自行车免费" : "Regional Express · Bike coach",
            },
          ].map((train) => (
            <DbxCard key={train.num} className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <DbxTrainClassPill trainClass={train.cls} number={train.num} />
                <DbxPlatformBadge platform={train.platform} />
              </div>
              <div>
                <div className="text-sm font-bold text-[var(--dbx-ink)]">{train.route}</div>
                <div className="mt-0.5 text-xs text-[var(--dbx-ink-muted)]">{train.note}</div>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--dbx-border)] pt-2.5">
                <span className="dbx-tabular inline-flex items-center gap-1.5 font-mono text-base font-bold text-[var(--dbx-ink)]">
                  <Clock size={14} className="text-[var(--dbx-ink-muted)]" />
                  {train.time}
                </span>
                <DbxDelayBadge delayMin={train.delay} locale={locale} />
              </div>
            </DbxCard>
          ))}
        </div>

        {/* Service Advisories Footer */}
        <DbxCard className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[var(--dbx-info-ink)]">
              <Info size={15} />
              <span>
                {isZh
                  ? "路网运行通告：莱茵河谷高速走廊全线畅通，ICE 列车平均准点率 94.2%。"
                  : "Network Advisory: Rhine-Main high-speed corridor clear; ICE punctuality at 94.2%."}
              </span>
            </div>
            <div className="flex items-center gap-3 text-[var(--dbx-ink-muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} />
                <span>5,400+ Stations</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={13} />
                <span>AA Wayfinding</span>
              </span>
            </div>
          </div>
        </DbxCard>
      </main>
    </div>
  );
}
