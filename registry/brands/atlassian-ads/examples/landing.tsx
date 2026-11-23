import { ArrowRight, CheckCircle2, FileText, GitBranch, Kanban } from "lucide-react";
import * as React from "react";
import {
  AdsBanner,
  AdsButton,
  AdsIcon,
  AdsLozenge,
  AdsSurface,
  RelaySprintMark,
} from "../primitives";

const SPRINTS = [
  {
    id: "sp24",
    label: "Sprint 24",
    status: "inprogress" as const,
    statusText: { zh: "冲刺进行中", en: "ACTIVE SPRINT" },
    committed: "42 SP",
    completed: "31 SP",
    blockers: "1",
    progress: 74,
    release: "v4.8.0-rc2",
  },
  {
    id: "sp23",
    label: "Sprint 23",
    status: "success" as const,
    statusText: { zh: "已按期交付", en: "SHIPPED" },
    committed: "38 SP",
    completed: "38 SP",
    blockers: "0",
    progress: 100,
    release: "v4.7.0",
  },
  {
    id: "sp25",
    label: "Sprint 25",
    status: "new" as const,
    statusText: { zh: "排期规划中", en: "PLANNING" },
    committed: "34 SP",
    completed: "0 SP",
    blockers: "0",
    progress: 12,
    release: "v4.9.0-plan",
  },
] as const;

export default function AtlassianLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sprintIdx, setSprintIdx] = React.useState(0);
  const active = SPRINTS[sprintIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Product Top Navigation Bar */}
        <AdsSurface
          elevation="default"
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-2.5">
            <RelaySprintMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold tracking-[-0.015em]">
                {isZh ? "接力冲刺 · RelaySprint Workspace" : "RelaySprint Workspace"}
              </div>
              <div
                style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                className="text-[10px]"
              >
                space: CORE-ENG · @atlaskit/tokens study
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AdsLozenge appearance="success" isBold>
              99.4% SLA
            </AdsLozenge>
            <AdsButton variant="default" size="sm">
              {isZh ? "工程 Wiki" : "Wiki Specs"}
            </AdsButton>
            <AdsButton variant="primary" size="sm">
              <span>{isZh ? "打开冲刺看板" : "Open Sprint Board"}</span>
              <AdsIcon icon={ArrowRight} size="xs" />
            </AdsButton>
          </div>
        </AdsSurface>

        {/* Hero Split */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <AdsLozenge appearance="inprogress">
              {isZh ? "敏捷看板 · 工程 RFC · 语义海拔" : "AGILE BOARDS · WIKI RFCS · ELEVATIONS"}
            </AdsLozenge>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "把冲刺看板、事项流转与技术文档收敛到同一语义秩序"
                : "Align sprint boards, issue flow, and specs in one token grammar"}
            </h1>
            <p
              style={{ color: "var(--ads-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "遵循 Sunken → Default → Raised → Overlay 四级海拔、#0C66E4 钴蓝焦点操作与大写语义 Lozenge，让百人研发团队一秒识别阻塞项与交付状态。"
                : "Built with Sunken-to-Overlay surface elevations, #0C66E4 cobalt actions, and semantic uppercase Lozenges so engineering teams spot blockers and release progress instantly."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AdsButton variant="primary" size="lg">
                <AdsIcon icon={Kanban} size="sm" />
                <span>{isZh ? "进入 Sprint 24" : "Launch Sprint 24"}</span>
              </AdsButton>
              <AdsButton variant="default" size="lg">
                <AdsIcon icon={FileText} size="sm" />
                <span>{isZh ? "阅读 RFC-09" : "Read RFC-09"}</span>
              </AdsButton>
            </div>
          </div>

          {/* Interactive Sprint Readiness Card */}
          <AdsSurface elevation="overlay" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {SPRINTS.map((sp, idx) => (
                  <AdsButton
                    key={sp.id}
                    variant={idx === sprintIdx ? "primary" : "default"}
                    size="sm"
                    onClick={() => setSprintIdx(idx)}
                  >
                    {sp.label}
                  </AdsButton>
                ))}
              </div>
              <AdsLozenge appearance={active.status} isBold>
                {active.statusText[locale]}
              </AdsLozenge>
            </div>

            <div className="ads-tabular grid grid-cols-3 gap-2.5">
              {[
                { label: isZh ? "承诺点数" : "Committed", val: active.committed },
                { label: isZh ? "已完成" : "Completed", val: active.completed },
                { label: isZh ? "阻塞事项" : "Blockers", val: active.blockers },
              ].map((stat) => (
                <AdsSurface key={stat.label} elevation="sunken" className="p-3">
                  <div
                    style={{ color: "var(--ads-ink-muted)" }}
                    className="text-[11px] font-semibold"
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ads-font-mono)" }}
                    className="mt-1 text-base font-bold sm:text-lg"
                  >
                    {stat.val}
                  </div>
                </AdsSurface>
              ))}
            </div>

            {/* Progress Track */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold">
                  <AdsIcon icon={GitBranch} size="xs" />
                  <span>{active.release}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                  className="ads-tabular font-bold"
                >
                  {active.progress}%
                </span>
              </div>
              <div
                style={{ backgroundColor: "var(--ads-bg-neutral)" }}
                className="h-2.5 w-full overflow-hidden rounded-[3px]"
              >
                <div
                  style={{
                    width: `${active.progress}%`,
                    backgroundColor:
                      active.status === "success"
                        ? "var(--ads-green)"
                        : active.status === "new"
                          ? "var(--ads-purple)"
                          : "var(--ads-blue)",
                    transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
                  }}
                  className="h-full"
                />
              </div>
            </div>

            <AdsBanner
              tone={active.status === "success" ? "success" : "info"}
              title={
                active.status === "success"
                  ? isZh
                    ? "版本发布检查全部通过"
                    : "All release gates verified"
                  : isZh
                    ? "跨团队依赖同步"
                    : "Cross-team dependency sync"
              }
            >
              <span className="flex items-center gap-1.5">
                <AdsIcon icon={CheckCircle2} size="xs" />
                <span>
                  {isZh
                    ? `关联发布分支 ${active.release} 已接入自动化构建与 RFC 签核钩子。`
                    : `Release branch ${active.release} is bound to CI checks and RFC approval hooks.`}
                </span>
              </span>
            </AdsBanner>
          </AdsSurface>
        </section>
      </div>
    </div>
  );
}
