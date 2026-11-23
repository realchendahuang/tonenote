import { CheckCircle2, Globe, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  CldButton,
  CldContainer,
  CldIcon,
  CldStatusIndicator,
  CldSwitch,
  CldTextField,
  StrataGridMark,
} from "../primitives";

const QUOTA_ROWS = [
  { resource: "On-Demand vCPU (c7g)", used: "148", limit: "256", status: "running" as const },
  { resource: "NVMe Block Storage", used: "84 TiB", limit: "100 TiB", status: "warning" as const },
  { resource: "NAT Gateways / VPC", used: "4", limit: "10", status: "running" as const },
];

export default function CloudscapeAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [vpcCidr, setVpcCidr] = React.useState("10.24.0.0/16");
  const [iamRole, setIamRole] = React.useState("stratagrid-prod-deploy-role");
  const [cidrErr, setCidrErr] = React.useState<string | null>(null);
  const [roleErr, setRoleErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [toggles, setToggles] = React.useState({
    multiAz: true,
    flowLogs: true,
    kmsRotate: true,
    crossRegionBackup: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^\d{1,3}(\.\d{1,3}){3}\/(1[6-9]|2[0-8])$/.test(vpcCidr.trim())) {
      setCidrErr(
        isZh
          ? "VPC CIDR 必须为合法 IPv4 网段（如 10.24.0.0/16）。"
          : "VPC CIDR must be a valid IPv4 range (e.g. 10.24.0.0/16)."
      );
      bad = true;
    } else {
      setCidrErr(null);
    }

    if (!/^[a-z0-9-]{6,}$/.test(iamRole.trim())) {
      setRoleErr(
        isZh
          ? "IAM 角色名须至少 6 位小写字母、数字或短横线。"
          : "IAM role name must be >= 6 lowercase alphanumeric or hyphen chars."
      );
      bad = true;
    } else {
      setRoleErr(null);
    }

    if (bad) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `VPC ${vpcCidr} 与 IAM 角色 ${iamRole} 策略已更新。`
          : `VPC ${vpcCidr} and IAM role ${iamRole} policy updated.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      <header
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2">
          <StrataGridMark className="h-6 w-6" />
          <span className="text-xs font-bold">
            {isZh ? "VPC 网络与 IAM 策略配置" : "VPC Network & IAM Policy Settings"}
          </span>
        </div>
        <span
          style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-nav-ink-muted)" }}
          className="text-[11px]"
        >
          us-east-1 · iam-policy-v4
        </span>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <CldContainer
          className="min-w-0 lg:col-span-7"
          title={isZh ? "VPC 子网与部署角色校验" : "VPC Subnet & Deployment Role Validation"}
          subtitle={isZh ? "所有变更写入不可变审计日志" : "All updates recorded in audit trail"}
          actions={
            <CldStatusIndicator
              status={savedNotice ? "running" : "info"}
              label={savedNotice ? (isZh ? "已生效" : "Active") : isZh ? "待提交" : "Draft"}
            />
          }
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <CldTextField
              id="cld-vpc-cidr"
              label={isZh ? "主 VPC IPv4 CIDR 网段" : "Primary VPC IPv4 CIDR"}
              value={vpcCidr}
              onChange={(e) => {
                setVpcCidr(e.target.value);
                if (cidrErr) setCidrErr(null);
              }}
              mono
              error={cidrErr}
              hint={
                isZh
                  ? "允许掩码范围 /16 至 /28，禁止与对等 VPC 重叠"
                  : "Mask /16 to /28; must not overlap peered VPCs"
              }
            />

            <CldTextField
              id="cld-iam-role"
              label={isZh ? "最小权限部署 IAM 角色" : "Least-Privilege IAM Deploy Role"}
              value={iamRole}
              onChange={(e) => {
                setIamRole(e.target.value);
                if (roleErr) setRoleErr(null);
              }}
              mono
              error={roleErr}
            />

            {savedNotice ? (
              <div
                style={{
                  backgroundColor: "var(--cld-green-soft)",
                  border: "1px solid var(--cld-green)",
                  color: "var(--cld-green-ink)",
                  borderRadius: "var(--cld-radius-md)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-bold"
              >
                <CldIcon icon={CheckCircle2} size="sm" />
                <span>{savedNotice}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <CldButton type="submit" variant="primary" loading={saving}>
                <CldIcon icon={ShieldCheck} size="xs" />
                <span>
                  {saving
                    ? isZh
                      ? "应用变更中…"
                      : "Applying…"
                    : isZh
                      ? "保存网络策略"
                      : "Save Network Policy"}
                </span>
              </CldButton>
              <CldButton
                variant="normal"
                onClick={() => {
                  setVpcCidr("999.0.0/8");
                  setIamRole("bad!");
                }}
              >
                {isZh ? "测试字段校验" : "Test Validation"}
              </CldButton>
            </div>
          </form>
        </CldContainer>

        <div className="min-w-0 space-y-4 lg:col-span-5">
          <CldContainer
            title={
              <span className="flex items-center gap-1.5">
                <CldIcon icon={Globe} size="sm" />
                <span>{isZh ? "高可用与审计开关" : "Resilience & Audit Controls"}</span>
              </span>
            }
          >
            <div className="space-y-2.5">
              <CldSwitch
                checked={toggles.multiAz}
                onChange={(v) => setToggles((p) => ({ ...p, multiAz: v }))}
                label={isZh ? "多可用区自动故障转移" : "Multi-AZ Automatic Failover"}
              />
              <CldSwitch
                checked={toggles.flowLogs}
                onChange={(v) => setToggles((p) => ({ ...p, flowLogs: v }))}
                label={isZh ? "开启 VPC 流量审计日志" : "Enable VPC Flow Logs"}
              />
              <CldSwitch
                checked={toggles.kmsRotate}
                onChange={(v) => setToggles((p) => ({ ...p, kmsRotate: v }))}
                label={isZh ? "KMS 密钥每 90 天自动轮换" : "90-Day KMS Key Auto-Rotation"}
              />
              <CldSwitch
                checked={toggles.crossRegionBackup}
                onChange={(v) => setToggles((p) => ({ ...p, crossRegionBackup: v }))}
                label={isZh ? "跨区异步快照复制" : "Cross-Region Snapshot Copy"}
              />
            </div>
          </CldContainer>

          <CldContainer title={isZh ? "区域服务配额" : "Regional Service Quotas"}>
            <div className="overflow-x-auto">
              <table className="cld-tabular w-full min-w-[330px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--cld-surface-alt)",
                      color: "var(--cld-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-bold">{isZh ? "资源项" : "Resource"}</th>
                    <th className="px-2.5 py-2 font-bold">
                      {isZh ? "已用 / 上限" : "Used / Limit"}
                    </th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                  </tr>
                </thead>
                <tbody>
                  {QUOTA_ROWS.map((q) => (
                    <tr key={q.resource} className="border-t border-[var(--cld-border)]">
                      <td className="px-2.5 py-2 font-semibold">{q.resource}</td>
                      <td
                        style={{ fontFamily: "var(--cld-font-mono)" }}
                        className="px-2.5 py-2 text-[11px]"
                      >
                        {q.used} / {q.limit}
                      </td>
                      <td className="px-2.5 py-2">
                        <CldStatusIndicator
                          status={q.status}
                          label={q.status === "warning" ? "84%" : "OK"}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CldContainer>
        </div>
      </div>
    </div>
  );
}
