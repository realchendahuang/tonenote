import { CheckCircle2, KeyRound, Server, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  ForgeFlowMark,
  GlpButton,
  GlpCard,
  GlpIcon,
  GlpStatusPill,
  GlpSwitch,
  GlpTextField,
} from "../primitives";

export default function GitLabPajamasAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [runnerName, setRunnerName] = React.useState("k8s-eu-west-autoscaler-01");
  const [tags, setTags] = React.useState("k8s,linux,arm64,sast");
  const [endpoint, setEndpoint] = React.useState("https://runners.forgeflow.example/api/v4");
  const [timeoutSec, setTimeoutSec] = React.useState("1800");

  const [nameErr, setNameErr] = React.useState<string | null>(null);
  const [tagsErr, setTagsErr] = React.useState<string | null>(null);
  const [endpointErr, setEndpointErr] = React.useState<string | null>(null);
  const [timeoutErr, setTimeoutErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const [policies, setPolicies] = React.useState({
    codeOwnerApproval: true,
    blockOnSast: true,
    signedCommits: true,
    autoCancelRedundant: true,
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[a-z0-9-]{4,}$/.test(runnerName.trim())) {
      setNameErr(
        isZh
          ? "Runner 标识须至少 4 位小写字母、数字或短横线。"
          : "Runner description slug must be at least 4 lowercase alphanumeric or hyphen chars."
      );
      invalid = true;
    } else {
      setNameErr(null);
    }

    if (!/^[a-z0-9-]+(,[a-z0-9-]+)*$/.test(tags.trim())) {
      setTagsErr(
        isZh
          ? "标签须为英文逗号分隔的小写词（如 k8s,linux,sast）。"
          : "Tags must be comma-separated lowercase slugs (e.g. k8s,linux,sast)."
      );
      invalid = true;
    } else {
      setTagsErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(endpoint.trim())) {
      setEndpointErr(
        isZh
          ? "注册 API 端点必须采用有效 HTTPS 地址。"
          : "Runner coordinator endpoint must be a valid HTTPS URL."
      );
      invalid = true;
    } else {
      setEndpointErr(null);
    }

    const num = Number.parseInt(timeoutSec, 10);
    if (Number.isNaN(num) || num < 60 || num > 7200) {
      setTimeoutErr(
        isZh
          ? "单作业超时须介于 60s 与 7200s 之间。"
          : "Job timeout must be between 60 and 7200 seconds."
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
          ? `Runner ${runnerName} 已注册并绑定标签 [${tags}]（超时 ${num}s）。`
          : `Runner ${runnerName} registered with tags [${tags}] (${num}s timeout).`
      );
    }, 400);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        {/* Left: Validated CI Runner Registration Form */}
        <GlpCard
          elevated
          header={
            <div className="flex items-center gap-2">
              <ForgeFlowMark className="h-5 w-5" />
              <span>{isZh ? "注册项目 CI/CD Runner" : "Register Project CI/CD Runner"}</span>
            </div>
          }
          actions={
            <GlpStatusPill
              status={savedMsg ? "passed" : "indigo"}
              label={savedMsg ? (isZh ? "已在线" : "Online") : isZh ? "配置中" : "Draft"}
              compact
            />
          }
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <p style={{ color: "var(--glp-ink-secondary)" }} className="text-xs leading-relaxed">
            {isZh
              ? "配置受保护流水线执行器并实时校验标签语法、HTTPS 协调端点与最大超时阈值。"
              : "Register a scoped CI/CD runner with inline validation for tag syntax, HTTPS coordinator URL, and maximum job timeout."}
          </p>

          <form onSubmit={handleRegister} noValidate className="space-y-3.5">
            <GlpTextField
              id="glp-runner-name"
              mono
              label={isZh ? "Runner 节点标识" : "Runner Identifier"}
              value={runnerName}
              onChange={(e) => setRunnerName(e.target.value)}
              error={nameErr}
              hint={
                isZh
                  ? "用于在流水线日志中标识构建执行器"
                  : "Displayed in CI job traces and runner fleets"
              }
            />

            <GlpTextField
              id="glp-runner-tags"
              mono
              label={isZh ? "调度标签 (逗号分隔)" : "Job Tags (comma-separated)"}
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              error={tagsErr}
              hint="k8s,linux,arm64,sast"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <GlpTextField
                id="glp-runner-endpoint"
                mono
                label={isZh ? "协调器 HTTPS 地址" : "Coordinator HTTPS Endpoint"}
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                error={endpointErr}
                hint="https://..."
              />
              <GlpTextField
                id="glp-runner-timeout"
                mono
                label={isZh ? "作业超时上限 (秒)" : "Max Job Timeout (s)"}
                value={timeoutSec}
                onChange={(e) => setTimeoutSec(e.target.value)}
                error={timeoutErr}
                hint="60 – 7200"
              />
            </div>

            {savedMsg ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--glp-passed-soft)",
                  borderColor: "var(--glp-passed)",
                  color: "var(--glp-passed-ink)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="flex items-start gap-2 border px-3 py-2 text-xs font-semibold"
              >
                <GlpIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                <span>{savedMsg}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <GlpButton type="submit" variant="confirm" loading={saving}>
                <GlpIcon icon={Server} size="xs" />
                <span>{isZh ? "保存并签发注册令牌" : "Create runner & issue token"}</span>
              </GlpButton>
              <GlpButton
                type="button"
                variant="default"
                onClick={() => {
                  setTags("invalid tag!");
                  setEndpoint("http://plain-http.local");
                  setTimeoutSec("15");
                }}
              >
                <span>{isZh ? "填入非法样例测试校验" : "Fill invalid sample"}</span>
              </GlpButton>
            </div>
          </form>
        </GlpCard>

        {/* Right: Protected Branch Policies & Deploy Token */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <GlpCard
            header={
              isZh ? "受保护分支与合规策略 (main)" : "Protected Branch & DevSecOps Rules (main)"
            }
            actions={<GlpStatusPill status="orange" label="Protected" compact />}
            bodyClassName="divide-y divide-[var(--glp-border)] p-0"
          >
            {[
              {
                key: "codeOwnerApproval" as const,
                title: isZh ? "强制 Code Owners 批准" : "Require Code Owner Approval",
                desc: isZh
                  ? "命中 CODEOWNERS 路径的 MR 至少 2 人批准"
                  : "Require 2+ approvals for CODEOWNERS paths",
              },
              {
                key: "blockOnSast" as const,
                title: isZh ? "SAST 高危漏洞阻断合并" : "Block Merge on Critical SAST",
                desc: isZh
                  ? "检测到高危/严重安全问题自动锁定 Merge"
                  : "Lock merge action when critical CVEs appear",
              },
              {
                key: "signedCommits" as const,
                title: isZh ? "仅接受 GPG / SSH 签名提交" : "Reject Unsigned Commits",
                desc: isZh
                  ? "校验推送提交的加密签名归属"
                  : "Verify cryptographic commit signatures on push",
              },
              {
                key: "autoCancelRedundant" as const,
                title: isZh ? "自动取消过时冗余流水线" : "Auto-Cancel Redundant Pipelines",
                desc: isZh
                  ? "同一分支新推送到来时中止旧构建"
                  : "Interrupt older builds when new commits push",
              },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{item.title}</div>
                  <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                    {item.desc}
                  </div>
                </div>
                <GlpSwitch
                  checked={policies[item.key]}
                  onChange={(next) => setPolicies((prev) => ({ ...prev, [item.key]: next }))}
                  ariaLabel={item.title}
                />
              </div>
            ))}
          </GlpCard>

          <GlpCard
            header={isZh ? "只读部署令牌 (Deploy Token)" : "Scoped Deploy Token"}
            actions={<GlpStatusPill status="passed" label="read_registry" compact />}
            bodyClassName="space-y-2.5 p-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <GlpIcon icon={KeyRound} size="sm" />
              <span>ff-deploy-prod-eu</span>
            </div>
            <div
              style={{
                backgroundColor: "var(--glp-bg-code)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-sm)",
                fontFamily: "var(--glp-font-mono)",
                color: "var(--glp-ink-secondary)",
              }}
              className="overflow-x-auto border px-2.5 py-2 text-[11px]"
            >
              ffdt_7a91••••••40bc · scope=read_registry
            </div>
            <div
              style={{ color: "var(--glp-ink-muted)" }}
              className="flex items-center gap-1.5 text-[11px]"
            >
              <GlpIcon icon={ShieldCheck} size="xs" />
              <span>
                {isZh
                  ? "有效期剩余 60 天 · 仅限受保护分支"
                  : "Expires in 60 days · Protected refs only"}
              </span>
            </div>
          </GlpCard>
        </div>
      </div>
    </div>
  );
}
