import { ChevronRight, KeyRound, Lock, Network, Plus, Shield, Trash2, Users } from "lucide-react";
import * as React from "react";
import {
  AtlasDocumentMark,
  LfgBadge,
  LfgBanner,
  LfgButton,
  LfgCard,
  LfgField,
  LfgIcon,
  LfgSegmentedControl,
  LfgToggle,
} from "../primitives";

type AuthMethod = "scram" | "x509" | "iam";

interface AccessEntry {
  id: string;
  cidr: string;
  comment: string;
  status: "ACTIVE" | "PENDING";
}

const INITIAL_CIDRS: AccessEntry[] = [
  { id: "ip-1", cidr: "10.42.0.0/16", comment: "prod-eu-eks-vpc", status: "ACTIVE" },
  { id: "ip-2", cidr: "172.24.16.0/20", comment: "privatelink-nat-gw", status: "ACTIVE" },
  { id: "ip-3", cidr: "198.51.100.14/32", comment: "bastion-eu-central", status: "ACTIVE" },
];

export default function MongoDbLeafyGreenAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [authMethod, setAuthMethod] = React.useState<AuthMethod>("scram");
  const [dbUser, setDbUser] = React.useState("svc_vector_reader");
  const [roleScope, setRoleScope] = React.useState("readWrite@catalog");
  const [newCidr, setNewCidr] = React.useState("10.88.0.0/16");
  const [cidrComment, setCidrComment] = React.useState("analytics-worker-subnet");
  const [kmsKeyArn, setKmsKeyArn] = React.useState("arn:aws:kms:eu-central-1:409128:key/atlas-cmk");

  const [userErr, setUserErr] = React.useState<string | null>(null);
  const [roleErr, setRoleErr] = React.useState<string | null>(null);
  const [cidrErr, setCidrErr] = React.useState<string | null>(null);
  const [kmsErr, setKmsErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);
  const [cidrs, setCidrs] = React.useState<AccessEntry[]>(INITIAL_CIDRS);

  const [sec, setSec] = React.useState({
    tlsStrict: true,
    privateLink: true,
    kmsAtRest: true,
    queryableEncrypt: false,
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^[a-zA-Z0-9_:=/-]{4,}$/.test(dbUser.trim())) {
      setUserErr(
        isZh
          ? "主体名称须至少 4 位有效字符（字母、数字、下划线或 IAM ARN）。"
          : "Principal name must be at least 4 valid characters (alphanumeric, underscore, or ARN)."
      );
      bad = true;
    } else {
      setUserErr(null);
    }

    if (!/^[a-zA-Z]+@[a-zA-Z0-9_*]+$/.test(roleScope.trim())) {
      setRoleErr(
        isZh
          ? "内置角色须符合 role@database 格式（例如 readWrite@catalog）。"
          : "Role scope must follow role@database syntax (e.g. readWrite@catalog)."
      );
      bad = true;
    } else {
      setRoleErr(null);
    }

    if (sec.kmsAtRest && !/^arn:aws:kms:[a-z0-9-]+:\d+:key\/[a-z0-9-]+$/i.test(kmsKeyArn.trim())) {
      setKmsErr(
        isZh
          ? "请输入有效的 AWS KMS Key ARN（arn:aws:kms:region:account:key/id）。"
          : "Enter a valid AWS KMS Key ARN (arn:aws:kms:region:account:key/id)."
      );
      bad = true;
    } else {
      setKmsErr(null);
    }

    if (bad) {
      setSavedMsg(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedMsg(
        isZh
          ? `${authMethod.toUpperCase()} 数据库主体 ${dbUser} (${roleScope}) 已同步至全部副本节点。`
          : `${authMethod.toUpperCase()} database principal ${dbUser} (${roleScope}) synced to all replica nodes.`
      );
    }, 420);
  };

  const handleAddCidr = () => {
    const trimmed = newCidr.trim();
    if (!/^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/.test(trimmed)) {
      setCidrErr(
        isZh
          ? "请输入合法的 IPv4 CIDR 地址段（如 10.88.0.0/16）。"
          : "Enter a valid IPv4 CIDR range (e.g. 10.88.0.0/16)."
      );
      return;
    }
    setCidrErr(null);
    setCidrs((prev) => [
      {
        id: `ip-${Date.now()}`,
        cidr: trimmed,
        comment: cidrComment.trim() || "custom-range",
        status: "ACTIVE",
      },
      ...prev,
    ]);
    setNewCidr("");
    setCidrComment("");
  };

  const removeCidr = (id: string) => {
    setCidrs((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Atlas Top Breadcrumb */}
      <header
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <AtlasDocumentMark className="h-6 w-6" />
          <span className="font-semibold">Atlas</span>
          <LfgIcon icon={ChevronRight} size="xs" className="text-[var(--lfg-ink-muted)]" />
          <span style={{ color: "var(--lfg-ink-secondary)" }}>prod-commerce-eu</span>
          <LfgIcon icon={ChevronRight} size="xs" className="text-[var(--lfg-ink-muted)]" />
          <span className="font-semibold">{isZh ? "安全与网络访问" : "Security"}</span>
        </div>
        <LfgBadge tone="spring" dot>
          PrivateLink + TLS 1.3
        </LfgBadge>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Atlas Security Settings Rail */}
        <aside
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
          }}
          className="shrink-0 border-b px-3 py-3 lg:w-56 lg:border-r lg:border-b-0 lg:py-4"
        >
          <div
            style={{ color: "var(--lfg-ink-muted)" }}
            className="mb-2 px-2.5 text-[10px] font-semibold tracking-wider uppercase"
          >
            {isZh ? "安全中心" : "Security"}
          </div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {[
              { icon: Users, label: isZh ? "数据库访问" : "Database Access", active: true },
              { icon: Network, label: isZh ? "网络访问列表" : "Network Access", active: false },
              {
                icon: KeyRound,
                label: isZh ? "KMS 静态加密" : "Encryption at Rest",
                active: false,
              },
              {
                icon: Shield,
                label: isZh ? "PrivateLink 端点" : "Private Endpoints",
                active: false,
              },
              { icon: Lock, label: isZh ? "审计日志" : "Auditing", active: false },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  backgroundColor: item.active ? "var(--lfg-surface-green)" : "transparent",
                  color: item.active ? "var(--lfg-spring-ink)" : "var(--lfg-ink-secondary)",
                  borderLeftColor: item.active ? "var(--lfg-spring-ink)" : "transparent",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="flex shrink-0 items-center gap-2 border-l-[3px] px-2.5 py-2 text-xs font-semibold whitespace-nowrap"
              >
                <LfgIcon icon={item.icon} size="sm" />
                <span>{item.label}</span>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Security Settings Workspace */}
        <main className="min-w-0 flex-1 space-y-5 p-4 sm:p-6">
          <div className="space-y-1">
            <h1 className="lfg-serif text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {isZh
                ? "Atlas 数据库访问与 PrivateLink 网络安全"
                : "Atlas Database Access & PrivateLink Security"}
            </h1>
            <p style={{ color: "var(--lfg-ink-muted)" }} className="text-xs">
              {isZh
                ? "管理 SCRAM / X.509 / AWS IAM 认证主体、项目 IP 访问白名单与客户托管 KMS 加密策略。"
                : "Provision SCRAM, X.509, and AWS IAM database principals alongside project CIDR allowlists and KMS encryption."}
            </p>
          </div>

          <div className="grid items-start gap-5 xl:grid-cols-12">
            {/* Left Column: Principal Creator + IP Access List Table */}
            <div className="min-w-0 space-y-5 xl:col-span-7">
              <LfgCard
                title={isZh ? "新增数据库角色主体" : "Add Database User & Role"}
                serifTitle
                right={<LfgBadge tone="blue">{authMethod.toUpperCase()}</LfgBadge>}
                elevated
                bodyClassName="space-y-4 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--lfg-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? "认证机制" : "Authentication Method"}
                  </span>
                  <LfgSegmentedControl
                    value={authMethod}
                    onChange={(next) => {
                      setAuthMethod(next);
                      setDbUser(
                        next === "iam"
                          ? "arn:aws:iam::409128:role/atlas-app"
                          : next === "x509"
                            ? "CN=vector-svc,O=AcmeCloud"
                            : "svc_vector_reader"
                      );
                    }}
                    ariaLabel="Database authentication method"
                    options={[
                      { value: "scram", label: "SCRAM" },
                      { value: "x509", label: "X.509 Cert" },
                      { value: "iam", label: "AWS IAM" },
                    ]}
                  />
                </div>

                <form onSubmit={handleCreateUser} noValidate className="space-y-3.5">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <LfgField
                      label={
                        authMethod === "iam"
                          ? isZh
                            ? "AWS IAM 角色 ARN"
                            : "AWS IAM Role ARN"
                          : authMethod === "x509"
                            ? isZh
                              ? "证书主题 DN"
                              : "Certificate Subject DN"
                            : isZh
                              ? "数据库用户名"
                              : "Database Username"
                      }
                      mono
                      value={dbUser}
                      onChange={(e) => setDbUser(e.target.value)}
                      error={userErr}
                    />
                    <LfgField
                      label={isZh ? "内置权限作用域" : "Built-in Role Scope"}
                      mono
                      value={roleScope}
                      onChange={(e) => setRoleScope(e.target.value)}
                      error={roleErr}
                      helperText="readWrite@catalog · atlasAdmin@admin"
                    />
                  </div>

                  <LfgField
                    label={isZh ? "客户托管加密密钥 (AWS KMS ARN)" : "Customer-Managed KMS Key ARN"}
                    mono
                    value={kmsKeyArn}
                    onChange={(e) => setKmsKeyArn(e.target.value)}
                    error={kmsErr}
                  />

                  {savedMsg ? (
                    <LfgBanner
                      tone="spring"
                      title={isZh ? "安全策略已同步" : "Access Policy Synced"}
                    >
                      {savedMsg}
                    </LfgBanner>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <LfgButton type="submit" variant="primary" loading={saving}>
                      {isZh ? "保存数据库主体" : "Add Database User"}
                    </LfgButton>
                    <LfgButton
                      variant="default"
                      onClick={() => {
                        setDbUser("svc_vector_reader");
                        setRoleScope("readWrite@catalog");
                        setKmsKeyArn("arn:aws:kms:eu-central-1:409128:key/atlas-cmk");
                        setUserErr(null);
                        setRoleErr(null);
                        setKmsErr(null);
                      }}
                    >
                      {isZh ? "恢复默认字段" : "Restore Defaults"}
                    </LfgButton>
                  </div>
                </form>
              </LfgCard>

              {/* IP Access List CIDR Table */}
              <LfgCard
                title={isZh ? "IP 访问列表 (CIDR)" : "IP Access List (CIDR)"}
                serifTitle
                right={<LfgBadge tone="spring">{cidrs.length} entries</LfgBadge>}
                bodyClassName="space-y-3.5 p-4 sm:p-5"
              >
                <div className="grid gap-2.5 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <LfgField
                      label={isZh ? "IPv4 CIDR 网段" : "IPv4 CIDR Block"}
                      mono
                      value={newCidr}
                      onChange={(e) => setNewCidr(e.target.value)}
                      error={cidrErr}
                      placeholder="10.88.0.0/16"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <LfgField
                      label={isZh ? "备注说明" : "Comment"}
                      value={cidrComment}
                      onChange={(e) => setCidrComment(e.target.value)}
                      placeholder="eks-eu-subnet"
                    />
                  </div>
                  <div className="flex items-end sm:col-span-3">
                    <LfgButton variant="forest" className="w-full" onClick={handleAddCidr}>
                      <LfgIcon icon={Plus} size="xs" />
                      <span>{isZh ? "添加网段" : "Add Entry"}</span>
                    </LfgButton>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--lfg-surface-elevated)",
                          borderColor: "var(--lfg-divider)",
                          color: "var(--lfg-ink-muted)",
                        }}
                        className="border-b text-[10px] font-semibold tracking-wider uppercase"
                      >
                        <th className="px-3 py-2">CIDR</th>
                        <th className="px-3 py-2">{isZh ? "备注" : "Comment"}</th>
                        <th className="px-3 py-2">{isZh ? "状态" : "Status"}</th>
                        <th className="px-3 py-2 text-right">{isZh ? "操作" : "Action"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cidrs.map((entry) => (
                        <tr
                          key={entry.id}
                          style={{ borderColor: "var(--lfg-divider)" }}
                          className="border-b last:border-b-0"
                        >
                          <td className="lfg-mono px-3 py-2.5 font-semibold">{entry.cidr}</td>
                          <td style={{ color: "var(--lfg-ink-secondary)" }} className="px-3 py-2.5">
                            {entry.comment}
                          </td>
                          <td className="px-3 py-2.5">
                            <LfgBadge tone="spring" dot>
                              {entry.status}
                            </LfgBadge>
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => removeCidr(entry.id)}
                              aria-label={`Delete ${entry.cidr}`}
                              style={{ color: "var(--lfg-error-ink)" }}
                              className="lfg-focus-ring cursor-pointer rounded p-1 hover:opacity-80"
                            >
                              <LfgIcon icon={Trash2} size="xs" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </LfgCard>
            </div>

            {/* Right Column: Encryption-at-Rest, PrivateLink VPC Peering & SRV URI */}
            <div className="min-w-0 space-y-5 xl:col-span-5">
              <LfgCard
                title={isZh ? "静态加密与 PrivateLink 专线" : "Encryption & PrivateLink Peering"}
                serifTitle
                bodyClassName="space-y-3 p-4 sm:p-5"
              >
                <LfgToggle
                  checked={sec.privateLink}
                  onChange={(v) => setSec((s) => ({ ...s, privateLink: v }))}
                  label={
                    isZh ? "AWS / GCP PrivateLink 私有端点" : "PrivateLink Dedicated Endpoints"
                  }
                  description={
                    isZh
                      ? "应用流量全程走云厂商骨干内网，禁用公网暴露。"
                      : "Route all driver traffic over private cloud backbone with zero public ingress."
                  }
                />
                <LfgToggle
                  checked={sec.kmsAtRest}
                  onChange={(v) => setSec((s) => ({ ...s, kmsAtRest: v }))}
                  label={isZh ? "客户托管 KMS 静态卷加密" : "Encryption at Rest via Customer KMS"}
                  description={
                    isZh
                      ? "WiredTiger 存储卷与云快照使用自有 CMK 信封加密。"
                      : "Encrypt WiredTiger storage volumes and snapshots with your own KMS key."
                  }
                />
                <LfgToggle
                  checked={sec.tlsStrict}
                  onChange={(v) => setSec((s) => ({ ...s, tlsStrict: v }))}
                  label={isZh ? "强制 TLS 1.3 最低协议版本" : "Enforce TLS 1.3 Minimum"}
                  description={
                    isZh
                      ? "自动拦截未加密连接及 TLS 1.1/1.2 旧驱动。"
                      : "Reject plaintext sockets and legacy TLS 1.1/1.2 handshakes."
                  }
                />
                <LfgToggle
                  checked={sec.queryableEncrypt}
                  onChange={(v) => setSec((s) => ({ ...s, queryableEncrypt: v }))}
                  label={isZh ? "客户端可查询字段加密 (QE)" : "Client-Side Queryable Encryption"}
                  description={
                    isZh
                      ? "在驱动进程内加密 PII 字段，同时保持密文等值检索。"
                      : "Encrypt sensitive PII fields inside the driver while supporting encrypted equality queries."
                  }
                />
              </LfgCard>

              <LfgCard
                title={isZh ? "PrivateLink SRV 连接字符串" : "PrivateLink SRV Connection URI"}
                right={<LfgBadge tone="spring">TLS 1.3</LfgBadge>}
                bodyClassName="space-y-3 p-4"
              >
                <div
                  style={{
                    backgroundColor: "var(--lfg-surface-code)",
                    borderColor: "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-sm)",
                    fontFamily: "var(--lfg-font-mono)",
                  }}
                  className="overflow-x-auto border px-3 py-2.5 text-[11px] leading-relaxed"
                >
                  mongodb+srv://{authMethod === "scram" ? dbUser : "<principal>"}
                  @cluster0-pl-0.eu-central.atlas-private.net/?tls=true&amp;authMechanism=
                  {authMethod === "iam"
                    ? "MONGODB-AWS"
                    : authMethod === "x509"
                      ? "MONGODB-X509"
                      : "SCRAM-SHA-256"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <LfgBadge tone="spring">{roleScope}</LfgBadge>
                  <LfgBadge tone="blue">
                    {sec.privateLink ? "VPC PrivateLink" : "Public CIDR"}
                  </LfgBadge>
                </div>
              </LfgCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
