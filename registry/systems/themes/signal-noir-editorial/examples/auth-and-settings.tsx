import { ArrowRight, Bell, Check, CheckCircle2, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  SnActionButton,
  SnBadge,
  SnBrandMark,
  SnDisplayHeading,
  SnInput,
  SnTextarea,
  SnToggle,
  type SnLocale,
} from "../primitives";

type DisciplineId = "hardware" | "systems" | "typography" | "audio";
type DigestCadence = "weekly" | "biweekly" | "quarterly";

export default function SignalNoirAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: SnLocale;
}) {
  const isZh = locale === "zh";

  // Structured Multi-Part Application Form State
  const [fullName, setFullName] = React.useState(isZh ? "林知远" : "Kenji Sato");
  const [handle, setHandle] = React.useState("@ksato-bench");
  const [email, setEmail] = React.useState("kenji@kineta.studio");
  const [discipline, setDiscipline] = React.useState<DisciplineId>("hardware");
  const [chapter, setChapter] = React.useState("SHANGHAI");
  const [artifactPitch, setArtifactPitch] = React.useState(
    isZh
      ? "设计一款采用阳极氧化铝外壳与电子墨水屏的离线构建状态仪，全部 CAD、PCB 与固件以 MIT 协议开源。"
      : "Building an offline e-paper build-status meter in a milled aluminum shell with open MIT firmware, PCB, and STEP files."
  );
  const [errors, setErrors] = React.useState<{
    fullName?: string;
    email?: string;
    pitch?: string;
  }>({});
  const [submittedCode, setSubmittedCode] = React.useState<string | null>(null);

  // Member Preferences State
  const [dispatchAlerts, setDispatchAlerts] = React.useState(true);
  const [sprintSeats, setSprintSeats] = React.useState(true);
  const [schematicReviews, setSchematicReviews] = React.useState(false);
  const [compactTables, setCompactTables] = React.useState(true);
  const [cadence, setCadence] = React.useState<DigestCadence>("biweekly");
  const [prefsSaved, setPrefsSaved] = React.useState(false);

  const disciplines: Array<{ id: DisciplineId; code: string; label: { zh: string; en: string } }> = [
    { id: "hardware", code: "01", label: { zh: "硬件与机加工", en: "Hardware & CNC" } },
    { id: "systems", code: "02", label: { zh: "系统与本地工具", en: "Systems & CLI" } },
    { id: "typography", code: "03", label: { zh: "字体与瑞士编辑", en: "Type & Editorial" } },
    { id: "audio", code: "04", label: { zh: "声学与交互仪器", en: "Modular Audio" } },
  ];

  const chapters = ["SHANGHAI", "TOKYO", "ZÜRICH", "BERLIN", "TAIPEI", "REMOTE"];

  const activeDisciplineLabel =
    disciplines.find((d) => d.id === discipline)?.label[locale] ?? disciplines[0].label[locale];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string; pitch?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = isZh ? "请输入真实姓名或常用署名（至少 2 个字符）" : "Enter your name (min 2 chars)";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh ? "请输入有效的联系邮箱" : "Enter a valid contact email";
    }
    if (artifactPitch.trim().length < 16) {
      nextErrors.pitch = isZh
        ? "请用至少 16 字说明计划交付的原型或开源工具"
        : "Describe the artifact you plan to ship (min 16 chars)";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedCode("KN-2026-418");
    } else {
      setSubmittedCode(null);
    }
  };

  return (
    <div className="sn-root min-h-full w-full overflow-x-hidden">
      {/* Header Bar */}
      <header
        style={{
          borderColor: "var(--sn-border)",
          backgroundColor: "var(--sn-bg)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <SnBrandMark locale={locale} compact />
            <span
              aria-hidden="true"
              style={{ backgroundColor: "var(--sn-border-strong)" }}
              className="hidden h-4 w-[1px] sm:inline-block"
            />
            <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
              {isZh ? "建造者入会申报与成员偏好 // AUTUMN 2026" : "NETWORK INTAKE & PREFERENCES // AUTUMN 2026"}
            </span>
          </div>

          <SnBadge tone={submittedCode ? "success" : "signal"} dot>
            {submittedCode
              ? isZh
                ? `已受理 · ${submittedCode}`
                : `SUBMITTED · ${submittedCode}`
              : isZh
                ? "秋季驻留开放申报 · 剩余 12 席"
                : "COHORT OPEN · 12 SEATS LEFT"}
          </SnBadge>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Heading */}
        <div className="mb-8 max-w-3xl space-y-3">
          <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
            00 // {isZh ? "多段式入会申请与工坊工作台配置" : "FELLOWSHIP INTAKE & MEMBER SETTINGS"}
          </div>
          <SnDisplayHeading as="h1" size="section" period>
            {isZh ? "加入建造者网络" : "Network Intake"}
          </SnDisplayHeading>
          <p style={{ color: "var(--sn-ink-body)" }} className="text-sm leading-relaxed sm:text-[15px]">
            {isZh
              ? "填写左侧三段式档案以申请 2026 秋季驻留席位；右侧实时生成成员通行证并同步管理工坊通知频道与显示密度。"
              : "Complete the three-part editorial dossier on the left to apply for the Autumn 2026 cohort; preview your builder pass and tune dispatch preferences on the right."}
          </p>
        </div>

        {/* Two-Column Split: Structured Form (7 cols) + Live Pass & Settings (5 cols) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Structured Multi-Part Editorial Application Form */}
          <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-6 lg:col-span-7">
            {/* Part 01: Identity */}
            <fieldset className="sn-card space-y-4 p-6">
              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-xs font-semibold">
                    01
                  </span>
                  <legend style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
                    {isZh ? "建造者身份与联络坐标" : "Builder Identity & Contact"}
                  </legend>
                </div>
                <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                  PART 1 / 3
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SnInput
                  index="1.1"
                  label={isZh ? "姓名 / 常用署名" : "Full Name"}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setSubmittedCode(null);
                  }}
                  error={errors.fullName}
                />
                <SnInput
                  index="1.2"
                  label={isZh ? "公开代号" : "Builder Handle"}
                  hint="PUBLIC"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </div>

              <SnInput
                index="1.3"
                type="email"
                label={isZh ? "联系邮箱" : "Contact Email"}
                hint={isZh ? "仅用于席位审核" : "REVIEW ONLY"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmittedCode(null);
                }}
                error={errors.email}
              />
            </fieldset>

            {/* Part 02: Discipline & Prototype Proposal */}
            <fieldset className="sn-card space-y-5 p-6">
              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-xs font-semibold">
                    02
                  </span>
                  <legend style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
                    {isZh ? "主攻方向与开源原型计划" : "Craft Track & Open Artifact Proposal"}
                  </legend>
                </div>
                <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                  PART 2 / 3
                </span>
              </div>

              <div className="space-y-2">
                <div style={{ color: "var(--sn-ink)" }} className="text-xs font-medium">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono mr-2 text-[11px]">
                    2.1
                  </span>
                  {isZh ? "选择主攻学科" : "Select Primary Discipline"}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {disciplines.map((d) => {
                    const active = d.id === discipline;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDiscipline(d.id)}
                        style={{
                          backgroundColor: active ? "var(--sn-bg-elevated)" : "transparent",
                          borderColor: active ? "var(--sn-signal)" : "var(--sn-border)",
                          color: "var(--sn-ink)",
                        }}
                        className="sn-transition sn-focus flex cursor-pointer items-center justify-between gap-2 rounded-[var(--sn-radius-sm)] border px-3.5 py-2.5 text-left text-xs font-medium"
                      >
                        <span>
                          <span
                            style={{
                              color: active ? "var(--sn-signal-badge-ink)" : "var(--sn-copper)",
                            }}
                            className="sn-mono mr-2"
                          >
                            {d.code}
                          </span>
                          {d.label[locale]}
                        </span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: "var(--sn-signal)" }}
                            className="h-2 w-2 shrink-0"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <SnTextarea
                index="2.2"
                rows={4}
                label={isZh ? "8 周内计划公开交付的真实器物或工具" : "Artifact you will ship in the open (8 weeks)"}
                value={artifactPitch}
                onChange={(e) => {
                  setArtifactPitch(e.target.value);
                  setSubmittedCode(null);
                }}
                error={errors.pitch}
              />
              <div className="sn-mono flex justify-between text-[11px]" style={{ color: "var(--sn-ink-muted)" }}>
                <span>{isZh ? "需承诺 MIT / Apache-2.0 / CERN-OHL 任一开源协议" : "MIT / Apache-2.0 / CERN-OHL open release required"}</span>
                <span>{artifactPitch.trim().length} CHARS</span>
              </div>
            </fieldset>

            {/* Part 03: Home Chapter & High-Conviction Submit */}
            <fieldset className="sn-card space-y-5 p-6">
              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-xs font-semibold">
                    03
                  </span>
                  <legend style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
                    {isZh ? "所属城市章节与提交" : "Home Chapter & Dossier Submission"}
                  </legend>
                </div>
                <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                  PART 3 / 3
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {chapters.map((c) => {
                  const active = c === chapter;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setChapter(c)}
                      style={{
                        backgroundColor: active ? "var(--sn-action-bg)" : "var(--sn-bg-elevated)",
                        color: active ? "var(--sn-action-ink)" : "var(--sn-ink-body)",
                        borderColor: active ? "var(--sn-action-bg)" : "var(--sn-border)",
                      }}
                      className="sn-transition sn-focus sn-mono cursor-pointer rounded-[var(--sn-radius-pill)] border px-3.5 py-1.5 text-[11px] font-semibold uppercase"
                    >
                      {c}
                    </button>
                  );
                })}
              </div>

              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="flex flex-wrap items-center justify-between gap-4 border-t pt-5"
              >
                <div className="flex items-center gap-2 text-xs" style={{ color: "var(--sn-ink-muted)" }}>
                  <ShieldCheck size={15} strokeWidth={1.5} style={{ color: "var(--sn-copper)" }} />
                  <span>
                    {isZh
                      ? "仅用于同行评审，绝不向第三方共享信息"
                      : "Peer review only. Zero third-party data sharing."}
                  </span>
                </div>
                <SnActionButton type="submit" variant="signal" size="lg">
                  <span>
                    {submittedCode
                      ? isZh
                        ? "重新提交修订稿"
                        : "Update Submission"
                      : isZh
                        ? "提交驻留申报"
                        : "Submit Application"}
                  </span>
                  <ArrowRight size={15} strokeWidth={1.75} />
                </SnActionButton>
              </div>

              {submittedCode ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--sn-success-soft)",
                    borderColor: "var(--sn-success)",
                    color: "var(--sn-success)",
                  }}
                  className="flex items-start gap-2.5 rounded-[var(--sn-radius-sm)] border px-4 py-3 text-xs"
                >
                  <CheckCircle2 size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
                  <div>
                    <div className="sn-mono font-semibold">
                      {isZh
                        ? `申报回执已签发：${submittedCode}`
                        : `DOSSIER LOGGED: ${submittedCode}`}
                    </div>
                    <div style={{ color: "var(--sn-ink-body)" }} className="mt-0.5">
                      {isZh
                        ? `${chapter} 分会评审小组将在 5 个工作日内通过 ${email} 回复工作台面谈时段。`
                        : `The ${chapter} chapter panel will reply to ${email} within 5 business days with bench interview slots.`}
                    </div>
                  </div>
                </div>
              ) : null}
            </fieldset>
          </form>

          {/* Right Column: Live Builder Credential Card + Notification & Workspace Preferences */}
          <aside className="min-w-0 space-y-6 lg:col-span-5">
            {/* Live Warm-Glow Builder Pass */}
            <div className="sn-card-warm space-y-5 p-6">
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--sn-copper)" }} className="sn-kicker">
                  LIVE CREDENTIAL // PASS PREVIEW
                </span>
                <SnBadge tone="signal" dot>
                  {chapter}
                </SnBadge>
              </div>

              <div>
                <div
                  style={{ color: "var(--sn-ink)", fontFamily: "var(--sn-font-display)" }}
                  className="text-2xl font-bold tracking-[-0.03em]"
                >
                  {fullName.trim() || (isZh ? "未署名建造者" : "Unnamed Builder")}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--sn-signal)" }}
                    className="ml-1 inline-block h-[0.2em] w-[0.2em]"
                  />
                </div>
                <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono mt-1 text-xs">
                  {handle.trim() || "@builder"} · {activeDisciplineLabel}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="grid grid-cols-2 gap-3 border-t pt-4"
              >
                <div>
                  <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[10px] uppercase">
                    {isZh ? "队列编号" : "COHORT ID"}
                  </div>
                  <div style={{ color: "var(--sn-ink)" }} className="sn-mono mt-0.5 text-xs font-semibold">
                    {submittedCode ?? "KN-2026-DRAFT"}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[10px] uppercase">
                    {isZh ? "刊物周期" : "DISPATCH CADENCE"}
                  </div>
                  <div style={{ color: "var(--sn-signal-text)" }} className="sn-mono mt-0.5 text-xs font-semibold uppercase">
                    {cadence}
                  </div>
                </div>
              </div>
            </div>

            {/* Notification & Workspace Settings */}
            <div className="sn-card space-y-5 p-6">
              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-2">
                  <Sliders size={15} strokeWidth={1.5} style={{ color: "var(--sn-copper)" }} />
                  <h2 style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
                    {isZh ? "通知频道与工坊偏好" : "Dispatch & Workspace Preferences"}
                  </h2>
                </div>
                <Bell size={14} strokeWidth={1.5} style={{ color: "var(--sn-ink-muted)" }} />
              </div>

              <div className="space-y-2.5">
                <SnToggle
                  checked={dispatchAlerts}
                  onChange={(v) => {
                    setDispatchAlerts(v);
                    setPrefsSaved(false);
                  }}
                  label={isZh ? "田野刊物与年鉴发布通知" : "Field Monographs & Almanac Drops"}
                  description={
                    isZh
                      ? "仅在整期开源刊物归档完成时推送摘要"
                      : "Receive plain-text index digests when new editions ship"
                  }
                />
                <SnToggle
                  checked={sprintSeats}
                  onChange={(v) => {
                    setSprintSeats(v);
                    setPrefsSaved(false);
                  }}
                  label={isZh ? "同城 48h 冲刺工作台席位提醒" : "Local 48h Bench Sprint Seat Alerts"}
                  description={
                    isZh
                      ? `优先推送 ${chapter} 分会新增工作台与演示夜空位`
                      : `Priority notice when ${chapter} opens new workbench slots`
                  }
                />
                <SnToggle
                  checked={schematicReviews}
                  onChange={(v) => {
                    setSchematicReviews(v);
                    setPrefsSaved(false);
                  }}
                  label={isZh ? "开源图纸与代码同行终审邀请" : "Open Schematic Peer-Review Pings"}
                  description={
                    isZh
                      ? "接收同赛道硬件 CAD 或排印工具的发版前复核请求"
                      : "Get pinged to review CAD tolerances or type tables before release"
                  }
                />
                <SnToggle
                  checked={compactTables}
                  onChange={(v) => {
                    setCompactTables(v);
                    setPrefsSaved(false);
                  }}
                  label={isZh ? "高密度瑞士表格索引模式" : "High-Density Tabular Ledger Mode"}
                  description={
                    isZh
                      ? "在项目台账与章节目录中启用紧凑行高与完整等宽编号"
                      : "Use tight row spacing and full monospace coordinates in ledgers"
                  }
                />
              </div>

              {/* Digest Frequency Selector */}
              <div
                style={{ borderColor: "var(--sn-border)" }}
                className="space-y-2.5 border-t pt-4"
              >
                <div style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                  {isZh ? "邮件简报频率" : "DIGEST CADENCE"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "weekly", zh: "每周", en: "Weekly" },
                      { id: "biweekly", zh: "双周", en: "Bi-Weekly" },
                      { id: "quarterly", zh: "季刊", en: "Quarterly" },
                    ] as const
                  ).map((item) => {
                    const active = cadence === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setCadence(item.id);
                          setPrefsSaved(false);
                        }}
                        style={{
                          backgroundColor: active ? "var(--sn-action-bg)" : "var(--sn-bg-elevated)",
                          color: active ? "var(--sn-action-ink)" : "var(--sn-ink-body)",
                          borderColor: active ? "var(--sn-action-bg)" : "var(--sn-border)",
                        }}
                        className="sn-transition sn-focus cursor-pointer rounded-[var(--sn-radius-sm)] border py-2 text-xs font-medium"
                      >
                        {item[locale]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <SnActionButton
                  variant="primary"
                  size="sm"
                  onClick={() => setPrefsSaved(true)}
                  className="w-full"
                >
                  {prefsSaved ? (
                    <>
                      <Check size={14} strokeWidth={1.75} />
                      <span>{isZh ? "成员偏好已同步保存" : "Preferences Saved"}</span>
                    </>
                  ) : (
                    <span>{isZh ? "保存成员偏好设置" : "Save Preferences"}</span>
                  )}
                </SnActionButton>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
