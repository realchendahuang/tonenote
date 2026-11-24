import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  ForgelineMark,
  JbrAlert,
  JbrButton,
  JbrIcon,
  JbrInput,
  JbrIsland,
  JbrSwitch,
  JbrTag,
} from "../primitives";

interface AgentPoolRow {
  pool: string;
  arch: string;
  active: string;
  scope: string;
  status: "Healthy" | "Throttled";
}

const AGENT_POOLS: AgentPoolRow[] = [
  {
    pool: "eu-linux-core",
    arch: "x86_64 · 16c",
    active: "14 / 16",
    scope: "vcs:read · cache:rw",
    status: "Healthy",
  },
  {
    pool: "ap-macos-native",
    arch: "arm64 · M3 Pro",
    active: "6 / 8",
    scope: "vcs:read · sign:notarize",
    status: "Healthy",
  },
  {
    pool: "us-fuzz-nightly",
    arch: "x86_64 · 32c",
    active: "8 / 8",
    scope: "vcs:read · artifacts:write",
    status: "Throttled",
  },
];

export default function JetBrainsRingAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tokenName, setTokenName] = React.useState("ci-release-26.2-bot");
  const [vcsUrl, setVcsUrl] = React.useState("ssh://git@vcs.forgeline.dev/core/kernel.git");
  const [tokenError, setTokenError] = React.useState<string | undefined>(undefined);
  const [vcsError, setVcsError] = React.useState<string | undefined>(undefined);
  const [enforceSso, setEnforceSso] = React.useState(true);
  const [signedCommits, setSignedCommits] = React.useState(true);
  const [ephemeralRunners, setEphemeralRunners] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const validateAndSave = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (tokenName.trim().length < 4) {
      setTokenError(
        isZh
          ? "令牌标识符长度至少需要 4 个字符。"
          : "Token identifier must be at least 4 characters."
      );
      hasErr = true;
    } else {
      setTokenError(undefined);
    }

    if (!/^(ssh|https):\/\/.+\.git$/i.test(vcsUrl.trim())) {
      setVcsError(
        isZh
          ? "请输入以 ssh:// 或 https:// 开头且以 .git 结尾的仓库地址。"
          : "Provide a valid ssh:// or https:// Git repository URL ending in .git."
      );
      hasErr = true;
    } else {
      setVcsError(undefined);
    }

    if (hasErr) {
      setSavedMsg(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedMsg(
        isZh
          ? `已签发受控访问令牌 ${tokenName} 并同步至 VCS 连接池。`
          : `Issued scoped PAT "${tokenName}" and synced VCS credentials.`
      );
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--jbr-bg)",
        color: "var(--jbr-ink)",
        fontFamily: "var(--jbr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-3">
        <header
          style={{
            backgroundColor: "var(--jbr-surface)",
            borderColor: "var(--jbr-border)",
            borderRadius: "var(--jbr-radius-lg)",
            boxShadow: "var(--jbr-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <ForgelineMark className="h-6 w-6" />
            <div className="min-w-0">
              <h2 className="truncate text-[14px] font-semibold">
                {isZh
                  ? "Forgeline Hub · 身份认证与 VCS 权限治理"
                  : "Forgeline Hub · Auth Tokens & VCS Access"}
              </h2>
              <p style={{ color: "var(--jbr-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "管理永久访问令牌 (PAT)、Git SSH 端点、强签名策略与构建代理池配额。"
                  : "Configure personal access tokens (PAT), Git SSH endpoints, commit signing, and agent pool quotas."}
              </p>
            </div>
          </div>
          <JbrTag tone="success" dot>
            {isZh ? "OIDC SSO 已启用" : "OIDC SSO Enforced"}
          </JbrTag>
        </header>

        <div className="grid gap-3 lg:grid-cols-12">
          {/* Left Validated Token & VCS Form */}
          <JbrIsland
            className="lg:col-span-7"
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={KeyRound} size="sm" />
                <span>
                  {isZh ? "签发受控访问令牌与 VCS 根地址" : "Scoped Access Token & VCS Root"}
                </span>
              </span>
            }
            bodyClassName="p-4"
          >
            <form onSubmit={validateAndSave} className="space-y-3.5" noValidate>
              <JbrInput
                label={isZh ? "令牌名称 (PAT Identifier)" : "Token Identifier (PAT)"}
                value={tokenName}
                onChange={(v) => {
                  setTokenName(v);
                  if (tokenError) setTokenError(undefined);
                }}
                mono
                error={tokenError}
                helperText={
                  isZh
                    ? "清空至不足 4 字符并提交以验证无障碍 inline alert。"
                    : "Shorten below 4 chars and save to test accessible inline validation."
                }
              />

              <JbrInput
                label={isZh ? "VCS 仓库根地址 (SSH / HTTPS)" : "VCS Root Endpoint (SSH / HTTPS)"}
                value={vcsUrl}
                onChange={(v) => {
                  setVcsUrl(v);
                  if (vcsError) setVcsError(undefined);
                }}
                mono
                error={vcsError}
                helperText={
                  isZh
                    ? "示例：ssh://git@vcs.forgeline.dev/core/kernel.git"
                    : "Example: ssh://git@vcs.forgeline.dev/core/kernel.git"
                }
              />

              <div
                style={{ borderColor: "var(--jbr-divider)" }}
                className="space-y-1 border-t pt-3"
              >
                <JbrSwitch
                  checked={enforceSso}
                  onChange={setEnforceSso}
                  label={isZh ? "要求硬件密钥 + OIDC 二次验证" : "Require Hardware Key + OIDC 2FA"}
                  description={
                    isZh
                      ? "每次轮换发布签名令牌时强制校验 FIDO2 凭证。"
                      : "Enforce FIDO2 re-authentication before rotating release signing tokens."
                  }
                />
                <JbrSwitch
                  checked={signedCommits}
                  onChange={setSignedCommits}
                  label={
                    isZh
                      ? "受保护分支仅接受 GPG/SSH 已签名提交"
                      : "Require Verified GPG/SSH Signatures"
                  }
                  description={
                    isZh
                      ? "自动拒绝未携带有效提交签名的 release/26.2 推送。"
                      : "Reject unsigned commits targeting protected release/26.2 branches."
                  }
                />
                <JbrSwitch
                  checked={ephemeralRunners}
                  onChange={setEphemeralRunners}
                  label={
                    isZh
                      ? "启用单次构建阅后即焚代理容器"
                      : "Enable Ephemeral Single-Use Build Agents"
                  }
                  description={
                    isZh
                      ? "每次作业完成后销毁工作区磁盘，牺牲少量冷启动换取最高隔离度。"
                      : "Destroy workspace disks after each build for maximum tenant isolation."
                  }
                />
              </div>

              {savedMsg ? (
                <JbrAlert tone="success" title={isZh ? "安全配置已生效" : "Security Policy Saved"}>
                  {savedMsg}
                </JbrAlert>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <JbrButton
                  variant="default"
                  size="lg"
                  onClick={() => {
                    setTokenName("ci-release-26.2-bot");
                    setVcsUrl("ssh://git@vcs.forgeline.dev/core/kernel.git");
                    setTokenError(undefined);
                    setVcsError(undefined);
                    setSavedMsg(null);
                  }}
                >
                  {isZh ? "恢复默认" : "Reset"}
                </JbrButton>
                <JbrButton type="submit" variant="primary" size="lg" loading={saving}>
                  {!saving ? <JbrIcon icon={ShieldCheck} size="sm" /> : null}
                  {isZh ? "保存并签发令牌" : "Save & Issue Token"}
                </JbrButton>
              </div>
            </form>
          </JbrIsland>

          {/* Right RBAC Scope Summary & Runner Pool Table */}
          <JbrIsland
            className="lg:col-span-5"
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={Lock} size="sm" />
                <span>{isZh ? "构建代理池权限与配额" : "Build Agent Pools & Scopes"}</span>
              </span>
            }
            bodyClassName="space-y-3 p-3.5"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-left">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--jbr-surface-inset)",
                      borderColor: "var(--jbr-divider)",
                      color: "var(--jbr-ink-muted)",
                    }}
                    className="border-b text-[10px] font-semibold uppercase tracking-[0.05em]"
                  >
                    <th className="px-2.5 py-2">{isZh ? "代理池" : "Pool"}</th>
                    <th className="px-2 py-2">{isZh ? "占用" : "Slots"}</th>
                    <th className="px-2.5 py-2 text-right">{isZh ? "状态" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {AGENT_POOLS.map((row) => (
                    <tr
                      key={row.pool}
                      style={{ borderColor: "var(--jbr-divider)" }}
                      className="border-b last:border-b-0"
                    >
                      <td className="px-2.5 py-2">
                        <div
                          style={{ fontFamily: "var(--jbr-font-mono)" }}
                          className="text-[11px] font-semibold"
                        >
                          {row.pool}
                        </div>
                        <div
                          style={{
                            color: "var(--jbr-ink-muted)",
                            fontFamily: "var(--jbr-font-mono)",
                          }}
                          className="text-[10px]"
                        >
                          {row.arch} · {row.scope}
                        </div>
                      </td>
                      <td
                        style={{
                          color: "var(--jbr-ink-secondary)",
                          fontFamily: "var(--jbr-font-mono)",
                        }}
                        className="jbr-tabular px-2 py-2 text-[11px] whitespace-nowrap"
                      >
                        {row.active}
                      </td>
                      <td className="px-2.5 py-2 text-right whitespace-nowrap">
                        <JbrTag tone={row.status === "Healthy" ? "success" : "warning"} dot>
                          {row.status}
                        </JbrTag>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <JbrAlert tone="primary" title={isZh ? "最小权限审计摘要" : "Least-Privilege Audit"}>
              {isZh
                ? "所有令牌默认 90 天过期并在到期前 14 天通过 Hub 邮件提醒轮换。"
                : "All scoped PATs expire in 90 days with automated 14-day rotation alerts via Hub."}
            </JbrAlert>
          </JbrIsland>
        </div>
      </div>
    </div>
  );
}
