import {
  Check,
  Clock,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  ClearVaultMark,
  CoinbaseBadge,
  CoinbaseButton,
  CoinbaseCard,
  CoinbaseIcon,
  CoinbaseSwitch,
  CoinbaseTextField,
} from "../primitives";

interface WhitelistEntry {
  id: string;
  label: string;
  network: "Ethereum" | "Base L2" | "Arbitrum";
  address: string;
  status: "active" | "hold";
  addedLabel: { zh: string; en: string };
}

const INITIAL_WHITELIST: WhitelistEntry[] = [
  {
    id: "wl-1",
    label: "Treasury Multisig (Safe)",
    network: "Ethereum",
    address: "0x8b4E...92A1",
    status: "active",
    addedLabel: { zh: "已生效 · 180 天前", en: "Active · 180d ago" },
  },
  {
    id: "wl-2",
    label: "Base Operations Wallet",
    network: "Base L2",
    address: "0x31fC...4D08",
    status: "active",
    addedLabel: { zh: "已生效 · 42 天前", en: "Active · 42d ago" },
  },
];

export default function CoinbaseAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [hwKeyOnly, setHwKeyOnly] = React.useState(true);
  const [vaultDelay, setVaultDelay] = React.useState(true);
  const [instantAlerts, setInstantAlerts] = React.useState(true);
  const [allowBaseInstant, setAllowBaseInstant] = React.useState(true);

  const [network, setNetwork] = React.useState<WhitelistEntry["network"]>("Base L2");
  const [label, setLabel] = React.useState("Cold Vault #1");
  const [address, setAddress] = React.useState("0x742d-INVALID");
  const [totp, setTotp] = React.useState("482");
  const [submitted, setSubmitted] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [whitelisted, setWhitelisted] = React.useState(false);
  const [whitelist, setWhitelist] = React.useState<WhitelistEntry[]>(INITIAL_WHITELIST);

  const labelError =
    submitted && label.trim().length < 2
      ? isZh
        ? "请输入至少 2 个字符的钱包备注名称"
        : "Enter a wallet label of at least 2 characters"
      : null;

  const addressError =
    submitted && !/^0x[a-fA-F0-9]{40}$/.test(address.trim())
      ? isZh
        ? "地址格式无效：需以 0x 开头并含 40 位十六进制字符"
        : "Invalid EVM address: must start with 0x followed by 40 hex characters"
      : null;

  const totpError =
    submitted && !/^\d{6}$/.test(totp.trim())
      ? isZh
        ? "请输入 6 位数字验证器动态码"
        : "Enter a valid 6-digit authenticator code"
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setWhitelisted(false);
    const okLabel = label.trim().length >= 2;
    const okAddr = /^0x[a-fA-F0-9]{40}$/.test(address.trim());
    const okTotp = /^\d{6}$/.test(totp.trim());
    if (!okLabel || !okAddr || !okTotp) return;
    setSaving(true);
    const trimmed = address.trim();
    const shortAddr = `${trimmed.slice(0, 6)}...${trimmed.slice(-4)}`;
    window.setTimeout(() => {
      setSaving(false);
      setWhitelisted(true);
      setWhitelist((prev) => [
        {
          id: `wl-${Date.now()}`,
          label: label.trim(),
          network,
          address: shortAddr,
          status: vaultDelay ? "hold" : "active",
          addedLabel: vaultDelay
            ? { zh: "48h 冷静期保护中", en: "48h hold active" }
            : { zh: "刚刚激活", en: "Active now" },
        },
        ...prev,
      ]);
    }, 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbs-bg-canvas)",
        color: "var(--cbs-ink)",
        fontFamily: "var(--cbs-font-sans)",
      }}
      className="min-h-full w-full min-w-0 space-y-5 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Top Vault Security Header */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ClearVaultMark className="h-8 w-8" />
          <div className="min-w-0">
            <h1
              style={{ fontFamily: "var(--cbs-font-display)" }}
              className="text-lg font-extrabold tracking-tight"
            >
              {isZh ? "冷库安全策略与提币白名单" : "Vault Security & Withdrawal Whitelist"}
            </h1>
            <p style={{ color: "var(--cbs-ink-muted)" }} className="text-xs">
              {isZh
                ? "管理 FIDO2 硬件安全密钥、48 小时冷静期与链上白名单校验"
                : "Manage FIDO2 hardware keys, 48h vault holds, and strictly validated 2FA withdrawal addresses"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CoinbaseBadge tone="blue">
            {isZh ? "ClearVault One · 0 现货费率" : "ClearVault One · $0 Spot Fee"}
          </CoinbaseBadge>
          <CoinbaseBadge tone="positive" dot>
            {isZh ? "FIDO2 硬件保护已开启" : "FIDO2 PROTECTED"}
          </CoinbaseBadge>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Custody Security Toggles + Registered Hardware Passkeys */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <CoinbaseCard className="divide-y divide-[var(--cbs-border)]">
            {[
              {
                icon: KeyRound,
                title: isZh ? "强制硬件安全密钥 (WebAuthn)" : "Require Hardware Security Key",
                desc: isZh
                  ? "登录与大额提币仅允许物理密钥签名，禁用短信验证码"
                  : "Require physical passkey for withdrawals; disable SMS",
                checked: hwKeyOnly,
                onChange: setHwKeyOnly,
              },
              {
                icon: Lock,
                title: isZh ? "48 小时新地址提币冷静期" : "48-Hour New Address Hold",
                desc: isZh
                  ? "新加入白名单的链上地址需等待 48 小时后生效"
                  : "Delay outbound transfers to newly added addresses by 48h",
                checked: vaultDelay,
                onChange: setVaultDelay,
              },
              {
                icon: ShieldCheck,
                title: isZh ? "Base L2 免手续费 USDC 划转" : "Zero-Fee Base L2 USDC Transfers",
                desc: isZh
                  ? "向已认证白名单地址发送 USDC 时自动路由至 Base 网络"
                  : "Auto-route whitelisted USDC payouts over Base L2 with $0 gas",
                checked: allowBaseInstant,
                onChange: setAllowBaseInstant,
              },
              {
                icon: Smartphone,
                title: isZh ? "异常 IP 与大额划转即时推送" : "Instant Transfer & IP Alerts",
                desc: isZh
                  ? "每次链上提现或 API Key 变更均发送加密签名通知"
                  : "Send signed notifications on every transfer or API change",
                checked: instantAlerts,
                onChange: setInstantAlerts,
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-3 p-4">
                <div className="flex min-w-0 items-start gap-2.5">
                  <div
                    style={{
                      backgroundColor: "var(--cbs-blue-soft)",
                      color: "var(--cbs-blue-ink)",
                      borderRadius: "var(--cbs-radius-pill)",
                    }}
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center"
                  >
                    <CoinbaseIcon icon={item.icon} size="sm" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold">{item.title}</div>
                    <div style={{ color: "var(--cbs-ink-muted)" }} className="mt-0.5 text-[11px]">
                      {item.desc}
                    </div>
                  </div>
                </div>
                <CoinbaseSwitch
                  checked={item.checked}
                  onChange={item.onChange}
                  ariaLabel={item.title}
                />
              </div>
            ))}
          </CoinbaseCard>

          {/* Registered Passkeys */}
          <CoinbaseCard className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold">
                <CoinbaseIcon icon={Fingerprint} size="sm" className="text-[var(--cbs-blue)]" />
                <span>{isZh ? "已绑定物理安全密钥" : "Registered Hardware Passkeys"}</span>
              </div>
              <span
                style={{ color: "var(--cbs-ink-muted)" }}
                className="cbs-tabular font-mono text-[11px]"
              >
                2 / 5
              </span>
            </div>
            <div className="space-y-2">
              {[
                {
                  name: "YubiKey 5C NFC · Primary",
                  meta: isZh ? "上次签名：14 分钟前 · Zurich" : "Last used: 14m ago · Zurich",
                },
                {
                  name: "MacBook Pro Secure Enclave",
                  meta: isZh ? "上次签名：昨天 · 备份密钥" : "Last used: Yesterday · Backup key",
                },
              ].map((keyItem) => (
                <div
                  key={keyItem.name}
                  style={{
                    backgroundColor: "var(--cbs-bg-subtle)",
                    borderRadius: "var(--cbs-radius-md)",
                  }}
                  className="flex items-center justify-between gap-2 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">{keyItem.name}</div>
                    <div style={{ color: "var(--cbs-ink-muted)" }} className="text-[11px]">
                      {keyItem.meta}
                    </div>
                  </div>
                  <CoinbaseBadge tone="positive">FIDO2</CoinbaseBadge>
                </div>
              ))}
            </div>
          </CoinbaseCard>
        </div>

        {/* Right: Validated Whitelist Form + Active Address Book */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <CoinbaseCard radius="xl" className="p-4 sm:p-5">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 style={{ fontFamily: "var(--cbs-font-display)" }} className="text-sm font-bold">
                  {isZh ? "新增提币白名单地址" : "Add Whitelisted Withdrawal Address"}
                </h2>
                <CoinbaseButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLabel("Ledger Cold Vault");
                    setAddress("0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18");
                    setTotp("482910");
                    setSubmitted(false);
                    setWhitelisted(false);
                  }}
                >
                  {isZh ? "填入合法示例" : "Fill Valid Sample"}
                </CoinbaseButton>
              </div>

              {/* Network selector pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(["Base L2", "Ethereum", "Arbitrum"] as const).map((net) => {
                  const active = network === net;
                  return (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setNetwork(net)}
                      style={{
                        backgroundColor: active ? "var(--cbs-blue)" : "var(--cbs-bg-subtle)",
                        color: active ? "var(--cbs-ink-on-blue)" : "var(--cbs-ink-secondary)",
                        borderRadius: "var(--cbs-radius-pill)",
                      }}
                      className="cbs-pill-motion cursor-pointer px-3 py-1 text-xs font-bold"
                    >
                      {net}
                    </button>
                  );
                })}
              </div>

              <CoinbaseTextField
                id="cbs-wallet-label"
                label={isZh ? "地址备注名称" : "Wallet Label"}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                error={labelError}
                hint={
                  isZh
                    ? "用于在提币记录中辨识自有冷钱包"
                    : "Helps identify your self-custody vault in withdrawal logs"
                }
              />

              <CoinbaseTextField
                id="cbs-wallet-address"
                label={isZh ? "以太坊 / EVM 接收地址" : "Ethereum / EVM Destination Address"}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                error={addressError}
                mono
              />

              <CoinbaseTextField
                id="cbs-totp-code"
                inputMode="numeric"
                maxLength={6}
                label={isZh ? "6 位身份验证器动态码 (2FA)" : "6-Digit Authenticator Code (2FA)"}
                value={totp}
                onChange={(e) => setTotp(e.target.value)}
                error={totpError}
                mono
              />

              {whitelisted ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--cbs-positive-soft)",
                    color: "var(--cbs-positive-ink)",
                    borderRadius: "var(--cbs-radius-md)",
                  }}
                  className="cbs-slide-up flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
                >
                  <CoinbaseIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? `地址「${label}」(${network}) 已通过 2FA 校验并加入下方白名单列表。`
                      : `Address "${label}" (${network}) verified via 2FA and added to your allowlist below.`}
                  </span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <CoinbaseButton
                  variant="secondary"
                  onClick={() => {
                    setLabel("X");
                    setAddress("0x742d-INVALID");
                    setTotp("482");
                    setSubmitted(true);
                    setWhitelisted(false);
                  }}
                >
                  {isZh ? "触发校验错误态" : "Trigger Error States"}
                </CoinbaseButton>
                <CoinbaseButton type="submit" variant="blue" loading={saving}>
                  <CoinbaseIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "确认添加白名单" : "Verify & Add Address"}
                </CoinbaseButton>
              </div>
            </form>
          </CoinbaseCard>

          {/* Active Whitelist Allowlist Table */}
          <CoinbaseCard className="overflow-hidden">
            <div
              style={{ borderColor: "var(--cbs-border)" }}
              className="flex items-center justify-between border-b px-4 py-3"
            >
              <div className="text-xs font-bold">
                {isZh ? "已登记提币地址簿" : "Active Withdrawal Allowlist"}
              </div>
              <span style={{ color: "var(--cbs-ink-muted)" }} className="cbs-tabular text-[11px]">
                {whitelist.length} {isZh ? "个地址" : "addresses"}
              </span>
            </div>
            <div className="divide-y divide-[var(--cbs-border)]">
              {whitelist.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold">{entry.label}</span>
                      <CoinbaseBadge tone="neutral">{entry.network}</CoinbaseBadge>
                    </div>
                    <div
                      style={{ color: "var(--cbs-ink-muted)", fontFamily: "var(--cbs-font-mono)" }}
                      className="mt-0.5 text-[11px]"
                    >
                      {entry.address} · {entry.addedLabel[locale]}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <CoinbaseBadge tone={entry.status === "active" ? "positive" : "blue"} dot>
                      {entry.status === "active"
                        ? isZh
                          ? "已生效"
                          : "Active"
                        : isZh
                          ? "48h 冷静期"
                          : "48h Hold"}
                    </CoinbaseBadge>
                    {whitelist.length > 1 ? (
                      <button
                        type="button"
                        aria-label={isZh ? `移除 ${entry.label}` : `Remove ${entry.label}`}
                        onClick={() =>
                          setWhitelist((prev) => prev.filter((item) => item.id !== entry.id))
                        }
                        style={{ color: "var(--cbs-ink-muted)" }}
                        className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-[var(--cbs-bg-hover)] hover:text-[var(--cbs-negative-ink)]"
                      >
                        <CoinbaseIcon icon={entry.status === "hold" ? Clock : Trash2} size="xs" />
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </CoinbaseCard>
        </div>
      </div>
    </div>
  );
}
