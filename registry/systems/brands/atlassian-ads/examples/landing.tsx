import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  GitBranch,
  Kanban,
  Layers,
  Plus,
  Rocket,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";
import * as React from "react";
import {
  AdsAvatarGroup,
  type AdsAvatarPerson,
  AdsBanner,
  AdsButton,
  AdsGlobalNav,
  AdsIcon,
  AdsIssueTypeBadge,
  AdsLozenge,
  AdsPriorityIcon,
  AdsSurface,
  AdsTabs,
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
    burndown: [42, 38, 34, 27, 20, 15, 11],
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
    burndown: [38, 32, 26, 19, 12, 5, 0],
  },
  {
    id: "sp25",
    label: "Sprint 25",
    status: "new" as const,
    statusText: { zh: "排期规划中", en: "PLANNING" },
    committed: "34 SP",
    completed: "4 SP",
    blockers: "0",
    progress: 12,
    release: "v4.9.0-plan",
    burndown: [34, 34, 32, 30, 30, 30, 30],
  },
] as const;

const SUITE_PILLARS = [
  {
    id: "boards",
    icon: Kanban,
    tag: "BOARDS",
    tone: "inprogress" as const,
    title: { zh: "冲刺看板与待办排期", en: "Agile Sprint Boards & Backlog" },
    desc: {
      zh: "用清晰列状态、WIP 限流与史诗过滤统筹百人研发交付，实时暴露阻塞事项与吞吐趋势。",
      en: "Coordinate multi-squad delivery with WIP caps, epic swimming lanes, and instant blocker visibility.",
    },
    metric: { zh: "平均交付周期 -28%", en: "28% faster cycle time" },
    sampleKey: "RS-412",
    sampleTitle: {
      zh: "为 OAuth2 客户端补齐 PKCE 刷新令牌轮换",
      en: "Ship PKCE refresh token rotation for OAuth2 clients",
    },
  },
  {
    id: "wiki",
    icon: FileText,
    tag: "WIKI",
    tone: "new" as const,
    title: { zh: "工程知识库与架构 RFC", en: "Engineering Wiki & Decision RFCs" },
    desc: {
      zh: "将技术提案、ADR 架构决策与上线检查表直接关联至冲刺史诗，彻底告别孤立文档。",
      en: "Link architectural RFCs, ADRs, and incident runbooks directly to active epics and pull requests.",
    },
    metric: { zh: "342 份已签核 RFC", en: "342 approved RFCs" },
    sampleKey: "RFC-12",
    sampleTitle: {
      zh: "多活读副本故障自动切流架构方案",
      en: "Regional read-replica automatic failover design",
    },
  },
  {
    id: "releases",
    icon: Rocket,
    tag: "RELEASES",
    tone: "success" as const,
    title: { zh: "版本闸门与灰度追踪", en: "Release Gates & Rollout Tracking" },
    desc: {
      zh: "汇聚 PR 合并记录、自动化测试通过率与变更日志，一键确认版本是否满足上线门槛。",
      en: "Aggregate merged branches, CI check suites, and changelogs into one verifiable release checklist.",
    },
    metric: { zh: "99.4% 按期发版率", en: "99.4% on-time releases" },
    sampleKey: "REL-48",
    sampleTitle: {
      zh: "v4.8.0-rc2 生产集群灰度验证通过",
      en: "v4.8.0-rc2 production canary gates verified",
    },
  },
  {
    id: "automation",
    icon: Workflow,
    tag: "RULES",
    tone: "moved" as const,
    title: { zh: "无代码工作流自动化", en: "No-Code Workflow Automation" },
    desc: {
      zh: "基于 Git 合并、SLA 超时与优先级变更自动流转状态并通知评审人，减少手工维护。",
      en: "Trigger issue transitions, reviewer reminders, and release notes automatically from Git and SLA events.",
    },
    metric: { zh: "每周节省 14.5 小时", en: "14.5 hrs saved weekly" },
    sampleKey: "AUTO-19",
    sampleTitle: {
      zh: "高优缺陷超过 4 小时未认领自动升级提醒",
      en: "Escalate unassigned P0 bugs after 4-hour SLA window",
    },
  },
] as const;

const ROADMAP_EPICS = [
  {
    key: "CORE-101",
    name: { zh: "身份联盟与 OAuth2 PKCE 升级", en: "Identity Federation & OAuth2 PKCE" },
    squad: "Platform Security",
    status: "inprogress" as const,
    statusLabel: { zh: "进行中", en: "IN PROGRESS" },
    startPct: 8,
    widthPct: 58,
    donePct: 76,
    quarter: "Q3–Q4",
  },
  {
    key: "DATA-204",
    name: { zh: "多区只读副本自动故障切流", en: "Multi-Region Read-Replica Failover" },
    squad: "Core Storage",
    status: "success" as const,
    statusLabel: { zh: "已上线", en: "SHIPPED" },
    startPct: 4,
    widthPct: 42,
    donePct: 100,
    quarter: "Q3",
  },
  {
    key: "ENT-318",
    name: { zh: "企业席位批量 CSV 导入与审计日志", en: "Enterprise Bulk Seat Import & Audit Log" },
    squad: "Admin Console",
    status: "moved" as const,
    statusLabel: { zh: "评审中", en: "IN REVIEW" },
    startPct: 30,
    widthPct: 48,
    donePct: 54,
    quarter: "Q4",
  },
  {
    key: "AUTO-409",
    name: {
      zh: "Webhook 指数退避重试与死信队列",
      en: "Webhook Backoff Queue & Dead-Letter Replay",
    },
    squad: "Integrations",
    status: "new" as const,
    statusLabel: { zh: "规划中", en: "PLANNED" },
    startPct: 52,
    widthPct: 40,
    donePct: 18,
    quarter: "Q4–Q1",
  },
] as const;

const SQUAD_MEMBERS: AdsAvatarPerson[] = [
  { id: "yl", initials: "YL", name: "Yue Lin", tone: "blue" },
  { id: "mc", initials: "MC", name: "Maya Chen", tone: "green" },
  { id: "kr", initials: "KR", name: "Kenji R.", tone: "purple" },
  { id: "st", initials: "ST", name: "Sofia T.", tone: "amber" },
];

export default function AtlassianLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sprintIdx, setSprintIdx] = React.useState(0);
  const [heroTab, setHeroTab] = React.useState<"velocity" | "issues" | "releases">("velocity");
  const [activePillarId, setActivePillarId] = React.useState<string>("boards");
  const [quickModalOpen, setQuickModalOpen] = React.useState(false);
  const [quickTitle, setQuickTitle] = React.useState("");
  const [createdBanner, setCreatedBanner] = React.useState<string | null>(null);
  const [selectedOwner, setSelectedOwner] = React.useState<string | null>(null);

  const active = SPRINTS[sprintIdx];
  const activePillar = SUITE_PILLARS.find((p) => p.id === activePillarId) ?? SUITE_PILLARS[0];

  const handleQuickCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    setCreatedBanner(
      isZh
        ? `已将新事项 RS-440「${quickTitle.trim()}」加入 ${active.label}`
        : `Created RS-440 "${quickTitle.trim()}" in ${active.label}`
    );
    setQuickTitle("");
    setQuickModalOpen(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      <AdsGlobalNav
        locale={locale}
        activeSection="overview"
        onCreateClick={() => setQuickModalOpen(true)}
        createLabel={isZh ? "新建事项" : "Create"}
      />

      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        {createdBanner ? (
          <AdsBanner tone="success" title={isZh ? "工作项已同步至冲刺看板" : "Issue Created"}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{createdBanner}</span>
              <AdsButton variant="subtle" size="sm" onClick={() => setCreatedBanner(null)}>
                {isZh ? "知道了" : "Dismiss"}
              </AdsButton>
            </div>
          </AdsBanner>
        ) : null}

        {/* Inline Quick-Create Overlay Sheet */}
        {quickModalOpen ? (
          <AdsSurface elevation="overlay" className="ads-card-in space-y-3 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AdsIssueTypeBadge type="story" />
                <span className="text-xs font-bold">
                  {isZh
                    ? `快速创建工作项 · ${active.label}`
                    : `Quick Create Issue · ${active.label}`}
                </span>
              </div>
              <AdsButton variant="subtle" size="sm" onClick={() => setQuickModalOpen(false)}>
                <AdsIcon icon={X} size="xs" />
              </AdsButton>
            </div>
            <form onSubmit={handleQuickCreate} className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--ads-bg)",
                  border: "1.5px solid var(--ads-border-strong)",
                  borderRadius: "var(--ads-radius-sm)",
                }}
                className="ads-input-shell min-w-0 flex-1 px-2.5 py-1.5"
              >
                <input
                  type="text"
                  value={quickTitle}
                  onChange={(e) => setQuickTitle(e.target.value)}
                  placeholder={
                    isZh
                      ? "例如：支持 SAML 组属性自动映射项目角色…"
                      : "e.g. Map SAML group claims to project roles…"
                  }
                  style={{ color: "var(--ads-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <AdsButton type="submit" variant="primary" size="md">
                <AdsIcon icon={Plus} size="xs" />
                <span>{isZh ? "加入冲刺" : "Add to Sprint"}</span>
              </AdsButton>
            </form>
          </AdsSurface>
        ) : null}

        {/* Section 1: Hero Split + Live Sprint Command Card */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <AdsLozenge appearance="inprogress" isBold>
                {isZh ? "研发协同平台" : "TEAM WORKSPACE"}
              </AdsLozenge>
              <AdsLozenge appearance="success">99.95% UPTIME</AdsLozenge>
            </div>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "把敏捷冲刺、架构 RFC 与版本交付汇入同一工作流"
                : "Connect sprint boards, engineering RFCs, and releases in one workspace"}
            </h1>
            <p
              style={{ color: "var(--ads-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "从需求拆解到生产发布，研发、产品与运维团队在统一的看板队列、决策文档与自动化闸门中实时同步，零上下文切换。"
                : "Plan iterations, review technical architecture decisions, and track production release gates across every squad without losing context."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AdsButton
                variant="primary"
                size="lg"
                onClick={() => {
                  setSprintIdx(0);
                  setHeroTab("issues");
                }}
              >
                <AdsIcon icon={Kanban} size="sm" />
                <span>{isZh ? "查看 Sprint 24 队列" : "Inspect Sprint 24"}</span>
              </AdsButton>
              <AdsButton variant="default" size="lg" onClick={() => setQuickModalOpen(true)}>
                <AdsIcon icon={Plus} size="sm" />
                <span>{isZh ? "新建工作项" : "Create Work Item"}</span>
              </AdsButton>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <AdsAvatarGroup
                people={SQUAD_MEMBERS}
                selectedId={selectedOwner}
                onSelect={setSelectedOwner}
              />
              <span style={{ color: "var(--ads-ink-muted)" }} className="text-[11px] font-medium">
                {selectedOwner
                  ? isZh
                    ? `已聚焦成员：${SQUAD_MEMBERS.find((m) => m.id === selectedOwner)?.name}`
                    : `Focused member: ${SQUAD_MEMBERS.find((m) => m.id === selectedOwner)?.name}`
                  : isZh
                    ? "4 个核心工程小组正在 Sprint 24 协作"
                    : "4 engineering squads active in Sprint 24"}
              </span>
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

            <AdsTabs
              activeId={heroTab}
              onChange={setHeroTab}
              tabs={[
                { id: "velocity", label: isZh ? "燃尽与速率" : "Velocity" },
                { id: "issues", label: isZh ? "关键事项" : "Key Issues", count: 3 },
                { id: "releases", label: isZh ? "发布检查" : "Release Gate" },
              ]}
            />

            {heroTab === "velocity" ? (
              <div className="space-y-4">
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

                {/* Mini Sprint Burndown Bar Strip */}
                <AdsSurface elevation="sunken" className="space-y-2 p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold">
                      {isZh ? "剩余故事点燃尽趋势 (Day 1–7)" : "Remaining Story Points (Day 1–7)"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                      className="ads-tabular font-bold"
                    >
                      {active.progress}% {isZh ? "达成" : "done"}
                    </span>
                  </div>
                  <div className="grid h-16 grid-cols-7 items-end gap-1.5 pt-1">
                    {active.burndown.map((pts, dayIdx) => {
                      const heightPct = Math.max(8, Math.round((pts / 44) * 100));
                      return (
                        <div
                          key={dayIdx}
                          className="flex h-full flex-col items-center justify-end gap-1"
                        >
                          <div
                            style={{
                              height: `${heightPct}%`,
                              backgroundColor:
                                active.status === "success"
                                  ? "var(--ads-green)"
                                  : active.status === "new"
                                    ? "var(--ads-purple)"
                                    : "var(--ads-blue)",
                              borderRadius: "var(--ads-radius-xs)",
                              transition: "height 200ms cubic-bezier(0.2, 0, 0, 1)",
                            }}
                            className="w-full"
                          />
                          <span
                            style={{
                              fontFamily: "var(--ads-font-mono)",
                              color: "var(--ads-ink-muted)",
                            }}
                            className="text-[9px]"
                          >
                            D{dayIdx + 1}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </AdsSurface>
              </div>
            ) : null}

            {heroTab === "issues" ? (
              <div className="space-y-2">
                {[
                  {
                    key: "RS-412",
                    type: "story" as const,
                    prio: "high" as const,
                    title: isZh
                      ? "OAuth2 PKCE 刷新令牌轮换与吊销"
                      : "OAuth2 PKCE refresh token rotation & revocation",
                    state: "inprogress" as const,
                    stateLabel: "IN PROGRESS",
                    pts: 5,
                  },
                  {
                    key: "RS-418",
                    type: "task" as const,
                    prio: "medium" as const,
                    title: isZh
                      ? "Webhook 死信队列指数退避重试器"
                      : "Webhook dead-letter exponential backoff worker",
                    state: "moved" as const,
                    stateLabel: "IN REVIEW",
                    pts: 3,
                  },
                  {
                    key: "RS-425",
                    type: "bug" as const,
                    prio: "highest" as const,
                    title: isZh
                      ? "修复高并发席位扩容时的计费锁竞争"
                      : "Fix seat-billing lock contention under burst upgrades",
                    state: "removed" as const,
                    stateLabel: "BLOCKED",
                    pts: 8,
                  },
                ].map((item) => (
                  <AdsSurface
                    key={item.key}
                    elevation="raised"
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <AdsIssueTypeBadge type={item.type} />
                      <span
                        style={{
                          fontFamily: "var(--ads-font-mono)",
                          color: "var(--ads-ink-muted)",
                        }}
                        className="text-[11px] font-semibold"
                      >
                        {item.key}
                      </span>
                      <span className="truncate text-xs font-semibold">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AdsPriorityIcon priority={item.prio} />
                      <AdsLozenge appearance={item.state}>{item.stateLabel}</AdsLozenge>
                      <span
                        style={{
                          backgroundColor: "var(--ads-bg-neutral)",
                          color: "var(--ads-ink-secondary)",
                          fontFamily: "var(--ads-font-mono)",
                        }}
                        className="ads-tabular rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                      >
                        {item.pts}
                      </span>
                    </div>
                  </AdsSurface>
                ))}
              </div>
            ) : null}

            {heroTab === "releases" ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold">
                    <AdsIcon icon={GitBranch} size="xs" />
                    <span>{active.release}</span>
                  </span>
                  <AdsLozenge appearance={active.status === "success" ? "success" : "inprogress"}>
                    {active.status === "success" ? "ALL GATES GREEN" : "CANARY 25%"}
                  </AdsLozenge>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    {
                      label: isZh ? "集成回归测试" : "Integration Suite",
                      val: "1,482 / 1,482",
                      ok: true,
                    },
                    {
                      label: isZh ? "架构 RFC 签核" : "RFC Approvals",
                      val: "3 / 3 Signed",
                      ok: true,
                    },
                    {
                      label: isZh ? "安全依赖扫描" : "SBOM & CVE Audit",
                      val: "0 Critical",
                      ok: true,
                    },
                    {
                      label: isZh ? "灰度错误率" : "Canary Error Budget",
                      val: "0.02% (<0.1%)",
                      ok: true,
                    },
                  ].map((gate) => (
                    <AdsSurface
                      key={gate.label}
                      elevation="sunken"
                      className="flex items-center justify-between px-3 py-2 text-xs"
                    >
                      <span className="flex items-center gap-1.5 font-semibold">
                        <AdsIcon icon={ShieldCheck} size="xs" />
                        <span>{gate.label}</span>
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--ads-font-mono)",
                          color: "var(--ads-green-ink)",
                        }}
                        className="ads-tabular text-[11px] font-bold"
                      >
                        {gate.val}
                      </span>
                    </AdsSurface>
                  ))}
                </div>
              </div>
            ) : null}

            <AdsBanner
              tone={active.status === "success" ? "success" : "info"}
              title={
                active.status === "success"
                  ? isZh
                    ? "版本发布检查全部通过"
                    : "All release gates verified"
                  : isZh
                    ? "跨团队依赖同步中"
                    : "Cross-team dependency sync active"
              }
            >
              <span className="flex items-center gap-1.5">
                <AdsIcon icon={CheckCircle2} size="xs" />
                <span>
                  {isZh
                    ? `发布分支 ${active.release} 已自动关联 CI 构建、变更日志与架构 RFC 签核记录。`
                    : `Release branch ${active.release} is linked to CI checks, automated changelogs, and RFC approvals.`}
                </span>
              </span>
            </AdsBanner>
          </AdsSurface>
        </section>

        {/* Section 2: Connected Workspace Product Pillars */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold tracking-[-0.015em]">
                {isZh ? "一体化研发协同套件" : "Connected Engineering Suite"}
              </h2>
              <p style={{ color: "var(--ads-ink-muted)" }} className="text-xs">
                {isZh
                  ? "点击任意模块预览真实工作流联动"
                  : "Select any module to preview live cross-tool links"}
              </p>
            </div>
            <AdsLozenge appearance={activePillar.tone}>{activePillar.tag}</AdsLozenge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SUITE_PILLARS.map((pillar) => {
              const selected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  style={{
                    backgroundColor: selected ? "var(--ads-bg)" : "var(--ads-bg-raised)",
                    border: selected
                      ? "1.5px solid var(--ads-blue)"
                      : "1.5px solid var(--ads-border)",
                    boxShadow: selected ? "var(--ads-shadow-overlay)" : "var(--ads-shadow-raised)",
                    borderRadius: "var(--ads-radius-md)",
                  }}
                  className="ads-btn-motion ads-focus-ring flex cursor-pointer flex-col justify-between gap-3 p-4 text-left"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        style={{
                          backgroundColor: selected ? "var(--ads-blue)" : "var(--ads-blue-soft)",
                          color: selected ? "var(--ads-ink-on-blue)" : "var(--ads-blue-ink)",
                          borderRadius: "var(--ads-radius-sm)",
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center"
                      >
                        <AdsIcon icon={pillar.icon} size="md" />
                      </span>
                      <AdsLozenge appearance={pillar.tone} isBold={selected}>
                        {pillar.tag}
                      </AdsLozenge>
                    </div>
                    <div className="text-sm font-bold">{pillar.title[locale]}</div>
                    <p
                      style={{ color: "var(--ads-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {pillar.desc[locale]}
                    </p>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--ads-font-mono)",
                      color: "var(--ads-blue-ink)",
                      borderTop: "1px solid var(--ads-border)",
                    }}
                    className="flex items-center justify-between pt-2.5 text-[11px] font-bold"
                  >
                    <span>{pillar.metric[locale]}</span>
                    <AdsIcon icon={ArrowRight} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>

          <AdsSurface
            elevation="default"
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <AdsIcon icon={Layers} size="sm" />
              <span
                style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                className="font-bold"
              >
                {activePillar.sampleKey}
              </span>
              <span className="font-semibold">{activePillar.sampleTitle[locale]}</span>
            </div>
            <AdsButton variant="default" size="sm" onClick={() => setQuickModalOpen(true)}>
              <span>{isZh ? "关联新工作项" : "Link Work Item"}</span>
              <AdsIcon icon={ArrowRight} size="xs" />
            </AdsButton>
          </AdsSurface>
        </section>

        {/* Section 3: Cross-Squad Delivery Timeline / Roadmap */}
        <section>
          <AdsSurface elevation="default" className="space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AdsIcon icon={Calendar} size="sm" />
                <h2 className="text-sm font-bold">
                  {isZh ? "跨团队史诗交付路线图 (Timeline)" : "Cross-Squad Epic Delivery Timeline"}
                </h2>
              </div>
              <div
                style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                className="flex items-center gap-4 text-[10px] font-bold uppercase"
              >
                <span>OCT</span>
                <span>NOV</span>
                <span>DEC</span>
                <span>JAN</span>
              </div>
            </div>

            <div className="space-y-2.5">
              {ROADMAP_EPICS.map((epic) => (
                <AdsSurface
                  key={epic.key}
                  elevation="sunken"
                  className="grid items-center gap-3 p-3 lg:grid-cols-12"
                >
                  <div className="min-w-0 space-y-1 lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <AdsIssueTypeBadge type="epic" />
                      <span
                        style={{
                          fontFamily: "var(--ads-font-mono)",
                          color: "var(--ads-ink-muted)",
                        }}
                        className="text-[11px] font-semibold"
                      >
                        {epic.key}
                      </span>
                      <AdsLozenge appearance={epic.status}>{epic.statusLabel[locale]}</AdsLozenge>
                    </div>
                    <div className="truncate text-xs font-bold">{epic.name[locale]}</div>
                    <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px]">
                      {epic.squad} · {epic.quarter}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div
                      style={{
                        backgroundColor: "var(--ads-bg)",
                        border: "1px solid var(--ads-border)",
                        borderRadius: "var(--ads-radius-sm)",
                      }}
                      className="relative h-7 w-full overflow-hidden"
                    >
                      <div
                        style={{
                          marginLeft: `${epic.startPct}%`,
                          width: `${epic.widthPct}%`,
                          backgroundColor:
                            epic.status === "success"
                              ? "var(--ads-green-soft)"
                              : epic.status === "moved"
                                ? "var(--ads-amber-soft)"
                                : epic.status === "new"
                                  ? "var(--ads-purple-soft)"
                                  : "var(--ads-blue-soft)",
                          border:
                            epic.status === "success"
                              ? "1px solid var(--ads-green)"
                              : epic.status === "moved"
                                ? "1px solid var(--ads-amber)"
                                : epic.status === "new"
                                  ? "1px solid var(--ads-purple)"
                                  : "1px solid var(--ads-blue)",
                          borderRadius: "var(--ads-radius-xs)",
                        }}
                        className="relative mt-1 flex h-5 items-center justify-between overflow-hidden px-2"
                      >
                        <span
                          style={{
                            color:
                              epic.status === "success"
                                ? "var(--ads-green-ink)"
                                : epic.status === "moved"
                                  ? "var(--ads-amber-ink)"
                                  : epic.status === "new"
                                    ? "var(--ads-purple-ink)"
                                    : "var(--ads-blue-ink)",
                            fontFamily: "var(--ads-font-mono)",
                          }}
                          className="ads-tabular text-[10px] font-bold"
                        >
                          {epic.donePct}%
                        </span>
                      </div>
                    </div>
                  </div>
                </AdsSurface>
              ))}
            </div>
          </AdsSurface>
        </section>
      </div>
    </div>
  );
}
