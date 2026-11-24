import {
  Bell,
  Calendar,
  Check,
  Clock,
  Crown,
  KeyRound,
  Plus,
  Sparkles,
  Users,
  Wine,
} from "lucide-react";
import * as React from "react";
import {
  DcoBadge,
  DcoButton,
  DcoDivider,
  DcoEmblem,
  DcoFrame,
  DcoIcon,
  DcoInput,
  DcoMark,
  type DcoEmblemKind,
  type DcoLocale,
} from "../primitives";

type SuiteId = "chrysler" | "conservatory" | "observatory";
type VipTier = "patron" | "sovereign" | "founder";

interface SuiteOption {
  id: SuiteId;
  numeral: string;
  emblem: DcoEmblemKind;
  name: { zh: string; en: string };
  area: string;
  rate: number;
  view: { zh: string; en: string };
}

interface ItineraryEntry {
  id: string;
  time: string;
  title: { zh: string; en: string };
  venue: { zh: string; en: string };
  host: { zh: string; en: string };
  confirmed: boolean;
}

const SUITES: SuiteOption[] = [
  {
    id: "chrysler",
    numeral: "SUITE 4201",
    emblem: "spire",
    name: { zh: "克莱斯勒顶层复式", en: "Penthouse Chrysler" },
    area: "240 m²",
    rate: 2800,
    view: { zh: "360° 祖母绿穹顶与全城天际", en: "360° Crown Dome & Skyline" },
  },
  {
    id: "conservatory",
    numeral: "SUITE 3608",
    emblem: "fan-arch",
    name: { zh: "祖母绿温室套房", en: "Emerald Conservatory" },
    area: "165 m²",
    rate: 1950,
    view: { zh: "私人冬日花房与拱廊露台", en: "Private Winter Garden Terrace" },
  },
  {
    id: "observatory",
    numeral: "SUITE 4012",
    emblem: "tourbillon",
    name: { zh: "天象仪制表沙龙套房", en: "Observatory Atelier" },
    area: "190 m²",
    rate: 2350,
    view: { zh: "星象穹顶与独立藏表保险库", en: "Celestial Vault & Collector Safe" },
  },
];

const INITIAL_ITINERARY: ItineraryEntry[] = [
  {
    id: "it-1",
    time: "16:30",
    title: { zh: "劳斯莱斯银魅专车机场礼宾接驾", en: "Chauffeur Arrival & Private Check-In" },
    venue: { zh: "北翼大理石门廊", en: "North Marble Portico" },
    host: { zh: "首席礼宾官 Henri", en: "Head Concierge Henri" },
    confirmed: true,
  },
  {
    id: "it-2",
    time: "18:45",
    title: { zh: "Cal. 28-A 陀飞轮表盘私享品鉴会", en: "Cal. 28-A Tourbillon Private Fitting" },
    venue: { zh: "制表工坊 · 41F", en: "Horology Atelier · 41F" },
    host: { zh: "大师制表师 Laurent", en: "Master Watchmaker Laurent" },
    confirmed: true,
  },
  {
    id: "it-3",
    time: "20:30",
    title: { zh: "秋季鎏金晚宴 · 七道式年份配酒", en: "Autumn Gala Tasting · 7-Course Pairing" },
    venue: { zh: "大宴会厅主桌 #01", en: "Grand Ballroom Table #01" },
    host: { zh: "侍酒总监 Claire", en: "Head Sommelier Claire" },
    confirmed: false,
  },
  {
    id: "it-4",
    time: "22:30",
    title: { zh: "午夜香槟酒廊爵士四重奏留座", en: "Midnight Conservatory Jazz Quartet" },
    venue: { zh: "Salon d'Or 拱廊包厢", en: "Salon d'Or Arch Alcove" },
    host: { zh: "沙龙主理人 Émile", en: "Salon Host Émile" },
    confirmed: false,
  },
];

export default function ArtDecoWorkspaceExample({ locale = "zh" }: { locale?: DcoLocale }) {
  const isZh = locale === "zh";

  const [selectedSuite, setSelectedSuite] = React.useState<SuiteId>("chrysler");
  const [vipTier, setVipTier] = React.useState<VipTier>("sovereign");
  const [nights, setNights] = React.useState<number>(3);
  const [itinerary, setItinerary] = React.useState<ItineraryEntry[]>(INITIAL_ITINERARY);
  const [filterMode, setFilterMode] = React.useState<"all" | "confirmed" | "pending">("all");
  const [customRequest, setCustomRequest] = React.useState("");

  const suite = SUITES.find((s) => s.id === selectedSuite) ?? SUITES[0];
  const confirmedCount = itinerary.filter((i) => i.confirmed).length;

  const tierPrivileges: Record<
    VipTier,
    { label: { zh: string; en: string }; perk: { zh: string; en: string }; credit: number }
  > = {
    patron: {
      label: { zh: "典藏贵宾 · PATRON", en: "PATRON TIER" },
      perk: {
        zh: "含双人香槟迎宾与延迟退房至 16:00",
        en: "Welcome champagne & 4 PM late checkout",
      },
      credit: 300,
    },
    sovereign: {
      label: { zh: "皇家礼遇 · SOVEREIGN", en: "SOVEREIGN TIER" },
      perk: {
        zh: "含 24H 专职管家、专车接送与制表工坊私约",
        en: "24H butler, chauffeur & private atelier viewing",
      },
      credit: 750,
    },
    founder: {
      label: { zh: "创会勋爵 · FOUNDER", en: "FOUNDER CIRCLE" },
      perk: {
        zh: "含 1928 酒窖私人晚宴包厢与限量铭牌镌刻",
        en: "1928 Cellar vault dining & bespoke suite monogram",
      },
      credit: 1500,
    },
  };

  const toggleConfirm = (id: string) => {
    setItinerary((prev) =>
      prev.map((item) => (item.id === id ? { ...item, confirmed: !item.confirmed } : item))
    );
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customRequest.trim();
    if (!cleaned) return;
    setItinerary((prev) => [
      ...prev,
      {
        id: `it-${Date.now()}`,
        time: "23:15",
        title: { zh: cleaned, en: cleaned },
        venue: { zh: suite.name.zh, en: suite.name.en },
        host: { zh: "24H 私人礼宾部", en: "24H Private Desk" },
        confirmed: true,
      },
    ]);
    setCustomRequest("");
  };

  const visibleEntries = itinerary.filter((item) => {
    if (filterMode === "confirmed") return item.confirmed;
    if (filterMode === "pending") return !item.confirmed;
    return true;
  });

  const totalTariff = suite.rate * nights;

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Concierge Ledger Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--dco-border)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <DcoMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="truncate text-xl font-semibold tracking-[0.12em] uppercase sm:text-2xl"
              >
                {isZh ? "私人礼宾与晚宴预约账簿" : "PRIVATE CONCIERGE & GALA LEDGER"}
              </h1>
              <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                DOSSIER #1928-042 · {suite.numeral} · {tierPrivileges[vipTier].label[locale]}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DcoBadge tone="emerald">
              <DcoIcon icon={Users} size="xs" />
              {isZh
                ? `行程已确认 ${confirmedCount}/${itinerary.length}`
                : `${confirmedCount}/${itinerary.length} CONFIRMED`}
            </DcoBadge>
            <DcoBadge tone="foil">
              <DcoIcon icon={Crown} size="xs" />
              VIP
            </DcoBadge>
          </div>
        </header>

        {/* TOP GRID: Gilded Suite Selector + VIP Guest Tier Dossier */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Gilded Suite Selector */}
          <DcoFrame
            variant="stepped"
            eyebrow={isZh ? "甄选建筑套房 (Gilded Suite Selector)" : "GILDED SUITE SELECTOR"}
            className="space-y-4 lg:col-span-7"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {SUITES.map((s) => {
                const active = s.id === selectedSuite;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSuite(s.id)}
                    style={{
                      backgroundColor: active ? "var(--dco-emerald)" : "var(--dco-surface-alt)",
                      color: active ? "var(--dco-on-emerald)" : "var(--dco-ink)",
                      borderColor: active
                        ? "var(--dco-on-emerald-gold)"
                        : "var(--dco-border-subtle)",
                    }}
                    className="dco-focusable flex min-w-0 cursor-pointer flex-col items-center gap-2.5 border p-3.5 text-center transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
                  >
                    <DcoEmblem kind={s.emblem} className="h-10 w-10" />
                    <div
                      style={{
                        fontFamily: "var(--dco-font-mono)",
                        color: active ? "var(--dco-on-emerald-gold-ink)" : "var(--dco-gold-ink)",
                      }}
                      className="text-[10px] font-semibold tracking-widest"
                    >
                      {s.numeral}
                    </div>
                    <div className="text-xs font-semibold leading-snug">{s.name[locale]}</div>
                    <div
                      style={{ fontFamily: "var(--dco-font-mono)" }}
                      className="text-xs font-semibold tabular-nums opacity-85"
                    >
                      ${s.rate.toLocaleString()}/{isZh ? "晚" : "NT"}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Suite Architectural Summary */}
            <div className="grid gap-3 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] p-3.5 sm:grid-cols-3">
              <div className="min-w-0">
                <div className="dco-meta text-[9px] text-[var(--dco-gold-ink)]">
                  {isZh ? "空间尺度" : "DIMENSIONS"}
                </div>
                <div
                  style={{ fontFamily: "var(--dco-font-mono)" }}
                  className="mt-1 text-sm font-semibold"
                >
                  {suite.area}
                </div>
              </div>
              <div className="min-w-0 sm:col-span-2">
                <div className="dco-meta text-[9px] text-[var(--dco-gold-ink)]">
                  {isZh ? "景观与配置" : "ARCHITECTURAL VIEW"}
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--dco-ink-secondary)]">
                  {suite.view[locale]}
                </div>
              </div>
            </div>

            {/* Stay Nights Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                ◆ {isZh ? "下榻晚数" : "DURATION OF STAY"}
              </span>
              <div className="flex items-center gap-2">
                {[2, 3, 5, 7].map((n) => (
                  <DcoButton
                    key={n}
                    size="sm"
                    variant={nights === n ? "foil" : "outline"}
                    onClick={() => setNights(n)}
                  >
                    {n} {isZh ? "晚" : "NTS"}
                  </DcoButton>
                ))}
              </div>
            </div>
          </DcoFrame>

          {/* VIP Guest Tier & Tariff Ledger */}
          <DcoFrame
            variant="chamfered"
            surface="emerald"
            sunburst
            eyebrow={isZh ? "贵宾尊享礼遇等级" : "VIP GUEST TIER & TARIFF"}
            className="flex flex-col justify-between space-y-5 lg:col-span-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {(["patron", "sovereign", "founder"] as VipTier[]).map((t) => (
                  <DcoButton
                    key={t}
                    size="sm"
                    variant={vipTier === t ? "foil" : "emerald"}
                    onClick={() => setVipTier(t)}
                  >
                    {t.toUpperCase()}
                  </DcoButton>
                ))}
              </div>

              <div className="border border-[var(--dco-on-emerald-border)] bg-[var(--dco-on-emerald-well)] p-3.5 text-xs leading-relaxed text-[var(--dco-on-emerald-muted)]">
                <div className="dco-meta mb-1 text-[10px] font-semibold text-[var(--dco-on-emerald-gold-ink)]">
                  ◆ {tierPrivileges[vipTier].label[locale]}
                </div>
                {tierPrivileges[vipTier].perk[locale]}
              </div>
            </div>

            <div className="space-y-2 border-t border-[var(--dco-on-emerald-border)] pt-4">
              <div className="flex items-center justify-between text-xs text-[var(--dco-on-emerald-muted)]">
                <span>
                  {isZh ? `${suite.name.zh} × ${nights} 晚` : `${suite.name.en} × ${nights} nights`}
                </span>
                <span style={{ fontFamily: "var(--dco-font-mono)" }} className="tabular-nums">
                  ${totalTariff.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--dco-on-emerald-gold-ink)]">
                <span>{isZh ? "沙龙礼宾签账礼金" : "Complimentary Salon Credit"}</span>
                <span style={{ fontFamily: "var(--dco-font-mono)" }} className="tabular-nums">
                  +${tierPrivileges[vipTier].credit}
                </span>
              </div>
              <DcoDivider tone="emerald" />
              <div className="flex items-baseline justify-between">
                <span className="dco-meta text-[10px] text-[var(--dco-on-emerald-gold-ink)]">
                  {isZh ? "账簿预计总额" : "LEDGER ESTIMATE"}
                </span>
                <span
                  style={{ fontFamily: "var(--dco-font-mono)" }}
                  className="text-2xl font-semibold tabular-nums text-[var(--dco-on-emerald)]"
                >
                  ${totalTariff.toLocaleString()}
                </span>
              </div>
            </div>
          </DcoFrame>
        </section>

        {/* EVENING GALA ITINERARY LEDGER */}
        <DcoFrame
          variant="stepped"
          eyebrow={isZh ? "今夜私人礼宾与晚宴行程账簿" : "EVENING GALA ITINERARY LEDGER"}
          className="space-y-5"
        >
          {/* Filter + Quick Concierge Dispatch */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  {
                    id: "all",
                    zh: `全部日程 (${itinerary.length})`,
                    en: `ALL (${itinerary.length})`,
                  },
                  {
                    id: "confirmed",
                    zh: `已确认 (${confirmedCount})`,
                    en: `CONFIRMED (${confirmedCount})`,
                  },
                  {
                    id: "pending",
                    zh: `待确认 (${itinerary.length - confirmedCount})`,
                    en: `PENDING (${itinerary.length - confirmedCount})`,
                  },
                ] as const
              ).map((f) => (
                <DcoButton
                  key={f.id}
                  size="sm"
                  variant={filterMode === f.id ? "foil" : "outline"}
                  onClick={() => setFilterMode(f.id)}
                >
                  {isZh ? f.zh : f.en}
                </DcoButton>
              ))}
            </div>

            <form
              onSubmit={handleDispatch}
              className="flex min-w-0 flex-1 items-center gap-2 lg:max-w-md"
            >
              <DcoInput
                value={customRequest}
                onChange={(e) => setCustomRequest(e.target.value)}
                placeholder={
                  isZh
                    ? "新增私人礼宾指令（如：备冰镇年份香槟）…"
                    : "Add bespoke concierge instruction..."
                }
                aria-label={isZh ? "新增礼宾指令" : "Add concierge instruction"}
              />
              <DcoButton type="submit" variant="foil" size="md" className="shrink-0">
                <DcoIcon icon={Plus} size="xs" />
                {isZh ? "呈递" : "ADD"}
              </DcoButton>
            </form>
          </div>

          {/* Itinerary Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {visibleEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex min-w-0 flex-col justify-between gap-3.5 border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--dco-font-mono)" }}
                        className="inline-flex items-center gap-1 border border-[var(--dco-border)] bg-[var(--dco-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dco-gold-ink)]"
                      >
                        <DcoIcon icon={Clock} size="xs" />
                        {entry.time}
                      </span>
                      <DcoBadge tone={entry.confirmed ? "emerald" : "outline"}>
                        {entry.confirmed
                          ? isZh
                            ? "已落席"
                            : "CONFIRMED"
                          : isZh
                            ? "待核准"
                            : "PENDING"}
                      </DcoBadge>
                    </div>
                    <h3 className="text-sm font-semibold leading-snug sm:text-base">
                      {entry.title[locale]}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--dco-ink-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <DcoIcon icon={Calendar} size="xs" className="text-[var(--dco-gold-ink)]" />
                        {entry.venue[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <DcoIcon icon={Bell} size="xs" className="text-[var(--dco-gold-ink)]" />
                        {entry.host[locale]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--dco-border-subtle)] pt-3">
                  <span className="dco-meta inline-flex items-center gap-1 text-[9px] text-[var(--dco-ink-muted)]">
                    <DcoIcon icon={entry.confirmed ? Sparkles : Wine} size="xs" />
                    {entry.confirmed
                      ? isZh
                        ? "礼宾部已就位"
                        : "DESK READY"
                      : isZh
                        ? "等待宾客签核"
                        : "AWAITING GUEST"}
                  </span>
                  <DcoButton
                    size="sm"
                    variant={entry.confirmed ? "outline" : "foil"}
                    onClick={() => toggleConfirm(entry.id)}
                  >
                    <DcoIcon icon={entry.confirmed ? KeyRound : Check} size="xs" />
                    {entry.confirmed
                      ? isZh
                        ? "改回待核"
                        : "MARK PENDING"
                      : isZh
                        ? "确认此日程"
                        : "CONFIRM"}
                  </DcoButton>
                </div>
              </div>
            ))}
          </div>
        </DcoFrame>
      </div>
    </div>
  );
}
