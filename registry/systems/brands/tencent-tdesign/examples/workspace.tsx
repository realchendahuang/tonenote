import {
  CheckCircle2,
  PauseCircle,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import {
  TdsBanner,
  TdsButton,
  TdsCard,
  TdsHeadMenu,
  TdsSwitch,
  TdsTag,
  type TdsTone,
} from "../primitives";

type PlatformType = "web" | "mini" | "ios" | "android";
type ReleaseState = "live" | "canary" | "paused";

interface ServiceRelease {
  id: string;
  name: { zh: string; en: string };
  platform: PlatformType;
  version: string;
  rolloutPct: number;
  state: ReleaseState;
  owner: string;
}

const INITIAL_RELEASES: ServiceRelease[] = [
  {
    id: "SVC-801",
    name: { zh: "港湾统一支付收银台", en: "Harbor Unified Checkout" },
    platform: "mini",
    version: "v3.14.2",
    rolloutPct: 100,
    state: "live",
    owner: "Wei Jun",
  },
  {
    id: "SVC-804",
    name: { zh: "企业组织架构同步控制台", en: "Org Directory Sync Console" },
    platform: "web",
    version: "v2.9.0-rc3",
    rolloutPct: 60,
    state: "canary",
    owner: "Mei Lin",
  },
  {
    id: "SVC-809",
    name: { zh: "现场巡检扫码工单包", en: "Field Audit Scan Package" },
    platform: "mini",
    version: "v1.18.4",
    rolloutPct: 35,
    state: "canary",
    owner: "Chen Lei",
  },
  {
    id: "SVC-812",
    name: { zh: "移动端即时消息推送网关", en: "Mobile Push Relay SDK" },
    platform: "ios",
    version: "v5.2.1",
    rolloutPct: 100,
    state: "live",
    owner: "Sora T.",
  },
  {
    id: "SVC-815",
    name: { zh: "离线审批缓存同步服务", en: "Offline Approval Sync Worker" },
    platform: "android",
    version: "v4.0.8",
    rolloutPct: 15,
    state: "paused",
    owner: "Zhou Ming",
  },
];

export default function TdsWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [releases, setReleases] = React.useState<ServiceRelease[]>(INITIAL_RELEASES);
  const [platformFilter, setPlatformFilter] = React.useState<"all" | PlatformType>("all");
  const [query, setQuery] = React.useState("");
  const [autoPromote, setAutoPromote] = React.useState(true);
  const [activeId, setActiveId] = React.useState<string>(INITIAL_RELEASES[1].id);
  const [creating, setCreating] = React.useState(false);
  const [newName, setNewName] = React.useState("");
  const [notice, setNotice] = React.useState<string | null>(null);

  const visible = releases.filter((r) => {
    const matchPlatform = platformFilter === "all" || r.platform === platformFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.name.zh.toLowerCase().includes(q) ||
      r.name.en.toLowerCase().includes(q) ||
      r.version.toLowerCase().includes(q);
    return matchPlatform && matchQuery;
  });

  const selected = releases.find((r) => r.id === activeId) ?? releases[0];

  const stepCanary = (id: string, nextPct: number, nextState: ReleaseState, msg: string) => {
    setReleases((prev) =>
      prev.map((r) => (r.id === id ? { ...r, rolloutPct: nextPct, state: nextState } : r))
    );
    setNotice(msg);
  };

  const handleAddRelease = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = `SVC-${816 + releases.length}`;
    const created: ServiceRelease = {
      id,
      name: { zh: newName.trim(), en: newName.trim() },
      platform: "mini",
      version: "v1.0.0-rc1",
      rolloutPct: 10,
      state: "canary",
      owner: "Wei Jun",
    };
    setReleases((prev) => [created, ...prev]);
    setActiveId(id);
    setNewName("");
    setCreating(false);
    setNotice(
      isZh ? `已创建小程序灰度发布单 ${id}（10% 流量）` : `Created canary batch ${id} (10%)`
    );
  };

  const stateTag = (state: ReleaseState): { label: string; tone: TdsTone } => {
    if (state === "live") return { label: isZh ? "全量在线" : "Live 100%", tone: "success" };
    if (state === "canary") return { label: isZh ? "灰度放量" : "Canary", tone: "brand" };
    return { label: isZh ? "已暂停" : "Paused", tone: "warning" };
  };

  const platformLabels: Record<PlatformType, string> = {
    web: "Web",
    mini: isZh ? "小程序" : "Mini-App",
    ios: "iOS",
    android: "Android",
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <TdsHeadMenu
        locale={locale}
        active="releases"
        rightSlot={
          <TdsButton variant="base" size="sm" onClick={() => setCreating((v) => !v)}>
            <Plus size={13} />
            <span>{isZh ? "新建发布单" : "New Batch"}</span>
          </TdsButton>
        }
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
        {notice ? (
          <TdsBanner
            tone="success"
            title={isZh ? "发布状态已更新" : "Rollout Updated"}
            message={notice}
          />
        ) : null}

        {/* Filter Toolbar */}
        <TdsCard className="space-y-4 p-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="relative min-w-0 lg:col-span-5">
              <Search
                size={14}
                style={{ color: "var(--tds-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "按服务 ID、名称或版本号检索…" : "Search service ID, name, or version…"
                }
                style={{
                  backgroundColor: "var(--tds-bg-container)",
                  color: "var(--tds-ink)",
                  borderColor: "var(--tds-border)",
                  borderRadius: "var(--tds-radius-sm)",
                }}
                className="tds-ctrl tds-focus w-full border py-1.5 pr-3 pl-8 text-sm placeholder:text-[var(--tds-ink-muted)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 lg:col-span-4">
              {(["all", "web", "mini", "ios", "android"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatformFilter(p)}
                  style={{
                    backgroundColor:
                      platformFilter === p ? "var(--tds-brand)" : "var(--tds-bg-component)",
                    color:
                      platformFilter === p ? "var(--tds-ink-on-brand)" : "var(--tds-ink-secondary)",
                    borderRadius: "var(--tds-radius-sm)",
                  }}
                  className="tds-ctrl tds-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
                >
                  {p === "all" ? (isZh ? "全部终端" : "All") : platformLabels[p]}
                </button>
              ))}
            </div>

            <div className="border-t border-[var(--tds-stroke)] pt-2 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
              <TdsSwitch
                checked={autoPromote}
                onChange={setAutoPromote}
                label={isZh ? "自动推进灰度" : "Auto-promote canary"}
              />
            </div>
          </div>

          {creating ? (
            <form
              onSubmit={handleAddRelease}
              className="flex flex-wrap items-center gap-2 border-t border-[var(--tds-stroke)] pt-3"
            >
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={
                  isZh
                    ? "输入发布服务名称，例如：访客预约小程序 v2.3…"
                    : "Enter release service name…"
                }
                style={{
                  backgroundColor: "var(--tds-bg-container)",
                  color: "var(--tds-ink)",
                  borderColor: "var(--tds-border)",
                  borderRadius: "var(--tds-radius-sm)",
                }}
                className="tds-ctrl tds-focus min-w-[220px] flex-1 border px-3 py-1.5 text-xs"
              />
              <TdsButton type="submit" variant="base" size="sm">
                {isZh ? "开启 10% 灰度" : "Start 10% Canary"}
              </TdsButton>
              <TdsButton variant="outline" size="sm" onClick={() => setCreating(false)}>
                {isZh ? "取消" : "Cancel"}
              </TdsButton>
            </form>
          ) : null}
        </TdsCard>

        {/* Table + Checklist Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TdsCard className="overflow-hidden lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <SlidersHorizontal size={13} style={{ color: "var(--tds-brand-ink)" }} />
                <span>
                  {isZh
                    ? `发布批次 (${visible.length}/${releases.length})`
                    : `Release Batches (${visible.length}/${releases.length})`}
                </span>
              </span>
              <span className="text-[var(--tds-ink-muted)]">
                {autoPromote
                  ? isZh
                    ? "自动监控已启用"
                    : "Auto guard on"
                  : isZh
                    ? "人工确认模式"
                    : "Manual gate"}
              </span>
            </div>

            {visible.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
                <div className="text-sm font-semibold">
                  {isZh
                    ? "当前终端筛选下暂无发布记录"
                    : "No release records match the current filters"}
                </div>
                <p className="text-xs text-[var(--tds-ink-muted)]">
                  {isZh
                    ? "重置搜索词与终端标签以恢复列表。"
                    : "Reset search and terminal filters to restore all rows."}
                </p>
                <TdsButton
                  variant="base"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setPlatformFilter("all");
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
                </TdsButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--tds-bg-secondary)",
                        borderColor: "var(--tds-stroke)",
                      }}
                      className="border-b text-[11px] font-semibold text-[var(--tds-ink-muted)]"
                    >
                      <th className="px-4 py-2.5">{isZh ? "服务与版本" : "Service / Version"}</th>
                      <th className="px-3 py-2.5">{isZh ? "终端" : "Terminal"}</th>
                      <th className="px-3 py-2.5">{isZh ? "灰度进度" : "Rollout"}</th>
                      <th className="px-4 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tds-stroke)]">
                    {visible.map((row) => {
                      const isRowActive = row.id === selected.id;
                      const st = stateTag(row.state);
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setActiveId(row.id)}
                          style={{
                            backgroundColor: isRowActive
                              ? "var(--tds-brand-soft)"
                              : "var(--tds-bg-container)",
                          }}
                          className="tds-ctrl cursor-pointer"
                        >
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[var(--tds-ink)]">
                              {row.name[locale]}
                            </div>
                            <div
                              style={{ fontFamily: "var(--tds-font-mono)" }}
                              className="tds-tabular text-[11px] text-[var(--tds-ink-muted)]"
                            >
                              {row.id} · {row.version} · {row.owner}
                            </div>
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <TdsTag tone="neutral">{platformLabels[row.platform]}</TdsTag>
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-2">
                              <div
                                style={{
                                  backgroundColor: "var(--tds-bg-component)",
                                  borderRadius: "var(--tds-radius-pill)",
                                }}
                                className="h-1.5 w-20 overflow-hidden"
                              >
                                <div
                                  style={{
                                    backgroundColor:
                                      row.state === "paused"
                                        ? "var(--tds-warning)"
                                        : "var(--tds-brand)",
                                    width: `${row.rolloutPct}%`,
                                  }}
                                  className="h-full"
                                />
                              </div>
                              <span
                                style={{ fontFamily: "var(--tds-font-mono)" }}
                                className="tds-tabular text-xs font-medium"
                              >
                                {row.rolloutPct}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <TdsTag tone={st.tone}>{st.label}</TdsTag>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </TdsCard>

          {/* Side Deployment Checklist & Staged Canary Controls */}
          <TdsCard className="space-y-4 p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
              <div>
                <div
                  style={{ fontFamily: "var(--tds-font-mono)" }}
                  className="text-xs font-semibold text-[var(--tds-brand-ink)]"
                >
                  {selected.id} · {selected.version}
                </div>
                <div className="text-sm font-bold">{selected.name[locale]}</div>
              </div>
              <TdsTag tone={stateTag(selected.state).tone}>{stateTag(selected.state).label}</TdsTag>
            </div>

            <div className="space-y-2.5 text-xs text-[var(--tds-ink-secondary)]">
              {[
                {
                  zh: "支付与回调签名验签回归通过",
                  en: "Payment & callback signature suite passed",
                },
                {
                  zh: "主包与分包体积校验 (< 1.6 MB)",
                  en: "Primary & sub-package bundle check (< 1.6 MB)",
                },
                {
                  zh: "灰度崩溃率 0.01%（低于 0.05% 阈值）",
                  en: "Canary crash rate 0.01% (< 0.05% ceiling)",
                },
              ].map((item) => (
                <div key={item.en} className="flex items-start gap-2">
                  <CheckCircle2
                    size={14}
                    style={{ color: "var(--tds-success-ink)" }}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{isZh ? item.zh : item.en}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--tds-stroke)] pt-3">
              <div className="grid grid-cols-2 gap-2">
                <TdsButton
                  variant="outline"
                  size="sm"
                  disabled={selected.rolloutPct >= 100}
                  onClick={() => {
                    const next = Math.min(100, selected.rolloutPct + 20);
                    stepCanary(
                      selected.id,
                      next,
                      next === 100 ? "live" : "canary",
                      isZh
                        ? `${selected.id} 灰度流量已提升至 ${next}%`
                        : `${selected.id} canary stepped to ${next}%`
                    );
                  }}
                >
                  <span>+20% {isZh ? "放量" : "Step"}</span>
                </TdsButton>
                <TdsButton
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    stepCanary(
                      selected.id,
                      selected.rolloutPct,
                      "paused",
                      isZh ? `已暂停 ${selected.id} 放量观察` : `Paused rollout for ${selected.id}`
                    )
                  }
                >
                  <PauseCircle size={12} />
                  <span>{isZh ? "暂停" : "Pause"}</span>
                </TdsButton>
              </div>
              <TdsButton
                variant="base"
                size="md"
                className="w-full"
                disabled={selected.state === "live"}
                onClick={() =>
                  stepCanary(
                    selected.id,
                    100,
                    "live",
                    isZh
                      ? `${selected.id} 已完成 100% 全量发布`
                      : `${selected.id} promoted to 100% live`
                  )
                }
              >
                {selected.state === "live"
                  ? isZh
                    ? "已完成 100% 全量放量"
                    : "Already 100% Live"
                  : isZh
                    ? "一键推进至 100% 全量"
                    : "Promote to 100% Live"}
              </TdsButton>
            </div>
          </TdsCard>
        </div>
      </main>
    </div>
  );
}
