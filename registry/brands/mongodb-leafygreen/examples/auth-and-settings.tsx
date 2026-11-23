import * as React from "react";
import {
  CanopyBracketMark,
  LfgBadge,
  LfgButton,
  LfgCallout,
  LfgCard,
  LfgField,
  LfgToggle,
} from "../primitives";

export default function MongoDbLeafyGreenAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [dbUser, setDbUser] = React.useState("svc_vector_reader");
  const [cidrBlock, setCidrBlock] = React.useState("10.42.0.0/16");
  const [kmsKeyArn, setKmsKeyArn] = React.useState("kms:eu-central:canopy-cmk-04");
  const [alertEmail, setAlertEmail] = React.useState("dba-oncall@canopydoc.example");

  const [userErr, setUserErr] = React.useState<string | null>(null);
  const [cidrErr, setCidrErr] = React.useState<string | null>(null);
  const [kmsErr, setKmsErr] = React.useState<string | null>(null);
  const [emailErr, setEmailErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const [sec, setSec] = React.useState({
    tlsStrict: true,
    x509Auth: true,
    auditSchemaChanges: true,
    fieldLevelEncrypt: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^[a-z0-9_]{4,}$/.test(dbUser.trim())) {
      setUserErr(
        isZh
          ? "数据库角色名须为至少 4 位小写字母、数字或下划线。"
          : "Database username must be >= 4 lowercase alphanumeric or underscore chars."
      );
      bad = true;
    } else {
      setUserErr(null);
    }

    if (!/^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/.test(cidrBlock.trim())) {
      setCidrErr(
        isZh
          ? "IP 白名单必须符合合法的 IPv4 CIDR 格式（如 10.42.0.0/16）。"
          : "IP allowlist entry must be a valid IPv4 CIDR block (e.g. 10.42.0.0/16)."
      );
      bad = true;
    } else {
      setCidrErr(null);
    }

    if (!/^kms:[a-z0-9:-]{6,}$/i.test(kmsKeyArn.trim())) {
      setKmsErr(
        isZh ? "KMS 密钥标识须以 kms: 开头。" : "Customer KMS key reference must start with kms:."
      );
      bad = true;
    } else {
      setKmsErr(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alertEmail.trim())) {
      setEmailErr(
        isZh ? "请输入有效的 DBA 告警邮箱地址。" : "Enter a valid DBA alert email address."
      );
      bad = true;
    } else {
      setEmailErr(null);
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
          ? `角色 ${dbUser} 与白名单网段 ${cidrBlock} 已同步至 3 节点副本集。`
          : `Role ${dbUser} and CIDR allowlist ${cidrBlock} synced across all 3 replica nodes.`
      );
    }, 450);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        <LfgCard
          title={isZh ? "数据库访问控制与网络白名单" : "Database Access & Network Allowlist"}
          serifTitle
          right={
            <LfgBadge tone={savedMsg ? "spring" : "blue"} dot>
              {savedMsg ? (isZh ? "已生效" : "ACTIVE") : "RBAC"}
            </LfgBadge>
          }
          elevated
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <CanopyBracketMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="text-xs font-semibold">
                {isZh ? "翠冠集群安全边界 · CanopyDoc Security" : "CanopyDoc Cluster Security"}
              </div>
              <p style={{ color: "var(--lfg-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "按最小权限原则配置数据库角色、私有网段白名单与静态加密密钥。"
                  : "Configure least-privilege roles, private CIDR allowlists, and KMS encryption."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <LfgField
                label={isZh ? "数据库服务账号" : "Database Service User"}
                mono
                value={dbUser}
                onChange={(e) => setDbUser(e.target.value)}
                error={userErr}
              />
              <LfgField
                label={isZh ? "允许接入的 CIDR 网段" : "Allowed IPv4 CIDR Block"}
                mono
                value={cidrBlock}
                onChange={(e) => setCidrBlock(e.target.value)}
                error={cidrErr}
              />
            </div>

            <LfgField
              label={isZh ? "客户托管加密密钥 (CMK)" : "Customer-Managed KMS Key"}
              mono
              value={kmsKeyArn}
              onChange={(e) => setKmsKeyArn(e.target.value)}
              error={kmsErr}
            />

            <LfgField
              label={isZh ? "DBA 安全告警通知邮箱" : "DBA Security Alert Email"}
              value={alertEmail}
              onChange={(e) => setAlertEmail(e.target.value)}
              error={emailErr}
            />

            {savedMsg && (
              <LfgCallout tone="spring" title={isZh ? "安全策略已下发" : "Security Policy Synced"}>
                {savedMsg}
              </LfgCallout>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LfgButton type="submit" variant="spring" loading={saving}>
                {isZh ? "校验并应用访问策略" : "Validate & Apply Access Policy"}
              </LfgButton>
              <LfgButton
                variant="secondary"
                onClick={() => {
                  setCidrBlock("not-a-cidr");
                  setKmsKeyArn("invalid-key");
                }}
              >
                {isZh ? "模拟错误校验" : "Test Invalid Input"}
              </LfgButton>
            </div>
          </form>
        </LfgCard>

        <div className="space-y-4 lg:col-span-5">
          <LfgCard
            title={isZh ? "传输加密与审计开关" : "Encryption & Audit Controls"}
            bodyClassName="space-y-3 p-4"
          >
            <LfgToggle
              checked={sec.tlsStrict}
              onChange={(v) => setSec((s) => ({ ...s, tlsStrict: v }))}
              label={isZh ? "强制 TLS 1.3 客户端连接" : "Enforce TLS 1.3 Minimum"}
              description={
                isZh
                  ? "拒绝所有明文或旧版 TLS 1.1 驱动握手。"
                  : "Drop legacy or unencrypted driver sockets."
              }
            />
            <LfgToggle
              checked={sec.x509Auth}
              onChange={(v) => setSec((s) => ({ ...s, x509Auth: v }))}
              label={isZh ? "启用 X.509 客户端证书认证" : "Enable X.509 Client Certificates"}
              description={
                isZh
                  ? "替代传统口令完成服务间双向鉴权。"
                  : "Authenticate services via pinned X.509 certs."
              }
            />
            <LfgToggle
              checked={sec.auditSchemaChanges}
              onChange={(v) => setSec((s) => ({ ...s, auditSchemaChanges: v }))}
              label={isZh ? "记录集合 DDL 与索引变更审计" : "Audit Collection DDL & Indexes"}
              description={
                isZh
                  ? "将所有 schema 变更实时归档至不可变日志。"
                  : "Stream all DDL changes to immutable audit log."
              }
            />
            <LfgToggle
              checked={sec.fieldLevelEncrypt}
              onChange={(v) => setSec((s) => ({ ...s, fieldLevelEncrypt: v }))}
              label={isZh ? "客户端字段级可查询加密 (QE)" : "Client-Side Queryable Encryption"}
              description={
                isZh
                  ? "敏感 PII 字段在离开应用进程前完成密文封装。"
                  : "Encrypt sensitive PII fields before network egress."
              }
            />
          </LfgCard>

          <LfgCard
            title={isZh ? "SRV 连接字符串预览" : "SRV Connection URI"}
            right={<LfgBadge tone="spring">TLS 1.3</LfgBadge>}
            bodyClassName="space-y-2.5 p-4"
          >
            <div
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-sm)",
                fontFamily: "var(--lfg-font-mono)",
              }}
              className="overflow-x-auto border px-3 py-2 text-[11px]"
            >
              canopydoc+srv://{dbUser}
              @cluster0.eu-central.canopydoc.example/?tls=true&amp;w=majority
            </div>
            <div className="flex flex-wrap gap-1.5">
              <LfgBadge tone="spring">readWrite@catalog</LfgBadge>
              <LfgBadge tone="blue">{cidrBlock}</LfgBadge>
            </div>
          </LfgCard>
        </div>
      </div>
    </div>
  );
}
