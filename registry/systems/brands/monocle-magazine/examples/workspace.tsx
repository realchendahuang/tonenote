import {
  CheckCircle2,
  FileText,
  Lock,
  Radio,
  RefreshCw,
  RotateCcw,
  Search,
  Unlock,
} from "lucide-react";
import * as React from "react";
import {
  MeridianMasthead,
  MncAlert,
  MncBadge,
  MncBureauStamp,
  MncBureauTabs,
  MncButton,
  MncIcon,
  MncInput,
  MncSwitch,
  type MncBadgeTone,
} from "../primitives";

type BureauKey = "all" | "zurich" | "tokyo" | "lisbon" | "singapore";
type DispatchStatus = "all" | "on-air" | "filing" | "proofing" | "press-ready";

interface BureauDispatchItem {
  id: string;
  folioCode: string;
  bureau: Exclude<BureauKey, "all">;
  bureauName: string;
  title: { zh: string; en: string };
  correspondent: { zh: string; en: string };
  channel: { zh: string; en: string };
  status: Exclude<DispatchStatus, "all">;
  issue: string;
  filedAt: string;
  editorNote: { zh: string; en: string };
  pressLocked: boolean;
}

const INITIAL_DISPATCHES: BureauDispatchItem[] = [
  {
    id: "d-01",
    folioCode: "P.024",
    bureau: "zurich",
    bureauName: "ZURICH",
    title: {
      zh: "跨阿尔卑斯夜间轨交走廊与货运时刻表重排",
      en: "Alpine Night-Rail Corridor & Freight Timetable Reset",
    },
    correspondent: { zh: "卢卡斯·迈尔", en: "Lukas Meier" },
    channel: { zh: "纸刊 + 电台 24", en: "Print + Radio 24" },
    status: "on-air",
    issue: "ISSUE 188",
    filedAt: "08:12 CET",
    editorNote: {
      zh: "苏黎世演播室已完成 9 分钟口播连线，纸刊第 24 页图注终审已就绪。",
      en: "Zurich studio completed 9-minute live link; p.024 print captions cleared by desk.",
    },
    pressLocked: true,
  },
  {
    id: "d-02",
    folioCode: "P.058",
    bureau: "tokyo",
    bureauName: "TOKYO",
    title: {
      zh: "金泽与松本百年杉木市民礼堂田野调查",
      en: "Field Survey of Century Timber Civic Halls in Kanazawa",
    },
    correspondent: { zh: "佐藤遥", en: "Haruka Sato" },
    channel: { zh: "纸刊专题", en: "Print Feature" },
    status: "press-ready",
    issue: "ISSUE 188",
    filedAt: "16:04 JST",
    editorNote: {
      zh: "四幅无涂布专色插图分色校样已签字，等待总编最终锁版。",
      en: "Four uncoated spot-ink plates signed off at Tokyo proofing desk.",
    },
    pressLocked: true,
  },
  {
    id: "d-03",
    folioCode: "P.084",
    bureau: "lisbon",
    bureauName: "LISBON",
    title: {
      zh: "特茹河口船坞更新与独立活字印刷厂访谈",
      en: "Tejo Dockyard Renewal & Independent Letterpress Profiles",
    },
    correspondent: { zh: "伊内斯·席尔瓦", en: "Ines Silva" },
    channel: { zh: "纸刊 + 电台 24", en: "Print + Radio 24" },
    status: "proofing",
    issue: "ISSUE 188",
    filedAt: "07:05 WET",
    editorNote: {
      zh: "正在核对里斯本港务局 25 年租约条款数据，预计今日 11:00 WET 定稿。",
      en: "Fact-checking 25-year port lease figures; expected press clearance at 11:00 WET.",
    },
    pressLocked: false,
  },
  {
    id: "d-04",
    folioCode: "P.112",
    bureau: "singapore",
    bureauName: "SINGAPORE",
    title: {
      zh: "赤道骑楼被动式降温廊道实测报告",
      en: "Equatorial Shaded Colonnade Thermal Field Report",
    },
    correspondent: { zh: "陈家明", en: "Jiaming Tan" },
    channel: { zh: "纸刊专题", en: "Print Feature" },
    status: "filing",
    issue: "ISSUE 189",
    filedAt: "15:18 SGT",
    editorNote: {
      zh: "新加坡建筑物理团队补充了 14:00 湿球温度曲线，初稿预计晚间回传。",
      en: "Awaiting 14:00 wet-bulb telemetry appendix from local urbanism lab before proof.",
    },
    pressLocked: false,
  },
  {
    id: "d-05",
    folioCode: "CH.02",
    bureau: "tokyo",
    bureauName: "TOKYO",
    title: {
      zh: "城市主义一小时：夜间有轨电车声学实录",
      en: "The Urbanist Hour: Nocturnal Tramway Acoustic Session",
    },
    correspondent: { zh: "高桥健司", en: "Kenji Takahashi" },
    channel: { zh: "电台 24 专属", en: "Radio 24 Exclusive" },
    status: "on-air",
    issue: "MR24 LIVE",
    filedAt: "16:15 JST",
    editorNote: {
      zh: "已切入 Meridian Radio 24 第二频道轮播，附带三段东京与苏黎世时间戳章节。",
      en: "Queued on Meridian Radio 24 Channel 02 with three chapter cues indexed.",
    },
    pressLocked: true,
  },
];

function getStatusMeta(
  status: Exclude<DispatchStatus, "all">,
  isZh: boolean
): { label: string; tone: MncBadgeTone; dot?: boolean } {
  if (status === "on-air") {
    return { label: isZh ? "直播连线" : "ON AIR", tone: "crimson", dot: true };
  }
  if (status === "press-ready") {
    return { label: isZh ? "已付印" : "PRESS READY", tone: "forest" };
  }
  if (status === "proofing") {
    return { label: isZh ? "校样审定" : "PROOFING", tone: "ochre" };
  }
  return { label: isZh ? "采写中" : "FILING", tone: "navy" };
}

export default function MonocleMagazineWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState<BureauDispatchItem[]>(INITIAL_DISPATCHES);
  const [bureau, setBureau] = React.useState<BureauKey>("all");
  const [statusFilter, setStatusFilter] = React.useState<DispatchStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_DISPATCHES[0].id);
  const [syncing, setSyncing] = React.useState(false);
  const [statusBanner, setStatusBanner] = React.useState<string | null>(null);

  const filtered = items.filter((item) => {
    if (bureau !== "all" && item.bureau !== bureau) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.correspondent.zh.toLowerCase().includes(q) ||
      item.correspondent.en.toLowerCase().includes(q) ||
      item.bureauName.toLowerCase().includes(q) ||
      item.folioCode.toLowerCase().includes(q)
    );
  });

  const selected = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  const togglePressLock = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextLocked = !item.pressLocked;
        setStatusBanner(
          nextLocked
            ? isZh
              ? `已锁定印版：${item.folioCode} · ${item.title.zh}`
              : `Press-locked plate ${item.folioCode}: ${item.title.en}`
            : isZh
              ? `已解锁校样：${item.folioCode} · ${item.title.zh}`
              : `Reopened proof ${item.folioCode}: ${item.title.en}`
        );
        return {
          ...item,
          pressLocked: nextLocked,
          status: nextLocked && item.status === "proofing" ? "press-ready" : item.status,
        };
      })
    );
  };

  const resetFilters = () => {
    setBureau("all");
    setStatusFilter("all");
    setQuery("");
  };

  const handleWireRefresh = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setStatusBanner(
        isZh
          ? "已从苏黎世、东京、里斯本与新加坡分社拉取最新稿件校样与广播连线状态。"
          : "Pulled fresh bureau proofs and broadcast link telemetry from Zurich, Tokyo, Lisbon, and Singapore."
      );
    }, 520);
  };

  const lockedCount = items.filter((i) => i.pressLocked).length;

  return (
    <div
      style={{
        backgroundColor: "var(--mnc-bg)",
        color: "var(--mnc-ink)",
        fontFamily: "var(--mnc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Compact Masthead Bar */}
        <header
          style={{ borderBottomColor: "var(--mnc-rule-heavy)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b-2 pb-4"
        >
          <div className="flex items-center gap-3">
            <MeridianMasthead compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--mnc-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.1em] uppercase"
              >
                {isZh
                  ? "MERIDIAN DISPATCH · 全球分社印前与广播调度台"
                  : "MERIDIAN DISPATCH · GLOBAL BUREAU COPY DESK"}
              </div>
              <h1 className="mnc-headline text-[21px] font-bold sm:text-[26px]">
                {isZh ? "ISSUE 188 采编排期与分社锁版" : "Issue 188 Dispatch Budget & Press Lock"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MncBadge tone="forest">
              {isZh
                ? `已锁版 ${lockedCount}/${items.length}`
                : `${lockedCount}/${items.length} LOCKED`}
            </MncBadge>
            <MncButton
              variant="primary"
              size="sm"
              loading={syncing}
              leftIcon={<MncIcon icon={RefreshCw} size="xs" />}
              onClick={handleWireRefresh}
            >
              {isZh ? "同步分社电讯" : "Pull Bureau Wire"}
            </MncButton>
          </div>
        </header>

        {statusBanner ? (
          <MncAlert
            tone="forest"
            title={isZh ? "编辑部调度已记录" : "Bureau Desk Action Logged"}
            action={
              <MncButton variant="ghost" size="sm" onClick={() => setStatusBanner(null)}>
                {isZh ? "关闭" : "Dismiss"}
              </MncButton>
            }
          >
            {statusBanner}
          </MncAlert>
        ) : null}

        {/* Bureau Tabs + Search + Status Filter Chips */}
        <div className="space-y-3">
          <MncBureauTabs
            ariaLabel={isZh ? "按驻外分社筛选调度表" : "Filter desk by bureau"}
            value={bureau}
            onChange={setBureau}
            tabs={[
              { id: "all", label: isZh ? "全部分社" : "All Bureaus", count: items.length },
              {
                id: "zurich",
                label: "ZURICH",
                count: items.filter((i) => i.bureau === "zurich").length,
              },
              {
                id: "tokyo",
                label: "TOKYO",
                count: items.filter((i) => i.bureau === "tokyo").length,
              },
              {
                id: "lisbon",
                label: "LISBON",
                count: items.filter((i) => i.bureau === "lisbon").length,
              },
              {
                id: "singapore",
                label: "SINGAPORE",
                count: items.filter((i) => i.bureau === "singapore").length,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <MncInput
                id="mnc-desk-search"
                label={isZh ? "检索稿件、记者或页码" : "Search Dispatches, Reporters or Folio"}
                value={query}
                onChange={setQuery}
                placeholder={
                  isZh ? "例如：苏黎世 / P.058 / 佐藤遥..." : "e.g. Zurich, P.058, Haruka..."
                }
                leftIcon={<MncIcon icon={Search} size="sm" />}
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 md:col-span-7 md:justify-end">
              {(
                [
                  { id: "all", zh: "全部状态", en: "All States" },
                  { id: "on-air", zh: "直播连线", en: "On Air" },
                  { id: "filing", zh: "采写中", en: "Filing" },
                  { id: "proofing", zh: "校样审定", en: "Proofing" },
                  { id: "press-ready", zh: "已付印", en: "Press Ready" },
                ] as const
              ).map((st) => (
                <MncButton
                  key={st.id}
                  variant={statusFilter === st.id ? "ink" : "default"}
                  size="sm"
                  onClick={() => setStatusFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </MncButton>
              ))}
            </div>
          </div>
        </div>

        {/* Workspace Grid: 8-Col Ledger Table + 4-Col Dossier Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--mnc-surface-card)",
                  borderColor: "var(--mnc-border)",
                }}
                className="space-y-3 border p-8 text-center"
              >
                <div className="mnc-headline text-[19px] font-bold">
                  {isZh
                    ? "当前分社筛选下暂无匹配稿件"
                    : "No Dispatches Match Current Bureau Filters"}
                </div>
                <p style={{ color: "var(--mnc-ink-muted)" }} className="text-[13px]">
                  {isZh
                    ? "请清除关键词或重置分社与校样状态，以恢复全部 4 个驻外分社的发稿排期。"
                    : "Clear your keyword query or reset bureau and proof filters to view all four international desks."}
                </p>
                <MncButton
                  variant="primary"
                  size="sm"
                  leftIcon={<MncIcon icon={RotateCcw} size="xs" />}
                  onClick={resetFilters}
                >
                  {isZh ? "重置全部筛选" : "Reset Bureau Filters"}
                </MncButton>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--mnc-surface-card)",
                  borderColor: "var(--mnc-border)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[640px] border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--mnc-surface-elevated)",
                        borderBottomColor: "var(--mnc-border)",
                        color: "var(--mnc-ink-secondary)",
                      }}
                      className="border-b text-[11px] font-bold tracking-[0.07em] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "版次/频道" : "Folio"}</th>
                      <th className="px-3 py-2.5">{isZh ? "分社与题名" : "Bureau & Dispatch"}</th>
                      <th className="px-3 py-2.5">{isZh ? "载体" : "Format"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "锁版" : "Press Lock"}</th>
                    </tr>
                  </thead>
                  <tbody style={{ borderColor: "var(--mnc-border)" }} className="divide-y">
                    {filtered.map((item) => {
                      const active = selected?.id === item.id;
                      const st = getStatusMeta(item.status, isZh);
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: active ? "var(--mnc-surface)" : "transparent",
                            borderColor: "var(--mnc-border)",
                          }}
                          className="mnc-ctrl cursor-pointer"
                        >
                          <td
                            style={{
                              fontFamily: "var(--mnc-font-mono)",
                              color: "var(--mnc-primary-ink)",
                            }}
                            className="mnc-tabular px-3 py-3 font-semibold whitespace-nowrap"
                          >
                            {item.folioCode}
                          </td>
                          <td className="px-3 py-3">
                            <div className="space-y-1">
                              <MncBureauStamp
                                bureau={item.bureauName}
                                timestamp={item.filedAt}
                                tone={
                                  item.bureau === "zurich"
                                    ? "navy"
                                    : item.bureau === "lisbon"
                                      ? "ochre"
                                      : "forest"
                                }
                              />
                              <div className="leading-[1.35] font-semibold">
                                {isZh ? item.title.zh : item.title.en}
                              </div>
                              <div
                                style={{ color: "var(--mnc-ink-muted)" }}
                                className="text-[11.5px]"
                              >
                                {isZh ? item.correspondent.zh : item.correspondent.en}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span
                              style={{ color: "var(--mnc-ink-secondary)" }}
                              className="text-[12px]"
                            >
                              {isZh ? item.channel.zh : item.channel.en}
                            </span>
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <MncBadge tone={st.tone} dot={st.dot}>
                              {st.label}
                            </MncBadge>
                          </td>
                          <td className="px-3 py-3 text-right whitespace-nowrap">
                            <MncButton
                              variant={item.pressLocked ? "ink" : "default"}
                              size="sm"
                              leftIcon={
                                <MncIcon icon={item.pressLocked ? Lock : Unlock} size="xs" />
                              }
                              onClick={() => togglePressLock(item.id)}
                            >
                              {item.pressLocked
                                ? isZh
                                  ? "已锁"
                                  : "Locked"
                                : isZh
                                  ? "锁版"
                                  : "Lock"}
                            </MncButton>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Correspondent Dossier Inspector */}
          <aside className="min-w-0 lg:col-span-4">
            {selected ? (
              <div
                key={selected.id}
                style={{
                  backgroundColor: "var(--mnc-surface-card)",
                  borderColor: "var(--mnc-border)",
                  borderTopColor: "var(--mnc-primary)",
                }}
                className="mnc-panel-in space-y-4 border border-t-2 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <MncBadge tone="ochre" solid>
                    {selected.issue} · {selected.folioCode}
                  </MncBadge>
                  <span
                    style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                    className="mnc-tabular text-[11px]"
                  >
                    {selected.filedAt}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <MncBureauStamp bureau={selected.bureauName} tone="navy" />
                  <h2 className="mnc-headline text-[19px] font-bold">
                    {isZh ? selected.title.zh : selected.title.en}
                  </h2>
                  <div style={{ color: "var(--mnc-ink-muted)" }} className="text-[12px]">
                    {isZh ? "驻外记者：" : "Correspondent: "}
                    <span style={{ color: "var(--mnc-ink)" }} className="font-semibold">
                      {isZh ? selected.correspondent.zh : selected.correspondent.en}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--mnc-surface)",
                    borderColor: "var(--mnc-border)",
                  }}
                  className="space-y-1 border p-3"
                >
                  <div
                    style={{ color: "var(--mnc-primary-ink)" }}
                    className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.09em] uppercase"
                  >
                    <MncIcon icon={FileText} size="xs" />
                    <span>{isZh ? "总编室审稿纪要" : "COPY DESK NOTE"}</span>
                  </div>
                  <p
                    style={{ color: "var(--mnc-ink-secondary)" }}
                    className="text-[12.5px] leading-[1.6]"
                  >
                    {isZh ? selected.editorNote.zh : selected.editorNote.en}
                  </p>
                </div>

                <div style={{ borderTopColor: "var(--mnc-border)" }} className="border-t pt-3">
                  <MncSwitch
                    label={isZh ? "锁定付印校样" : "Press-Lock Print Plate"}
                    description={
                      isZh
                        ? "锁定后将冻结页面排版并向苏黎世印厂同步终稿 PDF。"
                        : "Freezes page geometry and dispatches final press plates to Zurich printer."
                    }
                    checked={selected.pressLocked}
                    onChange={() => togglePressLock(selected.id)}
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <MncButton
                    variant="crimson"
                    size="sm"
                    className="flex-1"
                    leftIcon={<MncIcon icon={Radio} size="xs" />}
                    onClick={() =>
                      setStatusBanner(
                        isZh
                          ? `已将《${selected.title.zh}》推送至 Meridian Radio 24 午间提要队列。`
                          : `Queued "${selected.title.en}" for Meridian Radio 24 midday bulletin.`
                      )
                    }
                  >
                    {isZh ? "同步广播提要" : "Cue Radio Desk"}
                  </MncButton>
                  <MncButton
                    variant="default"
                    size="sm"
                    leftIcon={<MncIcon icon={CheckCircle2} size="xs" />}
                    onClick={() =>
                      setStatusBanner(
                        isZh
                          ? `已签发 ${selected.bureauName} 分社事实核查回执。`
                          : `Signed fact-check clearance for ${selected.bureauName} bureau.`
                      )
                    }
                  >
                    {isZh ? "签发核查" : "Approve"}
                  </MncButton>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
