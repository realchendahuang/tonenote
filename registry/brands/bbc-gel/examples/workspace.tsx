import { CheckCircle2, Clock, Radio, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  GEL_CHANNELS,
  GelButton,
  GelCard,
  type GelChannelId,
  GelLiveBadge,
  GelServiceTag,
  GelSwitch,
  MeridianMark,
} from "../primitives";

type RundownStatus = "on-air" | "cleared" | "embargo";

interface BroadcastSlot {
  id: string;
  airTime: string;
  duration: string;
  channel: GelChannelId;
  title: { zh: string; en: string };
  desk: { zh: string; en: string };
  captionsReady: boolean;
  status: RundownStatus;
}

const INITIAL_SLOTS: BroadcastSlot[] = [
  {
    id: "RD-1401",
    airTime: "14:30 GMT",
    duration: "12:00",
    channel: "news",
    title: { zh: "北海六国电网协议鹿特丹连线", en: "Rotterdam Live: North Sea Grid Signing" },
    desk: { zh: "欧洲能源席", en: "Europe Energy Desk" },
    captionsReady: true,
    status: "on-air",
  },
  {
    id: "RD-1402",
    airTime: "14:45 GMT",
    duration: "06:30",
    channel: "world",
    title: { zh: "环太平洋海啸浮标卫星链路实测", en: "Pacific Tsunami Relay Telemetry Check" },
    desk: { zh: "亚太连线席", en: "Asia-Pacific Wire" },
    captionsReady: true,
    status: "cleared",
  },
  {
    id: "RD-1403",
    airTime: "15:00 GMT",
    duration: "08:15",
    channel: "science",
    title: { zh: "南极冰下声呐三维模型专题片", en: "Antarctic Under-Ice Sonar Explainer" },
    desk: { zh: "科学纪录席", en: "Science Unit" },
    captionsReady: true,
    status: "cleared",
  },
  {
    id: "RD-1404",
    airTime: "15:20 GMT",
    duration: "05:00",
    channel: "culture",
    title: { zh: "百年磁带修复档案馆开馆专访", en: "Centenary Tape Archive Curator Interview" },
    desk: { zh: "文化声音席", en: "Culture & Audio" },
    captionsReady: false,
    status: "embargo",
  },
  {
    id: "RD-1405",
    airTime: "15:40 GMT",
    duration: "15:00",
    channel: "sport",
    title: { zh: "田径世锦赛 1500 米决赛前瞻连线", en: "1500m Championship Final Pre-Show" },
    desk: { zh: "体育演播席", en: "Sport Studio B" },
    captionsReady: true,
    status: "cleared",
  },
];

export default function GelWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [slots, setSlots] = React.useState<BroadcastSlot[]>(INITIAL_SLOTS);
  const [channelFilter, setChannelFilter] = React.useState<"all" | GelChannelId>("all");
  const [query, setQuery] = React.useState("");
  const [breakingOverride, setBreakingOverride] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_SLOTS[0].id);

  const visibleSlots = slots.filter((slot) => {
    const matchChannel = channelFilter === "all" || slot.channel === channelFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      slot.id.toLowerCase().includes(q) ||
      slot.title.zh.toLowerCase().includes(q) ||
      slot.title.en.toLowerCase().includes(q) ||
      slot.desk.zh.toLowerCase().includes(q) ||
      slot.desk.en.toLowerCase().includes(q);
    return matchChannel && matchQuery;
  });

  const activeSlot = slots.find((s) => s.id === selectedId) ?? slots[0];

  const resetFilters = () => {
    setChannelFilter("all");
    setQuery("");
  };

  const toggleCleared = (id: string) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === "cleared" ? "embargo" : "cleared",
              captionsReady: s.status === "embargo" ? true : s.captionsReady,
            }
          : s
      )
    );
  };

  const statusMeta = (status: RundownStatus) => {
    if (status === "on-air") {
      return {
        label: isZh ? "正在播发" : "ON AIR",
        bg: "var(--gel-crimson)",
        ink: "var(--gel-ink-on-crimson)",
      };
    }
    if (status === "cleared") {
      return {
        label: isZh ? "已准播" : "CLEARED",
        bg: "var(--gel-success-soft)",
        ink: "var(--gel-success-ink)",
      };
    }
    return {
      label: isZh ? "待解禁" : "EMBARGO",
      bg: "var(--gel-warning-soft)",
      ink: "var(--gel-warning-ink)",
    };
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-canvas)",
        color: "var(--gel-ink)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Broadcast Desk Header */}
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <div>
              <div
                style={{ color: "var(--gel-ink-on-masthead)" }}
                className="text-sm font-extrabold"
              >
                {isZh ? "子午新闻中心 · 跨屏播控串联单" : "Meridian Newsroom · Broadcast Rundown"}
              </div>
              <div style={{ color: "var(--gel-ink-on-masthead-muted)" }} className="text-xs">
                {isZh
                  ? "电视 / 音频 / 移动端统一发稿编排"
                  : "TV, Radio & Digital Commissioning Desk"}
              </div>
            </div>
          </div>
          <GelLiveBadge
            label={
              breakingOverride ? (isZh ? "紧急插播" : "BREAK-IN") : isZh ? "主控在线" : "STUDIO A"
            }
            timecode="14:34 GMT"
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Control Bar */}
        <GelCard accent={breakingOverride ? "news" : "science"} className="p-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="relative min-w-0 lg:col-span-5">
              <Search
                size={15}
                style={{ color: "var(--gel-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "按编号、节目名或记者席筛选…" : "Filter by slot ID, title, or desk..."
                }
                style={{
                  backgroundColor: "var(--gel-bg-surface)",
                  color: "var(--gel-ink)",
                  borderColor: "var(--gel-border-strong)",
                  borderRadius: "var(--gel-radius-xs)",
                }}
                className="gel-ctrl gel-focus w-full border py-2 pr-3 pl-9 text-sm placeholder:text-[var(--gel-ink-muted)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 lg:col-span-4">
              <button
                type="button"
                onClick={() => setChannelFilter("all")}
                style={{
                  backgroundColor:
                    channelFilter === "all" ? "var(--gel-ink)" : "var(--gel-bg-subtle)",
                  color: channelFilter === "all" ? "var(--gel-bg)" : "var(--gel-ink)",
                }}
                className="gel-ctrl gel-focus cursor-pointer px-2.5 py-1.5 text-xs font-extrabold uppercase"
              >
                {isZh ? "全部" : "All"}
              </button>
              {(Object.keys(GEL_CHANNELS) as GelChannelId[]).map((ch) => {
                const active = channelFilter === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelFilter(ch)}
                    style={{
                      backgroundColor: active
                        ? GEL_CHANNELS[ch].badgeBgVar
                        : "var(--gel-bg-subtle)",
                      color: active ? GEL_CHANNELS[ch].badgeInkVar : "var(--gel-ink)",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer px-2.5 py-1.5 text-xs font-extrabold uppercase"
                  >
                    {GEL_CHANNELS[ch].label[locale]}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[var(--gel-border)] pt-2 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
              <GelSwitch
                checked={breakingOverride}
                onChange={setBreakingOverride}
                label={isZh ? "紧急插播走廊" : "Breaking Override"}
              />
            </div>
          </div>
        </GelCard>

        {/* Rundown Table + Slot Readiness Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <GelCard className="overflow-hidden lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[var(--gel-border)] px-4 py-3">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold">
                <SlidersHorizontal size={15} style={{ color: "var(--gel-crimson-ink)" }} />
                <span>
                  {isZh
                    ? `今日串联单 (${visibleSlots.length}/${slots.length})`
                    : `Live Rundown (${visibleSlots.length}/${slots.length})`}
                </span>
              </div>
              <span
                style={{ fontFamily: "var(--gel-font-mono)" }}
                className="gel-tabular text-xs font-semibold text-[var(--gel-ink-muted)]"
              >
                {isZh ? "总时长 46:45" : "TOTAL 46:45"}
              </span>
            </div>

            {visibleSlots.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
                <Radio size={24} style={{ color: "var(--gel-ink-muted)" }} />
                <div className="text-sm font-bold text-[var(--gel-ink)]">
                  {isZh ? "当前筛选下暂无匹配的播控条目" : "No broadcast slots match your filters"}
                </div>
                <p className="text-xs text-[var(--gel-ink-muted)]">
                  {isZh
                    ? "清空搜索词或重置频道过滤器以恢复完整串联单。"
                    : "Clear the search query or channel filter to restore the live rundown."}
                </p>
                <GelButton variant="crimson" size="sm" onClick={resetFilters}>
                  <RotateCcw size={13} />
                  <span>{isZh ? "一键重置筛选" : "Reset filters"}</span>
                </GelButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--gel-bg-subtle)",
                        borderColor: "var(--gel-border)",
                      }}
                      className="border-b text-[11px] font-extrabold tracking-[0.04em] text-[var(--gel-ink-muted)] uppercase"
                    >
                      <th className="px-4 py-2.5">{isZh ? "播发时间" : "Air Time"}</th>
                      <th className="px-3 py-2.5">{isZh ? "频道" : "Service"}</th>
                      <th className="px-3 py-2.5">{isZh ? "节目条目" : "Bulletin Item"}</th>
                      <th className="px-3 py-2.5">{isZh ? "时长" : "Dur"}</th>
                      <th className="px-4 py-2.5">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--gel-border)]">
                    {visibleSlots.map((slot) => {
                      const selected = slot.id === activeSlot.id;
                      const st = statusMeta(slot.status);
                      return (
                        <tr
                          key={slot.id}
                          onClick={() => setSelectedId(slot.id)}
                          style={{
                            backgroundColor: selected
                              ? "var(--gel-crimson-soft)"
                              : "var(--gel-bg-surface)",
                          }}
                          className="gel-ctrl cursor-pointer"
                        >
                          <td
                            style={{ fontFamily: "var(--gel-font-mono)" }}
                            className="gel-tabular px-4 py-3 text-xs font-bold whitespace-nowrap"
                          >
                            {slot.airTime}
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <GelServiceTag channel={slot.channel} locale={locale} />
                          </td>
                          <td className="px-3 py-3">
                            <div className="font-bold text-[var(--gel-ink)]">
                              {slot.title[locale]}
                            </div>
                            <div className="text-xs text-[var(--gel-ink-muted)]">
                              {slot.id} · {slot.desk[locale]}
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--gel-font-mono)" }}
                            className="gel-tabular px-3 py-3 text-xs text-[var(--gel-ink-secondary)]"
                          >
                            {slot.duration}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span
                              style={{
                                backgroundColor: st.bg,
                                color: st.ink,
                                borderRadius: "var(--gel-radius-xs)",
                              }}
                              className="inline-flex px-2 py-0.5 text-[11px] font-extrabold uppercase"
                            >
                              {st.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </GelCard>

          {/* Slot Readiness Inspector */}
          <GelCard accent={activeSlot.channel} className="space-y-4 p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--gel-font-mono)" }}
                className="text-xs font-bold text-[var(--gel-ink-muted)]"
              >
                {activeSlot.id}
              </span>
              <GelServiceTag channel={activeSlot.channel} locale={locale} />
            </div>

            <h3 className="gel-headline text-xl font-bold text-[var(--gel-ink)]">
              {activeSlot.title[locale]}
            </h3>

            <dl className="space-y-2 border-y border-[var(--gel-border)] py-3 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--gel-ink-muted)]">{isZh ? "负责席位" : "Desk"}</dt>
                <dd className="font-bold">{activeSlot.desk[locale]}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--gel-ink-muted)]">{isZh ? "计划播发" : "Scheduled"}</dt>
                <dd
                  style={{ fontFamily: "var(--gel-font-mono)" }}
                  className="gel-tabular font-bold"
                >
                  {activeSlot.airTime} ({activeSlot.duration})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--gel-ink-muted)]">
                  {isZh ? "字幕轨道" : "Closed Captions"}
                </dt>
                <dd
                  style={{
                    color: activeSlot.captionsReady
                      ? "var(--gel-success-ink)"
                      : "var(--gel-warning-ink)",
                  }}
                  className="inline-flex items-center gap-1 font-bold"
                >
                  {activeSlot.captionsReady ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                  <span>
                    {activeSlot.captionsReady
                      ? isZh
                        ? "双语字幕已就绪"
                        : "Bilingual CC Ready"
                      : isZh
                        ? "字幕校对中"
                        : "Pending CC Check"}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <GelButton
                variant={activeSlot.status === "cleared" ? "outline" : "crimson"}
                size="md"
                className="w-full"
                disabled={activeSlot.status === "on-air"}
                onClick={() => toggleCleared(activeSlot.id)}
              >
                {activeSlot.status === "on-air"
                  ? isZh
                    ? "当前正在主控播发"
                    : "Currently On Air"
                  : activeSlot.status === "cleared"
                    ? isZh
                      ? "转入暂缓待解禁"
                      : "Hold Under Embargo"
                    : isZh
                      ? "签发准播许可"
                      : "Approve for Broadcast"}
              </GelButton>
            </div>
          </GelCard>
        </div>
      </main>
    </div>
  );
}
