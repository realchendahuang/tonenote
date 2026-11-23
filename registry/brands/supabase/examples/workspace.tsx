import * as React from "react";
import {
  Check,
  Database,
  Lock,
  Play,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Table2,
  Terminal,
} from "lucide-react";
import {
  SupabaseBoltMark,
  SupabaseButton,
  SupabaseCodeBlock,
  SupabaseIcon,
  SupabaseMethodBadge,
  SupabaseRlsBadge,
  SupabaseSegmentedControl,
  type SupabaseLocale,
} from "../primitives";

interface ProjectRow {
  id: string;
  slug: string;
  region: string;
  plan: "free" | "pro" | "team";
  rlsEnabled: boolean;
  connections: number;
  updatedAt: string;
}

const INITIAL_ROWS: ProjectRow[] = [
  {
    id: "9a2f-81c4",
    slug: "supaforge-prod",
    region: "ap-southeast-1",
    plan: "team",
    rlsEnabled: true,
    connections: 142,
    updatedAt: "2026-11-22 08:14",
  },
  {
    id: "4c8b-10e9",
    slug: "edge-vector-rag",
    region: "us-east-1",
    plan: "pro",
    rlsEnabled: true,
    connections: 88,
    updatedAt: "2026-11-22 07:52",
  },
  {
    id: "7d1a-55b2",
    slug: "realtime-collab",
    region: "eu-central-1",
    plan: "pro",
    rlsEnabled: true,
    connections: 214,
    updatedAt: "2026-11-22 06:30",
  },
  {
    id: "2e6f-94d0",
    slug: "staging-sandbox",
    region: "ap-northeast-1",
    plan: "free",
    rlsEnabled: false,
    connections: 11,
    updatedAt: "2026-11-21 22:05",
  },
];

interface SqlPreset {
  id: string;
  nameZh: string;
  nameEn: string;
  sql: string;
  durationMs: string;
  rowsAffected: number;
  columns: string[];
  resultRows: string[][];
}

const SQL_PRESETS: SqlPreset[] = [
  {
    id: "active-projects",
    nameZh: "查询启用 RLS 的活跃项目",
    nameEn: "Active RLS-protected projects",
    sql: `SELECT id, slug, region, plan, connections\nFROM public.projects\nWHERE rls_enabled = true\nORDER BY connections DESC\nLIMIT 5;`,
    durationMs: "1.42 ms",
    rowsAffected: 3,
    columns: ["id", "slug", "region", "plan", "connections"],
    resultRows: [
      ["7d1a-55b2", "realtime-collab", "eu-central-1", "pro", "214"],
      ["9a2f-81c4", "supaforge-prod", "ap-southeast-1", "team", "142"],
      ["4c8b-10e9", "edge-vector-rag", "us-east-1", "pro", "88"],
    ],
  },
  {
    id: "vector-index",
    nameZh: "检查 pgvector HNSW 索引命中",
    nameEn: "Inspect pgvector HNSW index",
    sql: `SELECT indexname, pg_size_pretty(pg_relation_size(indexrelid)) AS size\nFROM pg_stat_user_indexes\nWHERE schemaname = 'public'\nORDER BY idx_scan DESC;`,
    durationMs: "2.18 ms",
    rowsAffected: 3,
    columns: ["indexname", "size", "idx_scan"],
    resultRows: [
      ["embeddings_hnsw_cos_idx", "48 MB", "184,920"],
      ["projects_slug_unique_idx", "64 kB", "92,140"],
      ["orders_created_at_brin", "32 kB", "41,805"],
    ],
  },
  {
    id: "rls-audit",
    nameZh: "审计所有表的 RLS 策略状态",
    nameEn: "Audit RLS policy coverage",
    sql: `SELECT tablename, rowsecurity AS rls_on, count(policyname) AS policies\nFROM pg_tables LEFT JOIN pg_policies USING (tablename)\nWHERE schemaname = 'public'\nGROUP BY 1, 2;`,
    durationMs: "0.94 ms",
    rowsAffected: 4,
    columns: ["tablename", "rls_on", "policies"],
    resultRows: [
      ["projects", "true", "4"],
      ["profiles", "true", "3"],
      ["embeddings", "true", "2"],
      ["audit_events", "true", "2"],
    ],
  },
];

export default function SupabaseWorkspace({ locale = "zh" }: { locale?: SupabaseLocale }) {
  const isZh = locale === "zh";

  const [mode, setMode] = React.useState<"table" | "sql">("table");
  const [selectedTable, setSelectedTable] = React.useState("projects");
  const [rows, setRows] = React.useState<ProjectRow[]>(INITIAL_ROWS);
  const [search, setSearch] = React.useState("");
  const [showPolicyBanner, setShowPolicyBanner] = React.useState(true);

  // SQL Console state
  const [presetId, setPresetId] = React.useState<string>(SQL_PRESETS[0].id);
  const [runCount, setRunCount] = React.useState(1);

  const activePreset = SQL_PRESETS.find((p) => p.id === presetId) ?? SQL_PRESETS[0];

  const tables = [
    { name: "projects", schema: "public", rows: rows.length, rls: true },
    { name: "profiles", schema: "public", rows: 1284, rls: true },
    { name: "embeddings", schema: "public", rows: 48200, rls: true },
    { name: "users", schema: "auth", rows: 1284, rls: true },
  ];

  const filteredRows = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.slug.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q) ||
        r.plan.toLowerCase().includes(q)
    );
  }, [rows, search]);

  const handleInsertRow = () => {
    const seq = rows.length + 1;
    const regions = ["ap-southeast-1", "us-west-2", "eu-west-1", "ap-northeast-1"];
    const nextRow: ProjectRow = {
      id: `f${seq}a9-${10 + seq}c2`,
      slug: `studio-branch-0${seq}`,
      region: regions[seq % regions.length],
      plan: "pro",
      rlsEnabled: true,
      connections: 24 + seq * 7,
      updatedAt: "2026-11-22 08:40",
    };
    setRows((prev) => [nextRow, ...prev]);
  };

  const toggleRowRls = (id: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, rlsEnabled: !r.rlsEnabled } : r))
    );
  };

  return (
    <div
      style={{ backgroundColor: "var(--sup-bg)", color: "var(--sup-ink)" }}
      className="sup-root flex min-h-full flex-col"
    >
      {/* Top Studio Breadcrumb Header */}
      <header
        style={{
          backgroundColor: "var(--sup-bg)",
          borderColor: "var(--sup-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <SupabaseBoltMark className="h-5 w-5" />
          <span className="truncate font-semibold">supaforge-org</span>
          <span style={{ color: "var(--sup-ink-subtle)" }}>/</span>
          <span className="sup-mono truncate text-[var(--sup-ink-secondary)]">prod-pg17</span>
          <span
            style={{
              backgroundColor: "var(--sup-brand-soft)",
              color: "var(--sup-brand-text)",
            }}
            className="sup-mono hidden rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline-block"
          >
            MAIN
          </span>
        </div>

        <SupabaseSegmentedControl
          value={mode}
          onChange={setMode}
          options={[
            { value: "table", label: isZh ? "Table Editor 表编辑器" : "Table Editor" },
            { value: "sql", label: isZh ? "SQL 查询控制台" : "SQL Editor" },
          ]}
        />
      </header>

      {/* Main 2-Column Studio Body */}
      <div className="grid flex-1 lg:grid-cols-[224px_minmax(0,1fr)]">
        {/* Left Schema Sidebar */}
        <aside
          style={{
            backgroundColor: "var(--sup-bg)",
            borderColor: "var(--sup-border)",
          }}
          className="min-w-0 space-y-4 border-b p-3.5 lg:border-r lg:border-b-0"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ color: "var(--sup-ink-muted)" }}
              className="sup-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider"
            >
              <SupabaseIcon icon={Database} size="xs" />
              <span>{isZh ? "数据表 Schema" : "Schema Tables"}</span>
            </span>
            <span style={{ color: "var(--sup-ink-subtle)" }} className="sup-mono text-[10.5px]">
              public
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
            {tables.map((t) => {
              const active = t.name === selectedTable;
              return (
                <button
                  key={`${t.schema}.${t.name}`}
                  type="button"
                  onClick={() => {
                    setSelectedTable(t.name);
                    setMode("table");
                  }}
                  style={{
                    backgroundColor: active ? "var(--sup-bg-panel)" : "transparent",
                    borderColor: active ? "var(--sup-border)" : "transparent",
                    color: active ? "var(--sup-ink)" : "var(--sup-ink-muted)",
                  }}
                  className="sup-interactive flex min-w-0 items-center justify-between gap-2 rounded-[6px] border px-2.5 py-2 text-left text-xs"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <SupabaseIcon
                      icon={Table2}
                      size="xs"
                      className={active ? "text-[var(--sup-brand-text)]" : ""}
                    />
                    <span className="sup-mono truncate font-medium">
                      {t.schema}.{t.name}
                    </span>
                  </span>
                  <span style={{ color: "var(--sup-ink-subtle)" }} className="sup-mono shrink-0 text-[10.5px]">
                    {t.rows}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "var(--sup-bg-surface)",
              borderColor: "var(--sup-border)",
            }}
            className="hidden space-y-2 rounded-[8px] border p-3 lg:block"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span style={{ color: "var(--sup-ink-muted)" }}>
                {isZh ? "数据库健康度" : "Instance Health"}
              </span>
              <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono font-semibold">
                99.99%
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--sup-bg-panel)" }}
              className="h-1.5 w-full overflow-hidden rounded-full"
            >
              <div
                style={{ width: "28%", backgroundColor: "var(--sup-brand)" }}
                className="h-full rounded-full"
              />
            </div>
            <div style={{ color: "var(--sup-ink-muted)" }} className="sup-mono text-[10.5px]">
              CPU 14% · RAM 28% · PG 17.2
            </div>
          </div>
        </aside>

        {/* Main Studio Workspace Pane */}
        <main
          style={{ backgroundColor: "var(--sup-bg-surface)" }}
          className="flex min-w-0 flex-col"
        >
          {mode === "table" ? (
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Table Toolbar */}
              <div
                style={{
                  backgroundColor: "var(--sup-bg-panel)",
                  borderColor: "var(--sup-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="sup-mono text-xs font-semibold">
                    public.{selectedTable}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPolicyBanner((v) => !v)}
                    className="sup-interactive"
                  >
                    <SupabaseRlsBadge tone="protected">
                      {isZh ? "RLS 4 条策略生效" : "RLS · 4 Policies"}
                    </SupabaseRlsBadge>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    style={{
                      backgroundColor: "var(--sup-bg-surface)",
                      borderColor: "var(--sup-border)",
                    }}
                    className="flex h-7 w-44 min-w-0 items-center gap-1.5 rounded-[6px] border px-2.5"
                  >
                    <SupabaseIcon icon={Search} size="xs" className="text-[var(--sup-ink-muted)]" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={isZh ? "筛选 slug / 区域…" : "Filter slug or region..."}
                      style={{ color: "var(--sup-ink)" }}
                      className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--sup-ink-muted)]"
                    />
                  </div>
                  <SupabaseButton variant="studio" size="xs" onClick={handleInsertRow}>
                    <SupabaseIcon icon={Plus} size="xs" />
                    <span>{isZh ? "插入行" : "Insert row"}</span>
                  </SupabaseButton>
                  <SupabaseButton variant="surface" size="xs" onClick={() => setMode("sql")}>
                    <SupabaseIcon icon={Terminal} size="xs" />
                    <span>SQL</span>
                  </SupabaseButton>
                </div>
              </div>

              {/* Optional Inline RLS Policy Banner */}
              {showPolicyBanner ? (
                <div
                  style={{
                    backgroundColor: "var(--sup-brand-soft)",
                    borderColor: "var(--sup-brand-border)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs"
                >
                  <span
                    style={{ color: "var(--sup-brand-text)" }}
                    className="inline-flex items-center gap-1.5 font-medium"
                  >
                    <SupabaseIcon icon={Lock} size="xs" />
                    <span className="sup-mono">
                      USING (auth.uid() = owner_id)
                    </span>
                  </span>
                  <span style={{ color: "var(--sup-ink-secondary)" }} className="text-[11px]">
                    {isZh
                      ? "点击每行 RLS 徽章可模拟单表策略切换"
                      : "Click any row RLS pill below to simulate policy toggle"}
                  </span>
                </div>
              ) : null}

              {/* Interactive Postgres Spreadsheet Table */}
              <div className="min-w-0 flex-1 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--sup-bg-panel)",
                        borderColor: "var(--sup-border)",
                        color: "var(--sup-ink-muted)",
                      }}
                      className="sup-mono border-b text-[11px]"
                    >
                      <th className="px-4 py-2.5 font-medium">
                        id <span className="opacity-70">uuid</span>
                      </th>
                      <th className="px-4 py-2.5 font-medium">
                        slug <span className="opacity-70">text</span>
                      </th>
                      <th className="px-4 py-2.5 font-medium">
                        region <span className="opacity-70">text</span>
                      </th>
                      <th className="px-4 py-2.5 font-medium">
                        plan <span className="opacity-70">enum</span>
                      </th>
                      <th className="px-4 py-2.5 font-medium">
                        rls_enabled <span className="opacity-70">bool</span>
                      </th>
                      <th className="px-4 py-2.5 text-right font-medium">
                        conns <span className="opacity-70">int4</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row) => (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--sup-border-subtle)" }}
                        className="sup-row-hover border-b"
                      >
                        <td
                          style={{ color: "var(--sup-ink-muted)" }}
                          className="sup-mono whitespace-nowrap px-4 py-2.5"
                        >
                          {row.id}
                        </td>
                        <td className="sup-mono whitespace-nowrap px-4 py-2.5 font-medium">
                          {row.slug}
                        </td>
                        <td
                          style={{ color: "var(--sup-ink-secondary)" }}
                          className="sup-mono whitespace-nowrap px-4 py-2.5"
                        >
                          {row.region}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5">
                          <span
                            style={{
                              backgroundColor: "var(--sup-bg-panel)",
                              borderColor: "var(--sup-border)",
                              color: "var(--sup-ink-secondary)",
                            }}
                            className="sup-mono rounded-[4px] border px-1.5 py-0.5 text-[10.5px] uppercase"
                          >
                            {row.plan}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleRowRls(row.id)}
                            className="sup-interactive"
                          >
                            <SupabaseRlsBadge tone={row.rlsEnabled ? "protected" : "warning"}>
                              {row.rlsEnabled ? "true" : "false"}
                            </SupabaseRlsBadge>
                          </button>
                        </td>
                        <td className="sup-mono whitespace-nowrap px-4 py-2.5 text-right">
                          {row.connections}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Studio Footer Bar */}
              <div
                style={{
                  backgroundColor: "var(--sup-bg-panel)",
                  borderColor: "var(--sup-border)",
                  color: "var(--sup-ink-muted)",
                }}
                className="sup-mono flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 text-[11px]"
              >
                <span>
                  {filteredRows.length} {isZh ? "条记录" : "rows"} · public.{selectedTable}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--sup-brand-text)]">
                  <SupabaseIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "连接池 Pooler 正常" : "Pooler Connected"}</span>
                </span>
              </div>
            </div>
          ) : (
            /* Live SQL Query Console View */
            <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {SQL_PRESETS.map((preset) => {
                    const active = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setPresetId(preset.id);
                          setRunCount((c) => c + 1);
                        }}
                        style={{
                          backgroundColor: active ? "var(--sup-bg-panel)" : "transparent",
                          borderColor: active ? "var(--sup-brand-border)" : "var(--sup-border)",
                          color: active ? "var(--sup-ink)" : "var(--sup-ink-muted)",
                        }}
                        className="sup-interactive inline-flex h-7 items-center gap-1.5 rounded-[6px] border px-2.5 text-xs font-medium"
                      >
                        <SupabaseMethodBadge method="SQL" />
                        <span>{isZh ? preset.nameZh : preset.nameEn}</span>
                      </button>
                    );
                  })}
                </div>

                <SupabaseButton
                  variant="emerald"
                  size="sm"
                  onClick={() => setRunCount((c) => c + 1)}
                >
                  <SupabaseIcon icon={Play} size="xs" />
                  <span>{isZh ? "执行查询 ⌘↵" : "Run ⌘↵"}</span>
                </SupabaseButton>
              </div>

              <SupabaseCodeBlock
                title={`query_${activePreset.id}.sql`}
                badge={`RUN #${runCount}`}
                copyLabel={isZh ? "复制 SQL" : "Copy SQL"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                code={activePreset.sql}
              />

              {/* Live Query Execution Results */}
              <div
                style={{
                  backgroundColor: "var(--sup-bg)",
                  borderColor: "var(--sup-border)",
                }}
                className="min-w-0 overflow-hidden rounded-[8px] border"
              >
                <div
                  style={{
                    backgroundColor: "var(--sup-bg-panel)",
                    borderColor: "var(--sup-border)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 text-xs"
                >
                  <span
                    style={{ color: "var(--sup-brand-text)" }}
                    className="inline-flex items-center gap-1.5 font-semibold"
                  >
                    <SupabaseIcon icon={Check} size="xs" />
                    <span>
                      {isZh
                        ? `执行成功 · 返回 ${activePreset.rowsAffected} 行`
                        : `Success · ${activePreset.rowsAffected} rows returned`}
                    </span>
                  </span>
                  <span
                    style={{ color: "var(--sup-ink-muted)" }}
                    className="sup-mono inline-flex items-center gap-1.5 text-[11px]"
                  >
                    <SupabaseIcon icon={RefreshCw} size="xs" />
                    <span>{activePreset.durationMs}</span>
                  </span>
                </div>

                <div className="min-w-0 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          borderColor: "var(--sup-border)",
                          color: "var(--sup-ink-muted)",
                        }}
                        className="sup-mono border-b text-[11px]"
                      >
                        {activePreset.columns.map((col) => (
                          <th key={col} className="whitespace-nowrap px-3.5 py-2 font-medium">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activePreset.resultRows.map((rowVals, idx) => (
                        <tr
                          key={`${activePreset.id}-${idx}`}
                          style={{ borderColor: "var(--sup-border-subtle)" }}
                          className="sup-row-hover border-b"
                        >
                          {rowVals.map((val, cIdx) => (
                            <td
                              key={`${idx}-${cIdx}`}
                              className="sup-mono whitespace-nowrap px-3.5 py-2 text-[var(--sup-ink-secondary)]"
                            >
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
