import {
  ArrowRight,
  Bell,
  Check,
  Code2,
  Copy,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sliders,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  VeloDeckMark,
  VuetifyButton,
  type VuetifyButtonVariant,
  VuetifyCard,
  VuetifyChip,
  type VuetifyElevation,
  VuetifySnackbar,
  VuetifyTabs,
} from "../primitives";

type BlueprintPreset = "md1" | "md2" | "md3";

interface ReleaseRecord {
  id: string;
  service: string;
  region: string;
  status: "Healthy" | "Canary" | "Syncing";
  latency: string;
}

const RELEASE_ROWS: ReleaseRecord[] = [
  {
    id: "VF-401",
    service: "v-app-shell-gateway",
    region: "ap-northeast-1",
    status: "Healthy",
    latency: "18 ms",
  },
  {
    id: "VF-402",
    service: "v-data-table-stream",
    region: "eu-central-1",
    status: "Healthy",
    latency: "24 ms",
  },
  {
    id: "VF-403",
    service: "v-blueprint-compiler",
    region: "us-east-1",
    status: "Canary",
    latency: "31 ms",
  },
  {
    id: "VF-404",
    service: "v-i18n-locale-edge",
    region: "ap-southeast-1",
    status: "Syncing",
    latency: "42 ms",
  },
];

export default function VuetifyLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<
    "docs" | "components" | "blueprints" | "wireframes"
  >("blueprints");
  const [blueprint, setBlueprint] = React.useState<BlueprintPreset>("md3");
  const [rail, setRail] = React.useState(false);
  const [drawerTab, setDrawerTab] = React.useState<"overview" | "table" | "settings">("table");
  const [tableQuery, setTableQuery] = React.useState("");
  const [elevation, setElevation] = React.useState<VuetifyElevation>(4);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const [snackMsg, setSnackMsg] = React.useState<string | null>(null);
  const [lastBlueprint, setLastBlueprint] = React.useState<BlueprintPreset>("md2");

  const blueprintConfig: Record<
    BlueprintPreset,
    {
      label: string;
      year: string;
      radius: string;
      btnRadius: string;
      cardElevation: VuetifyElevation;
      btnVariant: VuetifyButtonVariant;
      density: string;
      desc: { zh: string; en: string };
    }
  > = {
    md1: {
      label: "MD1",
      year: "2014",
      radius: "2px",
      btnRadius: "2px",
      cardElevation: 4,
      btnVariant: "elevated",
      density: "comfortable",
      desc: {
        zh: "经典锐角纸片层次：2px 硬朗转角、鲜明 elevation-4 投影与大写按钮重心。",
        en: "Classic sharp paper geometry: crisp 2px corners, bold elevation-4 depth, and uppercase CTA focus.",
      },
    },
    md2: {
      label: "MD2",
      year: "2018",
      radius: "4px",
      btnRadius: "4px",
      cardElevation: 2,
      btnVariant: "elevated",
      density: "default",
      desc: {
        zh: "平衡工程蓝图：4px 工业圆角、cobalt 顶栏与双级阴影，兼顾中后台密集表单。",
        en: "Balanced enterprise default: 4px corners, Cobalt AppBar, and structured elevation for dense consoles.",
      },
    },
    md3: {
      label: "MD3",
      year: "2024",
      radius: "12px",
      btnRadius: "9999px",
      cardElevation: 1,
      btnVariant: "tonal",
      density: "default",
      desc: {
        zh: "现代 Material 3 蓝图：12px 容器圆角、胶囊按钮与柔和 tonal 表面层次。",
        en: "Modern Material 3 blueprint: 12px container corners, pill-shaped actions, and calm tonal surfaces.",
      },
    },
  };

  const bp = blueprintConfig[blueprint];

  const switchBlueprint = (next: BlueprintPreset) => {
    setLastBlueprint(blueprint);
    setBlueprint(next);
    setSnackMsg(
      isZh
        ? `已切换至 ${next.toUpperCase()} Blueprint（圆角 ${blueprintConfig[next].radius}）`
        : `Switched live app shell to ${next.toUpperCase()} Blueprint (radius ${blueprintConfig[next].radius})`
    );
  };

  const filteredRows = RELEASE_ROWS.filter(
    (r) =>
      !tableQuery.trim() ||
      r.id.toLowerCase().includes(tableQuery.toLowerCase()) ||
      r.service.toLowerCase().includes(tableQuery.toLowerCase()) ||
      r.region.toLowerCase().includes(tableQuery.toLowerCase())
  );

  const handleCopyCli = () => {
    setCopiedCli(true);
    setSnackMsg(isZh ? "已复制：npm create vuetify" : "Copied: npm create vuetify");
    window.setTimeout(() => setCopiedCli(false), 1400);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Official vuetifyjs.com Signature Cobalt v-app-bar Header with Real <nav> */}
      <header
        style={{
          backgroundColor: "var(--vtf-primary)",
          color: "var(--vtf-ink-on-primary)",
          boxShadow: "var(--vtf-elevation-4)",
        }}
        className="sticky top-0 z-30"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2.5">
              <VeloDeckMark className="h-7 w-7" />
              <span className="text-sm font-bold tracking-[0.01em]">VeloDeck · Vuetify 3</span>
              <span
                style={{
                  backgroundColor: "var(--vtf-primary-active)",
                  color: "var(--vtf-ink-on-primary)",
                  borderRadius: "var(--vtf-radius-xs)",
                  fontFamily: "var(--vtf-font-mono)",
                }}
                className="px-1.5 py-0.5 text-[10px] font-bold"
              >
                v3.7
              </span>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Primary navigation"}
              className="hidden items-center gap-1 md:flex"
            >
              {(
                [
                  { id: "docs", zh: "文档", en: "Docs" },
                  { id: "components", zh: "组件", en: "Components" },
                  { id: "blueprints", zh: "蓝图预设", en: "Blueprints" },
                  { id: "wireframes", zh: "应用壳层", en: "Wireframes" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    backgroundColor:
                      activeNav === item.id ? "var(--vtf-primary-active)" : "transparent",
                    color: "var(--vtf-ink-on-primary)",
                    borderRadius: "var(--vtf-radius-sm)",
                  }}
                  className="vtf-ctrl vtf-focus cursor-pointer px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.03em]"
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <VuetifyButton
              variant="secondary"
              size="xs"
              onClick={() =>
                setSnackMsg(
                  isZh
                    ? `当前生效蓝图：${bp.label} · 密度 ${bp.density}`
                    : `Active Blueprint: ${bp.label} · density ${bp.density}`
                )
              }
            >
              <Bell size={12} />
              <span>{bp.label}</span>
            </VuetifyButton>
          </div>
        </div>
      </header>

      {/* Authentic Vuetify 3 Official Hero */}
      <section
        style={{
          backgroundColor: "var(--vtf-bg-card)",
          borderColor: "var(--vtf-border)",
        }}
        className="border-b px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <VuetifyChip tone="primary">
                <Sparkles size={11} />
                <span>VUE 3 FRAMEWORK</span>
              </VuetifyChip>
              <VuetifyChip tone="secondary">MD1 · MD2 · MD3 BLUEPRINTS</VuetifyChip>
            </div>

            <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] sm:text-5xl">
              {isZh ? (
                <>
                  为 <span style={{ color: "var(--vtf-primary-ink)" }}>Vue 3</span>{" "}
                  而生的全栈组件与应用框架
                </>
              ) : (
                <>
                  Vue Component Framework{" "}
                  <span style={{ color: "var(--vtf-primary-ink)" }}>Built to Scale</span>
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--vtf-ink-secondary)" }}
              className="max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "开箱即用的 Material Blueprints（MD1 / MD2 / MD3）、完整 v-app-bar 与 v-navigation-drawer 应用壳层、高性能 DataTable 与 Snackbar 反馈机制，助团队快速构建一致的企业级 Vue 应用。"
                : "Handcrafted Vue 3 components backed by official Material Blueprints (MD1 / MD2 / MD3), structured v-app-bar and v-navigation-drawer layouts, DataTables, and Snackbar ergonomics."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <VuetifyButton variant="elevated" size="md" onClick={() => switchBlueprint("md3")}>
                <span>{isZh ? "立即开始" : "Get Started"}</span>
                <ArrowRight size={14} />
              </VuetifyButton>

              <VuetifyButton variant="outlined" size="md" onClick={() => setDrawerTab("table")}>
                <span>{isZh ? "体验应用壳层" : "Explore App Shell"}</span>
              </VuetifyButton>

              <button
                type="button"
                onClick={handleCopyCli}
                style={{
                  backgroundColor: "var(--vtf-bg-subtle)",
                  borderColor: "var(--vtf-border-strong)",
                  color: "var(--vtf-ink)",
                  borderRadius: "var(--vtf-radius-sm)",
                  fontFamily: "var(--vtf-font-mono)",
                }}
                className="vtf-ctrl vtf-focus inline-flex h-10 cursor-pointer items-center gap-2 border px-3 text-xs font-medium"
              >
                <Terminal size={13} style={{ color: "var(--vtf-primary-ink)" }} />
                <span>npm create vuetify</span>
                {copiedCli ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          {/* Right: Quick Blueprint Spec Card */}
          <div className="lg:col-span-5">
            <VuetifyCard
              elevation={4}
              title={isZh ? "一键切换官方 Blueprint" : "Switch Official Blueprints"}
              subtitle={bp.desc[isZh ? "zh" : "en"]}
              action={
                <VuetifyTabs
                  ariaLabel="Blueprint selector"
                  value={blueprint}
                  onChange={switchBlueprint}
                  options={[
                    { value: "md1", label: "MD1" },
                    { value: "md2", label: "MD2" },
                    { value: "md3", label: "MD3" },
                  ]}
                />
              }
            >
              <div className="space-y-3 p-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: isZh ? "容器圆角" : "RADIUS", v: bp.radius },
                    { k: isZh ? "默认海拔" : "ELEVATION", v: `EL-${bp.cardElevation}` },
                    { k: isZh ? "按钮形态" : "ACTION", v: bp.btnVariant },
                  ].map((spec) => (
                    <div
                      key={spec.k}
                      style={{
                        backgroundColor: "var(--vtf-bg-subtle)",
                        borderColor: "var(--vtf-border)",
                        borderRadius: bp.radius,
                      }}
                      className="border p-2.5"
                    >
                      <div
                        style={{
                          color: "var(--vtf-ink-muted)",
                          fontFamily: "var(--vtf-font-mono)",
                        }}
                        className="text-[10px] font-semibold"
                      >
                        {spec.k}
                      </div>
                      <div
                        style={{ fontFamily: "var(--vtf-font-mono)" }}
                        className="mt-0.5 text-xs font-bold"
                      >
                        {spec.v}
                      </div>
                    </div>
                  ))}
                </div>
                <pre
                  style={{
                    backgroundColor: "var(--vtf-bg-subtle)",
                    borderColor: "var(--vtf-border)",
                    borderRadius: "var(--vtf-radius-sm)",
                    fontFamily: "var(--vtf-font-mono)",
                    color: "var(--vtf-ink-secondary)",
                  }}
                  className="overflow-x-auto border p-3 text-[11px] leading-relaxed"
                >
                  <code>{`import { createVuetify } from 'vuetify'\nimport { ${blueprint} } from 'vuetify/blueprints'\n\nexport default createVuetify({ blueprint: ${blueprint} })`}</code>
                </pre>
              </div>
            </VuetifyCard>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6">
        {/* Signature Live <v-app> Shell Interactive Demo (responds to MD1/MD2/MD3!) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div
                style={{ color: "var(--vtf-primary-ink)", fontFamily: "var(--vtf-font-mono)" }}
                className="text-xs font-semibold uppercase"
              >
                v-app · v-app-bar · v-navigation-drawer · v-data-table
              </div>
              <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {isZh
                  ? "实时交互式 Vuetify 应用壳层与 DataTable"
                  : "Live Vuetify Application Shell & DataTable"}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <VuetifyChip tone="primary">
                <span>Blueprint: {bp.label}</span>
              </VuetifyChip>
              <VuetifyButton variant="outlined" size="xs" onClick={() => setRail((r) => !r)}>
                {rail ? <PanelLeftOpen size={13} /> : <PanelLeftClose size={13} />}
                <span>
                  {rail ? (isZh ? "展开抽屉" : "Expand Rail") : isZh ? "收起窄轨" : "Collapse Rail"}
                </span>
              </VuetifyButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--vtf-bg-card)",
              borderColor: "var(--vtf-border)",
              borderRadius: bp.radius,
              boxShadow: `var(--vtf-elevation-${bp.cardElevation})`,
            }}
            className="overflow-hidden border"
          >
            {/* Nested v-app-bar */}
            <div
              style={{
                backgroundColor: "var(--vtf-primary)",
                color: "var(--vtf-ink-on-primary)",
                boxShadow: "var(--vtf-elevation-2)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setRail((r) => !r)}
                  aria-label="Toggle drawer"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded"
                >
                  <Menu size={16} />
                </button>
                <span className="text-xs font-bold tracking-[0.02em] uppercase">
                  {isZh ? `VeloDeck 控制台 (${bp.label})` : `VeloDeck Console (${bp.label})`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: "var(--vtf-font-mono)" }} className="text-[11px]">
                  radius: {bp.radius}
                </span>
              </div>
            </div>

            {/* Nested v-navigation-drawer + v-main */}
            <div className="flex flex-col md:flex-row">
              <aside
                style={{
                  backgroundColor: "var(--vtf-bg-subtle)",
                  borderColor: "var(--vtf-border)",
                }}
                className={`vtf-ctrl shrink-0 border-b p-2.5 md:border-r md:border-b-0 ${
                  rail ? "md:w-[60px]" : "md:w-[200px]"
                }`}
              >
                <div className="flex flex-wrap gap-1 md:flex-col">
                  {(
                    [
                      {
                        id: "table",
                        zh: "服务数据表",
                        en: "Services",
                        icon: <Database size={14} />,
                      },
                      {
                        id: "overview",
                        zh: "布局概览",
                        en: "Overview",
                        icon: <LayoutGrid size={14} />,
                      },
                      {
                        id: "settings",
                        zh: "蓝图默认项",
                        en: "Defaults",
                        icon: <Settings size={14} />,
                      },
                    ] as const
                  ).map((item) => {
                    const active = drawerTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setDrawerTab(item.id)}
                        style={{
                          backgroundColor: active ? "var(--vtf-primary-soft)" : "transparent",
                          color: active ? "var(--vtf-primary-ink)" : "var(--vtf-ink-secondary)",
                          borderLeftColor: active ? "var(--vtf-primary)" : "transparent",
                          borderRadius: bp.radius,
                        }}
                        className={`vtf-ctrl flex cursor-pointer items-center gap-2 border-l-3 px-2.5 py-2 text-xs font-semibold ${
                          rail ? "md:justify-center md:px-0" : ""
                        }`}
                      >
                        {item.icon}
                        <span className={rail ? "md:hidden" : ""}>{isZh ? item.zh : item.en}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="min-w-0 flex-1 space-y-4 p-4 sm:p-5">
                {drawerTab === "table" && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
                        <Search
                          size={14}
                          style={{ color: "var(--vtf-ink-muted)" }}
                          className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                        />
                        <input
                          value={tableQuery}
                          onChange={(e) => setTableQuery(e.target.value)}
                          placeholder={
                            isZh ? "过滤服务名或区域..." : "Filter services or regions..."
                          }
                          style={{
                            backgroundColor: "var(--vtf-bg-card)",
                            borderColor: "var(--vtf-input)",
                            color: "var(--vtf-ink)",
                            borderRadius: bp.radius,
                          }}
                          className="vtf-ctrl vtf-focus h-8 w-full border pr-3 pl-8 text-xs"
                        />
                      </div>
                      <VuetifyButton
                        variant={bp.btnVariant}
                        size="xs"
                        style={{ borderRadius: bp.btnRadius }}
                        onClick={() =>
                          setSnackMsg(
                            isZh ? "已刷新全部节点状态（v-data-table）" : "Synced live cluster rows"
                          )
                        }
                      >
                        <span>{isZh ? "刷新节点" : "Sync Cluster"}</span>
                      </VuetifyButton>
                    </div>

                    <div
                      style={{ borderColor: "var(--vtf-border)", borderRadius: bp.radius }}
                      className="overflow-x-auto border"
                    >
                      <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                        <thead>
                          <tr
                            style={{
                              backgroundColor: "var(--vtf-bg-muted)",
                              borderColor: "var(--vtf-border)",
                              color: "var(--vtf-ink-muted)",
                              fontFamily: "var(--vtf-font-mono)",
                            }}
                            className="border-b text-[11px] uppercase"
                          >
                            <th className="px-3 py-2 font-semibold">ID</th>
                            <th className="px-3 py-2 font-semibold">{isZh ? "服务" : "SERVICE"}</th>
                            <th className="px-3 py-2 font-semibold">{isZh ? "区域" : "REGION"}</th>
                            <th className="px-3 py-2 font-semibold">{isZh ? "状态" : "STATUS"}</th>
                            <th className="px-3 py-2 text-right font-semibold">
                              {isZh ? "操作" : "ACTION"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredRows.map((row) => (
                            <tr
                              key={row.id}
                              style={{ borderColor: "var(--vtf-border)" }}
                              className="vtf-ctrl border-b last:border-b-0 hover:bg-[var(--vtf-bg-hover)]"
                            >
                              <td
                                style={{
                                  fontFamily: "var(--vtf-font-mono)",
                                  color: "var(--vtf-primary-ink)",
                                }}
                                className="px-3 py-2.5 font-bold"
                              >
                                {row.id}
                              </td>
                              <td className="px-3 py-2.5 font-semibold">{row.service}</td>
                              <td
                                style={{
                                  fontFamily: "var(--vtf-font-mono)",
                                  color: "var(--vtf-ink-muted)",
                                }}
                                className="px-3 py-2.5"
                              >
                                {row.region} · {row.latency}
                              </td>
                              <td className="px-3 py-2.5">
                                <VuetifyChip
                                  tone={
                                    row.status === "Healthy"
                                      ? "success"
                                      : row.status === "Canary"
                                        ? "primary"
                                        : "warning"
                                  }
                                >
                                  {row.status}
                                </VuetifyChip>
                              </td>
                              <td className="px-3 py-2.5 text-right">
                                <VuetifyButton
                                  variant="text"
                                  size="xs"
                                  style={{ borderRadius: bp.btnRadius }}
                                  onClick={() =>
                                    setSnackMsg(
                                      isZh
                                        ? `已重启 ${row.service}（${row.region}）`
                                        : `Restarted ${row.service} in ${row.region}`
                                    )
                                  }
                                >
                                  {isZh ? "重启" : "Restart"}
                                </VuetifyButton>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                {drawerTab === "overview" && (
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        label: isZh ? "活跃节点" : "Active Nodes",
                        val: "48",
                        tone: "primary" as const,
                      },
                      {
                        label: isZh ? "日请求量" : "Daily Requests",
                        val: "1.92M",
                        tone: "secondary" as const,
                      },
                      {
                        label: isZh ? "平均可用率" : "Uptime SLA",
                        val: "99.98%",
                        tone: "success" as const,
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        style={{
                          backgroundColor: "var(--vtf-bg-subtle)",
                          borderColor: "var(--vtf-border)",
                          borderRadius: bp.radius,
                        }}
                        className="space-y-1.5 border p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span style={{ color: "var(--vtf-ink-muted)" }} className="text-xs">
                            {stat.label}
                          </span>
                          <VuetifyChip tone={stat.tone}>{bp.label}</VuetifyChip>
                        </div>
                        <div
                          style={{ fontFamily: "var(--vtf-font-mono)" }}
                          className="vtf-tabular text-2xl font-bold"
                        >
                          {stat.val}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {drawerTab === "settings" && (
                  <div className="space-y-3">
                    <div className="text-sm font-bold">
                      {isZh ? "全局默认属性覆盖 (defaults)" : "Global Defaults Provider"}
                    </div>
                    <p
                      style={{ color: "var(--vtf-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh
                        ? "通过 Blueprint 与 defaults 树，可在不修改业务模板的前提下统一调整全站 VBtn、VCard 与 VTextField 的圆角、密度与海拔。"
                        : "Blueprints and global defaults let teams switch VBtn, VCard, and VTextField radii, elevation, and density across an entire app from one file."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(["md1", "md2", "md3"] as const).map((preset) => (
                        <VuetifyButton
                          key={preset}
                          variant={blueprint === preset ? "elevated" : "outlined"}
                          size="xs"
                          style={{ borderRadius: bp.btnRadius }}
                          onClick={() => switchBlueprint(preset)}
                        >
                          {preset.toUpperCase()} ({blueprintConfig[preset].year})
                        </VuetifyButton>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Elevation Ladder + 3 Official Pillars */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <VuetifyCard
              elevation={elevation}
              title={isZh ? "结构化阴影海拔检验器" : "Structured Elevation Shadow Explorer"}
              subtitle={
                isZh
                  ? "点击切换此卡片的真实阴影层级（elevation-0 至 8）"
                  : "Click any elevation step to preview multi-layer shadow depth"
              }
              action={
                <VuetifyChip tone="primary">
                  <Layers size={11} />
                  <span>EL-{elevation}</span>
                </VuetifyChip>
              }
            >
              <div className="space-y-4 p-4">
                <div className="grid grid-cols-5 gap-2">
                  {([0, 1, 2, 4, 8] as const).map((el) => (
                    <button
                      key={el}
                      type="button"
                      onClick={() => setElevation(el)}
                      style={{
                        backgroundColor:
                          elevation === el ? "var(--vtf-primary-soft)" : "var(--vtf-bg-card)",
                        borderColor: elevation === el ? "var(--vtf-primary)" : "var(--vtf-border)",
                        color: elevation === el ? "var(--vtf-primary-ink)" : "var(--vtf-ink)",
                        borderRadius: "var(--vtf-radius-sm)",
                        boxShadow: el === 0 ? "none" : `var(--vtf-elevation-${el})`,
                      }}
                      className="vtf-ctrl vtf-focus cursor-pointer border py-2.5 text-center font-mono text-xs font-bold"
                    >
                      EL-{el}
                    </button>
                  ))}
                </div>
                <p
                  style={{ color: "var(--vtf-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "Vuetify 用结构化阴影清晰区分底板、内容卡片（EL-1/2）、顶部 AppBar（EL-4）与悬浮 Snackbar / Dialog（EL-8）。"
                    : "Vuetify uses disciplined elevation tiers to separate app grounds, cards (EL-1/2), AppBars (EL-4), and floating Snackbars or Dialogs (EL-8)."}
                </p>
              </div>
            </VuetifyCard>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                icon: <Sliders size={16} />,
                title: { zh: "组合式布局引擎", en: "Composable Layout Engine" },
                desc: {
                  zh: "useLayout 与 useDisplay 自动协调 AppBar、Drawer、SystemBar 与 Footer 占位。",
                  en: "useLayout and useDisplay coordinate AppBars, Drawers, and Footers without manual CSS offsets.",
                },
              },
              {
                icon: <Globe size={16} />,
                title: { zh: "40+ 语言与 RTL 支持", en: "40+ Locales & RTL" },
                desc: {
                  zh: "内置国际化文案与双向排版镜像，面向全球化 Vue 业务开箱即用。",
                  en: "Ships built-in translations and right-to-left mirroring for global Vue applications.",
                },
              },
              {
                icon: <Code2 size={16} />,
                title: { zh: "Vite 按需自动导入", en: "Tree-Shaking via Vite" },
                desc: {
                  zh: "配合 vite-plugin-vuetify 自动注册模板中出现的组件与指令，极速冷启动。",
                  en: "vite-plugin-vuetify automatically imports only the components used in your templates.",
                },
              },
              {
                icon: <Bell size={16} />,
                title: { zh: "Snackbar 撤销队列", en: "Snackbar Action Queue" },
                desc: {
                  zh: "反相底部提示条自带超时管理与撤销操作键，适合高频数据变更反馈。",
                  en: "Inverted toast notifications with timeout controls and one-click Undo actions.",
                },
              },
            ].map((card) => (
              <VuetifyCard key={card.title.en} elevation={1} className="space-y-2 p-4">
                <div className="flex items-center gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--vtf-primary-soft)",
                      color: "var(--vtf-primary-ink)",
                      borderRadius: "var(--vtf-radius-sm)",
                    }}
                    className="inline-flex h-7 w-7 items-center justify-center"
                  >
                    {card.icon}
                  </span>
                  <h3 className="text-sm font-bold">{isZh ? card.title.zh : card.title.en}</h3>
                </div>
                <p
                  style={{ color: "var(--vtf-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </VuetifyCard>
            ))}
          </div>
        </section>

        {/* Floating Inverted Snackbar */}
        <div className="flex justify-end">
          <VuetifySnackbar
            open={Boolean(snackMsg)}
            message={snackMsg ?? ""}
            actionLabel={isZh ? "撤销" : "UNDO"}
            onAction={() => {
              setBlueprint(lastBlueprint);
              setSnackMsg(
                isZh
                  ? `已恢复至 ${lastBlueprint.toUpperCase()} Blueprint`
                  : `Restored ${lastBlueprint.toUpperCase()} Blueprint`
              );
            }}
            onClose={() => setSnackMsg(null)}
          />
        </div>
      </main>

      {/* Official Vuetify Footer */}
      <footer
        style={{
          backgroundColor: "var(--vtf-bg-card)",
          borderColor: "var(--vtf-border)",
        }}
        className="mt-6 border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <VeloDeckMark className="h-6 w-6" />
              <span className="text-sm font-bold">VeloDeck · Vuetify 3</span>
            </div>
            <p style={{ color: "var(--vtf-ink-muted)" }} className="text-xs leading-relaxed">
              {isZh
                ? "面向 Vue 3 的开源 Material Blueprint 组件框架与应用布局系统。"
                : "Open-source Vue 3 component framework powered by Material Blueprints."}
            </p>
          </div>
          {[
            {
              title: isZh ? "框架核心" : "Framework",
              links: [
                "Blueprints (MD1/2/3)",
                "Application Layout",
                "DataTable & Iterator",
                "Sass Variables",
              ],
            },
            {
              title: isZh ? "开发工具" : "Tooling",
              links: ["create-vuetify", "vite-plugin-vuetify", "Vuetify Play", "Wireframes"],
            },
            {
              title: isZh ? "开源社区" : "Community",
              links: ["GitHub", "Discord", "Release Notes", "MIT License"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2">
              <div className="text-xs font-bold">{col.title}</div>
              <ul style={{ color: "var(--vtf-ink-muted)" }} className="space-y-1.5 text-xs">
                {col.links.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
