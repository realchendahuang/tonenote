import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  Luggage,
  Plane,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import * as React from "react";
import { OrbAlert, OrbBadge, OrbButton, OrbCard, OrbIcon, WayfareArcMark } from "../primitives";

interface RouteLeg {
  id: string;
  segmentNo: string;
  mode: "air" | "rail";
  flightNo: string;
  carrier: string;
  aircraft: string;
  depTime: string;
  depCode: string;
  depAirport: { zh: string; en: string };
  depTerminal: string;
  arrTime: string;
  arrCode: string;
  arrAirport: { zh: string; en: string };
  arrTerminal: string;
  duration: string;
  cabinMax: string;
  checkedMax: string;
  seatPitch: string;
  layoverAfter?: {
    duration: string;
    selfTransfer: boolean;
    note: { zh: string; en: string };
  };
}

const MULTI_LEGS: RouteLeg[] = [
  {
    id: "leg-1",
    segmentNo: "LEG 01",
    mode: "air",
    flightNo: "NORD-412",
    carrier: "Nordic Regional Air",
    aircraft: "A220-300",
    depTime: "08:40",
    depCode: "PRG",
    depAirport: { zh: "布拉格瓦茨拉夫机场", en: "Václav Havel Airport Prague" },
    depTerminal: "T2 · Gate C08",
    arrTime: "10:05",
    arrCode: "ZRH",
    arrAirport: { zh: "苏黎世国际机场", en: "Zurich Airport" },
    arrTerminal: "T1 · Dock A",
    duration: "01h 25m",
    cabinMax: "55 × 40 × 23 cm · 8kg",
    checkedMax: "158 cm · 23kg",
    seatPitch: "30 in (76 cm)",
    layoverAfter: {
      duration: "02h 15m",
      selfTransfer: true,
      note: {
        zh: "苏黎世自理中转：需在 Dock A 提取托运行李，搭乘 4 分钟机场捷运前往 Dock E 值机并过边检。已纳入 Wayfare 联运延误保障。",
        en: "Self-transfer in Zurich: collect bags at Dock A, take the 4-min Skymetro to Dock E for bag drop & passport control. Protected by Wayfare Guarantee.",
      },
    },
  },
  {
    id: "leg-2",
    segmentNo: "LEG 02",
    mode: "air",
    flightNo: "AERO-708",
    carrier: "AeroPacific Longhaul",
    aircraft: "A350-900",
    depTime: "12:20",
    depCode: "ZRH",
    depAirport: { zh: "苏黎世国际机场", en: "Zurich Airport" },
    depTerminal: "T2 · Gate E42",
    arrTime: "07:15+1",
    arrCode: "NRT",
    arrAirport: { zh: "东京成田国际机场", en: "Tokyo Narita International" },
    arrTerminal: "T1 South · Gate 34",
    duration: "11h 55m",
    cabinMax: "55 × 40 × 25 cm · 10kg",
    checkedMax: "158 cm · 23kg",
    seatPitch: "32 in (81 cm)",
    layoverAfter: {
      duration: "00h 45m",
      selfTransfer: false,
      note: {
        zh: "成田机场站无缝换乘 VELO-29 空港快线直达东京站（电子二维码车票已打包至行程单）。",
        en: "Seamless rail connection at Narita Terminal 1 Station onto VELO-29 Express to Tokyo Station (QR pass bundled).",
      },
    },
  },
  {
    id: "leg-3",
    segmentNo: "LEG 03",
    mode: "rail",
    flightNo: "VELO-29",
    carrier: "Narita Rapid Rail",
    aircraft: "E259 Express",
    depTime: "08:00+1",
    depCode: "NRT",
    depAirport: { zh: "成田空港第 1 航站楼站", en: "Narita Airport T1 Station" },
    depTerminal: "Platform 1",
    arrTime: "08:53+1",
    arrCode: "TYO",
    arrAirport: { zh: "东京中央站", en: "Tokyo Central Station" },
    arrTerminal: "Track B4",
    duration: "00h 53m",
    cabinMax: "Overhead rack · 2 pcs",
    checkedMax: "Luggage bay · 23kg",
    seatPitch: "Reserved Car 6",
  },
];

export default function KiwiOrbitRouteTimeline({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [expandedLegId, setExpandedLegId] = React.useState<string>("leg-1");
  const [unitMetric, setUnitMetric] = React.useState(true);

  return (
    <div
      style={{
        backgroundColor: "var(--orb-bg)",
        color: "var(--orb-ink)",
        fontFamily: "var(--orb-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        {/* Top Itinerary Header */}
        <header
          style={{
            backgroundColor: "var(--orb-surface)",
            borderColor: "var(--orb-border)",
            borderRadius: "var(--orb-radius-lg)",
            boxShadow: "var(--orb-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3.5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <WayfareArcMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15px] font-bold">
                  {isZh
                    ? "多段联运时间轴 · 布拉格 → 东京市中心"
                    : "Multi-Leg Route Timeline · Prague → Tokyo Central"}
                </h2>
                <OrbBadge tone="info" icon={ShieldCheck}>
                  {isZh ? "全程联运保障" : "Disruption Protected"}
                </OrbBadge>
              </div>
              <p
                style={{ color: "var(--orb-ink-muted)", fontFamily: "var(--orb-font-mono)" }}
                className="orb-tabular mt-0.5 text-[11px]"
              >
                PNR WF-849KQ · 3 segments · Total 17h 13m door-to-city
              </p>
            </div>
          </div>

          <OrbButton variant="secondary" size="sm" onClick={() => setUnitMetric((m) => !m)}>
            {unitMetric ? "Metric (cm / kg)" : "Imperial (in / lb)"}
          </OrbButton>
        </header>

        {/* Vertical Multi-Leg Route Timeline */}
        <OrbCard
          title={
            isZh
              ? "分段行程与中转节点 (点击展开详细航段)"
              : "Segment-by-Segment Timeline (Click to Expand Leg)"
          }
          bodyClassName="space-y-4 p-4"
        >
          {MULTI_LEGS.map((leg) => {
            const expanded = expandedLegId === leg.id;
            return (
              <div key={leg.id} className="space-y-3">
                <div
                  style={{
                    backgroundColor: expanded ? "var(--orb-surface-inset)" : "var(--orb-surface)",
                    borderColor: expanded ? "var(--orb-brand-teal)" : "var(--orb-border)",
                    borderRadius: "var(--orb-radius-md)",
                  }}
                  className="orb-btn-motion border p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedLegId(leg.id)}
                    aria-expanded={expanded}
                    className="orb-focus-ring flex w-full cursor-pointer flex-wrap items-center justify-between gap-2 rounded-[4px] text-left"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor: "var(--orb-primary-soft)",
                          color: "var(--orb-primary-ink)",
                        }}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      >
                        <OrbIcon icon={leg.mode === "rail" ? TrainFront : Plane} size="sm" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--orb-font-mono)" }}
                            className="orb-tabular text-[13px] font-bold"
                          >
                            {leg.depCode} → {leg.arrCode}
                          </span>
                          <OrbBadge tone="primary" mono>
                            {leg.flightNo}
                          </OrbBadge>
                          <span style={{ color: "var(--orb-ink-muted)" }} className="text-[12px]">
                            {leg.carrier} · {leg.aircraft}
                          </span>
                        </div>
                        <div
                          style={{
                            color: "var(--orb-ink-muted)",
                            fontFamily: "var(--orb-font-mono)",
                          }}
                          className="orb-tabular mt-0.5 text-[11px]"
                        >
                          {leg.depTime} – {leg.arrTime} · {leg.duration}
                        </div>
                      </div>
                    </div>

                    <OrbBadge tone={expanded ? "primary" : "neutral"} mono>
                      {leg.segmentNo}
                    </OrbBadge>
                  </button>

                  {expanded ? (
                    <div
                      style={{ borderColor: "var(--orb-divider)" }}
                      className="orb-card-in mt-3 grid gap-3 border-t pt-3 sm:grid-cols-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          style={{ backgroundColor: "var(--orb-brand-teal)" }}
                          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <div className="min-w-0">
                          <div
                            style={{ fontFamily: "var(--orb-font-mono)" }}
                            className="orb-tabular text-[13px] font-bold"
                          >
                            {leg.depTime} · {leg.depCode}
                          </div>
                          <div className="text-[12px] font-medium">
                            {isZh ? leg.depAirport.zh : leg.depAirport.en}
                          </div>
                          <div style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
                            {leg.depTerminal}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <span
                          style={{ backgroundColor: "var(--orb-info)" }}
                          className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <div className="min-w-0">
                          <div
                            style={{ fontFamily: "var(--orb-font-mono)" }}
                            className="orb-tabular text-[13px] font-bold"
                          >
                            {leg.arrTime} · {leg.arrCode}
                          </div>
                          <div className="text-[12px] font-medium">
                            {isZh ? leg.arrAirport.zh : leg.arrAirport.en}
                          </div>
                          <div style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
                            {leg.arrTerminal} · {leg.seatPitch}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Inter-leg Layover Banner */}
                {leg.layoverAfter ? (
                  <div className="pl-3 sm:pl-6">
                    <OrbAlert
                      tone={leg.layoverAfter.selfTransfer ? "warning" : "info"}
                      title={
                        <span className="inline-flex flex-wrap items-center gap-2">
                          <OrbIcon icon={Clock} size="xs" />
                          <span>
                            {isZh
                              ? `中转停留 ${leg.layoverAfter.duration}`
                              : `Connection Layover · ${leg.layoverAfter.duration}`}
                          </span>
                          {leg.layoverAfter.selfTransfer ? (
                            <OrbBadge tone="warning" icon={AlertTriangle}>
                              {isZh ? "自理转机" : "Self-Transfer"}
                            </OrbBadge>
                          ) : (
                            <OrbBadge tone="success" icon={CheckCircle2}>
                              {isZh ? "无缝衔接" : "Seamless Link"}
                            </OrbBadge>
                          )}
                        </span>
                      }
                    >
                      {isZh ? leg.layoverAfter.note.zh : leg.layoverAfter.note.en}
                    </OrbAlert>
                  </div>
                ) : null}
              </div>
            );
          })}
        </OrbCard>

        {/* Per-Leg Baggage Allowance Table (overflow-x-auto for 390px safety) */}
        <OrbCard
          title={isZh ? "分航段行李尺寸与重量核对表" : "Per-Leg Baggage Dimensions & Allowance"}
          headerRight={
            <div className="flex items-center gap-1.5">
              <OrbBadge tone="primary" icon={Briefcase}>
                {unitMetric ? "8 kg" : "17.6 lb"}
              </OrbBadge>
              <OrbBadge tone="success" icon={Luggage}>
                {unitMetric ? "23 kg" : "50.7 lb"}
              </OrbBadge>
            </div>
          }
          bodyClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--orb-surface-inset)",
                    borderColor: "var(--orb-divider)",
                    color: "var(--orb-ink-muted)",
                  }}
                  className="border-b text-[11px] font-semibold uppercase tracking-[0.05em]"
                >
                  <th className="px-4 py-2.5">{isZh ? "班次" : "Segment"}</th>
                  <th className="px-3 py-2.5">{isZh ? "航段" : "Route"}</th>
                  <th className="px-3 py-2.5">{isZh ? "手提行李上限" : "Cabin Bag Limit"}</th>
                  <th className="px-4 py-2.5">{isZh ? "托运行李上限" : "Checked Bag Limit"}</th>
                </tr>
              </thead>
              <tbody>
                {MULTI_LEGS.map((leg) => (
                  <tr
                    key={leg.id}
                    style={{ borderColor: "var(--orb-divider)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{
                        color: "var(--orb-primary-ink)",
                        fontFamily: "var(--orb-font-mono)",
                      }}
                      className="px-4 py-2.5 text-[12px] font-bold whitespace-nowrap"
                    >
                      {leg.flightNo}
                    </td>
                    <td
                      style={{ fontFamily: "var(--orb-font-mono)" }}
                      className="px-3 py-2.5 text-[12px] whitespace-nowrap"
                    >
                      {leg.depCode} → {leg.arrCode}
                    </td>
                    <td
                      style={{
                        color: "var(--orb-ink-secondary)",
                        fontFamily: "var(--orb-font-mono)",
                      }}
                      className="orb-tabular px-3 py-2.5 text-[12px] whitespace-nowrap"
                    >
                      {unitMetric ? leg.cabinMax : "21.6 × 15.7 × 9 in · 17.6 lb"}
                    </td>
                    <td
                      style={{
                        color: "var(--orb-ink-secondary)",
                        fontFamily: "var(--orb-font-mono)",
                      }}
                      className="orb-tabular px-4 py-2.5 text-[12px] whitespace-nowrap"
                    >
                      {unitMetric ? leg.checkedMax : "62 linear in · 50.7 lb"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </OrbCard>
      </div>
    </div>
  );
}
