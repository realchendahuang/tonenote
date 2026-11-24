import {
  ArrowRight,
  Box,
  Check,
  Clock,
  Home,
  MapPin,
  Package,
  RotateCcw,
  ScanLine,
  Truck,
} from "lucide-react";
import * as React from "react";
import {
  HelvetiaParcelMark,
  SwpBadge,
  SwpButton,
  SwpCard,
  SwpIcon,
  SwpNotice,
} from "../primitives";

interface TrackedParcel {
  code: string;
  service: { zh: string; en: string };
  origin: string;
  destination: string;
  weight: string;
  dimensions: string;
  customsCode: string;
  initialStage: number;
  stages: {
    id: string;
    title: { zh: string; en: string };
    hub: { zh: string; en: string };
    time: string;
  }[];
}

const PARCELS: TrackedParcel[] = [
  {
    code: "HP-99.40.8214.03",
    service: { zh: "瑞士优先包裹 · Priority", en: "Swiss Priority Parcel" },
    origin: "CH-3011 Bern",
    destination: "CH-8001 Zürich HB MyBox",
    weight: "2.40 kg",
    dimensions: "34 × 24 × 16 cm",
    customsCode: "DOMESTIC · CH",
    initialStage: 2,
    stages: [
      {
        id: "st1",
        title: { zh: "邮局网点揽收扫码", en: "Accepted at Postal Branch" },
        hub: { zh: "Bern Bahnhof 揽收柜台", en: "Bern Bahnhof Counter" },
        time: "Yesterday 17:42",
      },
      {
        id: "st2",
        title: { zh: "自动分拣中心处理", en: "Automated Hub Sorting" },
        hub: { zh: "Härkingen 国家级分拣枢纽", en: "Härkingen National Sorting Hub" },
        time: "Yesterday 23:15",
      },
      {
        id: "st3",
        title: { zh: "苏黎世区域派送站装车", en: "Loaded onto Electric Van" },
        hub: { zh: "Zürich-Mülligen 派送站", en: "Zürich-Mülligen Depot" },
        time: "Today 07:34",
      },
      {
        id: "st4",
        title: { zh: "存入 24/7 MyBox 自提柜", en: "Deposited in MyBox 24/7" },
        hub: { zh: "Zürich HB 北翼柜 · MB-8001-A", en: "Zürich HB North · MB-8001-A" },
        time: "Today 11:05",
      },
      {
        id: "st5",
        title: { zh: "收件人扫码取件完成", en: "Collected by Recipient" },
        hub: { zh: "CH-8001 Zürich HB", en: "CH-8001 Zürich HB" },
        time: "Pending",
      },
    ],
  },
  {
    code: "HP-99.40.7102.88",
    service: { zh: "欧盟跨境直邮 · Customs Direct", en: "EU Cross-Border Customs Direct" },
    origin: "DE-79100 Freiburg",
    destination: "CH-1201 Genève",
    weight: "4.85 kg",
    dimensions: "42 × 30 × 22 cm",
    customsCode: "HS 9102.11 · VAT 8.1% PREPAID",
    initialStage: 1,
    stages: [
      {
        id: "st1",
        title: { zh: "德国边境枢纽揽收", en: "Cross-Border Origin Scan" },
        hub: { zh: "Freiburg Export Terminal", en: "Freiburg Export Terminal" },
        time: "Apr 18 14:20",
      },
      {
        id: "st2",
        title: { zh: "瑞士口岸电子清关放行", en: "Swiss Customs Clearance" },
        hub: { zh: "Basel SBB 跨境海关中心", en: "Basel SBB Customs Office" },
        time: "Apr 19 06:48",
      },
      {
        id: "st3",
        title: { zh: "西部干线铁路转运", en: "Rail Freight Transit" },
        hub: { zh: "Daillens 瑞士西部枢纽", en: "Daillens Western Hub" },
        time: "Apr 19 10:15",
      },
      {
        id: "st4",
        title: { zh: "日内瓦市区派送中", en: "Out for Local Delivery" },
        hub: { zh: "Genève Cornavin 配送点", en: "Genève Cornavin Depot" },
        time: "ETA Tomorrow 09:30",
      },
      {
        id: "st5",
        title: { zh: "收件人电子签收", en: "Delivered & Signed" },
        hub: { zh: "CH-1201 Genève", en: "CH-1201 Genève" },
        time: "Pending",
      },
    ],
  },
];

type RedirectOption = "locker" | "porch" | "next-day";

export default function SwissPostContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [parcelIdx, setParcelIdx] = React.useState(0);
  const [stageMap, setStageMap] = React.useState<Record<string, number>>({
    "HP-99.40.8214.03": 2,
    "HP-99.40.7102.88": 1,
  });
  const [redirectMap, setRedirectMap] = React.useState<Record<string, RedirectOption>>({});
  const [scanning, setScanning] = React.useState(false);

  const activeParcel = PARCELS[parcelIdx] ?? PARCELS[0];
  const currentStage = stageMap[activeParcel.code] ?? activeParcel.initialStage;
  const activeRedirect = redirectMap[activeParcel.code] ?? "locker";

  const advanceScan = () => {
    if (currentStage >= activeParcel.stages.length - 1) return;
    setScanning(true);
    window.setTimeout(() => {
      setStageMap((prev) => ({
        ...prev,
        [activeParcel.code]: Math.min(activeParcel.stages.length - 1, currentStage + 1),
      }));
      setScanning(false);
    }, 320);
  };

  const resetScan = () => {
    setStageMap((prev) => ({
      ...prev,
      [activeParcel.code]: activeParcel.initialStage,
    }));
  };

  const redirectLabels: Record<
    RedirectOption,
    { zh: string; en: string; descZh: string; descEn: string }
  > = {
    locker: {
      zh: "改派至 24/7 MyBox 自提柜",
      en: "Redirect to 24/7 MyBox Locker",
      descZh: "免费保管 7 天，扫码取件",
      descEn: "7-day free hold, QR pickup",
    },
    porch: {
      zh: "授权门廊安全投放",
      en: "Safe Doorstep Drop-Off",
      descZh: "派送员拍照留证免签收",
      descEn: "Photo proof, contactless",
    },
    "next-day": {
      zh: "顺延至下一工作日派送",
      en: "Reschedule Next Business Day",
      descZh: "保留于当地邮局分拨站",
      descEn: "Held at local postal depot",
    },
  };

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header & Parcel Switcher */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-[var(--swp-border-strong)] pb-4 sm:flex-row sm:items-end">
          <div className="flex min-w-0 items-center gap-3">
            <HelvetiaParcelMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--swp-ink-muted)]">
                LIVE CONSIGNMENT TRACKER
              </div>
              <h1 className="text-2xl font-black tracking-[-0.02em]">
                {isZh ? "实时包裹追踪与投递改派" : "Real-Time Parcel Tracker & Redirection"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PARCELS.map((p, idx) => {
              const active = idx === parcelIdx;
              return (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => setParcelIdx(idx)}
                  style={{
                    backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                    color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                    borderColor: active ? "#050505" : "var(--swp-border)",
                    borderRadius: "var(--swp-radius-sm)",
                  }}
                  className="swp-snap swp-tabular cursor-pointer border-2 px-3 py-1.5 font-mono text-xs font-extrabold"
                >
                  {p.code}
                </button>
              );
            })}
          </div>
        </header>

        {/* Active Route Signage Strip */}
        <section
          style={{ borderRadius: "var(--swp-radius-sm)" }}
          className="swp-signage-band border-2 border-[#050505] p-4 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-extrabold text-[#050505]">
                <span className="rounded-[2px] bg-[#050505] px-2 py-0.5 text-[#ffcc00]">
                  {activeParcel.code}
                </span>
                <span>{activeParcel.service[locale]}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-lg font-black text-[#050505] sm:text-2xl">
                <span>{activeParcel.origin}</span>
                <ArrowRight size={18} strokeWidth={2.5} />
                <span>{activeParcel.destination}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SwpButton
                variant="black"
                size="sm"
                loading={scanning}
                disabled={currentStage >= activeParcel.stages.length - 1}
                onClick={advanceScan}
              >
                <SwpIcon icon={ScanLine} size="xs" />
                <span>
                  {currentStage >= activeParcel.stages.length - 1
                    ? isZh
                      ? "已完成全程签收"
                      : "Journey Complete"
                    : isZh
                      ? "模拟下一站扫码"
                      : "Simulate Next Scan"}
                </span>
              </SwpButton>
              <SwpButton variant="outline" size="sm" onClick={resetScan}>
                <SwpIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置节点" : "Reset"}</span>
              </SwpButton>
            </div>
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: 5-Stage Swiss Routing Timeline */}
          <SwpCard accentTop className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-black">
                {isZh ? "瑞士干线扫码时间轴" : "Swiss Hub Scan Timeline"}
              </h2>
              <SwpBadge
                tone={currentStage === activeParcel.stages.length - 1 ? "success" : "yellow"}
                dot
                pulse={currentStage < activeParcel.stages.length - 1}
              >
                {isZh
                  ? `节点 ${currentStage + 1} / ${activeParcel.stages.length}`
                  : `STAGE ${currentStage + 1} / ${activeParcel.stages.length}`}
              </SwpBadge>
            </div>

            <ol className="space-y-3">
              {activeParcel.stages.map((stage, idx) => {
                const done = idx < currentStage;
                const active = idx === currentStage;
                return (
                  <li
                    key={stage.id}
                    style={{
                      backgroundColor: active
                        ? "var(--swp-yellow-soft)"
                        : done
                          ? "var(--swp-bg-card)"
                          : "var(--swp-bg-subtle)",
                      borderColor: active
                        ? "var(--swp-border-strong)"
                        : done
                          ? "var(--swp-success)"
                          : "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className={`flex items-start gap-3 border-2 p-3.5 ${
                      active ? "swp-scan-slide" : ""
                    }`}
                  >
                    <span
                      style={{
                        backgroundColor: done
                          ? "var(--swp-success)"
                          : active
                            ? "var(--swp-yellow)"
                            : "var(--swp-bg-muted)",
                        color: done
                          ? "#ffffff"
                          : active
                            ? "var(--swp-ink-on-yellow)"
                            : "var(--swp-ink-muted)",
                        borderRadius: "2px",
                      }}
                      className="swp-tabular mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs font-black"
                    >
                      {done ? <Check size={13} strokeWidth={3} /> : idx + 1}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold">{stage.title[locale]}</span>
                        <span
                          style={{ color: "var(--swp-ink-muted)" }}
                          className="swp-tabular inline-flex items-center gap-1 font-mono text-[11px] font-bold"
                        >
                          <Clock size={12} />
                          <span>{stage.time}</span>
                        </span>
                      </div>
                      <div
                        style={{ color: "var(--swp-ink-secondary)" }}
                        className="flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <MapPin size={12} className="shrink-0" />
                        <span>{stage.hub[locale]}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </SwpCard>

          {/* Right: Parcel Manifest & Delivery Redirection */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <SwpCard subtle className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <SwpIcon icon={Package} size="sm" />
                <h2 className="text-sm font-black uppercase tracking-[0.04em]">
                  {isZh ? "包裹规格与报关清单" : "Parcel Manifest"}
                </h2>
              </div>

              <dl className="swp-tabular space-y-2 font-mono text-xs">
                {[
                  { k: isZh ? "称重重量" : "Weight", v: activeParcel.weight },
                  { k: isZh ? "包裹尺寸" : "Dimensions", v: activeParcel.dimensions },
                  { k: isZh ? "清关代码" : "Customs", v: activeParcel.customsCode },
                ].map((item) => (
                  <div
                    key={item.k}
                    style={{ borderColor: "var(--swp-border)" }}
                    className="flex items-center justify-between gap-2 border-b pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt style={{ color: "var(--swp-ink-muted)" }}>{item.k}</dt>
                    <dd className="font-bold">{item.v}</dd>
                  </div>
                ))}
              </dl>
            </SwpCard>

            <SwpCard accentTop className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-black uppercase tracking-[0.04em]">
                  {isZh ? "收件投递指令改派" : "Delivery Redirection"}
                </h2>
                <SwpBadge tone="black">LIVE</SwpBadge>
              </div>

              <div className="space-y-2">
                {(
                  [
                    { id: "locker", icon: Box },
                    { id: "porch", icon: Home },
                    { id: "next-day", icon: Truck },
                  ] as const
                ).map((opt) => {
                  const active = activeRedirect === opt.id;
                  const meta = redirectLabels[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setRedirectMap((prev) => ({ ...prev, [activeParcel.code]: opt.id }))
                      }
                      style={{
                        backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                        color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                        borderColor: active ? "#050505" : "var(--swp-border)",
                        borderRadius: "var(--swp-radius-sm)",
                      }}
                      className="swp-snap flex w-full min-w-0 cursor-pointer items-start gap-2.5 border-2 p-3 text-left"
                    >
                      <SwpIcon icon={opt.icon} size="sm" className="mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-black">{isZh ? meta.zh : meta.en}</div>
                        <div
                          style={{
                            color: active ? "var(--swp-ink-on-yellow-sub)" : "var(--swp-ink-muted)",
                          }}
                          className="text-[11px] font-semibold"
                        >
                          {isZh ? meta.descZh : meta.descEn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <SwpNotice
                tone="success"
                title={isZh ? "派送指令已同步至车载终端" : "Instruction synced to delivery van"}
              >
                {isZh
                  ? `运单 ${activeParcel.code} 当前投递方式：${redirectLabels[activeRedirect].zh}。`
                  : `Consignment ${activeParcel.code} set to: ${redirectLabels[activeRedirect].en}.`}
              </SwpNotice>
            </SwpCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
