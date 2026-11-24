import { Crosshair, Play, RefreshCw, Server, Shield, Terminal, Users, Wifi } from "lucide-react";
import * as React from "react";
import {
  VguiBadge,
  VguiButton,
  VguiDialog,
  VguiEmblemMark,
  VguiIcon,
  VguiProgressMeter,
  VguiTabs,
  VguiWell,
  type VguiLocale,
} from "../primitives";

interface QuickServer {
  id: string;
  tab: "internet" | "lan" | "favorites";
  name: string;
  map: string;
  players: string;
  ping: number;
  ip: string;
  secure: boolean;
}

const QUICK_SERVERS: QuickServer[] = [
  {
    id: "lan-1",
    tab: "lan",
    name: "[LAN-01] Foundry 5v5 Scrim",
    map: "de_foundry",
    players: "10 / 12",
    ping: 4,
    ip: "192.168.1.18:27015",
    secure: true,
  },
  {
    id: "lan-2",
    tab: "lan",
    name: "[LAN-04] Depot Tactical Warmup",
    map: "cs_depot",
    players: "14 / 16",
    ping: 6,
    ip: "192.168.1.42:27015",
    secure: true,
  },
  {
    id: "net-1",
    tab: "internet",
    name: "[CN-East] Foundry 24/7 Classic",
    map: "de_foundry",
    players: "14 / 16",
    ping: 14,
    ip: "103.42.88.12:27015",
    secure: true,
  },
  {
    id: "net-2",
    tab: "internet",
    name: "[HK-02] Harbor Retake #08",
    map: "de_harbor",
    players: "9 / 10",
    ping: 36,
    ip: "45.118.20.77:27016",
    secure: true,
  },
  {
    id: "net-3",
    tab: "internet",
    name: "[JP-05] Courtyard Aim Practice",
    map: "fy_courtyard",
    players: "12 / 16",
    ping: 58,
    ip: "172.104.92.14:27015",
    secure: false,
  },
  {
    id: "fav-1",
    tab: "favorites",
    name: "[SQUAD-HQ] Nightly Match Server",
    map: "de_foundry",
    players: "8 / 10",
    ping: 12,
    ip: "10.0.4.16:27015",
    secure: true,
  },
];

export default function Cs16VguiLanding({ locale = "zh" }: { locale?: VguiLocale }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState("find");
  const [serverTab, setServerTab] = React.useState<"internet" | "lan" | "favorites">("internet");
  const [selectedServerId, setSelectedServerId] = React.useState("net-1");
  const [connecting, setConnecting] = React.useState(false);
  const [connectedLog, setConnectedLog] = React.useState<string | null>(null);

  const visibleServers = QUICK_SERVERS.filter((s) => s.tab === serverTab);
  const activeServer =
    visibleServers.find((s) => s.id === selectedServerId) ?? visibleServers[0] ?? QUICK_SERVERS[0];

  const handleConnect = () => {
    setConnecting(true);
    setConnectedLog(null);
    window.setTimeout(() => {
      setConnecting(false);
      setConnectedLog(
        isZh
          ? `已接入 ${activeServer.name} (${activeServer.ip}) · 地图 ${activeServer.map} · 延迟 ${activeServer.ping} ms`
          : `CONNECTED TO ${activeServer.name} (${activeServer.ip}) · ${activeServer.map} · ${activeServer.ping} ms`
      );
    }, 650);
  };

  return (
    <div className="vgu-root flex min-h-full w-full flex-col overflow-x-hidden">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
        {/* Top Lobby Identity Bar */}
        <div
          style={{
            backgroundColor: "var(--vgu-surface-alt)",
          }}
          className="vgu-bevel-raised flex flex-wrap items-center justify-between gap-3 px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <VguiEmblemMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="vgu-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--vgu-gold-ink)] uppercase">
                LAN-OPS 1.6 · VGUI PROTOCOL 48
              </div>
              <h1 className="truncate text-sm font-bold tracking-[0.04em] sm:text-base">
                {isZh ? "局域网战术大厅 (LAN-OPS 1.6)" : "LAN-OPS 1.6 Tactical Operations Lobby"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <VguiBadge tone="green">
              <VguiIcon icon={Wifi} size="xs" />
              <span>12 ms</span>
            </VguiBadge>
            <VguiBadge tone="gold">100 FPS</VguiBadge>
            <VguiBadge tone="neutral">TICK 100</VguiBadge>
          </div>
        </div>

        {/* Classic Main Menu Column + Floating VGUI Find Servers Dialog */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Classic Main Command Menu */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-4">
            <VguiDialog title={isZh ? "主指令菜单" : "MAIN COMMAND MENU"} statusRight="V1.6">
              <div className="space-y-2">
                {[
                  { id: "new", label: isZh ? "创建局域网对战 (New Game)" : "New LAN Game" },
                  { id: "find", label: isZh ? "浏览服务器 (Find Servers)" : "Find Servers" },
                  { id: "loadout", label: isZh ? "预设战术配装 (Buy Script)" : "Loadout Presets" },
                  { id: "options", label: isZh ? "准星与参数设定 (Options)" : "Options" },
                ].map((item) => {
                  const selected = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      style={{
                        backgroundColor: selected ? "var(--vgu-well)" : "var(--vgu-surface-alt)",
                        color: selected ? "var(--vgu-gold-ink)" : "var(--vgu-ink)",
                      }}
                      className={`${
                        selected ? "vgu-bevel-sunken" : "vgu-btn"
                      } flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vgu-gold)]`}
                    >
                      <span>{item.label}</span>
                      <span className="vgu-mono text-[10px] opacity-75">{selected ? "▸" : ""}</span>
                    </button>
                  );
                })}
              </div>

              <VguiWell deep className="mt-4 space-y-2 p-3 text-xs">
                <div className="vgu-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--vgu-gold-ink)] uppercase">
                  {isZh ? "当前大厅公告 · MOTD" : "SERVER MOTD BRIEFING"}
                </div>
                <p className="leading-relaxed text-[var(--vgu-ink-secondary)]">
                  {isZh
                    ? "欢迎回到 2000 年代军绿斜面战术大厅：零圆角、1px 金属倒角与黄铜高亮标签。选择右侧房间即可一键连接。"
                    : "Welcome to the 2000s olive-khaki tactical lobby: strict 0px corners, 1px metal bevels, and brass-gold headers. Select a server to join instantly."}
                </p>
              </VguiWell>
            </VguiDialog>

            <VguiDialog title={isZh ? "本地节点负载" : "LOCAL SUBNET TELEMETRY"}>
              <div className="space-y-3">
                <VguiProgressMeter
                  value={84}
                  label={isZh ? "局域网带宽余量" : "LAN BANDWIDTH HEADROOM"}
                  tone="green"
                />
                <VguiProgressMeter
                  value={62}
                  label={isZh ? "当前在线战员容量" : "ACTIVE SQUAD CAPACITY"}
                  tone="gold"
                />
              </div>
            </VguiDialog>
          </div>

          {/* Right Floating VGUI Find Servers Quick-Connect Dialog */}
          <div className="min-w-0 lg:col-span-8">
            <VguiDialog
              title={isZh ? "服务器快速大厅 · SERVERS" : "FIND SERVERS · QUICK LOBBY"}
              statusRight={`${visibleServers.length} ${isZh ? "节点" : "NODES"}`}
            >
              <div className="space-y-3">
                <VguiTabs
                  activeId={serverTab}
                  onChange={(id) => {
                    const next = id as "internet" | "lan" | "favorites";
                    setServerTab(next);
                    const first = QUICK_SERVERS.find((s) => s.tab === next);
                    if (first) setSelectedServerId(first.id);
                  }}
                  items={[
                    { id: "internet", label: isZh ? "互联网 Internet" : "Internet", count: 3 },
                    { id: "lan", label: isZh ? "局域网 LAN" : "LAN", count: 2 },
                    { id: "favorites", label: isZh ? "收藏 Favorites" : "Favorites", count: 1 },
                  ]}
                />

                <VguiWell className="overflow-x-auto">
                  <table className="vgu-mono w-full min-w-[340px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--vgu-surface-alt)",
                          borderColor: "var(--vgu-bevel-dark)",
                        }}
                        className="border-b text-[11px] text-[var(--vgu-gold-ink)]"
                      >
                        <th className="px-2.5 py-1.5 font-semibold">
                          {isZh ? "服务器" : "SERVER"}
                        </th>
                        <th className="px-2.5 py-1.5 font-semibold">{isZh ? "地图" : "MAP"}</th>
                        <th className="hidden px-2.5 py-1.5 font-semibold sm:table-cell">
                          {isZh ? "人数" : "PLAYERS"}
                        </th>
                        <th className="px-2.5 py-1.5 text-right font-semibold">
                          {isZh ? "延迟" : "PING"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleServers.map((srv, idx) => {
                        const selected = srv.id === activeServer.id;
                        const pingColor =
                          srv.ping <= 25
                            ? "var(--vgu-green)"
                            : srv.ping <= 50
                              ? "var(--vgu-amber)"
                              : "var(--vgu-danger)";
                        return (
                          <tr
                            key={srv.id}
                            onClick={() => setSelectedServerId(srv.id)}
                            style={{
                              backgroundColor: selected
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
                                onClick={() => setSelectedServerId(srv.id)}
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
                            <td className="hidden px-2.5 py-2 text-[var(--vgu-ink-muted)] sm:table-cell">
                              {srv.players}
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
                </VguiWell>

                {/* Active Server Detail Bar + Actions */}
                <VguiWell
                  deep
                  className="flex flex-wrap items-center justify-between gap-3 p-3 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="truncate font-bold text-[var(--vgu-gold-ink)]">
                      {activeServer.name}
                    </div>
                    <div className="vgu-mono text-[11px] text-[var(--vgu-ink-muted)]">
                      IP {activeServer.ip} · {activeServer.map} · {activeServer.players}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <VguiButton variant="default" size="sm" onClick={() => setConnectedLog(null)}>
                      <VguiIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "刷新列表" : "Refresh"}</span>
                    </VguiButton>
                    <VguiButton
                      variant="primary"
                      size="sm"
                      loading={connecting}
                      onClick={handleConnect}
                    >
                      <VguiIcon icon={Play} size="xs" />
                      <span>{isZh ? "连接房间" : "Connect"}</span>
                    </VguiButton>
                  </div>
                </VguiWell>

                {connectedLog ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--vgu-well)",
                      color: "var(--vgu-green)",
                    }}
                    className="vgu-bevel-sunken vgu-mono px-3 py-2 text-xs font-semibold"
                  >
                    &gt; {connectedLog}
                  </div>
                ) : null}
              </div>
            </VguiDialog>
          </div>
        </div>

        {/* 3 Core Tactical Modules */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Server,
              title: isZh ? "零延迟服务器延迟表" : "Sortable Ping Server Browser",
              desc: isZh
                ? "沉降式 #2b3126 列表井呈现地图、战员人数与毫秒级延迟分色，过滤零结果支持一键清空。"
                : "Sunken #2b3126 wells display maps, player counts, and color-graded latency with instant filter recovery.",
            },
            {
              icon: Crosshair,
              title: isZh ? "1–6 号战术装备采购窗" : "1–6 Tactical Gear Buy Menu",
              desc: isZh
                ? "$16,000 回合预算、分段方块武器属性条与一键复购，联动下方开发者控制台实时回显。"
                : "$16,000 round economy, chunky segmented stat meters, rebuy macros, and live developer console output.",
            },
            {
              icon: Terminal,
              title: isZh ? "战地手册浅色模式" : "Field Manual Light Mode",
              desc: isZh
                ? "浅色模式切换至军用卡其手册纸面（#e6e8de）与 #6e6210 哑光黄铜字色，保持同样硬朗的 1px 斜面。"
                : "Light Mode transforms metal into printed khaki field manual paper (#e6e8de) with matte #6e6210 brass ink.",
            },
          ].map((card) => (
            <VguiDialog key={card.title} title={card.title}>
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--vgu-ink-secondary)]">
                <VguiIcon
                  icon={card.icon}
                  size="md"
                  className="mt-0.5 text-[var(--vgu-gold-ink)]"
                />
                <p>{card.desc}</p>
              </div>
            </VguiDialog>
          ))}
        </div>
      </main>

      {/* Bottom Classic net_graph Telemetry Strip */}
      <footer
        style={{
          backgroundColor: "var(--vgu-surface-alt)",
          borderColor: "var(--vgu-bevel-light)",
        }}
        className="vgu-mono flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-[11px] text-[var(--vgu-ink-muted)]"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[var(--vgu-green)]">FPS: 100.0</span>
          <span>LOSS: 0%</span>
          <span>CHOKE: 0%</span>
          <span>IN: 24.8 k/s · OUT: 18.2 k/s</span>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[var(--vgu-gold-ink)]">
          <VguiIcon icon={Users} size="xs" />
          <span>LAN-OPS 1.6 · BUILD 4554</span>
        </div>
      </footer>
    </div>
  );
}
