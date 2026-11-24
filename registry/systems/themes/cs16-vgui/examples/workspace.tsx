import {
  Copy,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Shield,
  Users,
  Wifi,
} from "lucide-react";
import * as React from "react";
import {
  VguiBadge,
  VguiButton,
  VguiCheckbox,
  VguiDialog,
  VguiIcon,
  VguiInput,
  VguiTabs,
  VguiWell,
  type VguiLocale,
} from "../primitives";

type BrowserTab = "internet" | "favorites" | "lan";
type SortField = "ping" | "players" | "name";

interface ServerRecord {
  id: string;
  tab: BrowserTab;
  name: string;
  map: string;
  players: number;
  maxPlayers: number;
  ping: number;
  ip: string;
  secure: boolean;
  roundTime: string;
  roster: Array<{ callsign: string; score: number; time: string }>;
}

const SERVERS: ServerRecord[] = [
  {
    id: "s1",
    tab: "internet",
    name: "[CN-East] Foundry 24/7 Tactical",
    map: "de_foundry",
    players: 14,
    maxPlayers: 16,
    ping: 14,
    ip: "103.42.88.12:27015",
    secure: true,
    roundTime: "01:42",
    roster: [
      { callsign: "OPS-Kestrel", score: 18, time: "24m" },
      { callsign: "Mako_99", score: 15, time: "19m" },
      { callsign: "VektorZero", score: 11, time: "31m" },
    ],
  },
  {
    id: "s2",
    tab: "internet",
    name: "[SH-02] Depot Classic 5v5",
    map: "cs_depot",
    players: 10,
    maxPlayers: 10,
    ping: 19,
    ip: "118.24.64.51:27015",
    secure: true,
    roundTime: "00:54",
    roster: [
      { callsign: "IronSights", score: 22, time: "41m" },
      { callsign: "ChalkLine", score: 14, time: "22m" },
    ],
  },
  {
    id: "s3",
    tab: "internet",
    name: "[HK-04] Harbor Retake Fast",
    map: "de_harbor",
    players: 8,
    maxPlayers: 12,
    ping: 38,
    ip: "45.118.20.77:27016",
    secure: true,
    roundTime: "01:15",
    roster: [
      { callsign: "TangoEcho", score: 16, time: "17m" },
      { callsign: "DeltaSix", score: 13, time: "12m" },
    ],
  },
  {
    id: "s4",
    tab: "internet",
    name: "[SG-09] Courtyard Warmup FFA",
    map: "fy_courtyard",
    players: 6,
    maxPlayers: 16,
    ping: 72,
    ip: "172.104.92.14:27015",
    secure: false,
    roundTime: "03:20",
    roster: [{ callsign: "PracticeBot_01", score: 9, time: "08m" }],
  },
  {
    id: "s5",
    tab: "lan",
    name: "[LAN-01] Studio Basement Match",
    map: "de_foundry",
    players: 8,
    maxPlayers: 10,
    ping: 3,
    ip: "192.168.1.18:27015",
    secure: true,
    roundTime: "01:28",
    roster: [
      { callsign: "HOST-Lin", score: 19, time: "35m" },
      { callsign: "LanGhost", score: 17, time: "35m" },
    ],
  },
  {
    id: "s6",
    tab: "lan",
    name: "[LAN-02] Lab Lunchtime Depot",
    map: "cs_depot",
    players: 0,
    maxPlayers: 16,
    ping: 2,
    ip: "192.168.1.42:27015",
    secure: true,
    roundTime: "00:00",
    roster: [],
  },
  {
    id: "s7",
    tab: "favorites",
    name: "[SQUAD-HQ] Nightly Scrim Node",
    map: "de_foundry",
    players: 9,
    maxPlayers: 10,
    ping: 12,
    ip: "10.0.4.16:27015",
    secure: true,
    roundTime: "01:05",
    roster: [
      { callsign: "SquadLead", score: 21, time: "28m" },
      { callsign: "SmokeMid", score: 16, time: "28m" },
    ],
  },
];

export default function Cs16VguiWorkspace({ locale = "zh" }: { locale?: VguiLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<BrowserTab>("internet");
  const [mapQuery, setMapQuery] = React.useState("");
  const [notFullOnly, setNotFullOnly] = React.useState(false);
  const [hasUsersOnly, setHasUsersOnly] = React.useState(false);
  const [lowPingOnly, setLowPingOnly] = React.useState(false);
  const [secureOnly, setSecureOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortField>("ping");
  const [selectedId, setSelectedId] = React.useState("s1");
  const [refreshing, setRefreshing] = React.useState(false);
  const [feedback, setFeedback] = React.useState(
    isZh
      ? "选择任意房间查看战员名单，或使用过滤条件测试空列表一键复位。"
      : "Select a server to inspect its live player roster, or test filters for empty-state recovery."
  );

  React.useEffect(() => {
    setFeedback(
      isZh
        ? "选择任意房间查看战员名单，或使用过滤条件测试空列表一键复位。"
        : "Select a server to inspect its live player roster, or test filters for empty-state recovery."
    );
  }, [isZh]);

  const filtered = React.useMemo(() => {
    const q = mapQuery.trim().toLowerCase();
    return SERVERS.filter((s) => {
      if (s.tab !== tab) return false;
      if (q && !s.map.toLowerCase().includes(q) && !s.name.toLowerCase().includes(q)) return false;
      if (notFullOnly && s.players >= s.maxPlayers) return false;
      if (hasUsersOnly && s.players === 0) return false;
      if (lowPingOnly && s.ping >= 50) return false;
      if (secureOnly && !s.secure) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "ping") return a.ping - b.ping;
      if (sortBy === "players") return b.players - a.players;
      return a.name.localeCompare(b.name);
    });
  }, [tab, mapQuery, notFullOnly, hasUsersOnly, lowPingOnly, secureOnly, sortBy]);

  const selectedServer = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const clearFilters = () => {
    setMapQuery("");
    setNotFullOnly(false);
    setHasUsersOnly(false);
    setLowPingOnly(false);
    setSecureOnly(false);
    setFeedback(
      isZh
        ? "已清空所有过滤条件并恢复服务器列表。"
        : "All filters cleared and server list restored."
    );
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setFeedback(
        isZh
          ? `列表刷新完成：${filtered.length} 个活动节点响应正常。`
          : `Refresh complete: ${filtered.length} responsive servers updated.`
      );
    }, 550);
  };

  return (
    <div className="vgu-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <VguiDialog
          title={isZh ? "服务器浏览器 · FIND SERVERS" : "SERVER BROWSER · PING TABLE"}
          statusRight={`${filtered.length} ${isZh ? "台可用" : "FOUND"}`}
        >
          <div className="space-y-4">
            {/* Dialog Tabs & Sort Switch */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <VguiTabs
                activeId={tab}
                onChange={(id) => setTab(id as BrowserTab)}
                items={[
                  { id: "internet", label: isZh ? "互联网 Internet" : "Internet", count: 4 },
                  { id: "lan", label: isZh ? "局域网 LAN" : "LAN", count: 2 },
                  { id: "favorites", label: isZh ? "收藏 Favorites" : "Favorites", count: 1 },
                ]}
              />
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[var(--vgu-ink-muted)]">{isZh ? "排序：" : "Sort:"}</span>
                {(
                  [
                    { id: "ping", label: isZh ? "延迟" : "Ping" },
                    { id: "players", label: isZh ? "人数" : "Players" },
                    { id: "name", label: isZh ? "名称" : "Name" },
                  ] as const
                ).map((opt) => (
                  <VguiButton
                    key={opt.id}
                    size="sm"
                    variant={sortBy === opt.id ? "primary" : "default"}
                    onClick={() => setSortBy(opt.id)}
                  >
                    {opt.label}
                  </VguiButton>
                ))}
              </div>
            </div>

            {/* Filter Strip */}
            <VguiWell deep className="space-y-3 p-3">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
                <div className="min-w-0 md:col-span-5">
                  <VguiInput
                    mono
                    label={isZh ? "地图或节点名称过滤" : "MAP / SERVER FILTER"}
                    placeholder={
                      isZh ? "输入 de_foundry 或空匹配词测试" : "e.g. de_foundry or test empty"
                    }
                    value={mapQuery}
                    onChange={(e) => setMapQuery(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5 md:col-span-5">
                  <VguiCheckbox
                    checked={notFullOnly}
                    onChange={setNotFullOnly}
                    label={isZh ? "未满员" : "Not Full"}
                  />
                  <VguiCheckbox
                    checked={hasUsersOnly}
                    onChange={setHasUsersOnly}
                    label={isZh ? "有在线玩家" : "Has Players"}
                  />
                  <VguiCheckbox
                    checked={lowPingOnly}
                    onChange={setLowPingOnly}
                    label={isZh ? "延迟 < 50ms" : "Ping < 50ms"}
                  />
                  <VguiCheckbox
                    checked={secureOnly}
                    onChange={setSecureOnly}
                    label={isZh ? "反作弊保护" : "Secure Only"}
                  />
                </div>
                <div className="flex flex-wrap gap-2 md:col-span-2 md:justify-end">
                  <VguiButton
                    size="sm"
                    variant="default"
                    onClick={() => setMapQuery("de_unknown_99")}
                  >
                    <VguiIcon icon={Search} size="xs" />
                    <span>{isZh ? "模拟空态" : "Test Empty"}</span>
                  </VguiButton>
                </div>
              </div>
            </VguiWell>

            {/* Main Table + Right Inspector */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <VguiWell className="min-h-[260px] overflow-x-auto">
                  {filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
                      <VguiIcon icon={Server} size="lg" className="text-[var(--vgu-gold-ink)]" />
                      <div className="text-sm font-bold text-[var(--vgu-gold-ink)]">
                        {isZh
                          ? "未找到符合过滤条件的服务器节点"
                          : "No servers matched your active browser filters"}
                      </div>
                      <p className="max-w-md text-xs text-[var(--vgu-ink-muted)]">
                        {isZh
                          ? `当前筛选条件（${mapQuery || tab.toUpperCase()}）返回 0 条结果。清空过滤器或重新刷新子网即可恢复。`
                          : `Filter (${mapQuery || tab.toUpperCase()}) returned 0 nodes. Clear filters or refresh the subnet list to recover.`}
                      </p>
                      <div className="flex flex-wrap justify-center gap-2 pt-1">
                        <VguiButton variant="primary" size="sm" onClick={clearFilters}>
                          <VguiIcon icon={RotateCcw} size="xs" />
                          <span>{isZh ? "清空所有过滤条件" : "Clear All Filters"}</span>
                        </VguiButton>
                        <VguiButton variant="default" size="sm" onClick={handleRefresh}>
                          <VguiIcon icon={RefreshCw} size="xs" />
                          <span>{isZh ? "刷新列表" : "Quick Refresh"}</span>
                        </VguiButton>
                      </div>
                    </div>
                  ) : (
                    <table className="vgu-mono w-full min-w-[360px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--vgu-surface-alt)",
                            borderColor: "var(--vgu-bevel-dark)",
                          }}
                          className="border-b text-[11px] text-[var(--vgu-gold-ink)]"
                        >
                          <th className="px-2.5 py-2 font-semibold">
                            {isZh ? "服务器名称" : "SERVERS"}
                          </th>
                          <th className="px-2.5 py-2 font-semibold">{isZh ? "地图" : "MAP"}</th>
                          <th className="px-2.5 py-2 font-semibold">{isZh ? "人数" : "PLAYERS"}</th>
                          <th className="px-2.5 py-2 text-right font-semibold">
                            {isZh ? "延迟" : "LATENCY"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((srv, idx) => {
                          const isSelected = selectedServer?.id === srv.id;
                          const pingColor =
                            srv.ping <= 25
                              ? "var(--vgu-green)"
                              : srv.ping <= 50
                                ? "var(--vgu-amber)"
                                : "var(--vgu-danger)";
                          return (
                            <tr
                              key={srv.id}
                              onClick={() => setSelectedId(srv.id)}
                              style={{
                                backgroundColor: isSelected
                                  ? "var(--vgu-row-selected)"
                                  : idx % 2 === 1
                                    ? "var(--vgu-row-alt)"
                                    : "transparent",
                              }}
                              className="cursor-pointer border-b border-[var(--vgu-bevel-dark)]"
                            >
                              <td className="px-2.5 py-2 font-sans font-semibold text-[var(--vgu-ink)]">
                                <button
                                  type="button"
                                  onClick={() => setSelectedId(srv.id)}
                                  className="inline-flex cursor-pointer items-center gap-1.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--vgu-gold)]"
                                >
                                  {srv.secure ? (
                                    <VguiIcon
                                      icon={Shield}
                                      size="xs"
                                      className="text-[var(--vgu-green)]"
                                    />
                                  ) : null}
                                  <span>{srv.name}</span>
                                </button>
                              </td>
                              <td className="px-2.5 py-2 text-[var(--vgu-ink-secondary)]">
                                {srv.map}
                              </td>
                              <td className="px-2.5 py-2 text-[var(--vgu-ink-muted)]">
                                {srv.players}/{srv.maxPlayers}
                              </td>
                              <td
                                style={{ color: pingColor }}
                                className="px-2.5 py-2 text-right font-bold"
                              >
                                {srv.ping} ms
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </VguiWell>
              </div>

              {/* Right Server Info & Live Player Roster */}
              <div className="min-w-0 lg:col-span-4">
                <VguiWell deep className="flex h-full flex-col justify-between gap-4 p-3">
                  {selectedServer ? (
                    <>
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold text-[var(--vgu-gold-ink)]">
                              {selectedServer.name}
                            </div>
                            <div className="vgu-mono mt-0.5 text-[11px] text-[var(--vgu-ink-muted)]">
                              {selectedServer.ip}
                            </div>
                          </div>
                          <VguiBadge tone={selectedServer.ping <= 25 ? "green" : "amber"}>
                            <VguiIcon icon={Wifi} size="xs" />
                            <span>{selectedServer.ping} ms</span>
                          </VguiBadge>
                        </div>

                        <div className="vgu-mono grid grid-cols-2 gap-2 text-[11px]">
                          <div
                            style={{ backgroundColor: "var(--vgu-well)" }}
                            className="vgu-bevel-sunken p-2"
                          >
                            <div className="text-[10px] text-[var(--vgu-ink-muted)]">MAP</div>
                            <div className="font-bold text-[var(--vgu-ink)]">
                              {selectedServer.map}
                            </div>
                          </div>
                          <div
                            style={{ backgroundColor: "var(--vgu-well)" }}
                            className="vgu-bevel-sunken p-2"
                          >
                            <div className="text-[10px] text-[var(--vgu-ink-muted)]">ROUND</div>
                            <div className="font-bold text-[var(--vgu-ink)]">
                              {selectedServer.roundTime}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--vgu-ink-secondary)]">
                            <VguiIcon icon={Users} size="xs" />
                            <span>
                              {isZh ? "在线战员名册" : "PLAYER ROSTER"} ({selectedServer.players}/
                              {selectedServer.maxPlayers})
                            </span>
                          </div>
                          {selectedServer.roster.length === 0 ? (
                            <div className="vgu-mono py-3 text-[11px] text-[var(--vgu-ink-muted)]">
                              {isZh
                                ? "当前无在线战员（等待热身）。"
                                : "No active players (awaiting warmup)."}
                            </div>
                          ) : (
                            <div className="vgu-mono divide-y divide-[var(--vgu-bevel-dark)] border border-[var(--vgu-bevel-dark)] text-[11px]">
                              {selectedServer.roster.map((p) => (
                                <div
                                  key={p.callsign}
                                  className="flex items-center justify-between px-2 py-1"
                                >
                                  <span className="truncate font-semibold">{p.callsign}</span>
                                  <span className="text-[var(--vgu-gold-ink)]">
                                    {p.score} · {p.time}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <VguiButton
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            setFeedback(
                              isZh
                                ? `已向 ${selectedServer.ip} 发送连接请求（${selectedServer.map}）。`
                                : `Joining ${selectedServer.ip} (${selectedServer.map})...`
                            )
                          }
                        >
                          <VguiIcon icon={Play} size="xs" />
                          <span>{isZh ? "连接" : "Connect"}</span>
                        </VguiButton>
                        <VguiButton
                          variant="default"
                          size="sm"
                          onClick={() =>
                            setFeedback(
                              isZh
                                ? `已复制控制台连接指令：connect ${selectedServer.ip}`
                                : `Copied console command: connect ${selectedServer.ip}`
                            )
                          }
                        >
                          <VguiIcon icon={Copy} size="xs" />
                          <span>{isZh ? "复制 IP" : "Copy IP"}</span>
                        </VguiButton>
                      </div>
                    </>
                  ) : (
                    <div className="vgu-mono py-8 text-center text-xs text-[var(--vgu-ink-muted)]">
                      {isZh ? "未选中节点。" : "No server selected."}
                    </div>
                  )}
                </VguiWell>
              </div>
            </div>

            {/* Bottom Status & Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="vgu-mono text-xs text-[var(--vgu-ink-muted)]">{feedback}</span>
              <div className="flex flex-wrap gap-2">
                <VguiButton
                  size="sm"
                  variant="default"
                  loading={refreshing}
                  onClick={handleRefresh}
                >
                  <VguiIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "全部刷新" : "Refresh All"}</span>
                </VguiButton>
              </div>
            </div>
          </div>
        </VguiDialog>
      </div>
    </div>
  );
}
