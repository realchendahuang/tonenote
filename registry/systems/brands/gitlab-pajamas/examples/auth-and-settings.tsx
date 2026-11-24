import { GitBranch, KeyRound, Plus, Server, Settings, Shield, Sliders, Trash2 } from "lucide-react";
import * as React from "react";
import {
  GlAlert,
  GlBadge,
  GlBreadcrumb,
  GlButton,
  GlCard,
  GlFormInput,
  GlLabel,
  GlToggle,
  GlpIcon,
  TanukiPrismMark,
} from "../primitives";

interface BranchRule {
  branch: string;
  allowMerge: "Maintainers" | "Maintainers + Devs";
  allowPush: "No one" | "Maintainers";
  codeOwners: boolean;
}

const INITIAL_BRANCHES: BranchRule[] = [
  { branch: "main", allowMerge: "Maintainers", allowPush: "No one", codeOwners: true },
  { branch: "release/*", allowMerge: "Maintainers", allowPush: "No one", codeOwners: true },
  {
    branch: "staging",
    allowMerge: "Maintainers + Devs",
    allowPush: "Maintainers",
    codeOwners: false,
  },
];

export default function GitLabPajamasAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [runnerName, setRunnerName] = React.useState("k8s-eu-west-autoscaler-01");
  const [tagInput, setTagInput] = React.useState("sast");
  const [runnerTags, setRunnerTags] = React.useState<string[]>(["k8s", "linux", "arm64"]);
  const [endpoint, setEndpoint] = React.useState("https://runners.acme.cloud/api/v4");
  const [timeoutSec, setTimeoutSec] = React.useState("1800");

  const [nameErr, setNameErr] = React.useState<string | null>(null);
  const [tagErr, setTagErr] = React.useState<string | null>(null);
  const [endpointErr, setEndpointErr] = React.useState<string | null>(null);
  const [timeoutErr, setTimeoutErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);
  const [branches, setBranches] = React.useState<BranchRule[]>(INITIAL_BRANCHES);
  const [tokenRotated, setTokenRotated] = React.useState(false);

  const handleAddTag = () => {
    const clean = tagInput.trim().toLowerCase();
    if (!/^[a-z0-9-]{2,}$/.test(clean)) {
      setTagErr(
        isZh
          ? "标签须为至少 2 位小写字母、数字或短横线。"
          : "Tag must be >= 2 lowercase alphanumeric or hyphen chars."
      );
      return;
    }
    setTagErr(null);
    if (!runnerTags.includes(clean)) {
      setRunnerTags((prev) => [...prev, clean]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setRunnerTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[a-z0-9-]{4,}$/.test(runnerName.trim())) {
      setNameErr(
        isZh
          ? "Runner 节点标识须至少 4 位小写字母、数字或短横线。"
          : "Runner description slug must be >= 4 lowercase alphanumeric or hyphen chars."
      );
      invalid = true;
    } else {
      setNameErr(null);
    }

    if (runnerTags.length === 0) {
      setTagErr(isZh ? "请至少绑定 1 个调度标签。" : "Assign at least one runner job tag.");
      invalid = true;
    } else {
      setTagErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(endpoint.trim())) {
      setEndpointErr(
        isZh
          ? "协调器地址必须为有效的 HTTPS URL。"
          : "Coordinator endpoint must be a valid HTTPS URL."
      );
      invalid = true;
    } else {
      setEndpointErr(null);
    }

    const num = Number.parseInt(timeoutSec, 10);
    if (Number.isNaN(num) || num < 60 || num > 7200) {
      setTimeoutErr(
        isZh
          ? "单作业超时上限须介于 60s 与 7200s 之间。"
          : "Max job timeout must be between 60 and 7200s."
      );
      invalid = true;
    } else {
      setTimeoutErr(null);
    }

    if (invalid) {
      setSavedMsg(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedMsg(
        isZh
          ? `Runner ${runnerName} 已注册并绑定标签 [${runnerTags.join(", ")}]（超时 ${num}s）。`
          : `Runner ${runnerName} registered with tags [${runnerTags.join(", ")}] (${num}s timeout).`
      );
    }, 420);
  };

  const cycleMergePerm = (idx: number) => {
    setBranches((prev) =>
      prev.map((b, i) =>
        i === idx
          ? {
              ...b,
              allowMerge: b.allowMerge === "Maintainers" ? "Maintainers + Devs" : "Maintainers",
            }
          : b
      )
    );
  };

  const cyclePushPerm = (idx: number) => {
    setBranches((prev) =>
      prev.map((b, i) =>
        i === idx
          ? {
              ...b,
              allowPush: b.allowPush === "No one" ? "Maintainers" : "No one",
            }
          : b
      )
    );
  };

  const toggleCodeOwners = (idx: number, next: boolean) => {
    setBranches((prev) => prev.map((b, i) => (i === idx ? { ...b, codeOwners: next } : b)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden lg:flex-row"
    >
      {/* Left GitLab Settings Navigation Rail */}
      <aside
        aria-label="Project Settings Navigation"
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: "var(--glp-border)",
        }}
        className="shrink-0 border-b px-3 py-3 lg:w-56 lg:border-r lg:border-b-0 lg:py-4"
      >
        <div className="mb-3 flex items-center gap-2 px-2">
          <TanukiPrismMark className="h-5 w-5" />
          <span className="text-xs font-bold">{isZh ? "项目设置" : "Project Settings"}</span>
        </div>

        <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {[
            { icon: Settings, label: isZh ? "常规设置" : "General", active: false },
            { icon: GitBranch, label: isZh ? "代码仓与分支" : "Repository", active: false },
            { icon: Sliders, label: "CI/CD", active: true },
            { icon: Shield, label: isZh ? "受保护分支" : "Protected Branches", active: false },
            { icon: KeyRound, label: isZh ? "部署令牌" : "Deploy Tokens", active: false },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: item.active ? "var(--glp-indigo-soft)" : "transparent",
                color: item.active ? "var(--glp-indigo-ink)" : "var(--glp-ink-secondary)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="flex shrink-0 items-center gap-2 px-2.5 py-2 text-xs font-semibold whitespace-nowrap"
            >
              <GlpIcon icon={item.icon} size="sm" />
              <span>{item.label}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Settings Content */}
      <main className="min-w-0 flex-1 space-y-5 p-4 sm:p-6">
        <div className="space-y-2">
          <GlBreadcrumb
            items={[
              { label: "acme-cloud" },
              { label: "edge-gateway" },
              { label: isZh ? "设置" : "Settings" },
              { label: "CI/CD", current: true },
            ]}
          />
          <h1 className="glp-display text-xl font-bold tracking-[-0.025em] sm:text-2xl">
            {isZh
              ? "CI/CD 设置 — Runners、受保护分支与部署令牌"
              : "CI/CD Settings — Runners, Protected Branches & Deploy Tokens"}
          </h1>
          <p style={{ color: "var(--glp-ink-muted)" }} className="text-xs">
            {isZh
              ? "管理项目专用构建 Runner、分支合并/推送权限矩阵及只读镜像部署令牌。"
              : "Configure project CI/CD runners, protected branch merge/push matrices, and scoped deploy tokens."}
          </p>
        </div>

        <div className="grid items-start gap-5 xl:grid-cols-12">
          {/* Left Column: Runner Registration + Tag Manager */}
          <GlCard
            elevated
            header={
              <div className="flex items-center gap-2">
                <GlpIcon icon={Server} size="sm" className="text-[var(--glp-indigo-ink)]" />
                <span>{isZh ? "注册项目 CI/CD Runner" : "New Project CI/CD Runner"}</span>
              </div>
            }
            actions={
              <GlBadge
                status={savedMsg ? "passed" : "indigo"}
                label={savedMsg ? (isZh ? "已注册" : "Registered") : "Kubernetes"}
                compact
              />
            }
            className="xl:col-span-6"
            bodyClassName="space-y-4 p-4 sm:p-5"
          >
            <form onSubmit={handleRegister} noValidate className="space-y-3.5">
              <GlFormInput
                id="glp-runner-name"
                mono
                label={isZh ? "Runner 节点名称" : "Runner Description"}
                value={runnerName}
                onChange={(e) => setRunnerName(e.target.value)}
                error={nameErr}
                hint={
                  isZh
                    ? "显示于作业日志与 Runner 集群面板"
                    : "Shown in CI job traces and fleet list"
                }
              />

              {/* Interactive Runner Tag Manager */}
              <div className="space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <div className="min-w-0 flex-1">
                    <GlFormInput
                      id="glp-runner-tag-add"
                      mono
                      label={isZh ? "Runner 调度标签管理" : "Runner Job Tags"}
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      error={tagErr}
                      placeholder="sast, gpu-a10"
                    />
                  </div>
                  <GlButton variant="default" size="md" onClick={handleAddTag}>
                    <GlpIcon icon={Plus} size="xs" />
                    <span>{isZh ? "添加标签" : "Add tag"}</span>
                  </GlButton>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {runnerTags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: "var(--glp-indigo-soft)",
                        borderColor: "var(--glp-indigo)",
                        color: "var(--glp-indigo-ink)",
                        borderRadius: "var(--glp-radius-sm)",
                      }}
                      className="glp-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove tag ${tag}`}
                        className="cursor-pointer opacity-75 hover:opacity-100"
                      >
                        <GlpIcon icon={Trash2} size="xs" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <GlFormInput
                  id="glp-runner-endpoint"
                  mono
                  label={isZh ? "协调器 HTTPS 端点" : "Coordinator HTTPS URL"}
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  error={endpointErr}
                />
                <GlFormInput
                  id="glp-runner-timeout"
                  mono
                  label={isZh ? "作业最大超时 (秒)" : "Max Job Timeout (s)"}
                  value={timeoutSec}
                  onChange={(e) => setTimeoutSec(e.target.value)}
                  error={timeoutErr}
                  hint="60 – 7200"
                />
              </div>

              {savedMsg ? (
                <GlAlert variant="success" title={isZh ? "Runner 已激活" : "Runner Created"}>
                  {savedMsg}
                </GlAlert>
              ) : null}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <GlButton type="submit" variant="confirm" loading={saving}>
                  <GlpIcon icon={Server} size="xs" />
                  <span>{isZh ? "创建 Runner 并签发令牌" : "Create runner"}</span>
                </GlButton>
              </div>
            </form>
          </GlCard>

          {/* Right Column: Protected Branch Rule Matrix & Deploy Tokens */}
          <div className="min-w-0 space-y-5 xl:col-span-6">
            <GlCard
              header={isZh ? "受保护分支规则矩阵" : "Protected Branches Rule Matrix"}
              actions={<GlLabel scope="policy" value="enforced" tone="orange" />}
              bodyClassName="p-0"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--glp-bg-subtle)",
                        borderColor: "var(--glp-border)",
                        color: "var(--glp-ink-muted)",
                      }}
                      className="border-b text-[10px] font-bold tracking-wider uppercase"
                    >
                      <th className="px-3.5 py-2">{isZh ? "分支" : "Branch"}</th>
                      <th className="px-3 py-2">{isZh ? "允许合并" : "Allowed to merge"}</th>
                      <th className="px-3 py-2">{isZh ? "允许推送" : "Allowed to push"}</th>
                      <th className="px-3 py-2 text-right">CODEOWNERS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {branches.map((rule, idx) => (
                      <tr
                        key={rule.branch}
                        style={{ borderColor: "var(--glp-border)" }}
                        className="border-b last:border-b-0"
                      >
                        <td className="glp-mono px-3.5 py-2.5 font-semibold">{rule.branch}</td>
                        <td className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => cycleMergePerm(idx)}
                            style={{
                              backgroundColor: "var(--glp-bg-canvas)",
                              borderColor: "var(--glp-border-strong)",
                              borderRadius: "var(--glp-radius-sm)",
                            }}
                            className="glp-focus-ring cursor-pointer border px-2 py-0.5 text-[11px] font-medium"
                          >
                            {rule.allowMerge}
                          </button>
                        </td>
                        <td className="px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => cyclePushPerm(idx)}
                            style={{
                              backgroundColor: "var(--glp-bg-canvas)",
                              borderColor: "var(--glp-border-strong)",
                              borderRadius: "var(--glp-radius-sm)",
                            }}
                            className="glp-focus-ring cursor-pointer border px-2 py-0.5 text-[11px] font-medium"
                          >
                            {rule.allowPush}
                          </button>
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <div className="inline-flex justify-end">
                            <GlToggle
                              checked={rule.codeOwners}
                              onChange={(v) => toggleCodeOwners(idx, v)}
                              ariaLabel={`Require CODEOWNERS on ${rule.branch}`}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlCard>

            <GlCard
              header={isZh ? "受限部署令牌 (Deploy Tokens)" : "Scoped Deploy Tokens"}
              actions={<GlBadge status="passed" label="read_registry" compact />}
              bodyClassName="space-y-3 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <GlpIcon icon={KeyRound} size="sm" />
                  <span className="glp-mono">gitlab+deploy-token-eu-prod</span>
                </div>
                <GlButton variant="default" size="sm" onClick={() => setTokenRotated(true)}>
                  {tokenRotated
                    ? isZh
                      ? "已轮换凭据"
                      : "Rotated"
                    : isZh
                      ? "轮换令牌"
                      : "Rotate token"}
                </GlButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--glp-bg-code)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                  color: "var(--glp-ink-secondary)",
                }}
                className="glp-mono overflow-x-auto border px-3 py-2 text-[11px]"
              >
                {tokenRotated
                  ? "gldt_91f8••••••c40e · scopes=[read_repository, read_registry]"
                  : "gldt_7a91••••••40bc · scopes=[read_repository, read_registry]"}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <GlLabel scope="scope" value="read_registry" tone="blue" />
                <GlLabel scope="scope" value="read_repository" tone="indigo" />
                <GlLabel scope="ttl" value="60d" tone="passed" />
              </div>
            </GlCard>
          </div>
        </div>
      </main>
    </div>
  );
}
