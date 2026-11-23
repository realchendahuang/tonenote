import { CheckCircle2, KeyRound, Lock, Shield, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  MozButton,
  MozCard,
  MozIcon,
  MozSlabStrip,
  MozSwitch,
  MozTag,
  MozTextField,
  OpenWebCommonsMark,
} from "../primitives";

type ProtectionTier = "standard" | "strict" | "custom";

export default function MozillaProtocolAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("editor@openweb-commons.org");
  const [relayAlias, setRelayAlias] = React.useState("shield-news-2026");
  const [dohResolver, setDohResolver] = React.useState(
    "https://dns.openweb-commons.example/dns-query"
  );

  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [aliasErr, setAliasErr] = React.useState<string | null>(null);
  const [dohErr, setDohErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);
  const [tier, setTier] = React.useState<ProtectionTier>("strict");

  const [flags, setFlags] = React.useState({
    gpcHeader: true,
    dohEnabled: true,
    stripQueryTrackers: true,
    zeroTelemetry: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(
        isZh
          ? "请输入有效的通行账户邮箱（如 editor@openweb-commons.org）。"
          : "Enter a valid Commons account email address."
      );
      invalid = true;
    } else {
      setEmailErr(null);
    }

    if (!/^[a-z0-9-]{4,28}$/.test(relayAlias.trim())) {
      setAliasErr(
        isZh
          ? "隐私中继别名须为 4–28 位小写字母、数字或短横线。"
          : "Relay alias must be 4–28 lowercase letters, digits, or hyphens."
      );
      invalid = true;
    } else {
      setAliasErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(dohResolver.trim())) {
      setDohErr(
        isZh
          ? "DNS-over-HTTPS 解析端点必须使用有效的 https:// 地址。"
          : "DNS-over-HTTPS resolver endpoint must be a valid https:// URL."
      );
      invalid = true;
    } else {
      setDohErr(null);
    }

    if (invalid) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `已应用 ${tier.toUpperCase()} 护盾策略并绑定中继别名 ${relayAlias.trim()}@relay.commons。`
          : `Applied ${tier.toUpperCase()} shield policy and bound relay ${relayAlias.trim()}@relay.commons.`
      );
    }, 400);
  };

  const tiers: Array<{
    id: ProtectionTier;
    zhTitle: string;
    enTitle: string;
    zhDesc: string;
    enDesc: string;
    badge: string;
  }> = [
    {
      id: "standard",
      zhTitle: "标准防护",
      enTitle: "Standard",
      zhDesc: "平衡网页兼容性与常见跨站追踪拦截。",
      enDesc: "Balanced compatibility with default cross-site tracker isolation.",
      badge: "DEFAULT",
    },
    {
      id: "strict",
      zhTitle: "严格护盾",
      enTitle: "Strict",
      zhDesc: "全面阻断指纹脚本、挖矿程序与隐藏社交追踪器。",
      enDesc: "Maximum containment of fingerprinters, miners, and social beacons.",
      badge: "RECOMMENDED",
    },
    {
      id: "custom",
      zhTitle: "自定义规则",
      enTitle: "Custom",
      zhDesc: "按域名和请求类别手工微调放行或阻断规则。",
      enDesc: "Granular per-domain allowlists and script category switches.",
      badge: "EXPERT",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-canvas)",
        color: "var(--moz-ink)",
        fontFamily: "var(--moz-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <OpenWebCommonsMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1 className="moz-slab-heading text-xl font-bold sm:text-2xl">
                <MozSlabStrip tone="ink">
                  {isZh ? "隐私中继与护盾策略设置" : "Commons Auth & Shield Preferences"}
                </MozSlabStrip>
              </h1>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="mt-1 text-xs sm:text-sm">
                {isZh
                  ? "配置加密邮箱中继、DNS-over-HTTPS 解析端点与增强防追踪等级。"
                  : "Configure encrypted email relay masks, DNS-over-HTTPS resolvers, and tracking protection tiers."}
              </p>
            </div>
          </div>
          <MozTag tone="positive">
            <MozIcon icon={ShieldCheck} size="xs" />
            PASSKEY READY
          </MozTag>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Validated Account & Relay Form */}
          <MozCard accent="violet" hardShadow className="p-5 sm:p-6 lg:col-span-7">
            <form onSubmit={handleSave} className="space-y-4" noValidate>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MozIcon icon={KeyRound} size="sm" />
                  <h2 className="moz-slab-heading text-lg font-bold">
                    {isZh ? "通行账户与隐私中继配置" : "Account & Encrypted Relay Form"}
                  </h2>
                </div>
                <MozTag tone="violet">VALIDATED</MozTag>
              </div>

              <MozTextField
                label={isZh ? "开放网络通行邮箱" : "Commons Account Email"}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailErr}
                helper={
                  isZh
                    ? "用于同步你的跨设备护盾策略（绝不对外披露）。"
                    : "Syncs your shield policy across devices with end-to-end encryption."
                }
              />

              <MozTextField
                label={isZh ? "邮件隐私中继别名" : "Email Mask Relay Alias"}
                value={relayAlias}
                onChange={(e) => setRelayAlias(e.target.value)}
                error={aliasErr}
                helper={
                  isZh
                    ? "自动剥离订阅邮件中的隐形追踪像素后转发（输入非法字符可测试校验）。"
                    : "Strips invisible tracking pixels before forwarding to your inbox."
                }
              />

              <MozTextField
                label={isZh ? "自定义 DNS-over-HTTPS (DoH) 端点" : "DNS-over-HTTPS (DoH) Endpoint"}
                value={dohResolver}
                onChange={(e) => setDohResolver(e.target.value)}
                error={dohErr}
              />

              {savedNotice ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--moz-positive-soft)",
                    color: "var(--moz-positive-ink)",
                    border: "2px solid var(--moz-positive)",
                    borderRadius: "var(--moz-radius-sm)",
                  }}
                  className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
                >
                  <MozIcon icon={CheckCircle2} size="sm" />
                  <span>{savedNotice}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <MozButton
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setEmail("editor@openweb-commons.org");
                    setRelayAlias("shield-news-2026");
                    setDohResolver("https://dns.openweb-commons.example/dns-query");
                    setEmailErr(null);
                    setAliasErr(null);
                    setDohErr(null);
                    setSavedNotice(null);
                  }}
                >
                  {isZh ? "重置默认" : "Reset"}
                </MozButton>
                <MozButton type="submit" variant="violet" loading={saving}>
                  <MozIcon icon={Lock} size="xs" />
                  {saving
                    ? isZh
                      ? "正在应用策略…"
                      : "Applying…"
                    : isZh
                      ? "保存并启用护盾"
                      : "Save Shield Policy"}
                </MozButton>
              </div>
            </form>
          </MozCard>

          {/* Shield Protection Tier Selector & Privacy Switches */}
          <div className="space-y-5 lg:col-span-5">
            <MozCard accent="coral" className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <MozIcon icon={Shield} size="sm" />
                <h2 className="moz-slab-heading text-base font-bold">
                  {isZh ? "增强型防追踪等级" : "Enhanced Tracking Protection"}
                </h2>
              </div>

              <div className="space-y-2">
                {tiers.map((item) => {
                  const selected = tier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTier(item.id)}
                      aria-pressed={selected}
                      style={{
                        backgroundColor: selected
                          ? "var(--moz-violet-soft)"
                          : "var(--moz-bg-subtle)",
                        border: selected
                          ? "2px solid var(--moz-violet)"
                          : "2px solid var(--moz-border)",
                        borderRadius: "var(--moz-radius-sm)",
                      }}
                      className="moz-btn-motion moz-focus-ring flex w-full cursor-pointer flex-col gap-1 p-3 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">
                          {isZh ? item.zhTitle : item.enTitle}
                        </span>
                        <MozTag tone={selected ? "violet" : "neutral"}>{item.badge}</MozTag>
                      </div>
                      <p
                        style={{ color: "var(--moz-ink-secondary)" }}
                        className="text-[11px] leading-relaxed"
                      >
                        {isZh ? item.zhDesc : item.enDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </MozCard>

            <MozCard accent="blue" className="space-y-4 p-5">
              <div className="flex items-center gap-2">
                <MozIcon icon={Sliders} size="sm" />
                <h2 className="moz-slab-heading text-base font-bold">
                  {isZh ? "网络协议隐私开关" : "Protocol Privacy Controls"}
                </h2>
              </div>

              <div className="space-y-4">
                <MozSwitch
                  checked={flags.gpcHeader}
                  onChange={(v) => setFlags((f) => ({ ...f, gpcHeader: v }))}
                  label={isZh ? "发送 Global Privacy Control 信号" : "Send Global Privacy Control"}
                  description={
                    isZh
                      ? "告知网站不要出售或共享你的浏览行为数据。"
                      : "Tell websites not to sell or share your browsing data."
                  }
                />
                <MozSwitch
                  checked={flags.stripQueryTrackers}
                  onChange={(v) => setFlags((f) => ({ ...f, stripQueryTrackers: v }))}
                  label={isZh ? "自动清理 URL 追踪参数" : "Query Parameter Stripping"}
                  description={
                    isZh
                      ? "点击链接时自动移除 fbclid、utm 等追踪后缀。"
                      : "Automatically strips cross-site click IDs from copied and opened links."
                  }
                />
                <MozSwitch
                  checked={flags.zeroTelemetry}
                  onChange={(v) => setFlags((f) => ({ ...f, zeroTelemetry: v }))}
                  label={isZh ? "零个人标识诊断遥测" : "Zero-Identifier Diagnostics"}
                  description={
                    isZh
                      ? "关闭个性化广告归因，仅保留匿名崩溃计数。"
                      : "Disables ad attribution studies while preserving anonymous crash stability."
                  }
                />
              </div>
            </MozCard>
          </div>
        </div>
      </div>
    </div>
  );
}
