import { ArrowRight, Cpu, Database, Globe, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  CldButton,
  CldContainer,
  CldFlashbar,
  CldIcon,
  CldStatusIndicator,
  StrataGridMark,
} from "../primitives";

const REGIONS = [
  {
    id: "us-east-1",
    label: "us-east-1",
    name: { zh: "美东 · 弗吉尼亚", en: "US East (N. Virginia)" },
    nodes: "148 / 150",
    cpuAvg: "42.6%",
    storage: "84.2 TiB",
    health: "running" as const,
  },
  {
    id: "ap-northeast-1",
    label: "ap-northeast-1",
    name: { zh: "亚太 · 东京", en: "Asia Pacific (Tokyo)" },
    nodes: "96 / 96",
    cpuAvg: "36.1%",
    storage: "51.8 TiB",
    health: "running" as const,
  },
  {
    id: "eu-central-1",
    label: "eu-central-1",
    name: { zh: "欧洲 · 法兰克福", en: "Europe (Frankfurt)" },
    nodes: "62 / 64",
    cpuAvg: "78.4%",
    storage: "39.0 TiB",
    health: "warning" as const,
  },
] as const;

export default function CloudscapeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [regionIdx, setRegionIdx] = React.useState(0);
  const [showFlash, setShowFlash] = React.useState(true);
  const active = REGIONS[regionIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <header
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <StrataGridMark className="h-7 w-7" />
          <div>
            <div className="text-xs font-bold tracking-[-0.01em] sm:text-sm">
              {isZh ? "层格云控制台 · StrataGrid Cloud" : "StrataGrid Cloud Console"}
            </div>
            <div
              style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-nav-ink-muted)" }}
              className="text-[10px]"
            >
              acct: 8492-0114-3902 · IAM Admin
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {REGIONS.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegionIdx(idx)}
              style={{
                backgroundColor: idx === regionIdx ? "var(--cld-blue)" : "transparent",
                color: idx === regionIdx ? "var(--cld-ink-on-blue)" : "var(--cld-nav-ink-muted)",
                border: "1px solid var(--cld-nav-border)",
                borderRadius: "var(--cld-radius-pill)",
                fontFamily: "var(--cld-font-mono)",
              }}
              className="cld-btn-motion cld-focus-ring cursor-pointer px-2.5 py-1 text-[10px] font-semibold"
            >
              {r.label}
            </button>
          ))}
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-5 px-4 pt-5 sm:px-6 lg:px-8">
        {showFlash ? (
          <CldFlashbar
            tone={active.health === "warning" ? "warning" : "info"}
            title={
              active.health === "warning"
                ? isZh
                  ? "区域负载预警"
                  : "Regional Load Advisory"
                : isZh
                  ? "跨区服务健康"
                  : "All Regional Services Operational"
            }
            message={
              active.health === "warning"
                ? isZh
                  ? `${active.label} CPU 均值达到 ${active.cpuAvg}，建议开启弹性伸缩组。`
                  : `${active.label} CPU average is ${active.cpuAvg}; auto-scaling policy recommended.`
                : isZh
                  ? `${active.label}（${active.name.zh}）计算、块存储与 VPC 控制面延迟正常。`
                  : `${active.label} (${active.name.en}) compute, block storage, and VPC planes healthy.`
            }
            onDismiss={() => setShowFlash(false)}
          />
        ) : null}

        <div className="grid items-start gap-5 lg:grid-cols-12">
          <CldContainer
            className="min-w-0 lg:col-span-7"
            title={
              isZh ? "超大规模多云基础设施控制面" : "Cloud-scale multi-region operations console"
            }
            subtitle={active.name[locale]}
            actions={
              <CldStatusIndicator
                status={active.health}
                label={
                  active.health === "warning"
                    ? isZh
                      ? "需关注"
                      : "Elevated Load"
                    : isZh
                      ? "健康运行"
                      : "Healthy"
                }
                pulse
              />
            }
          >
            <div className="space-y-4">
              <p
                style={{ color: "var(--cld-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-sm"
              >
                {isZh
                  ? "以 Cloudscape Visual Refresh 16px 容器、深岩蓝全局顶栏与高密度分栏表格为核心，将跨区计算集群、块存储卷与安全组策略压缩至清晰可控的一屏视图。"
                  : "Built on Cloudscape Visual Refresh 16px containers, slate-blue headers, and split-panel data tables so operators inspect fleets, block volumes, and security rules without losing context."}
              </p>

              <div className="cld-tabular grid grid-cols-3 gap-2.5">
                {[
                  { label: isZh ? "活跃节点" : "Active Nodes", val: active.nodes },
                  { label: isZh ? "平均 CPU" : "Avg CPU", val: active.cpuAvg },
                  { label: isZh ? "块存储池" : "Block Pool", val: active.storage },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: "var(--cld-surface-alt)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="p-3"
                  >
                    <div
                      style={{ color: "var(--cld-ink-muted)" }}
                      className="text-[11px] font-semibold"
                    >
                      {kpi.label}
                    </div>
                    <div
                      style={{ fontFamily: "var(--cld-font-mono)" }}
                      className="mt-1 text-base font-bold sm:text-lg"
                    >
                      {kpi.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <CldButton variant="primary" size="lg">
                  <span>{isZh ? "启动新计算集群" : "Launch Compute Fleet"}</span>
                  <CldIcon icon={ArrowRight} size="sm" />
                </CldButton>
                <CldButton variant="normal" size="lg">
                  {isZh ? "打开分栏实例表" : "Open Split-Panel Table"}
                </CldButton>
              </div>
            </div>
          </CldContainer>

          <CldContainer
            className="min-w-0 lg:col-span-5"
            title={isZh ? "核心云服务入口" : "Core Infrastructure Services"}
            subtitle={isZh ? "最近访问服务" : "Recently visited"}
          >
            <div className="space-y-2.5">
              {[
                {
                  icon: Cpu,
                  name: isZh ? "弹性计算节点 (Compute)" : "Elastic Compute Fleet",
                  meta: "306 vCPU · arm64",
                  status: "running" as const,
                },
                {
                  icon: Database,
                  name: isZh ? "分布式块存储 (BlockStore)" : "Managed Block Volumes",
                  meta: "175 TiB · NVMe",
                  status: "running" as const,
                },
                {
                  icon: Globe,
                  name: isZh ? "虚拟私有云 (VPC Mesh)" : "Global VPC Subnets",
                  meta: "14 Subnets · NAT",
                  status: "info" as const,
                },
                {
                  icon: ShieldCheck,
                  name: isZh ? "身份与访问管理 (IAM)" : "IAM Roles & Policies",
                  meta: "42 Roles · MFA",
                  status: "running" as const,
                },
              ].map((svc) => (
                <div
                  key={svc.name}
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    border: "1px solid var(--cld-border)",
                    borderRadius: "var(--cld-radius-md)",
                  }}
                  className="flex items-center justify-between gap-2 p-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: "var(--cld-blue-soft)",
                        color: "var(--cld-blue-ink)",
                        borderRadius: "var(--cld-radius-sm)",
                      }}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                    >
                      <CldIcon icon={svc.icon} size="md" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{svc.name}</div>
                      <div
                        style={{
                          fontFamily: "var(--cld-font-mono)",
                          color: "var(--cld-ink-muted)",
                        }}
                        className="text-[10px]"
                      >
                        {svc.meta}
                      </div>
                    </div>
                  </div>
                  <CldStatusIndicator
                    status={svc.status}
                    label={svc.status === "info" ? "Sync" : "OK"}
                  />
                </div>
              ))}
            </div>
          </CldContainer>
        </div>
      </div>
    </div>
  );
}
