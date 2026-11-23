import { KeyRound, RefreshCw, Shield, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import {
  TwcAlert,
  TwcButton,
  TwcIcon,
  TwcInput,
  TwcPanel,
  type TwcRole,
  TwcRoleBadge,
  TwcSwitch,
  TwcTag,
  TwcTopBar,
} from "../primitives";

interface ChannelMemberRow {
  handle: string;
  role: TwcRole;
  addedAt: string;
  permissions: string;
  twoFa: boolean;
}

const CHANNEL_ROLES: ChannelMemberRow[] = [
  {
    handle: "KiraNova",
    role: "broadcaster",
    addedAt: "2023-04-12",
    permissions: "stream:key · roles:all · payout:owner",
    twoFa: true,
  },
  {
    handle: "KiraMod",
    role: "mod",
    addedAt: "2024-02-08",
    permissions: "chat:timeout · chat:pin · shield:toggle",
    twoFa: true,
  },
  {
    handle: "SoraDev",
    role: "vip",
    addedAt: "2024-09-19",
    permissions: "chat:bypass-slow · links:allow",
    twoFa: true,
  },
  {
    handle: "Nyx_88",
    role: "sub",
    addedAt: "2025-01-04",
    permissions: "chat:sub-only · emotes:tier3",
    twoFa: false,
  },
];

export default function TwitchLiveAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rtmpUrl, setRtmpUrl] = React.useState("rtmps://ingest-ap-east.pulsecast.live/app");
  const [streamKey, setStreamKey] = React.useState("live_pc_9824a1f0e37c419b");
  const [rtmpError, setRtmpError] = React.useState<string | undefined>(undefined);
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [lowLatency, setLowLatency] = React.useState(true);
  const [disconnectProtect, setDisconnectProtect] = React.useState(true);
  const [autoModStrict, setAutoModStrict] = React.useState(true);
  const [verifiedChatOnly, setVerifiedChatOnly] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [rotating, setRotating] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^rtmps?:\/\/.+\/app$/i.test(rtmpUrl.trim())) {
      setRtmpError(
        isZh
          ? "请输入以 rtmp:// 或 rtmps:// 开头且以 /app 结尾的推流节点。"
          : "Enter a valid rtmp:// or rtmps:// ingest server ending in /app."
      );
      hasErr = true;
    } else {
      setRtmpError(undefined);
    }

    if (!/^live_pc_[a-z0-9]{12,}$/i.test(streamKey.trim())) {
      setKeyError(
        isZh
          ? "推流密钥格式必须以 live_pc_ 开头且包含至少 12 位字母数字。"
          : "Stream key must begin with live_pc_ followed by at least 12 alphanumeric characters."
      );
      hasErr = true;
    } else {
      setKeyError(undefined);
    }

    if (hasErr) {
      setNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setNotice(
        isZh
          ? `已保存推流节点与 AutoMod 安全策略（${lowLatency ? "低延迟 1.4s" : "标准延迟"}）。`
          : `Saved ingest configuration and AutoMod policy (${lowLatency ? "1.4s Low Latency" : "Normal Latency"}).`
      );
    }, 550);
  };

  const rotateKey = () => {
    setRotating(true);
    window.setTimeout(() => {
      const nextSuffix = Math.random().toString(16).slice(2, 14);
      setStreamKey(`live_pc_${nextSuffix}94f`);
      setKeyError(undefined);
      setRotating(false);
      setNotice(
        isZh
          ? "已轮换主推流密钥，旧密钥已立即吊销，请同步更新 OBS 推流配置。"
          : "Primary Stream Key rotated and previous key revoked immediately. Update your OBS profile."
      );
    }, 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <TwcTopBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: RTMP Ingest & Stream Key Security Form */}
          <TwcPanel
            accentTop
            className="lg:col-span-7"
            title={
              <span className="inline-flex items-center gap-2">
                <TwcIcon icon={KeyRound} size="sm" />
                <span>
                  {isZh ? "主推流密钥与 RTMPS 接入点" : "Primary Stream Key & RTMPS Ingest"}
                </span>
              </span>
            }
            headerRight={<TwcTag tone="mod">{isZh ? "2FA 已强制" : "2FA Enforced"}</TwcTag>}
          >
            <form onSubmit={handleSave} className="space-y-4" noValidate>
              <TwcInput
                label={isZh ? "RTMPS 推流服务器地址" : "RTMPS Ingest Server Endpoint"}
                value={rtmpUrl}
                onChange={(v) => {
                  setRtmpUrl(v);
                  if (rtmpError) setRtmpError(undefined);
                }}
                mono
                error={rtmpError}
                helper={
                  isZh
                    ? "建议使用 TLS 加密的 rtmps:// 最近边缘节点以防密钥泄露。"
                    : "Prefer encrypted rtmps:// regional edge ingest for stream integrity."
                }
              />

              <TwcInput
                label={
                  isZh
                    ? "主推流密钥 (严禁在直播画面中展示)"
                    : "Primary Stream Key (Never Show On-Stream)"
                }
                value={streamKey}
                onChange={(v) => {
                  setStreamKey(v);
                  if (keyError) setKeyError(undefined);
                }}
                mono
                secret
                error={keyError}
                helper={
                  isZh
                    ? "点击右侧眼睛图标临时查看，若误泄露请立即点击下方轮换密钥。"
                    : "Use the reveal icon briefly or rotate immediately if exposed on screen."
                }
              />

              <div className="flex flex-wrap items-center gap-2">
                <TwcButton
                  type="submit"
                  variant="primary"
                  loading={saving}
                  leftIcon={<TwcIcon icon={ShieldCheck} size="sm" />}
                >
                  {isZh ? "保存推流配置" : "Save Ingest Config"}
                </TwcButton>
                <TwcButton
                  variant="live"
                  loading={rotating}
                  leftIcon={<TwcIcon icon={RefreshCw} size="sm" />}
                  onClick={rotateKey}
                >
                  {isZh ? "轮换推流密钥" : "Rotate Stream Key"}
                </TwcButton>
                <TwcButton
                  variant="default"
                  onClick={() => {
                    setRtmpUrl("http://bad-ingest");
                    setStreamKey("short");
                  }}
                >
                  {isZh ? "模拟错误校验" : "Test Validation"}
                </TwcButton>
              </div>

              {notice && (
                <div className="twc-chat-in">
                  <TwcAlert
                    tone="mod"
                    title={isZh ? "推流与安全配置已生效" : "Broadcast Config Updated"}
                  >
                    {notice}
                  </TwcAlert>
                </div>
              )}
            </form>
          </TwcPanel>

          {/* Right: Latency & AutoMod Moderation Safety */}
          <TwcPanel
            className="lg:col-span-5"
            title={
              <span className="inline-flex items-center gap-2">
                <TwcIcon icon={Shield} size="sm" />
                <span>{isZh ? "低延迟与 AutoMod 防护" : "Latency & AutoMod Safety"}</span>
              </span>
            }
          >
            <div className="space-y-3">
              <TwcSwitch
                label={isZh ? "超低延迟直播模式 (~1.4s)" : "Low Latency Broadcast (~1.4s)"}
                description={
                  isZh
                    ? "缩短主播与弹幕互动往返时延，适合速通与实时问答。"
                    : "Minimize end-to-end delay for rapid speedrun and Q&A interaction."
                }
                checked={lowLatency}
                onChange={setLowLatency}
              />
              <TwcSwitch
                label={isZh ? "断流保护（90 秒占位保持）" : "Disconnect Protection (90s Hold)"}
                description={
                  isZh
                    ? "网络瞬断时保留观众与弹幕连接长达 90 秒不中断场次。"
                    : "Hold viewers and chat alive for 90s while your encoder reconnects."
                }
                checked={disconnectProtect}
                onChange={setDisconnectProtect}
              />
              <TwcSwitch
                label={isZh ? "AutoMod 强力拦截队列" : "AutoMod Strict Hold Queue"}
                description={
                  isZh
                    ? "自动拦截疑似刷屏与恶意链接，等待房管人工审核放行。"
                    : "Hold suspected spam and hostile links for Moderator review."
                }
                checked={autoModStrict}
                onChange={setAutoModStrict}
              />
              <TwcSwitch
                label={isZh ? "仅允许已验证手机账号发言" : "Phone-Verified Chat Accounts Only"}
                description={
                  isZh
                    ? "赛事高峰期有效防御批量小号骚扰。"
                    : "Block throwaway spam accounts during high-traffic tournament spikes."
                }
                checked={verifiedChatOnly}
                onChange={setVerifiedChatOnly}
              />
            </div>
          </TwcPanel>
        </div>

        {/* Channel Roles Table (overflow-x-auto for 390px safety) */}
        <TwcPanel
          title={
            <span className="inline-flex items-center gap-2">
              <TwcIcon icon={Users} size="sm" />
              <span>
                {isZh ? "频道角色与房管权限矩阵" : "Channel Roles & Moderator Permissions"}
              </span>
            </span>
          }
          bodyClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-[12px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--twc-surface-inset)",
                    borderColor: "var(--twc-divider)",
                    color: "var(--twc-ink-muted)",
                    fontFamily: "var(--twc-font-mono)",
                  }}
                  className="border-b text-[11px] uppercase"
                >
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "成员 ID" : "Handle"}</th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "身份徽章" : "Role"}</th>
                  <th className="px-4 py-2.5 font-semibold">
                    {isZh ? "权限范围" : "Granted Scopes"}
                  </th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "授权日期" : "Added"}</th>
                  <th className="px-4 py-2.5 font-semibold">2FA</th>
                </tr>
              </thead>
              <tbody style={{ fontFamily: "var(--twc-font-mono)" }} className="twc-tabular">
                {CHANNEL_ROLES.map((row) => (
                  <tr
                    key={row.handle}
                    style={{ borderColor: "var(--twc-divider)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{ color: "var(--twc-ink)", fontFamily: "var(--twc-font-sans)" }}
                      className="px-4 py-3 font-semibold"
                    >
                      {row.handle}
                    </td>
                    <td className="px-4 py-3">
                      <TwcRoleBadge role={row.role} />
                    </td>
                    <td style={{ color: "var(--twc-ink-secondary)" }} className="px-4 py-3">
                      {row.permissions}
                    </td>
                    <td style={{ color: "var(--twc-ink-muted)" }} className="px-4 py-3">
                      {row.addedAt}
                    </td>
                    <td className="px-4 py-3">
                      <TwcTag tone={row.twoFa ? "mod" : "sub"}>
                        {row.twoFa ? (isZh ? "已启用" : "Verified") : isZh ? "未绑定" : "Pending"}
                      </TwcTag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TwcPanel>
      </div>
    </div>
  );
}
