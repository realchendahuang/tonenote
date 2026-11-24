import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Database,
  HardDrive,
  Lock,
  Radio,
  ShieldCheck,
  Star,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  SupabaseBoltMark,
  SupabaseButton,
  SupabaseCodeBlock,
  SupabaseIcon,
  SupabaseMethodBadge,
  SupabaseRlsBadge,
  type SupabaseLocale,
} from "../primitives";

type DemoTabId = "postgres" | "rls" | "edge" | "realtime";

const HERO_TABS: Record<
  DemoTabId,
  {
    labelZh: string;
    labelEn: string;
    file: string;
    badge: string;
    latency: string;
    code: string;
    output: string;
  }
> = {
  postgres: {
    labelZh: "Postgres API",
    labelEn: "Postgres API",
    file: "queries/projects.ts",
    badge: "REST + SDK",
    latency: "1.8 ms",
    code: `const { data, error } = await db
  .from("projects")
  .select("id, slug, region, rls_enabled")
  .eq("plan", "pro")
  .order("created_at", { ascending: false });`,
    output: `[
  { "id": "prj_9a2f", "slug": "supaforge-prod", "region": "sin1", "rls_enabled": true },
  { "id": "prj_4c8b", "slug": "edge-vector", "region": "iad1", "rls_enabled": true }
]`,
  },
  rls: {
    labelZh: "行级安全 RLS",
    labelEn: "Row Level Security",
    file: "migrations/004_rls.sql",
    badge: "JWT Auth",
    latency: "0.4 ms",
    code: `ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "tenant_isolation"
ON public.documents FOR ALL
USING (auth.jwt() ->> 'org_id' = org_id::text);`,
    output: `POLICY APPLIED: tenant_isolation
-> Enforced at Postgres planner layer (0 extra middleware hops)
-> Anonymous scan blocked (HTTP 401)`,
  },
  edge: {
    labelZh: "边缘函数 Edge",
    labelEn: "Edge Functions",
    file: "functions/embed/index.ts",
    badge: "Deno · 35 Regions",
    latency: "11.4 ms",
    code: `Deno.serve(async (req) => {
  const { prompt } = await req.json();
  const vec = await ai.embed("gte-small", prompt);
  return Response.json({ dims: vec.length, ok: true });
});`,
    output: `HTTP/2 200 OK · region=sin1 · cold_start=false
{ "dims": 384, "ok": true }`,
  },
  realtime: {
    labelZh: "实时订阅 Realtime",
    labelEn: "Realtime Sync",
    file: "hooks/useOrders.ts",
    badge: "WebSocket",
    latency: "14.2 ms",
    code: `db.channel("orders-feed")
  .on("postgres_changes", { event: "INSERT", table: "orders" },
    (payload) => appendOrder(payload.new)
  )
  .subscribe();`,
    output: `SUBSCRIBED channel="orders-feed" (248 peers)
EVENT INSERT public.orders { id: "ord_719", amount_cents: 4900 }`,
  },
};

export default function SupabaseLanding({ locale = "zh" }: { locale?: SupabaseLocale }) {
  const isZh = locale === "zh";

  const [tab, setTab] = React.useState<DemoTabId>("postgres");
  const [cliCopied, setCliCopied] = React.useState(false);
  const [bentoRlsLocked, setBentoRlsLocked] = React.useState(true);

  const activeDemo = HERO_TABS[tab];

  const copyCli = () => {
    const cmd = "npx supabase init && npx supabase start";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCliCopied(true);
    window.setTimeout(() => setCliCopied(false), 1600);
  };

  const modules = [
    {
      icon: Database,
      titleZh: "原生 Postgres 数据库",
      titleEn: "Postgres Database",
      descZh: "每个项目都是独立完整的 PostgreSQL 实例，零锁定、支持分支预览与即时 REST API。",
      descEn:
        "Every project is a full dedicated Postgres database with instant APIs and branching.",
      tag: "PG 17.2",
    },
    {
      icon: Lock,
      titleZh: "内置鉴权与 RLS 安全",
      titleEn: "Authentication & RLS",
      descZh: "开箱支持 OAuth、Passkey 与魔法链接，直接用 SQL 行级策略守护每一条数据。",
      descEn:
        "Drop-in OAuth, Passkeys, and Magic Links wired straight into Postgres Row Level Security.",
      tag: "JWT + RLS",
    },
    {
      icon: Zap,
      titleZh: "全球边缘函数",
      titleEn: "Edge Functions",
      descZh: "基于 TypeScript / Deno 运行时，毫秒级冷启动部署至全球 35+ 边缘节点。",
      descEn:
        "Globally distributed TypeScript functions running close to users across 35+ edge regions.",
      tag: "Deno 2",
    },
    {
      icon: Radio,
      titleZh: "Realtime 实时同步",
      titleEn: "Realtime Engine",
      descZh: "监听 Postgres WAL 变更日志、广播多人状态与在线 Presence，构建零延迟协同体验。",
      descEn:
        "Stream Postgres WAL changes, low-latency Broadcast, and multiplayer Presence over WebSockets.",
      tag: "14ms p50",
    },
    {
      icon: HardDrive,
      titleZh: "S3 兼容对象存储",
      titleEn: "Storage & Image CDN",
      descZh: "与 RLS 鉴权打通的大文件存储与动态缩略图裁剪，原生接入全球 CDN 缓存。",
      descEn:
        "Store, transform, and serve media assets protected by the exact same Postgres RLS rules.",
      tag: "S3 Protocol",
    },
    {
      icon: Cpu,
      titleZh: "Vector 向量检索",
      titleEn: "Vector & AI Embeddings",
      descZh: "内置 pgvector HNSW 索引，在同一套数据库内完成混合语义检索与结构化过滤。",
      descEn:
        "Native pgvector HNSW indexing combining semantic vector search with relational SQL joins.",
      tag: "pgvector",
    },
  ];

  return (
    <div
      style={{ backgroundColor: "var(--sup-bg)", color: "var(--sup-ink)" }}
      className="sup-root min-h-full"
    >
      {/* Top Studio Platform Navigation */}
      <header
        style={{
          backgroundColor: "var(--sup-bg)",
          borderColor: "var(--sup-border)",
        }}
        className="border-b px-4 py-3 sm:px-8"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <SupabaseBoltMark className="h-6 w-6" />
              <span className="sup-display text-[15px] font-bold tracking-tight">SupaForge</span>
            </div>
            <nav className="hidden items-center gap-5 text-xs font-medium text-[var(--sup-ink-muted)] md:flex">
              <span>{isZh ? "产品架构" : "Product"}</span>
              <span>{isZh ? "开发者文档" : "Developers"}</span>
              <span>{isZh ? "企业安全" : "Enterprise"}</span>
              <span>{isZh ? "定价" : "Pricing"}</span>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--sup-bg-surface)",
                borderColor: "var(--sup-border)",
                color: "var(--sup-ink-secondary)",
              }}
              className="sup-mono hidden h-8 items-center gap-1.5 rounded-[7px] border px-2.5 text-xs sm:inline-flex"
            >
              <SupabaseIcon icon={Star} size="xs" className="text-[var(--sup-amber)]" />
              <span>115.2K</span>
            </span>
            <SupabaseButton variant="surface" size="sm">
              {isZh ? "登录控制台" : "Sign in"}
            </SupabaseButton>
            <SupabaseButton variant="studio" size="sm">
              <span>{isZh ? "立即启动项目" : "Start your project"}</span>
            </SupabaseButton>
          </div>
        </div>
      </header>

      {/* Hero Stage with Subtle Emerald Glow & Interactive Live Postgres Sandbox */}
      <section className="sup-hero-surface px-4 pt-10 pb-12 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-5xl space-y-10">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <div className="flex justify-center">
              <SupabaseRlsBadge tone="protected">
                {isZh
                  ? "Postgres 17 · pgvector 0.8 现已上线"
                  : "Postgres 17 · pgvector 0.8 Now Live"}
              </SupabaseRlsBadge>
            </div>

            <h1 className="sup-display text-3xl font-semibold leading-[1.08] sm:text-5xl">
              <span className="block">{isZh ? "一个周末快速构建" : "Build in a weekend"}</span>
              <span style={{ color: "var(--sup-brand-text)" }} className="block">
                {isZh ? "从容扩展至百万级规模" : "Scale to millions"}
              </span>
            </h1>

            <p
              style={{ color: "var(--sup-ink-muted)" }}
              className="mx-auto max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "开源 Postgres 全栈后端开发平台。一站式集成数据库、行级安全鉴权、边缘函数、实时订阅与向量检索。"
                : "The open-source Postgres development platform. Spin up a dedicated database, Auth with RLS, Edge Functions, Realtime, and Vector search in seconds."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <SupabaseButton variant="emerald" size="md">
                <span>{isZh ? "免费启动项目" : "Start your project"}</span>
                <SupabaseIcon icon={ArrowRight} size="sm" />
              </SupabaseButton>
              <button
                type="button"
                onClick={copyCli}
                style={{
                  backgroundColor: "var(--sup-bg-surface)",
                  borderColor: "var(--sup-border)",
                  color: "var(--sup-ink-secondary)",
                }}
                className="sup-interactive sup-mono inline-flex h-10 max-w-full items-center gap-2 rounded-[8px] border px-3.5 text-xs hover:border-[var(--sup-border-strong)]"
              >
                <SupabaseIcon icon={Terminal} size="xs" className="text-[var(--sup-brand-text)]" />
                <span className="truncate">npx supabase init</span>
                <SupabaseIcon
                  icon={cliCopied ? Check : Copy}
                  size="xs"
                  className={
                    cliCopied ? "text-[var(--sup-brand-text)]" : "text-[var(--sup-ink-muted)]"
                  }
                />
              </button>
            </div>
          </div>

          {/* Interactive 4-Tab Live Postgres / RLS / Edge / Realtime Sandbox */}
          <div className="sup-panel overflow-hidden rounded-[12px]">
            <div
              style={{
                backgroundColor: "var(--sup-bg-panel)",
                borderColor: "var(--sup-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(HERO_TABS) as DemoTabId[]).map((id) => {
                  const active = id === tab;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      style={{
                        backgroundColor: active ? "var(--sup-bg-surface)" : "transparent",
                        borderColor: active ? "var(--sup-brand-border)" : "transparent",
                        color: active ? "var(--sup-ink)" : "var(--sup-ink-muted)",
                      }}
                      className="sup-interactive inline-flex h-7 items-center gap-1.5 rounded-[6px] border px-2.5 text-xs font-medium whitespace-nowrap"
                    >
                      <span
                        style={{
                          backgroundColor: active ? "var(--sup-brand)" : "var(--sup-border-strong)",
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      <span>{isZh ? HERO_TABS[id].labelZh : HERO_TABS[id].labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono text-[11px]">
                {activeDemo.latency} · {activeDemo.badge}
              </span>
            </div>

            <div className="grid gap-4 p-4 lg:grid-cols-2">
              <div className="min-w-0">
                <SupabaseCodeBlock
                  title={activeDemo.file}
                  badge={activeDemo.badge}
                  copyLabel={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  code={activeDemo.code}
                />
              </div>
              <div className="min-w-0">
                <SupabaseCodeBlock
                  title={isZh ? "实时执行输出 · stdout" : "Live Execution Output"}
                  badge="200 OK"
                  copyLabel={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  code={activeDemo.output}
                />
              </div>
            </div>
          </div>

          {/* 6-Module Architecture Bento Grid */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="sup-display text-xl font-semibold sm:text-2xl">
                  {isZh
                    ? "一套 Postgres 内核，驱动全栈基础设施"
                    : "One Postgres Core. Every Backend Primitive."}
                </h2>
                <p style={{ color: "var(--sup-ink-muted)" }} className="mt-1 text-xs sm:text-sm">
                  {isZh
                    ? "每个模块均可独立启用，也可与行级安全策略原生协同。"
                    : "Use each primitive standalone or composed natively over Row Level Security."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBentoRlsLocked((v) => !v)}
                className="sup-interactive"
              >
                <SupabaseRlsBadge tone={bentoRlsLocked ? "protected" : "warning"}>
                  {bentoRlsLocked
                    ? isZh
                      ? "全栈 RLS 已锁护"
                      : "All Modules RLS Guarded"
                    : isZh
                      ? "演示：未锁定态"
                      : "Preview: Unprotected"}
                </SupabaseRlsBadge>
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((mod) => (
                <div
                  key={mod.titleEn}
                  className="sup-panel sup-row-hover flex min-w-0 flex-col justify-between gap-4 rounded-[10px] p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        style={{
                          backgroundColor: "var(--sup-bg-panel)",
                          borderColor: "var(--sup-border)",
                          color: "var(--sup-brand-text)",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border"
                      >
                        <SupabaseIcon icon={mod.icon} size="lg" />
                      </div>
                      <span
                        style={{
                          backgroundColor: "var(--sup-bg-panel)",
                          borderColor: "var(--sup-border)",
                          color: "var(--sup-ink-muted)",
                        }}
                        className="sup-mono rounded-[5px] border px-2 py-0.5 text-[10.5px]"
                      >
                        {mod.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="sup-display text-base font-semibold">
                        {isZh ? mod.titleZh : mod.titleEn}
                      </h3>
                      <p
                        style={{ color: "var(--sup-ink-muted)" }}
                        className="mt-1.5 text-xs leading-relaxed"
                      >
                        {isZh ? mod.descZh : mod.descEn}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{ borderColor: "var(--sup-border-subtle)" }}
                    className="flex items-center justify-between border-t pt-3 text-[11px]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[var(--sup-brand-text)]">
                      <SupabaseIcon icon={ShieldCheck} size="xs" />
                      <span>{bentoRlsLocked ? "RLS Active" : "Review Policy"}</span>
                    </span>
                    <SupabaseMethodBadge method="SQL" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
