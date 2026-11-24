import {
  Check,
  Copy,
  KeyRound,
  RefreshCw,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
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

interface IngestNode {
  id: string;
  label: { zh: string; en: string };
  url: string;
  pingMs: number;
}

const INGEST_NODES: IngestNode[] = [
  {
    id: "ap-tokyo",
    label: { zh: "亚太 · 东京", en: "AP-East Tokyo" },
    url: "rtmps://ingest-tyo.pulsecast.live/app",
    pingMs: 12,
  },
  {
    id: "ap-sg",
    label: { zh: "亚太 · 新加坡", en: "AP-South Singapore" },
    url: "rtmps://ingest-sin.pulsecast.live/app",
    pingMs: 24,
  },
  {
    id: "us-west",
    label: { zh: "美西 · 圣何塞", en: "US-West San Jose" },
    url: "rtmps://ingest-sjc.pulsecast.live/app",
    pingMs: 68,
  },
  {
    id: "eu-fra",
    label: { zh: "欧洲 · 法兰克福", en: "EU-Central Frankfurt" },
    url: "rtmps://ingest-fra.pulsecast.live/app",
    pingMs: 92,
  },
];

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
    handle: "Arcane01",
    role: "founder",
    addedAt: "2023-05-01",
    permissions: "badge:founder · chat:sub-only",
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

const AUTOMOD_DESCRIPTIONS: Record<number, { zh: string; en: string }> = {
  0: {
    zh: "Level 0 · 已关闭：所有消息直接进入直播间（仅受黑名单词过滤）。",
    en: "Level 0 · Off: All messages post immediately unless blocked by banned terms.",
  },
  1: {
    zh: "Level 1 · 基础过滤：拦截明显仇恨与极端恶意词汇。",
    en: "Level 1 · Minimal: Holds obvious discrimination and severe hostility.",
  },
  2: {
    zh: "Level 2 · 标准守护：拦截脏话刷屏、人身攻击与可疑外链。",
    en: "Level 2 · Balanced: Filters profanity spam, harassment, and suspect links.",
  },
  3: {
    zh: "Level 3 · 强力审核：适合万级观众赛事，严格扣留骚扰与变体脏话。",
    en: "Level 3 · Strict: Built for tournament traffic; holds evasion and hostility.",
  },
  4: {
    zh: "Level 4 · 最高警戒：全类别最严格审核，所有边缘言论均需房管放行。",
    en: "Level 4 · Maximum: Strictest hold thresholds across every moderation category.",
  },
};

export default function TwitchLiveAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Stream Key, Ingest, Slug & 2FA state
  const [selectedNode, setSelectedNode] = React.useState(INGEST_NODES[0].id);
  const [rtmpUrl, setRtmpUrl] = React.useState(INGEST_NODES[0].url);
  const [channelSlug, setChannelSlug] = React.useState("kiranova_live");
  const [streamKey, setStreamKey] = React.useState("live_pc_9824a1f0e37c419b");
  const [rtmpError, setRtmpError] = React.useState<string | undefined>(undefined);
  const [slugError, setSlugError] = React.useState<string | undefined>(undefined);
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [copiedKey, setCopiedKey] = React.useState(false);
  const [enforce2fa, setEnforce2fa] = React.useState(true);
  const [lowLatency, setLowLatency] = React.useState(true);
  const [disconnectProtect, setDisconnectProtect] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [rotating, setRotating] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  // AutoMod Level 0-4 & Shield Mode Emergency Presets
  const [autoModLevel, setAutoModLevel] = React.useState<number>(3);
  const [shieldArmed, setShieldArmed] = React.useState(false);
  const [shieldSubOnly, setShieldSubOnly] = React.useState(true);
  const [shieldPhoneOnly, setShieldPhoneOnly] = React.useState(true);
  const [shieldNoFirstTimers, setShieldNoFirstTimers] = React.useState(true);
  const [shieldPauseRaids, setShieldPauseRaids] = React.useState(true);

  const selectIngest = (node: IngestNode) => {
    setSelectedNode(node.id);
    setRtmpUrl(node.url);
    setRtmpError(undefined);
  };

  const handleCopyKey = () => {
    setCopiedKey(true);
    window.setTimeout(() => setCopiedKey(false), 1400);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!/^[a-z0-9_]{4,24}$/i.test(channelSlug.trim())) {
      setSlugError(
        isZh
          ? "频道标识须为 4–24 位字母、数字或下划线。"
          : "Channel slug must be 4–24 alphanumeric or underscore characters."
      );
      hasErr = true;
    } else {
      setSlugError(undefined);
    }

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
          ? `已保存频道 /${channelSlug} 推流配置与 AutoMod L${autoModLevel} 防护策略。`
          : `Saved /${channelSlug} ingest settings and AutoMod Level ${autoModLevel} policy.`
      );
    }, 500);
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
          ? "已轮换主推流密钥并吊销旧密钥，请同步更新 OBS 推流参数。"
          : "Primary Stream Key rotated and previous key revoked. Update OBS before going live."
      );
    }, 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <TwcTopBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left 7 Cols: Primary Stream Key, RTMP Ingest Selector & Validated Channel Form */}
          <TwcPanel
            accentTop
            className="lg:col-span-7"
            title={
              <span className="inline-flex items-center gap-2">
                <TwcIcon icon={KeyRound} size="sm" />
                <span>
                  {isZh
                    ? "主推流密钥、RTMP 节点与频道安全"
                    : "Primary Stream Key, RTMP Ingest & 2FA"}
                </span>
              </span>
            }
            headerRight={
              <TwcTag tone={enforce2fa ? "mod" : "sub"}>
                {enforce2fa
                  ? isZh
                    ? "2FA 已强制"
                    : "2FA Enforced"
                  : isZh
                    ? "2FA 可选"
                    : "2FA Off"}
              </TwcTag>
            }
          >
            <form onSubmit={handleSave} className="space-y-4" noValidate>
              {/* Regional RTMP Ingest Node Selector */}
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--twc-ink-secondary)" }}
                  className="flex items-center gap-1.5 text-[12px] font-semibold"
                >
                  <TwcIcon icon={Server} size="xs" />
                  <span>{isZh ? "就近 RTMP 推流节点选择" : "Regional RTMP Ingest Selector"}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {INGEST_NODES.map((node) => {
                    const active = selectedNode === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => selectIngest(node)}
                        aria-pressed={active}
                        style={{
                          backgroundColor: active
                            ? "var(--twc-primary-soft)"
                            : "var(--twc-surface-inset)",
                          borderColor: active ? "var(--twc-border-focus)" : "var(--twc-border)",
                          borderRadius: "var(--twc-radius-sm)",
                        }}
                        className="twc-live-motion twc-focus-ring cursor-pointer border px-2.5 py-2 text-left"
                      >
                        <div
                          style={{ color: "var(--twc-ink)" }}
                          className="truncate text-[11.5px] font-bold"
                        >
                          {node.label[locale]}
                        </div>
                        <div
                          style={{
                            color: node.pingMs < 35 ? "var(--twc-mod-ink)" : "var(--twc-ink-muted)",
                            fontFamily: "var(--twc-font-mono)",
                          }}
                          className="twc-tabular mt-0.5 text-[10.5px] font-semibold"
                        >
                          {node.pingMs} ms
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <TwcInput
                  label={isZh ? "频道 URL 标识 (Slug)" : "Channel URL Slug"}
                  value={channelSlug}
                  onChange={(v) => {
                    setChannelSlug(v);
                    if (slugError) setSlugError(undefined);
                  }}
                  mono
                  error={slugError}
                  helper={`pulsecast.live/${channelSlug || "..."}`}
                />
                <TwcInput
                  label={isZh ? "RTMPS 接入地址" : "RTMPS Ingest Endpoint"}
                  value={rtmpUrl}
                  onChange={(v) => {
                    setRtmpUrl(v);
                    if (rtmpError) setRtmpError(undefined);
                  }}
                  mono
                  error={rtmpError}
                />
              </div>

              <div className="space-y-2">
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
                      ? "点击眼睛图标临时显隐；若误泄露请立即点击下方重置密钥。"
                      : "Reveal briefly to paste into OBS, or reset immediately if exposed."
                  }
                />
                <div className="flex flex-wrap items-center gap-2">
                  <TwcButton
                    type="submit"
                    variant="primary"
                    loading={saving}
                    leftIcon={<TwcIcon icon={ShieldCheck} size="sm" />}
                  >
                    {isZh ? "保存推流配置" : "Save Stream Config"}
                  </TwcButton>
                  <TwcButton
                    variant="default"
                    leftIcon={<TwcIcon icon={copiedKey ? Check : Copy} size="sm" />}
                    onClick={handleCopyKey}
                  >
                    {copiedKey
                      ? isZh
                        ? "已复制密钥"
                        : "Copied Key"
                      : isZh
                        ? "复制密钥"
                        : "Copy Key"}
                  </TwcButton>
                  <TwcButton
                    variant="live"
                    loading={rotating}
                    leftIcon={<TwcIcon icon={RefreshCw} size="sm" />}
                    onClick={rotateKey}
                  >
                    {isZh ? "重置密钥" : "Reset Key"}
                  </TwcButton>
                  <TwcButton
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setChannelSlug("a!");
                      setRtmpUrl("http://bad-ingest");
                      setStreamKey("short");
                    }}
                  >
                    {isZh ? "检验异常输入" : "Check Invalid"}
                  </TwcButton>
                </div>
              </div>

              <div
                style={{ borderColor: "var(--twc-divider)" }}
                className="grid gap-2 border-t pt-3 sm:grid-cols-2"
              >
                <TwcSwitch
                  label={isZh ? "强制开启开播 2FA 校验" : "Require 2FA to Broadcast"}
                  checked={enforce2fa}
                  onChange={setEnforce2fa}
                />
                <TwcSwitch
                  label={isZh ? "超低延迟模式 (~1.4s)" : "Low Latency Mode (~1.4s)"}
                  checked={lowLatency}
                  onChange={setLowLatency}
                />
                <TwcSwitch
                  label={isZh ? "断流 90 秒占位保护" : "90s Disconnect Protection"}
                  checked={disconnectProtect}
                  onChange={setDisconnectProtect}
                />
              </div>

              {notice && (
                <div className="twc-chat-in">
                  <TwcAlert
                    tone="mod"
                    title={isZh ? "频道推流设置已更新" : "Broadcast Config Updated"}
                  >
                    {notice}
                  </TwcAlert>
                </div>
              )}
            </form>
          </TwcPanel>

          {/* Right 5 Cols: AutoMod Level 0-4 Slider & Shield Mode Emergency Presets */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <TwcPanel
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={Shield} size="sm" />
                  <span>{isZh ? "AutoMod 过滤强度 (Level 0–4)" : "AutoMod Level (0–4)"}</span>
                </span>
              }
              headerRight={
                <TwcTag tone={autoModLevel >= 3 ? "primary" : "neutral"}>
                  Level {autoModLevel}
                </TwcTag>
              }
            >
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label htmlFor="automod-slider" className="sr-only">
                    AutoMod Level
                  </label>
                  <input
                    id="automod-slider"
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={autoModLevel}
                    onChange={(e) => setAutoModLevel(Number(e.target.value))}
                    style={{ accentColor: "var(--twc-brand-violet)" }}
                    className="twc-focus-ring w-full cursor-pointer"
                  />
                  <div
                    style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                    className="twc-tabular flex justify-between text-[10.5px] font-bold"
                  >
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        style={{
                          color:
                            autoModLevel === lvl
                              ? "var(--twc-primary-ink)"
                              : "var(--twc-ink-muted)",
                        }}
                      >
                        L{lvl}
                      </span>
                    ))}
                  </div>
                </div>

                <p
                  style={{
                    backgroundColor: "var(--twc-surface-inset)",
                    borderColor: "var(--twc-border)",
                    color: "var(--twc-ink-secondary)",
                    borderRadius: "var(--twc-radius-sm)",
                  }}
                  className="border p-2.5 text-[12px] leading-relaxed"
                >
                  {AUTOMOD_DESCRIPTIONS[autoModLevel][locale]}
                </p>
              </div>
            </TwcPanel>

            <TwcPanel
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={ShieldAlert} size="sm" />
                  <span>{isZh ? "护盾模式应急预设" : "Shield Mode Emergency Presets"}</span>
                </span>
              }
              headerRight={
                <TwcButton
                  variant={shieldArmed ? "live" : "default"}
                  size="sm"
                  onClick={() => setShieldArmed((s) => !s)}
                >
                  {shieldArmed
                    ? isZh
                      ? "护盾已启动"
                      : "Shield ARMED"
                    : isZh
                      ? "启动护盾"
                      : "Arm Shield"}
                </TwcButton>
              }
            >
              <div className="space-y-2.5">
                <TwcSwitch
                  label={isZh ? "仅限订阅者发言" : "Subscribers-Only Chat"}
                  checked={shieldSubOnly}
                  onChange={setShieldSubOnly}
                />
                <TwcSwitch
                  label={isZh ? "仅限手机验证账号" : "Phone-Verified Accounts Only"}
                  checked={shieldPhoneOnly}
                  onChange={setShieldPhoneOnly}
                />
                <TwcSwitch
                  label={isZh ? "禁止首次进房观众发言" : "Block First-Time Chatters"}
                  checked={shieldNoFirstTimers}
                  onChange={setShieldNoFirstTimers}
                />
                <TwcSwitch
                  label={isZh ? "暂停外来频道突袭" : "Pause Incoming Raids"}
                  checked={shieldPauseRaids}
                  onChange={setShieldPauseRaids}
                />
              </div>
            </TwcPanel>
          </div>
        </div>

        {/* Channel Roles & Moderator Permissions Table */}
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
