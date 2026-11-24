import {
  Activity,
  Cpu,
  EyeOff,
  Fingerprint,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  MozButton,
  MozCard,
  MozIcon,
  MozSlabStrip,
  MozSwitch,
  MozTag,
  OpenWebCommonsMark,
} from "../primitives";

type TrackerCategory = "tracker" | "fingerprinter" | "cryptominer" | "social";

interface TrackerAuditRow {
  id: string;
  host: string;
  category: TrackerCategory;
  requests: number;
  risk: "high" | "medium";
  blocked: boolean;
  note: { zh: string; en: string };
}

const INITIAL_ROWS: TrackerAuditRow[] = [
  {
    id: "tr-1",
    host: "pixel.ad-syndicate.example",
    category: "tracker",
    requests: 19,
    risk: "high",
    blocked: true,
    note: { zh: "跨站广告画像与重定向信标", en: "Cross-site ad profile & redirect beacon" },
  },
  {
    id: "tr-2",
    host: "fp-canvas.metrics-core.example",
    category: "fingerprinter",
    requests: 8,
    risk: "high",
    blocked: true,
    note: { zh: "Canvas 与 WebGL 硬件指纹采集", en: "Canvas & WebGL hardware fingerprinting" },
  },
  {
    id: "tr-3",
    host: "embed.social-pulse.example",
    category: "social",
    requests: 12,
    risk: "medium",
    blocked: true,
    note: { zh: "社交点赞组件隐蔽读取会话 Cookie", en: "Social widget reading cross-site cookies" },
  },
  {
    id: "tr-4",
    host: "wasm-hash.idle-pool.example",
    category: "cryptominer",
    requests: 4,
    risk: "high",
    blocked: true,
    note: { zh: "后台静默 WebAssembly 算力脚本", en: "Background WebAssembly mining script" },
  },
  {
    id: "tr-5",
    host: "telemetry.click-broker.example",
    category: "tracker",
    requests: 15,
    risk: "medium",
    blocked: false,
    note: { zh: "鼠标滚动热图与表单按键采样", en: "Scroll-depth & session replay collector" },
  },
  {
    id: "tr-6",
    host: "audio-id.device-graph.example",
    category: "fingerprinter",
    requests: 6,
    risk: "high",
    blocked: true,
    note: { zh: "AudioContext 声学设备特征识别", en: "AudioContext acoustic device probing" },
  },
];

export default function MozillaProtocolWorkspaceExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<TrackerAuditRow[]>(INITIAL_ROWS);
  const [category, setCategory] = React.useState<"all" | TrackerCategory>("all");
  const [onlyAllowed, setOnlyAllowed] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [scanning, setScanning] = React.useState(false);

  const visibleRows = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      if (category !== "all" && row.category !== category) return false;
      if (onlyAllowed && row.blocked) return false;
      if (!q) return true;
      return (
        row.host.toLowerCase().includes(q) ||
        row.note.zh.toLowerCase().includes(q) ||
        row.note.en.toLowerCase().includes(q)
      );
    });
  }, [rows, category, onlyAllowed, search]);

  const blockedRows = rows.filter((r) => r.blocked);
  const blockedRequests = blockedRows.reduce((sum, r) => sum + r.requests, 0);
  const totalRequests = rows.reduce((sum, r) => sum + r.requests, 0);
  const shieldScore = totalRequests > 0 ? Math.round((blockedRequests / totalRequests) * 100) : 100;

  const toggleRow = (id: string, next: boolean) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, blocked: next } : row)));
  };

  const handleBlockAll = () => {
    setRows((prev) => prev.map((row) => ({ ...row, blocked: true })));
  };

  const handleFreshAudit = () => {
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
    }, 450);
  };

  const handleResetFilters = () => {
    setCategory("all");
    setOnlyAllowed(false);
    setSearch("");
  };

  const breakdown = [
    {
      key: "tracker",
      label: isZh ? "跨站追踪" : "Trackers",
      count: rows
        .filter((r) => r.category === "tracker" && r.blocked)
        .reduce((s, r) => s + r.requests, 0),
      color: "var(--moz-violet)",
    },
    {
      key: "fingerprinter",
      label: isZh ? "设备指纹" : "Fingerprinters",
      count: rows
        .filter((r) => r.category === "fingerprinter" && r.blocked)
        .reduce((s, r) => s + r.requests, 0),
      color: "var(--moz-coral)",
    },
    {
      key: "social",
      label: isZh ? "社交脚本" : "Social",
      count: rows
        .filter((r) => r.category === "social" && r.blocked)
        .reduce((s, r) => s + r.requests, 0),
      color: "var(--moz-blue)",
    },
    {
      key: "cryptominer",
      label: isZh ? "挖矿脚本" : "Miners",
      count: rows
        .filter((r) => r.category === "cryptominer" && r.blocked)
        .reduce((s, r) => s + r.requests, 0),
      color: "var(--moz-positive)",
    },
  ];
  const maxBar = Math.max(1, ...breakdown.map((b) => b.count));

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-canvas)",
        color: "var(--moz-ink)",
        fontFamily: "var(--moz-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Shield Console Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <OpenWebCommonsMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1 className="moz-slab-heading text-xl font-bold sm:text-2xl">
                <MozSlabStrip tone="ink">
                  {isZh ? "Web 隐私护盾审计仪表盘" : "Web-Privacy Shield Audit"}
                </MozSlabStrip>
              </h1>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="mt-1 text-xs sm:text-sm">
                {isZh
                  ? "审计目标：news-portal.example · 实时隔离第三方脚本与设备指纹"
                  : "Inspecting news-portal.example · Real-time tracker, cookie & fingerprinter isolation"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MozButton variant="secondary" size="sm" loading={scanning} onClick={handleFreshAudit}>
              <MozIcon icon={RefreshCw} size="xs" />
              {scanning ? (isZh ? "扫描中…" : "Scanning…") : isZh ? "重新审计" : "Re-Scan"}
            </MozButton>
            <MozButton variant="violet" size="sm" onClick={handleBlockAll}>
              <MozIcon icon={ShieldCheck} size="xs" />
              {isZh ? "一键全部拦截" : "Block All"}
            </MozButton>
          </div>
        </div>

        {/* Top Score + SVG Breakdown Panel */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <MozCard
            accent="violet"
            hardShadow
            className="flex flex-col justify-between gap-4 p-5 lg:col-span-4"
          >
            <div className="flex items-center justify-between">
              <MozTag tone={shieldScore >= 85 ? "positive" : "warning"}>
                {shieldScore >= 85
                  ? isZh
                    ? "强力防护"
                    : "PROTECTED"
                  : isZh
                    ? "存在放行"
                    : "EXPOSED"}
              </MozTag>
              <span
                style={{ fontFamily: "var(--moz-font-mono)", color: "var(--moz-ink-muted)" }}
                className="text-[11px] font-bold"
              >
                ETP STRICT
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="moz-slab-heading moz-tabular text-5xl font-bold">{shieldScore}</span>
              <span style={{ color: "var(--moz-ink-muted)" }} className="text-sm font-bold">
                / 100
              </span>
            </div>

            <div className="space-y-1.5">
              <div
                style={{
                  backgroundColor: "var(--moz-bg-wash)",
                  borderRadius: "var(--moz-radius-xs)",
                }}
                className="h-2.5 w-full overflow-hidden"
              >
                <div
                  style={{
                    width: `${shieldScore}%`,
                    backgroundColor: shieldScore >= 85 ? "var(--moz-violet)" : "var(--moz-coral)",
                    transition: "width var(--moz-dur-shield) var(--moz-ease-editorial)",
                  }}
                  className="h-full"
                />
              </div>
              <div
                style={{ color: "var(--moz-ink-secondary)" }}
                className="moz-tabular flex justify-between text-xs font-semibold"
              >
                <span>
                  {isZh ? "已拦截请求" : "Blocked requests"}: {blockedRequests} / {totalRequests}
                </span>
                <span>
                  {blockedRows.length} / {rows.length} {isZh ? "域名" : "hosts"}
                </span>
              </div>
            </div>
          </MozCard>

          <MozCard accent="blue" className="space-y-3 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MozIcon icon={Activity} size="sm" />
                <h2 className="moz-slab-heading text-base font-bold">
                  {isZh ? "分类拦截分布 (SVG 实时统计)" : "Blocked Requests by Threat Class"}
                </h2>
              </div>
              <MozTag tone="blue">SEC-GPC: 1</MozTag>
            </div>

            <div className="space-y-2.5 pt-1">
              {breakdown.map((bar) => (
                <div key={bar.key} className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-4 truncate text-xs font-bold sm:col-span-3">
                    {bar.label}
                  </span>
                  <div className="col-span-6 sm:col-span-7">
                    <svg viewBox="0 0 240 14" className="h-3.5 w-full" aria-hidden="true">
                      <rect x="0" y="0" width="240" height="14" rx="2" fill="var(--moz-bg-wash)" />
                      <rect
                        x="0"
                        y="0"
                        width={Math.max(4, Math.round((bar.count / maxBar) * 240))}
                        height="14"
                        rx="2"
                        fill={bar.color}
                      />
                    </svg>
                  </div>
                  <span
                    style={{ fontFamily: "var(--moz-font-mono)" }}
                    className="moz-tabular col-span-2 text-right text-xs font-bold"
                  >
                    {bar.count}
                  </span>
                </div>
              ))}
            </div>
          </MozCard>
        </div>

        {/* Filter Bar + Tracker Audit Table */}
        <MozCard className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", zh: "全部", en: "All", icon: ShieldCheck },
                  { id: "tracker", zh: "追踪器", en: "Trackers", icon: EyeOff },
                  { id: "fingerprinter", zh: "指纹", en: "Fingerprinters", icon: Fingerprint },
                  { id: "social", zh: "社交", en: "Social", icon: ShieldAlert },
                  { id: "cryptominer", zh: "挖矿", en: "Miners", icon: Cpu },
                ] as const
              ).map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--moz-highlight-bg)" : "var(--moz-bg-wash)",
                      color: active ? "var(--moz-highlight-fg)" : "var(--moz-ink)",
                      borderRadius: "var(--moz-radius-sm)",
                    }}
                    className="moz-btn-motion moz-focus-ring inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-xs font-bold"
                  >
                    <MozIcon icon={tab.icon} size="xs" />
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setOnlyAllowed((v) => !v)}
                style={{
                  backgroundColor: onlyAllowed ? "var(--moz-coral)" : "var(--moz-bg-subtle)",
                  color: onlyAllowed ? "var(--moz-ink-on-coral)" : "var(--moz-ink)",
                  border: "1.5px solid var(--moz-border-strong)",
                  borderRadius: "var(--moz-radius-sm)",
                }}
                className="moz-btn-motion moz-focus-ring h-8 cursor-pointer px-3 text-xs font-bold"
              >
                {isZh ? "仅看未拦截" : "Allowed Only"}
              </button>
            </div>

            <div
              style={{
                backgroundColor: "var(--moz-bg-subtle)",
                border: "2px solid var(--moz-border-strong)",
                borderRadius: "var(--moz-radius-sm)",
              }}
              className="moz-input-ring flex h-9 w-full items-center gap-2 px-3 sm:w-64"
            >
              <MozIcon icon={Search} size="xs" className="opacity-70" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isZh ? "搜索主机名（测试空态恢复）" : "Filter hostnames…"}
                style={{ color: "var(--moz-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>
          </div>

          {visibleRows.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--moz-bg-subtle)",
                border: "2px dashed var(--moz-border)",
                borderRadius: "var(--moz-radius-sm)",
              }}
              className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center"
            >
              <MozIcon icon={ShieldCheck} size="lg" />
              <h3 className="moz-slab-heading text-lg font-bold">
                {isZh ? "当前筛选条件下没有匹配的追踪脚本" : "No tracker entries match this filter"}
              </h3>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="max-w-md text-xs">
                {isZh
                  ? "所有脚本可能已被严格阻断，或当前搜索词无匹配项。点击下方按钮一键清除筛选并恢复完整审计列表。"
                  : "Either every script is already blocked or your search term returned zero hosts. Reset filters to inspect the full audit log."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <MozButton variant="violet" size="sm" onClick={handleResetFilters}>
                  <MozIcon icon={RotateCcw} size="xs" />
                  {isZh ? "清空全部筛选" : "Clear All Filters"}
                </MozButton>
                <MozButton variant="secondary" size="sm" onClick={handleFreshAudit}>
                  <MozIcon icon={RefreshCw} size="xs" />
                  {isZh ? "重新扫描站点" : "Run Fresh Audit"}
                </MozButton>
              </div>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "var(--moz-border)" }}>
              {visibleRows.map((row) => (
                <div
                  key={row.id}
                  style={{ borderColor: "var(--moz-border)" }}
                  className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--moz-font-mono)" }}
                        className="truncate text-xs font-bold sm:text-sm"
                      >
                        {row.host}
                      </span>
                      <MozTag tone={row.risk === "high" ? "coral" : "warning"}>
                        {row.category}
                      </MozTag>
                      <MozTag tone={row.blocked ? "positive" : "coral"}>
                        {row.blocked ? (isZh ? "已阻断" : "BLOCKED") : isZh ? "已放行" : "ALLOWED"}
                      </MozTag>
                    </div>
                    <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs">
                      {isZh ? row.note.zh : row.note.en} ·{" "}
                      <span className="moz-tabular font-semibold">
                        {row.requests} {isZh ? "次请求" : "requests"}
                      </span>
                    </p>
                  </div>

                  <div className="shrink-0">
                    <MozSwitch
                      checked={row.blocked}
                      onChange={(next) => toggleRow(row.id, next)}
                      label={
                        row.blocked
                          ? isZh
                            ? "拦截开启"
                            : "Shield On"
                          : isZh
                            ? "放行中"
                            : "Allowed"
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </MozCard>
      </div>
    </div>
  );
}
